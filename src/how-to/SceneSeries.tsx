import React from "react";
import { AbsoluteFill, Sequence, staticFile } from "remotion";
import { Audio } from "@remotion/media";
import { TransitionSeries, linearTiming } from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
import { slide } from "@remotion/transitions/slide";
import { C } from "./kit";
import narration from "./narration.json";

const FPS = 30;
const TRANSITION = 12; // frames that two scenes overlap
const LEAD = 8; // frames before the narrator starts

export type Scene = [component: React.FC, seconds: number];
export type HowToProps = { voice: boolean };
type VideoName = keyof typeof narration;

/** A scene lasts its own time, or longer if its narration needs it. narration.json has the length of each spoken line in seconds. */
const framesOf = (video: VideoName, [, seconds]: Scene, i: number) =>
  Math.max(seconds * FPS, LEAD + Math.ceil((narration[video][i] + 0.7) * FPS) + TRANSITION);

export const seriesFrames = (video: VideoName, scenes: Scene[]) =>
  scenes.reduce((sum, scene, i) => sum + framesOf(video, scene, i), 0) - TRANSITION * (scenes.length - 1);

/** Plays the scenes one after the other. Cuts fade, and every `slideEvery`th one slides. */
export const SceneSeries: React.FC<{ video: VideoName; scenes: Scene[]; slideEvery: number; voice: boolean }> = ({
  video,
  scenes,
  slideEvery,
  voice,
}) => (
  <AbsoluteFill style={{ backgroundColor: C.bg }}>
    <TransitionSeries>
      {scenes.map((scene, i) => {
        const SceneComponent = scene[0];
        return (
          <React.Fragment key={i}>
            {i > 0 && (
              <TransitionSeries.Transition
                presentation={i % slideEvery === 0 ? slide({ direction: "from-right" }) : fade()}
                timing={linearTiming({ durationInFrames: TRANSITION })}
              />
            )}
            <TransitionSeries.Sequence durationInFrames={framesOf(video, scene, i)}>
              <SceneComponent />
              {voice && (
                <Sequence from={LEAD} layout="none">
                  <Audio src={staticFile(`vo/${video}-${i}.mp3`)} />
                </Sequence>
              )}
            </TransitionSeries.Sequence>
          </React.Fragment>
        );
      })}
    </TransitionSeries>
  </AbsoluteFill>
);
