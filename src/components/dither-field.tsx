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
float bayer2(vec2 a) {
  a = mod(a, 2.0);
  return 2.0 * a.x + 3.0 * a.y - 4.0 * a.x * a.y;
}
float bayer4(vec2 a) {
  return (4.0 * bayer2(a) + bayer2(floor(a / 2.0)) + 0.5) / 16.0;
}

float scene(vec2 uv, float t) {
  float size = max(3.0, floor(u_size.y / 166.0));
  vec2 grid = gl_FragCoord.xy / size;
  vec2 cell = floor(grid);
  vec2 centre = cell * size / u_size.y;
  float tone = noise(centre * 1.4 + vec2(t * 0.06, 0.0)) * 0.6 + noise(centre * 3.0 - vec2(0.0, t * 0.05)) * 0.4;
  tone = smoothstep(0.3, 0.74, tone);
  // One rolling band crosses the fold and dissolves on both sides.
  float x = uv.x;
  float crest = .205 + .066*cos(5.6*x + .45*sin(t*.29))
                + .039*sin(9.*x + t*.18) + .038*x;
  float spread = .145 + .10*pow(abs(x*2.-1.), 2.);
  float density = 1. - smoothstep(.016, spread, abs(uv.y - crest) + (tone-.5)*.084);
  density *= smoothstep(.018, .15, uv.y);
  return step(bayer4(cell), density) * .92;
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
