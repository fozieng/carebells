import type { ChoiceQuestion } from "../../shared/ChoiceGame";

// NOTE: these prices are rough examples. Someone on the team must check them before real use.
export const QUESTIONS: ChoiceQuestion[] = [
  {
    text: "Around 1970, what did one bread roll cost at the bakery?",
    answers: ["About 10 Pfennig", "About 1 Mark", "About 5 Mark"],
    right: 0,
    hint: "You could buy a whole bag for one Mark.",
  },
  {
    text: "Around 1975, what did one scoop of ice cream cost?",
    answers: ["About 3 Mark", "About 30 Pfennig", "About 10 Mark"],
    right: 1,
    hint: "Children paid for it with small coins.",
  },
  {
    text: "What does a litre of milk cost in the shop today?",
    answers: ["About 5 euros", "About 10 euros", "About 1 euro"],
    right: 2,
    hint: "One coin is usually enough.",
  },
];
