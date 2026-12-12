"use client";

import { useEffect, useState, type PointerEvent } from "react";

const defaultColor = "#FF5219";
const popoverId = "landing-color-picker";

function colorFromWheel(hue: number, saturation: number) {
  return [5, 3, 1].map(offset => {
    const sector = (offset + hue / 60) % 6;
    const channel = 1 - saturation * Math.max(0, Math.min(sector, 4 - sector, 1));
    return Math.round(channel * 255).toString(16).padStart(2, "0");
  }).join("").toUpperCase();
}

function normalizeHex(value: string) {
  const digits = value.trim().replace(/^#/, "");
  if (/^[0-9a-f]{6}$/i.test(digits)) return "#" + digits.toUpperCase();
  if (/^[0-9a-f]{3}$/i.test(digits)) return "#" + [...digits.toUpperCase()].map(char => char + char).join("");
  return null;
}

function prefersWhiteText(hexColor: string) {
  const channels = [1, 3, 5].map(offset => {
    const value = parseInt(hexColor.slice(offset, offset + 2), 16) / 255;
    return value <= .04045 ? value / 12.92 : ((value + .055) / 1.055) ** 2.4;
  });
  const luminance = channels[0] * .2126 + channels[1] * .7152 + channels[2] * .0722;
  return luminance < .179;
}

function clearPreviewColor() {
  const html = document.documentElement;
  html.style.removeProperty("--signature-orange");
  delete html.dataset.previewColor;
}

export function LandingColorPicker() {
  const [color, setColor] = useState(defaultColor);
  const [hex, setHex] = useState(defaultColor);
  const [invalidHex, setInvalidHex] = useState(false);
  const [marker, setMarker] = useState<{ x: number; y: number } | null>(null);

  useEffect(() => clearPreviewColor, []);

  function applyColor(value: string) {
    const next = value.toUpperCase();
    setColor(next);
    if (next === defaultColor) {
      clearPreviewColor();
      return;
    }
    const html = document.documentElement;
    html.style.setProperty("--signature-orange", next);
    html.dataset.previewColor = prefersWhiteText(next) ? "dark" : "light";
  }

  function pick(event: PointerEvent<HTMLDivElement>) {
    const bounds = event.currentTarget.getBoundingClientRect();
    const radius = bounds.width / 2;
    const x = (event.clientX - bounds.left - radius) / radius;
    const y = (event.clientY - bounds.top - radius) / radius;
    const distance = Math.hypot(x, y);
    const divisor = Math.max(1, distance);
    const hue = (Math.atan2(x, -y) * 180 / Math.PI + 360) % 360;
    const next = "#" + colorFromWheel(hue, Math.min(1, distance));

    setMarker({ x: 50 + x * 50 / divisor, y: 50 + y * 50 / divisor });
    setHex(next);
    setInvalidHex(false);
    applyColor(next);
  }

  return (
    <>
      <button type="button" className="landing-color-trigger" popoverTarget={popoverId} aria-label="Changer la couleur de la page">
        <span aria-hidden="true" style={{ backgroundColor: color }} />
      </button>
      <div id={popoverId} className="landing-color-panel" popover="auto" role="dialog" aria-labelledby="landing-color-title">
        <strong id="landing-color-title">Couleur de la page</strong>
        <div
          className="landing-color-wheel"
          aria-hidden="true"
          onPointerDown={event => {
            if (event.button !== 0) return;
            event.currentTarget.setPointerCapture(event.pointerId);
            pick(event);
          }}
          onPointerMove={event => {
            if (event.currentTarget.hasPointerCapture(event.pointerId)) pick(event);
          }}
        >
          {marker && <span style={{ left: marker.x + "%", top: marker.y + "%" }} />}
        </div>
        <div className="landing-color-actions">
          <label>
            Code hexadécimal
            <input
              type="text"
              value={hex}
              placeholder="#FF5219"
              aria-invalid={invalidHex}
              aria-describedby={invalidHex ? "landing-color-hex-error" : undefined}
              onFocus={event => event.currentTarget.select()}
              onChange={event => {
                const value = event.target.value;
                const normalized = normalizeHex(value);
                setHex(value);
                setInvalidHex(false);
                if (normalized) {
                  setMarker(null);
                  applyColor(normalized);
                }
              }}
              onBlur={() => {
                const normalized = normalizeHex(hex);
                if (normalized) setHex(normalized);
                else setInvalidHex(true);
              }}
              onKeyDown={event => {
                if (event.key === "Enter") event.currentTarget.blur();
              }}
              spellCheck={false}
              autoComplete="off"
            />
            {invalidHex && <span id="landing-color-hex-error" role="status">Saisis 3 ou 6 chiffres hexadécimaux.</span>}
          </label>
          <button type="button" onClick={() => {
            setMarker(null);
            setHex(defaultColor);
            setInvalidHex(false);
            applyColor(defaultColor);
          }}>Réinitialiser</button>
        </div>
      </div>
    </>
  );
}
