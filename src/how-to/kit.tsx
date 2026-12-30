import React from "react";
import { AbsoluteFill, Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig, Easing } from "remotion";
import { loadFont } from "@remotion/google-fonts/Nunito";

const { fontFamily } = loadFont("normal", { weights: ["600", "800", "900"], subsets: ["latin"] });
export const font = fontFamily;

export const C = {
  bg: "#0A0D14",
  card: "#161B26",
  ink: "#F2F5FA",
  muted: "#94A1B5",
  green: "#12B887",
  teal: "#0D8CBF",
  violet: "#7D66FF",
  pink: "#FF8FB1",
};

const ease = Easing.bezier(0.16, 1, 0.3, 1);
export const fadeUp = (frame: number, start: number, dur = 18) => ({
  opacity: interpolate(frame, [start, start + dur], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: ease,
  }),
  transform: `translateY(${interpolate(frame, [start, start + dur], [40, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: ease })}px)`,
});

export const Backdrop: React.FC = () => <AbsoluteFill style={{ backgroundColor: C.bg }} />;

/** Step chip + big title + optional line, top of the frame. */
export const Heading: React.FC<{ step?: string; title: string; sub?: string; start?: number }> = ({
  step,
  title,
  sub,
  start = 0,
}) => {
  const f = useCurrentFrame();
  return (
    <div style={{ position: "absolute", top: 170, left: 80, right: 80, fontFamily: font }}>
      {step && (
        <div
          style={{
            ...fadeUp(f, start),
            display: "inline-block",
            padding: "12px 26px",
            borderRadius: 40,
            background: "rgba(18,184,135,0.16)",
            color: C.green,
            fontSize: 34,
            fontWeight: 900,
            letterSpacing: 4,
            marginBottom: 28,
          }}
        >
          {step}
        </div>
      )}
      <div
        style={{
          ...fadeUp(f, start + 4),
          color: C.ink,
          fontSize: 92,
          fontWeight: 900,
          lineHeight: 1.04,
          whiteSpace: "pre-line",
        }}
      >
        {title}
      </div>
      {sub && (
        <div
          style={{
            ...fadeUp(f, start + 10),
            color: C.muted,
            fontSize: 44,
            fontWeight: 600,
            lineHeight: 1.3,
            marginTop: 26,
          }}
        >
          {sub}
        </div>
      )}
    </div>
  );
};

/** The round screen of the gadget in a dark bezel. The faces swap every few frames. */
export const Buddy: React.FC<{
  faces: string[];
  every?: number;
  size?: number;
  x?: number;
  y?: number;
  start?: number;
  ringColor?: string;
  ring?: boolean;
}> = ({ faces, every = 24, size = 560, x = 540, y = 1180, start = 0, ringColor = C.green, ring = false }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pop = spring({ frame: f - start, fps, config: { damping: 12, stiffness: 120 } });
  const bob = Math.sin(f / 14) * 10;
  const face = faces[Math.floor(Math.max(0, f - start) / every) % faces.length];
  const pulse = ring ? 1 + ((f % 36) / 36) * 0.35 : 1;
  return (
    <div
      style={{
        position: "absolute",
        left: x - size / 2,
        top: y - size / 2 + bob,
        width: size,
        height: size,
        transform: `scale(${pop})`,
      }}
    >
      {ring && (
        <div
          style={{
            position: "absolute",
            inset: -30,
            borderRadius: "50%",
            border: `8px solid ${ringColor}`,
            opacity: 1 - (pulse - 1) / 0.35,
            transform: `scale(${pulse})`,
          }}
        />
      )}
      <div
        style={{
          position: "absolute",
          inset: -26,
          borderRadius: "50%",
          background: "#1B2130",
          boxShadow: "inset 0 0 0 4px #2A3142",
        }}
      />
      <Img
        src={staticFile(`faces/${face}.png`)}
        style={{ position: "absolute", inset: 0, width: size, height: size, borderRadius: "50%" }}
      />
    </div>
  );
};

