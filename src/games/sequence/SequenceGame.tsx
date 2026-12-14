import { useState } from "react";
import GameFrame from "../../shared/GameFrame";
import BigButton from "../../shared/BigButton";
import EndSummary from "../../shared/EndSummary";
import { useVoiceTurn } from "../../voice/useVoiceTurn";
import { clean } from "../../voice/understand";
import { COLORS, ROUNDS } from "./sequences";

// Game 6. The sequence game (like "Simon").
// The host says some colors. The user repeats them in the same order, by voice or by tapping.

// Pick the color names out of the words we heard: "red and then blue" -> ["red", "blue"]
function colorsIn(words: string): string[] {
  const names = COLORS.map((color) => color.name);
  return clean(words).split(" ").filter((word) => names.includes(word));
}

export default function SequenceGame({ onExit }: { onExit: () => void }) {
  const [roundIndex, setRoundIndex] = useState(0);
  const [tapped, setTapped] = useState<string[]>([]);       // the colors the user gave so far
  const [result, setResult] = useState<boolean | null>(null); // null = still answering
  const [repeats, setRepeats] = useState(0);
  const [rightCount, setRightCount] = useState(0);
  const [finished, setFinished] = useState(false);

  const sequence = ROUNDS[roundIndex];
  const answered = result !== null;
  const isLast = roundIndex === ROUNDS.length - 1;

  let say: string;
  if (answered) {
    say = (result ? "Yes, that is right." : "Good try. It was: " + sequence.join(", ") + ".") + " Say next to go on.";
  } else {
    say = "Listen and repeat: " + sequence.join(", ") + ".";
  }

  // Check a full answer (a list of colors) against the sequence.
  function checkAnswer(colors: string[]) {
    const isRight = colors.join(" ") === sequence.join(" ");
    setTapped(colors);
    setResult(isRight);
    if (isRight) setRightCount(rightCount + 1);
  }

  // The user taps one color button. When enough colors are tapped, we check.
  function tapColor(name: string) {
    if (answered) return;
    const next = [...tapped, name];
    if (next.length === sequence.length) checkAnswer(next);
    else setTapped(next);
  }

  function goNext() {
    if (isLast) {
      setFinished(true);
      return;
    }
    setRoundIndex(roundIndex + 1);
    setTapped([]);
    setResult(null);
  }

  // What do the heard words mean?
  function understand(words: string): string | null {
    const text = clean(words);
    if (answered) return text.includes("next") ? "next" : null;
    if (text.includes("repeat") || text.includes("again")) return "repeat";
    const colors = colorsIn(words);
    return colors.length > 0 ? "colors:" + colors.join(" ") : null;
  }

  function handleHeard(value: string) {
    if (value === "next") goNext();
    else if (value === "repeat") setRepeats(repeats + 1);
    else checkAnswer(value.replace("colors:", "").split(" "));
  }

  function playAgain() {
    setRoundIndex(0);
    setTapped([]);
    setResult(null);
    setRightCount(0);
    setFinished(false);
  }

  const turnKey = [roundIndex, answered, repeats, finished].join("-");
  const turn = useVoiceTurn(turnKey, finished ? "" : say, understand, handleHeard);

  if (finished) {
    return <EndSummary gameName="the sequence game" rightCount={rightCount} total={ROUNDS.length} onPlayAgain={playAgain} onExit={onExit} />;
  }

  return (
    <GameFrame title="Sequence game" backLabel="Back to games" onBack={onExit}
      status={turn.status} hostLine={answered ? say : "Listen and repeat the colors in the same order."} heard={turn.heard}
      sayings={answered ? ["Next"] : ["Red, blue ...", "Repeat"]}>
      <p className="text-lg font-semibold text-muted">Round {roundIndex + 1} of {ROUNDS.length}: {sequence.length} colors</p>

      <div className="mt-3 grid grid-cols-2 gap-4">
        {COLORS.map((color) => (
          <button key={color.name} type="button" disabled={answered} onClick={() => tapColor(color.name)}
            className={"min-h-[110px] rounded-xl border-4 border-brand text-3xl font-bold capitalize disabled:opacity-60 " + color.className}>
            {color.name}
          </button>
        ))}
      </div>

      <p className="mt-4 rounded-xl bg-sky px-4 py-3 text-2xl">
        Your colors: <b>{tapped.length > 0 ? tapped.join(", ") : "none yet"}</b>
      </p>

      <div className="mt-4 flex flex-wrap gap-4">
        <BigButton look="white" disabled={answered} onClick={() => setRepeats(repeats + 1)}>Repeat the colors</BigButton>
        <BigButton look="white" disabled={answered || tapped.length === 0} onClick={() => setTapped([])}>Start again</BigButton>
      </div>

      {answered && (
        <>
          <p className="mt-5 rounded-xl border-2 border-good bg-good-soft px-5 py-4 text-2xl font-semibold">
            {result ? "Yes, that is right." : "Good try. It was: " + sequence.join(", ") + "."}
          </p>
          <BigButton className="mt-5 w-full" onClick={goNext}>{isLast ? "See the summary" : "Next round"}</BigButton>
        </>
      )}
    </GameFrame>
  );
}
