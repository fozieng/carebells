// Turn the words we heard into one of the things the user is allowed to say.

export type VoiceChoice = {
  value: string;   // what the game gets back, for example "answer-1" or "hint"
  words: string[]; // what the user may say for it, for example ["b", "second", "a croissant"]
};

// Make a text easy to compare: small letters, no dots or commas.
export function clean(text: string) {
  return text.toLowerCase().replace(/[^a-z0-9äöüß ]/g, " ").replace(/\s+/g, " ").trim();
}

// Is "phrase" inside "heard" as whole words? ("a" is in "answer a", but not in "banana")
function containsPhrase(heard: string, phrase: string) {
  return (" " + heard + " ").includes(" " + phrase + " ");
}

// Find the best choice. If several fit, the longest phrase wins.
// Example: the user says "a croissant". Both "a" and "a croissant" fit, and "a croissant" wins.
export function findChoice(heardText: string, choices: VoiceChoice[]): string | null {
  const heard = clean(heardText);
  let best: string | null = null;
  let bestLength = 0;
  for (const choice of choices) {
    for (const word of choice.words) {
      const phrase = clean(word);
      if (phrase && containsPhrase(heard, phrase) && phrase.length > bestLength) {
        best = choice.value;
        bestLength = phrase.length;
      }
    }
  }
  return best;
}

// The words for answer number 0, 1, 2 (A, B, C).
const LETTER_WORDS = [
  ["a", "answer a", "letter a", "first", "the first", "one", "number one"],
  ["b", "be", "bee", "answer b", "letter b", "second", "the second", "two", "number two"],
  ["c", "see", "sea", "answer c", "letter c", "third", "the third", "three", "number three"],
];

// Build the choices for three answers: the user can say the letter or the answer itself.
export function answerChoices(answers: string[]): VoiceChoice[] {
  return answers.map((answer, index) => ({
    value: "answer-" + index,
    words: [...LETTER_WORDS[index], answer],
  }));
}
