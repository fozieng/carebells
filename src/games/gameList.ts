import type { ComponentType } from "react";
import BakeryQuiz from "./bakery-quiz/BakeryQuiz";
import SoundQuiz from "./sound-quiz/SoundQuiz";
import PriceQuiz from "./price-quiz/PriceQuiz";
import ProverbQuiz from "./proverb-quiz/ProverbQuiz";
import ProfessionGame from "./profession/ProfessionGame";
import SequenceGame from "./sequence/SequenceGame";

// The list of all games. To add a game: build its folder, then add one entry here.
export type GameInfo = {
  id: string;
  name: string;
  text: string;       // one short line for the card
  sayWords: string[]; // what the user can say in the hub to start it
  component: ComponentType<{ onExit: () => void }>;
};

export const GAMES: GameInfo[] = [
  { id: "bakery", name: "Bakery quiz", text: "Bread, rolls and cakes from the bakery counter.", sayWords: ["bakery quiz", "bakery"], component: BakeryQuiz },
  { id: "sounds", name: "What is that sound?", text: "Listen first. Then say what you heard.", sayWords: ["what is that sound", "sound", "sounds"], component: SoundQuiz },
  { id: "prices", name: "Guess the price", text: "What did it cost back then, and what does it cost now?", sayWords: ["guess the price", "price", "prices"], component: PriceQuiz },
  { id: "proverbs", name: "Finish the proverb", text: "Spielo starts a saying and you end it.", sayWords: ["finish the proverb", "proverb", "proverbs"], component: ProverbQuiz },
  { id: "profession", name: "What's my profession?", text: "Listen to the clues and guess the job.", sayWords: ["what's my profession", "what s my profession", "profession", "job"], component: ProfessionGame },
  { id: "sequence", name: "Sequence game", text: "Repeat the colors in the same order.", sayWords: ["sequence game", "sequence", "colors"], component: SequenceGame },
];

// Optional idea from the professor. Later this can be the most played game.
export const GAME_OF_THE_WEEK = "bakery";
