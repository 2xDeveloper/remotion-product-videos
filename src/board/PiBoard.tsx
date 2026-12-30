import { loadFont as loadInter } from "@remotion/google-fonts/Inter";
import { loadFont as loadMono } from "@remotion/google-fonts/JetBrainsMono";
import { AbsoluteFill, Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";

const { fontFamily: FONT } = loadInter("normal", { weights: ["600", "700", "800"], subsets: ["latin"] });
const { fontFamily: FONT_MONO } = loadMono("normal", { weights: ["500"], subsets: ["latin"] });

const C = {
  bg: "#06080d",
  pcb: "#0e5a2e",
  pcbHi: "#1a7d40",
  pcbShade: "#073b1e",
  silk: "#dfeee5",
  chipDark: "#101418",
  chipMid: "#1a1f26",
  metal: "#aab1be",
  metalDark: "#5b6270",
  gpio: "#d6a64c",
  gpioPin: "#e8c682",
  text: "#FFFFFF",
  muted: "#9aa3b2",
  raspberry: "#C8102E",
  raspberryHi: "#FF4F6B",
  callout: "rgba(255,255,255,0.85)",
};

const eOut = Easing.bezier(0.16, 1, 0.3, 1);

const clamp = (f: number, range: [number, number], out: [number, number], easing?: (n: number) => number) =>
  interpolate(f, range, out, {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing,
  });

// The board and its parts, in pixels of the 1920 x 1080 frame
const BOARD = { x: 410, y: 170, w: 1100, h: 740 };

const COMPONENTS = {
  gpio: { x: 460, y: 200, w: 760, h: 60 },
  cpu: { x: 760, y: 460, w: 220, h: 220 },
  ram: { x: 1020, y: 580, w: 130, h: 130 },
  wifi: { x: 460, y: 380, w: 200, h: 110 },
  usb1: { x: 1330, y: 700, w: 130, h: 170 },
  usb2: { x: 1330, y: 510, w: 130, h: 170 },
  ether: { x: 1330, y: 320, w: 130, h: 170 },
  hdmi: { x: 760, y: 850, w: 200, h: 50 },
  microSd: { x: 460, y: 800, w: 100, h: 30 },
  audio: { x: 1100, y: 850, w: 90, h: 50 },
};

// Background
const Backdrop: React.FC = () => {
  const frame = useCurrentFrame();
  const drift = Math.sin(frame / 50) * 4;
  return (
    <AbsoluteFill
      style={{
        background: `radial-gradient(ellipse at ${50 + drift}% 45%, #11182b 0%, ${C.bg} 70%)`,
      }}
    />
  );
};

// The board seen from above (simplified, not to scale)
const Board: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const enter = spring({ frame, fps, config: { damping: 14, stiffness: 90, mass: 0.9 } });
  const opacity = clamp(frame, [0, fps * 0.4], [0, 1]);
  const y = interpolate(enter, [0, 1], [40, 0]);
  const scale = interpolate(enter, [0, 1], [0.94, 1]);

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        opacity,
        transform: `translateY(${y}px) scale(${scale})`,
        transformOrigin: "center 60%",
      }}
    >
      {/* PCB shadow */}
      <div
        style={{
          position: "absolute",
          left: BOARD.x + 20,
          top: BOARD.y + BOARD.h - 30,
          width: BOARD.w - 40,
          height: 40,
          background: "rgba(0,0,0,0.55)",
          filter: "blur(28px)",
          borderRadius: "50%",
        }}
      />

      {/* PCB */}
      <div
        style={{
          position: "absolute",
          left: BOARD.x,
          top: BOARD.y,
          width: BOARD.w,
          height: BOARD.h,
          background: `linear-gradient(180deg, ${C.pcbHi} 0%, ${C.pcb} 50%, ${C.pcbShade} 100%)`,
          borderRadius: 18,
          boxShadow: `inset 0 0 0 2px rgba(255,255,255,0.05), 0 30px 80px rgba(0,0,0,0.6)`,
        }}
      >
        {/* Mounting holes (4 corners) */}
        {[
          [40, 40],
          [BOARD.w - 70, 40],
          [40, BOARD.h - 70],
          [BOARD.w - 70, BOARD.h - 70],
        ].map(([cx, cy], i) => (
          <div
            key={i}
            style={{
              position: "absolute",
              left: cx,
              top: cy,
              width: 30,
              height: 30,
              borderRadius: "50%",
              background: "#02180c",
              boxShadow: `inset 0 0 0 4px ${C.metal}`,
            }}
          />
        ))}

        {/* Text printed on the board */}
        <div
          style={{
            position: "absolute",
            left: 350,
            top: 150,
            fontFamily: FONT_MONO,
            fontSize: 22,
            color: C.silk,
            opacity: 0.55,
            letterSpacing: "0.2em",
          }}
        >
          RASPBERRY PI 3 MODEL B
        </div>

        {/* Decorative traces */}
        <svg
          style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
          viewBox={`0 0 ${BOARD.w} ${BOARD.h}`}
        >
          <g stroke={C.silk} strokeWidth="1" fill="none" opacity="0.18">
            <path d="M 380 280 L 380 420 L 460 460 L 600 460" />
            <path d="M 700 280 L 700 380 L 760 420" />
            <path d="M 980 280 L 980 380" />
            <path d="M 600 700 L 700 760 L 800 760" />
            <path d="M 880 730 L 920 760" />
          </g>
        </svg>
      </div>

      {/* GPIO pins (40-pin header) */}
      <div
        style={{
          position: "absolute",
          left: COMPONENTS.gpio.x,
          top: COMPONENTS.gpio.y,
          width: COMPONENTS.gpio.w,
          height: COMPONENTS.gpio.h,
          background: C.gpio,
          borderRadius: 4,
          padding: "8px 6px",
          display: "flex",
          flexDirection: "column",
          gap: 6,
          boxShadow: "inset 0 -3px 0 rgba(0,0,0,0.3), 0 4px 10px rgba(0,0,0,0.3)",
        }}
      >
        {[0, 1].map((row) => (
          <div key={row} style={{ display: "flex", gap: 5, flex: 1 }}>
            {Array.from({ length: 20 }).map((_, i) => (
              <div
                key={i}
                style={{
                  flex: 1,
                  background: C.gpioPin,
                  borderRadius: 2,
                  boxShadow: "inset 0 0 0 1px rgba(0,0,0,0.3)",
                }}
              />
            ))}
          </div>
        ))}
      </div>

      {/* CPU (BCM2837) */}
      <div
        style={{
          position: "absolute",
          left: COMPONENTS.cpu.x,
          top: COMPONENTS.cpu.y,
          width: COMPONENTS.cpu.w,
          height: COMPONENTS.cpu.h,
          background: `linear-gradient(135deg, ${C.chipMid} 0%, ${C.chipDark} 100%)`,
          borderRadius: 8,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color: "#888",
          fontFamily: FONT_MONO,
          fontSize: 11,
          boxShadow: `inset 0 0 0 2px rgba(255,255,255,0.04), 0 6px 14px rgba(0,0,0,0.45)`,
          textAlign: "center",
          lineHeight: 1.4,
          letterSpacing: "0.05em",
        }}
      >
        BROADCOM
        <br />
        BCM2837
      </div>

      {/* RAM */}
      <div
        style={{
          position: "absolute",
          left: COMPONENTS.ram.x,
          top: COMPONENTS.ram.y,
          width: COMPONENTS.ram.w,
          height: COMPONENTS.ram.h,
          background: `linear-gradient(135deg, ${C.chipMid} 0%, ${C.chipDark} 100%)`,
          borderRadius: 6,
          color: "#888",
          fontFamily: FONT_MONO,
          fontSize: 9,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          boxShadow: `inset 0 0 0 2px rgba(255,255,255,0.04), 0 4px 10px rgba(0,0,0,0.4)`,
          textAlign: "center",
        }}
      >
        LPDDR2
        <br />
        1GB
      </div>

      {/* Wi-Fi / BT module shield (silver square) */}
      <div
        style={{
          position: "absolute",
          left: COMPONENTS.wifi.x,
          top: COMPONENTS.wifi.y,
          width: COMPONENTS.wifi.w,
          height: COMPONENTS.wifi.h,
          background: `linear-gradient(180deg, ${C.metal} 0%, ${C.metalDark} 100%)`,
          borderRadius: 6,
          boxShadow: `inset 0 0 0 1px rgba(0,0,0,0.3), 0 4px 10px rgba(0,0,0,0.4)`,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color: "#1a1a1a",
          fontFamily: FONT_MONO,
          fontSize: 11,
          letterSpacing: "0.1em",
        }}
      >
        Wi-Fi / BT
      </div>

      {/* Two double USB ports and the Ethernet port */}
      {[COMPONENTS.usb1, COMPONENTS.usb2, COMPONENTS.ether].map((p, i) => (
        <div
          key={i}
          style={{
            position: "absolute",
            left: p.x,
            top: p.y,
            width: p.w,
            height: p.h,
            background: `linear-gradient(180deg, ${C.metal} 0%, ${C.metalDark} 100%)`,
            borderRadius: 4,
            boxShadow: "inset 0 0 0 1px rgba(0,0,0,0.5), 0 4px 10px rgba(0,0,0,0.5)",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-around",
            padding: 8,
          }}
        >
          <div style={{ height: "40%", background: "#0a0c10", borderRadius: 2 }} />
          <div style={{ height: "40%", background: "#0a0c10", borderRadius: 2 }} />
        </div>
      ))}

      {/* HDMI */}
      <div
        style={{
          position: "absolute",
          left: COMPONENTS.hdmi.x,
          top: COMPONENTS.hdmi.y,
          width: COMPONENTS.hdmi.w,
          height: COMPONENTS.hdmi.h,
          background: `linear-gradient(180deg, ${C.metal}, ${C.metalDark})`,
          borderRadius: 4,
          boxShadow: "inset 0 0 0 1px rgba(0,0,0,0.5), 0 4px 10px rgba(0,0,0,0.5)",
        }}
      />

      {/* microSD slot */}
      <div
        style={{
          position: "absolute",
          left: COMPONENTS.microSd.x,
          top: COMPONENTS.microSd.y,
          width: COMPONENTS.microSd.w,
          height: COMPONENTS.microSd.h,
          background: C.metalDark,
          borderRadius: 3,
          boxShadow: "inset 0 0 0 1px rgba(0,0,0,0.4)",
        }}
      />

      {/* 3.5mm audio jack */}
      <div
        style={{
          position: "absolute",
          left: COMPONENTS.audio.x,
          top: COMPONENTS.audio.y,
          width: COMPONENTS.audio.w,
          height: COMPONENTS.audio.h,
          background: "#1a1a1a",
          borderRadius: 8,
          boxShadow: "inset 0 0 0 1px rgba(255,255,255,0.05), 0 4px 8px rgba(0,0,0,0.5)",
        }}
      />
    </div>
  );
};

