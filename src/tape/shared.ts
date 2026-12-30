import { useVideoConfig } from "remotion";
import { loadFont } from "@remotion/google-fonts/PressStart2P";

export const { fontFamily: PIXEL } = loadFont("normal", { weights: ["400"], subsets: ["latin"] });

export const K = {
  bg: "#050507",
  white: "#FFFFFF",
  red: "#FF3B4E",
  pink: "#FF2E88",
  cyan: "#3DF0FF",
  lime: "#B6FF3B",
  green: "#39FF6A",
};

/** The same "random" number for the same input, so every render of a frame looks the same. */
export const rnd = (n: number) => {
  const x = Math.sin(n * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
};

export const clamp01 = (v: number) => Math.max(0, Math.min(1, v));

/** W and H of the video, m = the short side, V = taller than wide. Sizes are parts of these, so one component fits both formats. */
export const useLayout = () => {
  const { width: W, height: H } = useVideoConfig();
  return { W, H, m: Math.min(W, H), V: H > W };
};
