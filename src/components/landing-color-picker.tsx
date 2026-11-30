"use client";

import { useEffect, useState, type PointerEvent } from "react";

const defaultColor = "#FF6347";
const popoverId = "landing-color-picker";

function colorFromWheel(hue: number, saturation: number) {
  return [5, 3, 1].map(offset => {
    const sector = (offset + hue / 60) % 6;
    const channel = 1 - saturation * Math.max(0, Math.min(sector, 4 - sector, 1));
    return Math.round(channel * 255).toString(16).padStart(2, "0");
  }).join("").toUpperCase();
}

function clearPreviewColor() {
  const html = document.documentElement;
  html.style.removeProperty("--signature-orange");
  delete html.dataset.previewColor;
}

export function LandingColorPicker() {
  const [color, setColor] = useState(defaultColor);
  const [hex, setHex] = useState(defaultColor);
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
    html.dataset.previewColor = "true";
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
              maxLength={7}
              value={hex}
              onChange={event => {
                const value = event.target.value;
                setHex(value);
                if (/^#[\da-f]{6}$/i.test(value)) {
                  setMarker(null);
                  applyColor(value);
                }
              }}
              onBlur={() => setHex(color)}
              spellCheck={false}
              autoComplete="off"
            />
          </label>
          <button type="button" onClick={() => {
            setMarker(null);
            setHex(defaultColor);
            applyColor(defaultColor);
          }}>Réinitialiser</button>
        </div>
      </div>
    </>
  );
}
