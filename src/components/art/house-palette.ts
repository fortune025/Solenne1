/** Placeholder artwork colours for the four times of day. */
export const stageNames = ["dawn", "midday", "dusk", "night"] as const;
export type Stage = (typeof stageNames)[number];

/** Each row lists the value at dawn, midday, dusk and night. */
export const palette = {
  "--sky-top": ["#8fa3b5", "#6f9dbd", "#40506d", "#07111d"],
  "--sky-low": ["#ecc9a3", "#d5e2e6", "#e2935c", "#1b3049"],
  "--hill": ["#7d8880", "#84977f", "#4b4d53", "#0d1b29"],
  "--ground": ["#b3a48e", "#cbbfa8", "#80695a", "#121f2c"],
  "--wall": ["#dccbb5", "#f3ecdf", "#c9a488", "#33414f"],
  "--shade": ["#b7a592", "#d8cebd", "#94776a", "#222f3c"],
  "--roof": ["#4a4b4d", "#54575a", "#33323a", "#101a25"],
  "--panel": ["#2f4660", "#1d4468", "#26334d", "#0c1b2c"],
  "--panel-line": ["#93a3b1", "#8fb4d0", "#a37f73", "#22394f"],
  "--glass": ["#75858f", "#8fa9b6", "#eab268", "#f6c677"],
  "--leaf": ["#4c5e4d", "#4f7350", "#2e3d38", "#0b1a1f"],
  "--sun": ["#fbe3bd", "#fffdf2", "#ffc078", "#ffc078"],
  "--sun-x": ["260px", "560px", "1440px", "1560px"],
  "--sun-y": ["520px", "120px", "560px", "900px"],
  "--stars": ["0", "0", "0", "0.8"],
} satisfies Record<string, [string, string, string, string]>;

export function stageStyle(stage: Stage): React.CSSProperties {
  const index = stageNames.indexOf(stage);
  return Object.fromEntries(
    Object.entries(palette).map(([key, values]) => [key, values[index]]),
  ) as React.CSSProperties;
}
