// Every cut and pop sits on a 140 BPM grid, so any music at that tempo lines up. Times are in frames at 30 fps.
export const DURATION = 300;
export const BEAT = 0.42875 * 30;
export const FIRST_BAR = 51.03;

/** The frame of beat k. Bars start on k = 0, 4, 8, 12 and 16. */
export const beat = (k: number) => FIRST_BAR + BEAT * k;

// The letters of the first title snap in on these frames
export const BURST = [2, 3.8, 4.7, 7.8, 9.2, 10.8, 12.6, 14.4];

// The last card types one letter per step, starting on the beat after it lands
export const TYPE_FROM = beat(13);
export const TYPE_STEP = 2.9;
