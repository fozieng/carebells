// Each round is one profession with four clues. The first clue is the hardest.
export type ProfessionRound = {
  clues: string[];
  options: string[]; // always three
  right: number;
};

export const ROUNDS: ProfessionRound[] = [
  {
    clues: ["I get up very early.", "My work place is warm.", "I work with flour.", "People buy bread from me."],
    options: ["A baker", "A postman", "A teacher"],
    right: 0,
  },
  {
    clues: ["I walk or cycle a lot.", "I know every street.", "I carry a big bag.", "I bring letters to your door."],
    options: ["A farmer", "A postman", "A doctor"],
    right: 1,
  },
  {
    clues: ["I work outside in every weather.", "I get up with the sun.", "I have a tractor.", "I look after cows and fields."],
    options: ["A tailor", "A pilot", "A farmer"],
    right: 2,
  },
];
