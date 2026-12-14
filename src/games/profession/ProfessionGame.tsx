import { useState } from "react";
import GameFrame from "../../shared/GameFrame";
import AnswerButtons from "../../shared/AnswerButtons";
import BigButton from "../../shared/BigButton";
import EndSummary from "../../shared/EndSummary";
import { useVoiceTurn } from "../../voice/useVoiceTurn";
import { answerChoices, findChoice } from "../../voice/understand";
import { kindFeedback } from "../../ai/aiHost";
import { ROUNDS } from "./professions";

// Game 5. "What's my profession?"
// The host gives one clue. The user can guess, or ask for the next clue (up to four clues).
export default function ProfessionGame({ onExit }: { onExit: () => void }) {
  const [roundIndex, setRoundIndex] = useState(0);
  const [clueCount, setClueCount] = useState(1);             // how many clues are shown
  const [picked, setPicked] = useState<number | null>(null);
  const [rightCount, setRightCount] = useState(0);
  const [finished, setFinished] = useState(false);

  const round = ROUNDS[roundIndex];
  const answered = picked !== null;
  const isLast = roundIndex === ROUNDS.length - 1;
  const moreClues = clueCount < round.clues.length;

  let say: string;
  if (answered) {
    say = kindFeedback(picked === round.right, round.options[round.right], roundIndex) + " Say next to go on.";
  } else if (clueCount === 1) {
    say = "Who am I? Clue 1. " + round.clues[0] +
      " Am I A: " + round.options[0] + ", B: " + round.options[1] + ", or C: " + round.options[2] + "? You can also say next clue.";
  } else {
    say = "Clue " + clueCount + ". " + round.clues[clueCount - 1] + (moreClues ? " Guess, or say next clue." : " This was the last clue. Please guess.");
  }

  const choices = answered
    ? [{ value: "next", words: ["next", "continue", "go on"] }]
    : [...answerChoices(round.options), { value: "clue", words: ["next clue", "clue", "another clue", "more"] }];

  function pickAnswer(answerIndex: number) {
    if (answered) return;
    setPicked(answerIndex);
    if (answerIndex === round.right) setRightCount(rightCount + 1);
  }

  function nextClue() {
    if (moreClues && !answered) setClueCount(clueCount + 1);
  }

  function goNext() {
    if (isLast) {
      setFinished(true);
      return;
    }
    setRoundIndex(roundIndex + 1);
    setClueCount(1);
    setPicked(null);
  }

  function handleHeard(value: string) {
    if (value === "clue") nextClue();
    else if (value === "next") goNext();
    else pickAnswer(Number(value.replace("answer-", "")));
  }

  function playAgain() {
    setRoundIndex(0);
    setClueCount(1);
    setPicked(null);
    setRightCount(0);
    setFinished(false);
  }

  const turnKey = [roundIndex, clueCount, answered, finished].join("-");
  const turn = useVoiceTurn(turnKey, finished ? "" : say, (words) => findChoice(words, choices), handleHeard);

  if (finished) {
    return <EndSummary gameName="What's my profession?" rightCount={rightCount} total={ROUNDS.length} onPlayAgain={playAgain} onExit={onExit} />;
  }

  return (
    <GameFrame title="What's my profession?" backLabel="Back to games" onBack={onExit}
      status={turn.status} hostLine={say} heard={turn.heard}
      sayings={answered ? ["Next"] : ["A", "B", "C", "Next clue"]}>
      <div className="grid gap-5 lg:grid-cols-2">
        <div>
          <section className="rounded-xl border-2 border-brand bg-white p-5">
            <p className="text-lg font-semibold text-muted">Person {roundIndex + 1} of {ROUNDS.length}</p>
            <p className="mt-2 text-3xl font-bold">Who am I?</p>
            <ol className="mt-3 grid gap-2">
              {round.clues.slice(0, clueCount).map((clue, i) => (
                <li key={clue} className="rounded-xl bg-sky px-4 py-3 text-2xl">Clue {i + 1}: {clue}</li>
              ))}
            </ol>
          </section>
          <BigButton look="white" className="mt-4" disabled={answered || !moreClues} onClick={nextClue}>Next clue</BigButton>
        </div>

        <div>
          <AnswerButtons answers={round.options} picked={picked} right={round.right} onPick={pickAnswer} />
          {answered && (
            <>
              <p className="mt-5 rounded-xl border-2 border-good bg-good-soft px-5 py-4 text-2xl font-semibold">
                {kindFeedback(picked === round.right, round.options[round.right], roundIndex)}
              </p>
              <BigButton className="mt-5 w-full" onClick={goNext}>{isLast ? "See the summary" : "Next person"}</BigButton>
            </>
          )}
        </div>
      </div>
    </GameFrame>
  );
}
