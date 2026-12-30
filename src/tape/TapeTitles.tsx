import React from "react";
import { AbsoluteFill, Img, staticFile, useCurrentFrame } from "remotion";
import { GlitchText } from "./GlitchText";
import { BEAT, BURST, DURATION, FIRST_BAR, TYPE_FROM, TYPE_STEP, beat } from "./beat";
import { CUTS, ChannelFilters, Split, Tape, Tear, glitchAt } from "./effects";
import { K, PIXEL, clamp01, useLayout } from "./shared";

// A title card: the big title lands on the bar, the caption on the next beat. w = lines when wide, v = lines when vertical
type Card = {
  from: number;
  to: number;
  w: string[];
  v: string[];
  sub: string;
  color: string;
  seed: number;
  reveal?: number[];
};
const CARDS: Card[] = [
  {
    from: 0,
    to: beat(0),
    w: ["MEET BUDDY"],
    v: ["MEET", "BUDDY"],
    sub: "THE DASHBOARD BUDDY THAT TALKS BACK",
    color: K.white,
    seed: 1,
    reveal: BURST,
  },
  {
    from: beat(0),
    to: beat(4),
    w: ["YOUR CAR DJ"],
    v: ["YOUR", "CAR DJ"],
    sub: "DANCES TO EVERY SONG",
    color: K.white,
    seed: 2,
  },
  {
    from: beat(4),
    to: beat(8),
    w: ["HE REACTS"],
    v: ["HE", "REACTS"],
    sub: "BRAKES - TURNS - BEATS",
    color: K.white,
    seed: 3,
  },
  {
    from: beat(8),
    to: beat(12),
    w: ["PLUG IT IN"],
    v: ["PLUG", "IT IN"],
    sub: "USB-C AND BLUETOOTH",
    color: K.red,
    seed: 4,
  },
];

const fit = (lines: string[], maxPx: number, avail: number) =>
  Math.min(maxPx, avail / (Math.max(...lines.map((l) => l.length)) * 1.04));

const TitleCard: React.FC<{ card: Card }> = ({ card }) => {
  const { W, H, V } = useLayout();
  const lines = V ? card.v : card.w;
  const size = fit(lines, V ? 150 : 160, (V ? 0.9 : 0.88) * W);
  const subSize = V ? 30 : 40;
  const subAt = card.reveal ? beat(-2) : card.from + BEAT;
  const until = card.to - 2;
  return (
    <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", paddingBottom: V ? 0.12 * H : 0.04 * H }}>
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: (V ? 0.035 : 0.05) * H }}>
        <GlitchText
          lines={lines}
          at={card.reveal ? card.reveal[0] : card.from}
          until={until}
          size={size}
          color={card.color}
          seed={card.seed}
          reveal={card.reveal}
        />
        <GlitchText
          lines={[card.sub]}
          at={subAt}
          until={until}
          size={subSize}
          color={K.white}
          seed={card.seed + 40}
          spread={6}
          smear={0.8}
          spacing={0.06}
        />
      </div>
    </AbsoluteFill>
  );
};

// Last card: pink screen, the wake words type in letter by letter, then the answer slams in on the bar
const WORDS = "HEY BUDDY";
const LastCard: React.FC = () => {
  const f = useCurrentFrame();
  const { W, H, m, V } = useLayout();
  const wordSize = fit([WORDS], V ? 104 : 150, (V ? 0.8 : 0.7) * W);
  const typed = Math.max(0, Math.min(WORDS.length, Math.floor((f - TYPE_FROM) / TYPE_STEP) + 1));
  const boxIn = clamp01((f - beat(13) + 3) / 4);
  const cursorOn = Math.floor(f / 6) % 2 === 0;
  const slam = f >= beat(16) ? clamp01((f - beat(16)) / 5) : 0;
  return (
    <AbsoluteFill style={{ background: K.pink, alignItems: "center", justifyContent: "center" }}>
      <AbsoluteFill
        style={{
          background:
            "repeating-linear-gradient(0deg, rgba(0,0,0,0.10) 0px, rgba(0,0,0,0.10) 3px, transparent 3px, transparent 7px)",
        }}
      />
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: (V ? 0.035 : 0.045) * H,
          paddingBottom: V ? 0.1 * H : 0,
        }}
      >
        <GlitchText
          lines={["JUST SAY"]}
          at={beat(12)}
          until={DURATION + 10}
          size={fit(["JUST SAY"], V ? 84 : 112, 0.86 * W)}
          color={K.cyan}
          seed={9}
        />
        <div
          style={{
            fontFamily: PIXEL,
            fontSize: wordSize,
            lineHeight: 1,
            color: K.white,
            background: "#1A0B33",
            padding: "0.35em 0.45em",
            border: `${0.006 * m}px dashed ${K.cyan}`,
            boxShadow: `0.12em 0.12em 0 #12061f`,
            letterSpacing: "0.04em",
            whiteSpace: "pre",
            opacity: boxIn,
            transform: `scale(${0.9 + 0.1 * boxIn})`,
          }}
        >
          {WORDS.split("").map((ch, i) => {
            const t = f - (TYPE_FROM + i * TYPE_STEP);
            const on = i < typed;
            return (
              <span
                key={i}
                style={{
                  display: "inline-block",
                  visibility: on ? "visible" : "hidden",
                  color: on && t < 3 ? K.lime : K.white,
                  transform: `translateY(${on && t < 3 ? -0.12 : 0}em)`,
                  textShadow: on && t < 4 ? `-0.08em 0 rgba(255,40,90,0.9), 0.08em 0 rgba(40,220,255,0.9)` : "none",
                }}
              >
                {ch}
              </span>
            );
          })}
          <span
            style={{
              display: "inline-block",
              width: "0.6em",
              visibility: typed < WORDS.length || cursorOn ? "visible" : "hidden",
              color: K.cyan,
            }}
          >
            _
          </span>
        </div>
        <div
          style={{
            fontFamily: PIXEL,
            fontSize: (V ? 0.1 : 0.15) * m,
            lineHeight: 1,
            color: K.lime,
            textShadow: `0.08em 0.08em 0 #1A0B33, -0.04em 0 rgba(255,40,90,0.8), 0.04em 0 rgba(40,220,255,0.8)`,
            opacity: f >= beat(16) ? 1 : 0,
            transform: `scale(${1.8 - 0.8 * Math.min(1, slam * 1.15)}) rotate(-2deg)`,
          }}
        >
          HELLO!
        </div>
        <GlitchText
          lines={["NO BUTTONS NEEDED"]}
          at={beat(17)}
          until={DURATION + 10}
          size={V ? 34 : 36}
          color={K.white}
          seed={21}
          spread={5}
          smear={0.7}
          spacing={0.05}
        />
      </div>
    </AbsoluteFill>
  );
};

