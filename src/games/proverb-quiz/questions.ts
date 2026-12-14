import type { ChoiceQuestion } from "../../shared/ChoiceGame";

// The host says the start of a proverb. The user picks the end.
// Later: write a German list with German proverbs (do not translate these word by word).
export const QUESTIONS: ChoiceQuestion[] = [
  {
    text: "Finish the proverb: The early bird ...",
    answers: ["catches the worm", "sings the best", "flies away"],
    right: 0,
    hint: "It is about breakfast for the bird.",
  },
  {
    text: "Finish the proverb: An apple a day ...",
    answers: ["makes a good cake", "keeps the doctor away", "falls from the tree"],
    right: 1,
    hint: "It is about staying healthy.",
  },
  {
    text: "Finish the proverb: All that glitters ...",
    answers: ["is very expensive", "shines at night", "is not gold"],
    right: 2,
    hint: "It names a yellow metal.",
  },
  {
    text: "Finish the proverb: Better late ...",
    answers: ["than never", "than early", "than tired"],
    right: 0,
    hint: "The last word is the opposite of always.",
  },
];
