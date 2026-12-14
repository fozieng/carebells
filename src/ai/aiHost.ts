// ---------------------------------------------------------------------------
// NOT CONNECTED YET. This file is the place for the AI (language model).
//
// Today these functions return fixed texts, so the games work without AI.
// Later the team can call a backend here (never call OpenAI with a key from the browser).
//
// Ideas for later:
//   - makeHint: let the AI write a fresh hint for a question
//   - understandFreeAnswer: let the AI decide what the user meant ("the salty knot thing")
//   - makeQuestions: let the AI write new questions, saved as "pending" for an admin
// ---------------------------------------------------------------------------

// Returns a hint for a question. Today: the hint that is written in the data file.
export async function makeHint(fixedHint: string): Promise<string> {
  return fixedHint;
}

// Kind feedback after an answer. Today: fixed sentences. There is never a "wrong" message.
const RIGHT_TEXTS = ["Yes, that is right.", "Well done, that is it.", "Exactly."];
const OTHER_TEXTS = ["Good try. The answer is: {answer}.", "Close. It is: {answer}."];

export function kindFeedback(isRight: boolean, rightAnswer: string, round: number): string {
  const list = isRight ? RIGHT_TEXTS : OTHER_TEXTS;
  return list[round % list.length].replace("{answer}", rightAnswer);
}
