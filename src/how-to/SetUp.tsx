import React from "react";
import { AbsoluteFill, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { HowToProps, Scene, SceneSeries, seriesFrames } from "./SceneSeries";
import { AppButton, Backdrop, Bubble, Buddy, C, Heading, Phone, Tap, fadeUp, font } from "./kit";

const Title: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Backdrop />
      <Buddy faces={["normal", "speak"]} every={12} y={1180} size={560} start={4} />
      <div style={{ position: "absolute", top: 240, width: "100%", textAlign: "center", fontFamily: font }}>
        <div style={{ ...fadeUp(f, 4), color: C.green, fontSize: 44, fontWeight: 900, letterSpacing: 6 }}>
          SET UP YOUR HEYBUDDY
        </div>
        <div style={{ ...fadeUp(f, 10), color: C.ink, fontSize: 104, fontWeight: 900, marginTop: 20 }}>
          In about a minute.
        </div>
      </div>
    </AbsoluteFill>
  );
};

const PlugIn: React.FC = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const plug = spring({ frame: f - 10, fps, config: { damping: 16 } });
  const on = f > 40;
  return (
    <AbsoluteFill>
      <Backdrop />
      <Heading step="STEP 1" title={"Plug HeyBuddy in."} sub="USB-C power. The screen wakes up." />
      {/* cable */}
      <div
        style={{
          position: "absolute",
          left: 525,
          top: 1500 + (1 - plug) * 300,
          width: 30,
          height: 500,
          borderRadius: 15,
          background: "#3A4256",
        }}
      />
      <div
        style={{
          position: "absolute",
          left: 505,
          top: 1470 + (1 - plug) * 300,
          width: 70,
          height: 70,
          borderRadius: 16,
          background: "#596178",
        }}
      />
      {on ? (
        <Buddy faces={["normal", "speak2", "normal"]} every={16} y={1150} size={520} start={40} />
      ) : (
        <div
          style={{
            position: "absolute",
            left: 540 - 286,
            top: 1150 - 286,
            width: 572,
            height: 572,
            borderRadius: "50%",
            background: "#1B2130",
            boxShadow: "inset 0 0 0 4px #2A3142",
          }}
        >
          <div style={{ position: "absolute", inset: 26, borderRadius: "50%", background: "#000" }} />
        </div>
      )}
    </AbsoluteFill>
  );
};

const Mode: React.FC = () => {
  const f = useCurrentFrame();
  const pick = f > 50;
  return (
    <AbsoluteFill>
      <Backdrop />
      <Heading
        step="STEP 2"
        title={"Choose\n“Online + phone.”"}
        sub="On the round screen. That's the mode that talks with your iPhone."
      />
      <div style={{ position: "absolute", top: 1000, left: 140, right: 140, fontFamily: font }}>
        {["Offline", "Online + phone"].map((m, i) => {
          const active = pick ? i === 1 : i === 0;
          return (
            <div
              key={m}
              style={{
                ...fadeUp(f, 14 + i * 6),
                marginBottom: 30,
                padding: "40px 46px",
                borderRadius: 40,
                background: active ? C.green : C.card,
                color: active ? "white" : C.muted,
                fontSize: 58,
                fontWeight: 900,
                border: active ? "none" : "3px solid #2A3142",
                display: "flex",
                justifyContent: "space-between",
              }}
            >
              <span>{m}</span>
              <span>{active ? "✓" : ""}</span>
            </div>
          );
        })}
      </div>
      <div style={{ position: "absolute", left: 640, top: 1240 }}>
        <Tap at={46} x={0} y={0} />
      </div>
    </AbsoluteFill>
  );
};

const FindIt: React.FC = () => (
  <AbsoluteFill>
    <Backdrop />
    <Heading step="STEP 3" title={"Open the app.\nFind my HeyBuddy."} />
    <Phone start={4} y={660} scale={0.92}>
      <div style={{ color: C.ink, fontSize: 30, fontWeight: 900 }}>HeyBuddy</div>
      <div style={{ color: C.ink, fontSize: 56, fontWeight: 900, marginTop: 70, lineHeight: 1.1 }}>
        Let's connect your HeyBuddy.
      </div>
      <div style={{ color: C.muted, fontSize: 28, fontWeight: 700, marginTop: 20 }}>
        No cables to your phone. Just Bluetooth.
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, bottom: 40 }}>
        <AppButton label="Find my HeyBuddy" pulse />
      </div>
      <Tap at={60} x={266} y={890} />
    </Phone>
  </AbsoluteFill>
);