// A callout: a line grows from a part of the board to its label
type CalloutPos = "left" | "right";
const Callout: React.FC<{
  delay: number;
  fromX: number; // anchor on the board
  fromY: number;
  toX: number; // label card position
  toY: number;
  side: CalloutPos;
  title: string;
  detail: string;
}> = ({ delay, fromX, fromY, toX, toY, side, title, detail }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const local = Math.max(0, frame - delay);

  // Line draw progress
  const lineT = clamp(local, [0, fps * 0.35], [0, 1], eOut);
  // Card fade/slide
  const cardT = clamp(local - fps * 0.2, [0, fps * 0.4], [0, 1], eOut);
  // Dot pulse on the board target
  const dotT = clamp(local, [0, fps * 0.25], [0, 1], eOut);
  const pulse = Math.sin(local / 6) * 0.5 + 0.5;
  const pulseScale = 1 + pulse * 0.5;

  // The line runs sideways first, then up or down to the label
  const midX = side === "right" ? toX - 40 : toX + 40;
  const midY = fromY;

  const seg1Len = Math.abs(midX - fromX);
  const seg2Len = Math.abs(toY - midY);
  const total = seg1Len + seg2Len;
  const drawn = total * lineT;

  // First segment endpoint
  const seg1Done = Math.min(drawn, seg1Len);
  const seg1EndX = fromX + (midX - fromX) * (seg1Done / seg1Len || 0);

  // Second segment progress
  const seg2Done = Math.max(0, drawn - seg1Len);
  const seg2EndY = midY + (toY - midY) * (seg2Done / seg2Len || 0);

  return (
    <>
      {/* Pulse dot on board */}
      <div
        style={{
          position: "absolute",
          left: fromX - 10,
          top: fromY - 10,
          width: 20,
          height: 20,
          borderRadius: "50%",
          background: C.raspberryHi,
          opacity: dotT,
          boxShadow: `0 0 ${10 + pulse * 8}px ${C.raspberry}`,
          transform: `scale(${0.7 + dotT * 0.3})`,
        }}
      />
      <div
        style={{
          position: "absolute",
          left: fromX - 22,
          top: fromY - 22,
          width: 44,
          height: 44,
          borderRadius: "50%",
          border: `2px solid ${C.raspberryHi}`,
          opacity: dotT * (1 - clamp(local, [0, fps * 0.6], [0, 0.7], eOut)),
          transform: `scale(${pulseScale})`,
        }}
      />

      {/* Connector line via SVG */}
      <svg style={{ position: "absolute", inset: 0, width: 1920, height: 1080, pointerEvents: "none" }}>
        <line x1={fromX} y1={fromY} x2={seg1EndX} y2={midY} stroke={C.callout} strokeWidth={2} strokeLinecap="round" />
        {seg2Done > 0 && (
          <line x1={midX} y1={midY} x2={midX} y2={seg2EndY} stroke={C.callout} strokeWidth={2} strokeLinecap="round" />
        )}
      </svg>

      {/* Label card */}
      <div
        style={{
          position: "absolute",
          left: side === "right" ? toX : toX - 320,
          top: toY - 36,
          width: 320,
          opacity: cardT,
          transform: `translateX(${side === "right" ? -10 + cardT * 10 : 10 - cardT * 10}px)`,
        }}
      >
        <div
          style={{
            background: "rgba(255,255,255,0.04)",
            border: "1px solid rgba(255,255,255,0.10)",
            borderRadius: 14,
            padding: "12px 16px",
            backdropFilter: "blur(14px)",
            textAlign: side === "right" ? "left" : "right",
          }}
        >
          <div
            style={{
              fontFamily: FONT,
              fontSize: 16,
              color: C.raspberryHi,
              letterSpacing: "0.28em",
              textTransform: "uppercase",
              fontWeight: 700,
              marginBottom: 4,
            }}
          >
            {title}
          </div>
          <div
            style={{
              fontFamily: FONT,
              fontSize: 25,
              color: C.text,
              fontWeight: 600,
              lineHeight: 1.25,
            }}
          >
            {detail}
          </div>
        </div>
      </div>
    </>
  );
};

