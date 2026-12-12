"use client";
// Dither Field, adapted from https://designs.here/designs/dither-field/
import { useEffect, useRef } from "react";

const FRAGMENT = `precision highp float;
uniform vec2 u_size;
uniform float u_time;
uniform vec3 u_colour;


float hash(vec2 p) {
  return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453);
}
float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x), mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x), f.y);
}
// Two banks of halftone dots leave a clear channel for the headline.
float scene(vec2 uv, float t) {
  float pitch = clamp(floor(u_size.x / 240.), 3., 7.);
  vec2 grid = gl_FragCoord.xy / pitch;
  vec2 p = (floor(grid) + .5) * pitch / u_size;
  float side = min(p.x, 1. - p.x);
  float phone = 1. - smoothstep(.65, 1.45, u_size.x / u_size.y);
  float wave = .046*sin(10.*p.y + 4.*p.x + t*.48)
             + .025*sin(7.*p.y + 11.*p.x + t*.33);
  float drift = noise(p*vec2(4., 5.) + vec2(.05*t, .08*t)) - .5;
  float edge = side + .42*pow(abs(p.y-.52), 2.) + wave + .06*drift;
  float density = 1. - smoothstep(.01, .225, edge);
  float clearText = smoothstep(.085, .32, abs(p.y-.55));
  density *= mix(1., mix(.32, 1., clearText), phone);
  density *= smoothstep(.02, .21, p.y);
  float radius = .73 * density;
  float d = length(fract(grid) - .5);
  return (1. - smoothstep(radius-.085, radius+.085, d)) * smoothstep(0., .14, density);
}

void main() {
  vec2 uv = gl_FragCoord.xy / u_size;
  float ink = clamp(scene(uv, u_time), 0.0, 1.0);
  gl_FragColor = vec4(u_colour * ink, ink);
}`;

export function DitherField() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    // Keep shader setup off the logo's first frame and defer the closing field.
    let dispose: (() => void) | undefined;
    let timer: number | undefined;
    const visible = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        visible.disconnect();
        timer = window.setTimeout(
          () => {
            dispose = mountField(canvas);
          },
          canvas.closest("[data-drawing]") ? 650 : 0,
        );
      },
      { rootMargin: "180px" },
    );
    visible.observe(canvas);
    return () => {
      clearTimeout(timer);
      visible.disconnect();
      dispose?.();
    };
  }, []);

  return <canvas ref={ref} className="hero-tide" aria-hidden="true" />;
}

function mountField(canvas: HTMLCanvasElement) {
  const gl = canvas.getContext("webgl", { antialias: false });
  if (!gl) {
    canvas.classList.add("field-static");
    return;
  }
  const compile = (type: number, source: string) => {
    const part = gl.createShader(type)!;
    gl.shaderSource(part, source);
    gl.compileShader(part);
    return part;
  };
  const program = gl.createProgram()!;
  gl.attachShader(
    program,
    compile(
      gl.VERTEX_SHADER,
      "attribute vec2 corner; void main() { gl_Position = vec4(corner, 0.0, 1.0); }",
    ),
  );
  gl.attachShader(program, compile(gl.FRAGMENT_SHADER, FRAGMENT));
  gl.linkProgram(program);
  for (const shader of gl.getAttachedShaders(program) ?? [])
    gl.deleteShader(shader);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    gl.deleteProgram(program);
    canvas.classList.add("field-static");
    return;
  }
  gl.useProgram(program);
  const buffer = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
  gl.bufferData(
    gl.ARRAY_BUFFER,
    new Float32Array([-1, -1, 3, -1, -1, 3]),
    gl.STATIC_DRAW,
  );
  const corner = gl.getAttribLocation(program, "corner");
  gl.enableVertexAttribArray(corner);
  gl.vertexAttribPointer(corner, 2, gl.FLOAT, false, 0, 0);
  const size = gl.getUniformLocation(program, "u_size");
  const time = gl.getUniformLocation(program, "u_time");
  const tone = gl.getUniformLocation(program, "u_colour");

  const motion = matchMedia("(prefers-reduced-motion: reduce)");
  let last = -Infinity;
  let frame = 0;
  let seen = true;

  const draw = (now: number) => {
    const still = motion.matches;
    frame = 0;
    if (!still && now - last < 50) {
      if (seen) frame = requestAnimationFrame(draw);
      return;
    }
    last = now;
    const css = getComputedStyle(canvas).color;
    const parts = css
      .match(/[\d.]+/g)!
      .slice(0, 3)
      .map(Number);
    gl.uniform3fv(
      tone,
      css.startsWith("color(") ? parts : parts.map((part) => part / 255),
    );
    gl.uniform2f(size, canvas.width, canvas.height);
    gl.uniform1f(time, still ? 8 : now / 1000);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    if (seen && !still) frame = requestAnimationFrame(draw);
  };
  const start = () => {
    if (!frame) frame = requestAnimationFrame(draw);
  };

  const sized = new ResizeObserver(() => {
    canvas.width = canvas.clientWidth;
    canvas.height = canvas.clientHeight;
    gl.viewport(0, 0, canvas.width, canvas.height);
    start();
  });
  const watched = new IntersectionObserver(([entry]) => {
    seen = entry.isIntersecting;
    if (seen) start();
  });
  sized.observe(canvas);
  watched.observe(canvas);
  const colour = new MutationObserver(start);
  colour.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["style"],
  });
  motion.addEventListener("change", start);

  return () => {
    cancelAnimationFrame(frame);
    sized.disconnect();
    watched.disconnect();
    colour.disconnect();
    gl.deleteBuffer(buffer);
    motion.removeEventListener("change", start);
    gl.deleteProgram(program);
  };
}