const Code: React.FC = () => {
  const f = useCurrentFrame();
  const code = "482 913";
  const typed = Math.min(6, Math.max(0, Math.floor((f - 40) / 8)));
  const digits = code.replace(" ", "");
  return (
    <AbsoluteFill>
      <Backdrop />
      <Heading step="STEP 4" title={"Enter the code\nfrom the screen."} />
      <div style={{ position: "absolute", top: 640, left: 80, display: "flex", alignItems: "center", gap: 40 }}>
        <div
          style={{
            width: 380,
            height: 380,
            borderRadius: "50%",
            background: "#1B2130",
            boxShadow: "inset 0 0 0 4px #2A3142",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <div
            style={{
              width: 330,
              height: 330,
              borderRadius: "50%",
              background: "#0B1A12",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: C.green,
              fontFamily: font,
              fontSize: 60,
              fontWeight: 900,
              letterSpacing: 4,
            }}
          >
            {code}
          </div>
        </div>
        <div style={{ color: C.muted, fontFamily: font, fontSize: 42, fontWeight: 800, width: 460 }}>
          Your iPhone asks to pair. Type these six digits.
        </div>
      </div>
      <div
        style={{
          position: "absolute",
          top: 1180,
          left: 120,
          right: 120,
          display: "flex",
          gap: 20,
          justifyContent: "center",
        }}
      >
        {digits.split("").map((d, i) => (
          <div
            key={i}
            style={{
              width: 120,
              height: 150,
              borderRadius: 24,
              background: C.card,
              border: `4px solid ${i < typed ? C.green : "#2A3142"}`,
              color: C.ink,
              fontFamily: font,
              fontSize: 80,
              fontWeight: 900,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            {i < typed ? d : ""}
          </div>
        ))}
      </div>
      <div
        style={{
          ...fadeUp(f, 96),
          position: "absolute",
          top: 1460,
          width: "100%",
          textAlign: "center",
          color: C.green,
          fontFamily: font,
          fontSize: 64,
          fontWeight: 900,
        }}
      >
        ✓ CONNECTED
      </div>
    </AbsoluteFill>
  );
};

const HandsFree: React.FC = () => (
  <AbsoluteFill>
    <Backdrop />
    <Heading
      step="STEP 5"
      title={"Say “Hey buddy.”"}
      sub="Keep the app open the first time. Replies play on your iPhone or car speakers."
    />
    <Bubble me text="Hey buddy, tell me a joke." start={20} top={860} />
    <Buddy
      faces={["listen", "listen", "think", "speak", "speak2", "speak"]}
      every={12}
      y={1450}
      size={480}
      start={10}
      ring
    />
  </AbsoluteFill>
);

const Help: React.FC = () => {
  const f = useCurrentFrame();
  const steps = [
    "Tap Cancel and try again",
    "iPhone Settings → Bluetooth → ⓘ → Forget This Device",
    "Unplug HeyBuddy, plug it back in",
    "Find my HeyBuddy again",
  ];
  return (
    <AbsoluteFill>
      <Backdrop />
      <Heading step="TIP" title={"Stuck on\n“Connecting…”?"} sub="Settings → Connection help has every step." />
      <div style={{ position: "absolute", top: 1000, left: 80, right: 80, fontFamily: font }}>
        {steps.map((s, i) => (
          <div
            key={s}
            style={{ ...fadeUp(f, 20 + i * 10), display: "flex", gap: 28, alignItems: "center", marginBottom: 34 }}
          >
            <div
              style={{
                minWidth: 84,
                height: 84,
                borderRadius: 42,
                background: `${C.teal}33`,
                color: C.teal,
                fontSize: 44,
                fontWeight: 900,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              {i + 1}
            </div>
            <div style={{ color: C.ink, fontSize: 44, fontWeight: 800, lineHeight: 1.2 }}>{s}</div>
          </div>
        ))}
      </div>
    </AbsoluteFill>
  );
};

const Outro: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Backdrop />
      <Buddy faces={["dance1", "dance2"]} every={9} y={760} size={540} start={0} />
      <div style={{ position: "absolute", top: 1170, width: "100%", textAlign: "center", fontFamily: font }}>
        <div style={{ ...fadeUp(f, 4), color: C.ink, fontSize: 96, fontWeight: 900 }}>You're all set.</div>
        <div style={{ ...fadeUp(f, 14), color: C.muted, fontSize: 48, fontWeight: 700, marginTop: 36 }}>
          Say “Hey buddy” and go.
        </div>
      </div>
    </AbsoluteFill>
  );
};

const scenes: Scene[] = [
  [Title, 3.5],
  [PlugIn, 4.5],
  [Mode, 5],
  [FindIt, 4.5],
  [Code, 5.5],
  [HandsFree, 5],
  [Help, 6],
  [Outro, 4],
];

export const setUpFrames = seriesFrames("set-up", scenes);

export const SetUp: React.FC<HowToProps> = ({ voice }) => (
  <SceneSeries video="set-up" scenes={scenes} slideEvery={2} voice={voice} />
);
