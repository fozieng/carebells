// The colors of the sequence game and the rounds.
export const COLORS = [
  { name: "red", className: "bg-red-600 text-white" },
  { name: "blue", className: "bg-blue-600 text-white" },
  { name: "green", className: "bg-green-600 text-white" },
  { name: "yellow", className: "bg-yellow-400 text-ink" },
];

// Each round is a list of color names. The rounds get longer.
export const ROUNDS: string[][] = [
  ["red", "blue"],
  ["green", "red", "yellow"],
  ["blue", "blue", "green", "red"],
  ["yellow", "green", "blue", "red", "green"],
];
