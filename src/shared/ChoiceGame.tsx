import { useState } from "react";
import GameFrame from "./GameFrame";
import AnswerButtons from "./AnswerButtons";
import BigButton from "./BigButton";
import EndSummary from "./EndSummary";
import { useVoiceTurn } from "../voice/useVoiceTurn";
import { answerChoices, findChoice } from "../voice/understand";
import { kindFeedback } from "../ai/aiHost";

// A quiz with three answers per question. Four of our games use it with different questions.
// The host reads the question, the user answers by voice (or with a button),
// and can ask for a hint or to hear the question again.

export type ChoiceQuestion = {
  text: string;
  answers: string[]; // always three
  right: number;     // index of the right answer: 0, 1 or 2
  hint: string;
  sound?: string;    // only for the sound game: the sound written as words
};

type Props = {
  gameName: string;
  questions: ChoiceQuestion[];
  onExit: () => void;
};

export default function ChoiceGame({ gameName, questions, onExit }: Props) {
  const [index, setIndex] = useState(0);                     // which question we are on
  const [picked, setPicked] = useState<number | null>(null); // the answer the user chose
  const [hintShown, setHintShown] = useState(false);
  const [repeats, setRepeats] = useState(0);                 // how often the user asked to repeat
  const [rightCount, setRightCount] = useState(0);
  const [finished, setFinished] = useState(false);

  const question = questions[index];
  const answered = picked !== null;
  const isLast = index === questions.length - 1;

  // ----- what the host says now -----
  let say: string;
  if (answered) {
    say = kindFeedback(picked === question.right, question.answers[question.right], index) +
      (isLast ? " Say next to see the summary." : " Say next for the next question.");
  } else if (hintShown) {
    say = "Here is a hint. " + question.hint + " Now say A, B or C.";
  } else {
    say = (question.sound ? "Listen. " + question.sound + ". " : "") + question.text +
      " A: " + question.answers[0] + ". B: " + question.answers[1] + ". C: " + question.answers[2] + ".";
  }

  // ----- what the user can say now -----
  const choices = answered
    ? [{ value: "next", words: ["next", "continue", "go on"] }]
    : [
        ...answerChoices(question.answers),
        { value: "hint", words: ["hint", "help", "a hint", "give me a hint"] },
        { value: "repeat", words: ["repeat", "again", "once more", "say it again"] },
      ];

  // ----- actions (used by the voice and by the buttons) -----
  function pickAnswer(answerIndex: number) {
    if (answered) return;
    setPicked(answerIndex);
    if (answerIndex === question.right) setRightCount(rightCount + 1);
  }

  function goNext() {
    if (isLast) {
      setFinished(true);
      return;
    }
    setIndex(index + 1);
    setPicked(null);
    setHintShown(false);
  }

  function handleHeard(value: string) {
    if (value === "hint") setHintShown(true);
    else if (value === "repeat") setRepeats(repeats + 1);
    else if (value === "next") goNext();
    else pickAnswer(Number(value.replace("answer-", "")));
  }

  function playAgain() {
    setIndex(0);
    setPicked(null);
    setHintShown(false);
    setRightCount(0);
    setFinished(false);
  }

  // A new voice turn starts whenever this key changes.
  const turnKey = [index, answered, hintShown, repeats, finished].join("-");
  const turn = useVoiceTurn(turnKey, finished ? "" : say, (words) => findChoice(words, choices), handleHeard);

  if (finished) {
    return <EndSummary gameName={gameName} rightCount={rightCount} total={questions.length} onPlayAgain={playAgain} onExit={onExit} />;
  }

  return (
    <GameFrame title={gameName} backLabel="Back to games" onBack={onExit}
      status={turn.status} hostLine={say} heard={turn.heard}
      sayings={answered ? ["Next"] : ["A", "B", "C", "Repeat", "Hint"]}>
      <div className="grid gap-5 lg:grid-cols-2">
        <div>
          <section className="rounded-xl border-2 border-brand bg-white p-5">
            <p className="text-lg font-semibold text-muted">Question {index + 1} of {questions.length}</p>
            {question.sound && <p className="mt-3 rounded-xl bg-sky px-4 py-3 text-2xl font-semibold">Sound: {question.sound}</p>}
            <p className="mt-3 text-3xl font-bold leading-snug">{question.text}</p>
            {hintShown && <p className="mt-4 rounded-xl bg-sky px-4 py-3 text-2xl">Hint: {question.hint}</p>}
          </section>
          <div className="mt-4 flex flex-wrap gap-4">
            <BigButton look="white" disabled={answered} onClick={() => setRepeats(repeats + 1)}>Repeat the question</BigButton>
            <BigButton look="white" disabled={answered || hintShown} onClick={() => setHintShown(true)}>Give me a hint</BigButton>
          </div>
        </div>

        <div>
          <AnswerButtons answers={question.answers} picked={picked} right={question.right} onPick={pickAnswer} />
          {answered && (
            <>
              <p className="mt-5 rounded-xl border-2 border-good bg-good-soft px-5 py-4 text-2xl font-semibold">
                {kindFeedback(picked === question.right, question.answers[question.right], index)}
              </p>
              <BigButton className="mt-5 w-full" onClick={goNext}>{isLast ? "See the summary" : "Next question"}</BigButton>
            </>
          )}
        </div>
      </div>
    </GameFrame>
  );
}