/** A speech bubble that types itself out. `me` is the person (right, green), otherwise it is the gadget (left, dark). */
export const Bubble: React.FC<{ text: string; start: number; me?: boolean; top: number; cps?: number }> = ({
  text,
  start,
  me = false,
  top,
  cps = 26,
}) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (f < start) return null;
  const shown = Math.min(text.length, Math.floor(((f - start) / fps) * cps));
  const s = spring({ frame: f - start, fps, config: { damping: 14 } });
  return (
    <div
      style={{
        position: "absolute",
        top,
        [me ? "right" : "left"]: 70,
        maxWidth: 760,
        transform: `scale(${s})`,
        transformOrigin: me ? "right top" : "left top",
        background: me ? C.green : C.card,
        color: me ? "white" : C.ink,
        borderRadius: 44,
        padding: "30px 40px",
        fontFamily: font,
        fontSize: 46,
        fontWeight: 800,
        lineHeight: 1.25,
        boxShadow: "0 20px 60px rgba(0,0,0,0.35)",
        border: me ? "none" : "2px solid #2A3142",
      }}
    >
      {text.slice(0, shown)}
      <span style={{ opacity: 0 }}>{text.slice(shown)}</span>
    </div>
  );
};

/** A row of chips that pop in one by one. */
export const Chips: React.FC<{ items: string[]; start: number; top: number; color?: string }> = ({
  items,
  start,
  top,
  color = C.green,
}) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  return (
    <div
      style={{
        position: "absolute",
        top,
        left: 70,
        right: 70,
        display: "flex",
        flexWrap: "wrap",
        gap: 22,
        justifyContent: "center",
        fontFamily: font,
      }}
    >
      {items.map((t, i) => {
        const s = spring({ frame: f - start - i * 7, fps, config: { damping: 13 } });
        return (
          <div
            key={t}
            style={{
              transform: `scale(${s})`,
              padding: "20px 34px",
              borderRadius: 40,
              background: `${color}26`,
              border: `3px solid ${color}`,
              color: C.ink,
              fontSize: 42,
              fontWeight: 800,
            }}
          >
            {t}
          </div>
        );
      })}
    </div>
  );
};

/** A simple phone with app-styled content inside. */
export const Phone: React.FC<{ children: React.ReactNode; start?: number; y?: number; scale?: number }> = ({
  children,
  start = 0,
  y = 640,
  scale = 1,
}) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame: f - start, fps, config: { damping: 15 } });
  return (
    <div
      style={{
        position: "absolute",
        left: 540 - 300,
        top: y,
        width: 600,
        height: 1120,
        transform: `translateY(${(1 - s) * 400}px) scale(${scale})`,
        opacity: s,
        borderRadius: 80,
        background: "#05070B",
        border: "6px solid #2A3142",
        boxShadow: "0 40px 120px rgba(0,0,0,0.55)",
        overflow: "hidden",
        fontFamily: font,
      }}
    >
      <div
        style={{
          position: "absolute",
          top: 18,
          left: 210,
          width: 180,
          height: 44,
          borderRadius: 22,
          background: "#000",
        }}
      />
      <div style={{ position: "absolute", inset: "90px 34px 40px 34px" }}>{children}</div>
    </div>
  );
};

export const AppButton: React.FC<{ label: string; pulse?: boolean; color?: string }> = ({
  label,
  pulse = false,
  color = C.green,
}) => {
  const f = useCurrentFrame();
  const k = pulse ? 1 + Math.max(0, Math.sin(f / 6)) * 0.05 : 1;
  return (
    <div
      style={{
        transform: `scale(${k})`,
        background: color,
        color: "white",
        borderRadius: 30,
        padding: "30px 0",
        textAlign: "center",
        fontSize: 38,
        fontWeight: 900,
      }}
    >
      {label}
    </div>
  );
};

/** A finger tap ring at (x, y) relative to the phone screen. */
export const Tap: React.FC<{ at: number; x: number; y: number }> = ({ at, x, y }) => {
  const f = useCurrentFrame();
  if (f < at || f > at + 24) return null;
  const p = (f - at) / 24;
  return (
    <div
      style={{
        position: "absolute",
        left: x - 50,
        top: y - 50,
        width: 100,
        height: 100,
        borderRadius: 50,
        border: "6px solid white",
        opacity: 1 - p,
        transform: `scale(${0.5 + p})`,
      }}
    />
  );
};
