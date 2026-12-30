import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { DURATION, beat } from "./beat";
import { clamp01, rnd, useLayout } from "./shared";

// How strong the color split and the torn slices are on each frame, driven by the beat
export const CUTS = [beat(0), beat(4), beat(8), beat(12), beat(16)];
const TEARS = [beat(-0.5), beat(3), beat(7), beat(11), beat(15)];
export const glitchAt = (f: number) => {
  let rgb = 0;
  let tear = 0;
  for (const c of CUTS) {
    const d = f - c;
    if (d >= 0 && d < 7) {
      rgb = Math.max(rgb, 1 - d / 7);
      if (d < 2) tear = Math.max(tear, 0.6);
    }
  }
  for (const t of TEARS) {
    const d = f - t;
    if (d >= 0 && d < 4) {
      tear = Math.max(tear, 1 - d / 4);
      rgb = Math.max(rgb, 0.8 * (1 - d / 4));
    }
  }
  if (f < 16) {
    rgb = Math.max(rgb, 0.55 * (1 - f / 16));
  }
  return { rgb, tear };
};

/** Draws the picture twice, red moved left and green plus blue moved right. */
export const Split: React.FC<{ amount: number; children: React.ReactNode }> = ({ amount, children }) => {
  const { m } = useLayout();
  if (amount <= 0.01) {
    return <AbsoluteFill>{children}</AbsoluteFill>;
  }
  const o = amount * 0.014 * m;
  return (
    <AbsoluteFill style={{ isolation: "isolate", background: "#000" }}>
      <AbsoluteFill style={{ filter: "url(#onlyR)", transform: `translateX(${-o}px)` }}>{children}</AbsoluteFill>
      <AbsoluteFill style={{ filter: "url(#onlyGB)", transform: `translateX(${o}px)`, mixBlendMode: "screen" }}>
        {children}
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

/** Cuts the picture into bands and pushes each one sideways. */
export const Tear: React.FC<{ amount: number; children: React.ReactNode }> = ({ amount, children }) => {
  const f = useCurrentFrame();
  const { W } = useLayout();
  if (amount <= 0.01) {
    return <AbsoluteFill>{children}</AbsoluteFill>;
  }
  const bands = 7;
  return (
    <AbsoluteFill>
      {new Array(bands).fill(true).map((_, i) => {
        const top = (i / bands) * 100;
        const bottom = 100 - ((i + 1) / bands) * 100;
        const off = (rnd(i * 13 + Math.floor(f)) - 0.5) * 0.16 * W * amount;
        return (
          <AbsoluteFill
            key={i}
            style={{ clipPath: `inset(${top}% 0 ${bottom}% 0)`, transform: `translateX(${off}px)` }}
          >
            {children}
          </AbsoluteFill>
        );
      })}
    </AbsoluteFill>
  );
};

/** Tape texture on top: scanlines, grain, a rolling band and a flash on each bar. */
export const Tape: React.FC = () => {
  const f = useCurrentFrame();
  const { W, H } = useLayout();
  const band = ((f * 9) % (H * 1.4)) - 0.2 * H;
  const flash = CUTS.reduce((p, c) => (f >= c && f - c < 3 ? Math.max(p, 0.35 * (1 - (f - c) / 3)) : p), 0);
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      <AbsoluteFill
        style={{
          background:
            "repeating-linear-gradient(0deg, rgba(0,0,0,0.22) 0px, rgba(0,0,0,0.22) 2px, transparent 2px, transparent 5px)",
        }}
      />
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: band,
          height: 0.05 * H,
          background: "linear-gradient(180deg, transparent, rgba(255,255,255,0.05), transparent)",
        }}
      />
      <svg width={W} height={H} style={{ position: "absolute", inset: 0, opacity: 0.09, mixBlendMode: "screen" }}>
        <filter id="vhsgrain">
          <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="2" seed={Math.floor(f) % 60} />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <rect width="100%" height="100%" filter="url(#vhsgrain)" />
      </svg>
      <AbsoluteFill
        style={{ background: "radial-gradient(80% 75% at 50% 50%, transparent 60%, rgba(0,0,0,0.6) 100%)" }}
      />
      {flash > 0 && <AbsoluteFill style={{ background: "#fff", opacity: flash }} />}
      <AbsoluteFill style={{ background: "#000", opacity: clamp01((f - (DURATION - 5)) / 5) }} />
    </AbsoluteFill>
  );
};

/** The SVG filters that Split uses to pick color channels. */
export const ChannelFilters: React.FC = () => (
  <svg width={0} height={0} style={{ position: "absolute" }}>
    <filter id="onlyR">
      <feColorMatrix type="matrix" values="1 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0" />
    </filter>
    <filter id="onlyGB">
      <feColorMatrix type="matrix" values="0 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 1 0" />
    </filter>
  </svg>
);
