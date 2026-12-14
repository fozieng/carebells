import type { ChoiceQuestion } from "../../shared/ChoiceGame";

// To add a question: copy one block and change the texts. "right" is 0 for A, 1 for B, 2 for C.
export const QUESTIONS: ChoiceQuestion[] = [
  {
    text: "Which pastry is twisted into a knot and sprinkled with coarse salt?",
    answers: ["A pretzel", "A croissant", "A doughnut"],
    right: 0,
    hint: "In German it is called Brezel.",
  },
  {
    text: "What makes bread dough rise?",
    answers: ["Salt", "Yeast", "Poppy seeds"],
    right: 1,
    hint: "The dough needs time and a warm place for it to work.",
  },
  {
    text: "Which cake is made with cherries, cream and chocolate?",
    answers: ["Apple strudel", "Cheesecake", "Black Forest cake"],
    right: 2,
    hint: "It is named after a forest in the south west of Germany.",
  },
  {
    text: "Which grain is used for a classic dark German bread?",
    answers: ["Rye", "Rice", "Corn"],
    right: 0,
    hint: "The word is short and starts with R, but it is not rice.",
  },
];
