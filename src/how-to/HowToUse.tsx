import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { HowToProps, Scene, SceneSeries, seriesFrames } from "./SceneSeries";
import { Backdrop, Bubble, Buddy, C, Chips, Heading, fadeUp, font } from "./kit";

const Intro: React.FC = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const word = spring({ frame: f - 6, fps, config: { damping: 12 } });
  return (
    <AbsoluteFill>
      <Backdrop />
      <div style={{ position: "absolute", top: 230, width: "100%", textAlign: "center", fontFamily: font }}>
        <div style={{ transform: `scale(${word})`, color: C.ink, fontSize: 170, fontWeight: 900, letterSpacing: -4 }}>
          HeyBuddy
        </div>
        <div style={{ ...fadeUp(f, 16), color: C.muted, fontSize: 52, fontWeight: 700, marginTop: 10 }}>
          your tiny dashboard buddy
        </div>
      </div>
      <Buddy faces={["normal", "speak", "normal", "speak2"]} every={14} start={10} y={1150} size={620} />
      <div
        style={{
          ...fadeUp(f, 40),
          position: "absolute",
          bottom: 170,
          width: "100%",
          textAlign: "center",
          color: C.green,
          fontFamily: font,
          fontSize: 46,
          fontWeight: 900,
          letterSpacing: 6,
        }}
      >
        HOW TO USE HEYBUDDY
      </div>
    </AbsoluteFill>
  );
};

const SayIt: React.FC = () => (
  <AbsoluteFill>
    <Backdrop />
    <Heading step="STEP 1" title={"Just say\n“Hey buddy.”"} sub="No buttons. He chimes, then you ask anything." />
    <Bubble me text="Hey buddy…" start={22} top={760} />
    <Buddy faces={["listen"]} start={30} ring y={1330} size={540} />
  </AbsoluteFill>
);

const AskAnything: React.FC = () => (
  <AbsoluteFill>
    <Backdrop />
    <Heading step="ASK ANYTHING" title={"Weather, scores,\nrandom questions."} />
    <Bubble me text="What's the weather?" start={8} top={640} />
    <Bubble text="53 and clear tonight. Grab a sweater." start={38} top={800} />
    <Bubble me text="Did my team win?" start={86} top={1010} />
    <Bubble text="They did! 23 to 17." start={112} top={1170} />
    <Buddy faces={["think", "speak", "speak2", "speak"]} every={12} size={300} x={540} y={1600} start={4} />
  </AbsoluteFill>
);

const TalkOver: React.FC = () => {
  const f = useCurrentFrame();
  const cut = 70;
  return (
    <AbsoluteFill>
      <Backdrop />
      <Heading step="NEW" title={"Talk over him\nanytime."} sub="Say “Hey buddy” mid-answer. He stops and listens." />
      <Bubble
        text={f < cut ? "So the reason the sky is blue is that sunlight scatters off…" : "So the reason the sky is…"}
        start={6}
        top={830}
        cps={40}
      />
      <Bubble me text="Hey buddy, what time is it?" start={cut} top={1080} />
      <Buddy
        faces={f < cut ? ["speak", "speak2"] : ["listen"]}
        every={8}
        ring={f >= cut}
        size={380}
        y={1560}
        start={0}
        ringColor={C.teal}
      />
    </AbsoluteFill>
  );
};

const Stories: React.FC = () => (
  <AbsoluteFill>
    <Backdrop />
    <Heading step="STORIES" title={"Scary, funny\nand kids stories."} sub="Control them with your voice." />
    <Buddy faces={["spooky2", "spooky3"]} every={20} y={1110} size={500} start={6} />
    <Chips items={["“pause”", "“play”", "“next”", "“start over”", "“stop”"]} start={34} top={1480} color={C.violet} />
  </AbsoluteFill>
);

const Games: React.FC = () => (
  <AbsoluteFill>
    <Backdrop />
    <Heading step="PLAY & TALK" title={"Games and real\nconversations."} />
    <Bubble me text="Hey buddy, let's play a murder mystery." start={10} top={640} />
    <Bubble text="You're the detective. Who do you question first?" start={44} top={860} />
    <Bubble me text="Hey buddy, let's have a conversation." start={96} top={1110} />
    <Bubble text="I'm all ears. No Hey buddy needed." start={124} top={1300} />
  </AbsoluteFill>
);

const Music: React.FC = () => (
  <AbsoluteFill>
    <Backdrop />
    <Heading step="MUSIC" title={"Play a song.\nHe dances."} sub="Ask him what song it is." />
    <Buddy faces={["dance1", "dance2"]} every={10} y={1250} size={560} start={4} />
  </AbsoluteFill>
);

const MakeItYours: React.FC = () => {
  const f = useCurrentFrame();
  const names = ["Funny", "Chill", "Brainy", "Dramatic", "Spooky"];
  const i = Math.floor(f / 22) % names.length;
  return (
    <AbsoluteFill>
      <Backdrop />
      <Heading step="MAKE IT YOURS" title={"Nine personalities.\nA Kids version."} />
      <Buddy faces={["speak2", "normal", "think", "speak", "spooky3"]} every={22} y={1300} size={460} start={6} />
      <div
        style={{
          position: "absolute",
          top: 1600,
          width: "100%",
          textAlign: "center",
          fontFamily: font,
          color: C.green,
          fontSize: 64,
          fontWeight: 900,
          opacity: interpolate(f % 22, [0, 5], [0.2, 1], { extrapolateRight: "clamp" }),
        }}
      >
        {names[i]}
      </div>
      <Bubble me text="Hey buddy, switch to chill." start={70} top={1730} />
    </AbsoluteFill>
  );
};

const Remembers: React.FC = () => (
  <AbsoluteFill>
    <Backdrop />
    <Heading step="HE REMEMBERS" title={"Tell him once."} sub="He keeps doing it." />
    <Bubble me text="Hey buddy, can you explain things better?" start={10} top={700} />
    <Bubble text="Got it. From now on, more detail and an example." start={52} top={950} />
    <Bubble me text="Hey buddy, turn on kids mode." start={108} top={1220} />
    <Bubble text="Kids mode is on. Want a story?" start={134} top={1410} />
  </AbsoluteFill>
);

const Outro: React.FC = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame: f - 4, fps, config: { damping: 11 } });
  return (
    <AbsoluteFill>
      <Backdrop />
      <Buddy faces={["normal", "speak", "speak2", "normal"]} every={10} y={760} size={560} start={0} />
      <div style={{ position: "absolute", top: 1180, width: "100%", textAlign: "center", fontFamily: font }}>
        <div style={{ transform: `scale(${s})`, color: C.ink, fontSize: 104, fontWeight: 900 }}>Say hey, buddy.</div>
        <div style={{ ...fadeUp(f, 18), color: C.muted, fontSize: 48, fontWeight: 700, marginTop: 40 }}>
          Your tiny dashboard buddy
        </div>
      </div>
    </AbsoluteFill>
  );
};

const scenes: Scene[] = [
  [Intro, 4],
  [SayIt, 4.5],
  [AskAnything, 6.5],
  [TalkOver, 5],
  [Stories, 5],
  [Games, 6.5],
  [Music, 4.5],
  [MakeItYours, 5.5],
  [Remembers, 6],
  [Outro, 4],
];

export const howToUseFrames = seriesFrames("how-to-use", scenes);

export const HowToUse: React.FC<HowToProps> = ({ voice }) => (
  <SceneSeries video="how-to-use" scenes={scenes} slideEvery={3} voice={voice} />
);