// Title
const Title: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = clamp(frame, [0, fps * 0.5], [0, 1], eOut);
  const subT = clamp(frame - fps * 0.2, [0, fps * 0.5], [0, 1], eOut);
  return (
    <div
      style={{
        position: "absolute",
        top: 60,
        left: 80,
      }}
    >
      <div
        style={{
          fontFamily: FONT,
          fontSize: 13,
          color: C.raspberryHi,
          letterSpacing: "0.42em",
          textTransform: "uppercase",
          fontWeight: 700,
          opacity: subT,
          transform: `translateY(${(1 - subT) * 10}px)`,
        }}
      >
        Component Breakdown
      </div>
      <div
        style={{
          fontFamily: FONT,
          fontSize: 56,
          color: C.text,
          fontWeight: 800,
          letterSpacing: "-0.01em",
          marginTop: 6,
          opacity: t,
          transform: `translateY(${(1 - t) * 14}px)`,
        }}
      >
        Raspberry Pi 3 Model B
      </div>
    </div>
  );
};

export const PiBoard: React.FC = () => {
  const { fps } = useVideoConfig();
  const baseDelay = Math.round(fps * 0.6);
  const stagger = Math.round(fps * 0.35);

  // Each line starts at the center of a part and ends at a label left or right of the board
  const callouts = [
    {
      title: "CPU",
      detail: "Quad-core ARM Cortex-A53 @ 1.2 GHz",
      fromX: COMPONENTS.cpu.x + COMPONENTS.cpu.w / 2,
      fromY: COMPONENTS.cpu.y + COMPONENTS.cpu.h / 2,
      toX: 360,
      toY: 480,
      side: "left" as CalloutPos,
    },
    {
      title: "Memory",
      detail: "1 GB LPDDR2 SDRAM",
      fromX: COMPONENTS.ram.x + COMPONENTS.ram.w / 2,
      fromY: COMPONENTS.ram.y + COMPONENTS.ram.h / 2,
      toX: 1580,
      toY: 640,
      side: "right" as CalloutPos,
    },
    {
      title: "Wireless",
      detail: "Wi-Fi 802.11n + Bluetooth 4.1",
      fromX: COMPONENTS.wifi.x + COMPONENTS.wifi.w / 2,
      fromY: COMPONENTS.wifi.y + COMPONENTS.wifi.h / 2,
      toX: 360,
      toY: 320,
      side: "left" as CalloutPos,
    },
    {
      title: "GPIO",
      detail: "40-pin header",
      fromX: COMPONENTS.gpio.x + COMPONENTS.gpio.w / 2,
      fromY: COMPONENTS.gpio.y + COMPONENTS.gpio.h / 2,
      toX: 1580,
      toY: 200,
      side: "right" as CalloutPos,
    },
    {
      title: "I/O",
      detail: "4x USB 2.0 and 100 Mbit Ethernet",
      fromX: COMPONENTS.usb2.x + COMPONENTS.usb2.w / 2,
      fromY: COMPONENTS.usb2.y + COMPONENTS.usb2.h / 2,
      toX: 1580,
      toY: 460,
      side: "right" as CalloutPos,
    },
    {
      title: "Display",
      detail: "HDMI, microSD and 3.5 mm audio",
      fromX: COMPONENTS.hdmi.x + COMPONENTS.hdmi.w / 2,
      fromY: COMPONENTS.hdmi.y + COMPONENTS.hdmi.h / 2,
      toX: 360,
      toY: 940,
      side: "left" as CalloutPos,
    },
  ];

  return (
    <AbsoluteFill style={{ background: C.bg }}>
      <Backdrop />
      <Title />
      <Board />
      {callouts.map((c, i) => (
        <Callout key={c.title} delay={baseDelay + i * stagger} {...c} />
      ))}
    </AbsoluteFill>
  );
};
