"use client";

import { useEffect, useRef } from "react";

const PALETTE = [
  "#F3F0EC",
  "#F1EEE1",
  "#F2EFEB",
  "#F4F1ED",
  "#F5F2EE",
  "#F6F3EF",
  "#F7F4F0",
  "#F8F5F1",
  "#F0EDE9",
  "#F9F6F2",
] as const;

const TILE_SIZE = 100;

type Rgb = readonly [number, number, number];

function hexToRgb(hex: string): Rgb {
  const value = Number.parseInt(hex.slice(1), 16);
  return [(value >> 16) & 0xff, (value >> 8) & 0xff, value & 0xff];
}

const RGB_PALETTE: readonly Rgb[] = PALETTE.map(hexToRgb);

interface CustomNoiseProps {
  className?: string;
  zIndex?: number;
  backgroundColor?: string;
}

export default function CustomNoise({
  className = "",
  zIndex = -1,
  backgroundColor = "#F3F0EC",
}: CustomNoiseProps) {
  const ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const canvas = document.createElement("canvas");
    canvas.width = TILE_SIZE;
    canvas.height = TILE_SIZE;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const imageData = ctx.createImageData(TILE_SIZE, TILE_SIZE);
    const { data } = imageData;

    for (let i = 0; i < data.length; i += 4) {
      const [r, g, b] = RGB_PALETTE[Math.floor(Math.random() * RGB_PALETTE.length)];
      data[i] = r;
      data[i + 1] = g;
      data[i + 2] = b;
      data[i + 3] = 255;
    }

    ctx.putImageData(imageData, 0, 0);
    el.style.backgroundImage = `url(${canvas.toDataURL("image/png")})`;
  }, []);

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className={`pointer-events-none fixed inset-0 h-full w-full select-none ${className}`}
      style={{
        zIndex,
        backgroundColor,
        backgroundRepeat: "repeat",
        backgroundSize: `${TILE_SIZE}px ${TILE_SIZE}px`,
      }}
    />
  );
}
