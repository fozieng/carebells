import GameFrame from "./GameFrame";
import BigButton from "./BigButton";
import { useVoiceTurn } from "../voice/useVoiceTurn";
import { findChoice } from "../voice/understand";

// The last screen of every game. It is always kind: no grade and no "you failed".
type Props = {
  gameName: string;
  rightCount: number;
  total: number;
  onPlayAgain: () => void;
  onExit: () => void;
};

export default function EndSummary({ gameName, rightCount, total, onPlayAgain, onExit }: Props) {
  const headline = "You got " + rightCount + " of " + total + " right today.";
  const say = headline + " Thank you for playing. Say play again, or back to games.";

  const turn = useVoiceTurn(
    "summary",
    say,
    (words) => findChoice(words, [
      { value: "again", words: ["play again", "again", "once more"] },
      { value: "exit", words: ["back to games", "back", "games", "stop"] },
    ]),
    (value) => (value === "again" ? onPlayAgain() : onExit())
  );

  return (
    <GameFrame title={"That was a good round."} backLabel="Back to games" onBack={onExit}
      status={turn.status} hostLine={headline} heard={turn.heard} sayings={["Play again", "Back to games"]}>
      <section className="rounded-xl border-2 border-good bg-good-soft p-8 text-center">
        <p className="text-4xl font-bold leading-snug">{headline}</p>
        <p className="mt-3 text-2xl">Thank you for playing {gameName}.</p>
      </section>
      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <BigButton onClick={onPlayAgain}>Play again</BigButton>
        <BigButton onClick={onExit} look="white">Back to games</BigButton>
      </div>
    </GameFrame>
  );
}
