import React from "react";
import { useCurrentFrame } from "remotion";
import { K, PIXEL, clamp01, rnd } from "./shared";

// Colors of the smear under each letter, from top to bottom
const DRIPS = [
  ["#FFFFFF", "#9CFF57", "#FFE14D", "#FF8A3D", "#FF3B5C"],
  ["#FFFFFF", "#5EE7FF", "#3D7BFF", "#9B5CFF", "#FF4FD8"],
  ["#FFFFFF", "#4DFF88", "#00C2FF", "#7B61FF", "#2A1B6B"],
  ["#FFFFFF", "#FFE14D", "#FF4FD8", "#9B5CFF", "#3D7BFF"],
];

const FLICKER = ["#FF4FD8", "#3D7BFF", "#39FF6A", "#FFE14D", "#9B5CFF", "#3DF0FF"];

/** Letters snap in out of order, each with an RGB split, a color flicker and a smear melting down from it. Then they settle to clean pixel type. */
export const GlitchText: React.FC<{
  lines: string[];
  at: number;
  until: number;
  size: number;
  color: string;
  seed: number;
  spread?: number;
  reveal?: number[]; // the frames on which letters snap in, otherwise they are spread out evenly
  smear?: number;
  spacing?: number;
}> = ({ lines, at, until, size, color, seed, spread = 7, reveal, smear = 1, spacing = 0.04 }) => {
  const f = useCurrentFrame();
  if (f < at - 1 || f > until + 6) {
    return null;
  }
  let idx = 0;
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: size * 0.18,
        fontFamily: PIXEL,
        fontSize: size,
        lineHeight: 1,
      }}
    >
      {lines.map((line, li) => (
        <div key={li} style={{ display: "flex", letterSpacing: `${spacing}em`, whiteSpace: "pre" }}>
          {line.split("").map((ch, ci) => {
            if (ch === " ") {
              return <span key={ci}> </span>;
            }
            const i = idx++;
            const r = rnd(seed * 31 + i);
            const show = reveal ? reveal[Math.floor(r * reveal.length)] : at + Math.floor(r * spread);
            const leave = until + Math.floor(rnd(seed * 17 + i) * 5);
            const t = f - show;
            if (t < 0 || f > leave) {
              return (
                <span key={ci} style={{ visibility: "hidden" }}>
                  {ch}
                </span>
              );
            }
            const s = smear * Math.pow(clamp01(1 - t / 11), 1.4);
            const split = t < 7 ? (1 - t / 7) * 0.14 : 0.025;
            const dir = r > 0.5 ? 1 : -1;
            const jitter = t < 4 ? (rnd(seed + i * 7 + f) - 0.5) * 0.22 : 0;
            const flick =
              t < 3 && rnd(seed + i + f * 3) > 0.35 ? FLICKER[Math.floor(rnd(i + f) * FLICKER.length)] : color;
            const pal = DRIPS[Math.floor(rnd(seed + i * 3) * DRIPS.length)];
            const grad = `linear-gradient(180deg, ${color === K.white ? pal[0] : color} 0%, ${pal[1]} 30%, ${pal[2]} 52%, ${pal[3]} 74%, ${pal[4]} 100%)`;
            return (
              <span
                key={ci}
                style={{ position: "relative", display: "inline-block", transform: `translateY(${jitter}em)` }}
              >
                {s > 0.02 && (
                  <span
                    style={{
                      position: "absolute",
                      left: 0,
                      top: 0,
                      transform: `scaleY(${1 + s * (2.2 + 3 * rnd(seed + i * 5))})`,
                      transformOrigin: "50% 15%",
                      background: grad,
                      WebkitBackgroundClip: "text",
                      backgroundClip: "text",
                      color: "transparent",
                      opacity: 0.95 * s + 0.05,
                    }}
                  >
                    {ch}
                  </span>
                )}
                <span
                  style={{
                    position: "relative",
                    color: flick,
                    textShadow: `${-dir * split}em 0 0 rgba(255,40,90,0.85), ${dir * split}em 0 0 rgba(40,220,255,0.85), 0 0 0.2em rgba(255,255,255,0.28)`,
                  }}
                >
                  {ch}
                </span>
              </span>
            );
          })}
        </div>
      ))}
    </div>
  );
};