// The pixel face, hopping on every beat
const PixelFace: React.FC = () => {
  const f = useCurrentFrame();
  const { W, H, m, V } = useLayout();
  const appear = beat(-1);
  if (f < appear) {
    return null;
  }
  const pop = clamp01((f - appear) / 5);
  const last = Math.floor((f - FIRST_BAR) / BEAT);
  const sinceBeat = f - beat(last);
  const hop = f >= FIRST_BAR && sinceBeat >= 0 && sinceBeat < BEAT ? Math.sin(clamp01(sinceBeat / 8) * Math.PI) : 0;
  const size = (V ? 0.3 : 0.2) * m;
  const x = V ? 0.5 * W : 0.87 * W;
  const y = V ? 0.85 * H : 0.8 * H;
  return (
    <Img
      src={staticFile("faces/pixel.png")}
      style={{
        position: "absolute",
        left: x - size / 2,
        top: y - size / 2 - hop * 0.05 * m,
        width: size,
        imageRendering: "pixelated",
        transform: `scale(${pop * (1 + 0.06 * hop)}, ${pop * (1 - 0.05 * hop)})`,
        transformOrigin: "50% 100%",
        filter: "drop-shadow(0.4em 0.4em 0 rgba(0,0,0,0.5))",
      }}
    />
  );
};

// The PLAY sign and the counter of a video recorder
const Counter: React.FC = () => {
  const f = useCurrentFrame();
  const { W, H, m, V } = useLayout();
  const secs = Math.floor(f / 30);
  const ff = (f % 30 < 10 ? "0" : "") + (f % 30);
  return (
    <>
      <div
        style={{
          position: "absolute",
          right: (V ? 0.07 : 0.06) * W,
          top: (V ? 0.05 : 0.08) * H,
          fontFamily: PIXEL,
          color: K.green,
          fontSize: 0.03 * m,
          textAlign: "right",
          lineHeight: 1.6,
          textShadow: "0 0 0.3em rgba(57,255,106,0.6)",
        }}
      >
        <div>PLAY ▶</div>
        <div style={{ fontSize: "0.7em", color: "#E8FFE8" }}>
          00:0{secs}:{ff}
        </div>
      </div>
    </>
  );
};

const Stage: React.FC = () => {
  const f = useCurrentFrame();
  const card = CARDS.filter((c) => f >= c.from && f < c.to).pop();
  const hit = CUTS.reduce((p, c) => (f >= c && f - c < 8 ? Math.max(p, 1 - (f - c) / 8) : p), 0);
  return (
    <AbsoluteFill style={{ background: K.bg, transform: `scale(${1 + 0.03 * hit})` }}>
      {card && <TitleCard key={card.seed} card={card} />}
      {f >= beat(12) && <LastCard />}
      <PixelFace />
      <Counter />
    </AbsoluteFill>
  );
};

export const TapeTitles: React.FC = () => {
  const f = useCurrentFrame();
  const g = glitchAt(f);
  return (
    <AbsoluteFill style={{ background: K.bg }}>
      <ChannelFilters />
      <Tear amount={g.tear}>
        <Split amount={g.rgb}>
          <Stage />
        </Split>
      </Tear>
      <Tape />
    </AbsoluteFill>
  );
};
