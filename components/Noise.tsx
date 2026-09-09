interface NoiseProps {
  className?: string;
  opacity?: number;
  blendMode?: "overlay" | "multiply" | "screen" | "soft-light" | "normal";
  baseFrequency?: number;
  animated?: boolean;
}

const FILTER_ID = "noise-filter";

export default function Noise({
  className = "",
  opacity = 0.06,
  blendMode = "overlay",
  baseFrequency = 0.5,
  animated = true,
}: NoiseProps) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none fixed inset-0 z-50 h-full w-full select-none ${className}`}
      style={{ opacity, mixBlendMode: blendMode }}
    >
      <svg
        className={`absolute inset-0 h-full w-full ${animated ? "animate-noise" : ""}`}
        xmlns="http://www.w3.org/2000/svg"
      >
        <filter id={FILTER_ID}>
          <feTurbulence
            type="fractalNoise"
            baseFrequency={baseFrequency}
            numOctaves={3}
            stitchTiles="stitch"
          />
        </filter>
        <rect width="100%" height="100%" filter={`url(#${FILTER_ID})`} />
      </svg>
    </div>
  );
}
