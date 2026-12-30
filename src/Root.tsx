import React from "react";
import { Composition } from "remotion";
import { PiBoard } from "./board/PiBoard";
import { HowToUse, howToUseFrames } from "./how-to/HowToUse";
import { SetUp, setUpFrames } from "./how-to/SetUp";
import { TapeTitles } from "./tape/TapeTitles";
import { DURATION } from "./tape/beat";

const tall = { fps: 30, width: 1080, height: 1920 };
const wide = { fps: 30, width: 1920, height: 1080 };
// Set voice to true after you add your own voice files, see the README
const howToProps = { voice: false };

export const RemotionRoot: React.FC = () => (
  <>
    <Composition
      id="HowToUse"
      component={HowToUse}
      durationInFrames={howToUseFrames}
      defaultProps={howToProps}
      {...tall}
    />
    <Composition id="SetUp" component={SetUp} durationInFrames={setUpFrames} defaultProps={howToProps} {...tall} />
    <Composition id="TapeTitles-Wide" component={TapeTitles} durationInFrames={DURATION} {...wide} />
    <Composition id="TapeTitles-Tall" component={TapeTitles} durationInFrames={DURATION} {...tall} />
    <Composition id="PiBoard" component={PiBoard} durationInFrames={150} {...wide} />
  </>
);
