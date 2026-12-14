import GameFrame from "../shared/GameFrame";
import BigButton from "../shared/BigButton";
import Icon from "../shared/Icon";
import { useVoiceTurn } from "../voice/useVoiceTurn";
import { findChoice } from "../voice/understand";
import { GAMES, GAME_OF_THE_WEEK } from "./gameList";

// The Game Library: all games as big cards. The user can also say the name of a game.
type Props = {
  onBack: () => void;
  onPlay: (gameId: string) => void;
};

export default function GamesHub({ onBack, onPlay }: Props) {
  const weekGame = GAMES.find((game) => game.id === GAME_OF_THE_WEEK) ?? GAMES[0];
  const say = "Welcome to the games. Say the name of a game to start it. The game of the week is " + weekGame.name + ".";

  const turn = useVoiceTurn(
    "hub",
    say,
    (words) => findChoice(words, GAMES.map((game) => ({ value: game.id, words: game.sayWords }))),
    (gameId) => onPlay(gameId)
  );

  return (
    <GameFrame title="Game Library" backLabel="Back" onBack={onBack}
      status={turn.status} hostLine="Say the name of a game to start it." heard={turn.heard}
      sayings={[weekGame.name, "Sequence game"]}>
      <section className="flex flex-wrap items-center gap-5 rounded-xl border-4 border-gold bg-sky p-5">
        <div className="grid h-20 w-20 shrink-0 place-items-center rounded-xl bg-white text-brand"><Icon name="gamepad" className="h-12 w-12" /></div>
        <div className="min-w-[14rem] flex-1">
          <p className="inline-block rounded-full bg-gold px-3 py-0.5 text-lg font-bold text-white">Game of the week</p>
          <h2 className="text-3xl font-bold">{weekGame.name}</h2>
          <p className="text-xl">{weekGame.text}</p>
        </div>
        <BigButton onClick={() => onPlay(weekGame.id)}>Play now</BigButton>
      </section>

      <div className="mt-5 grid gap-5 sm:grid-cols-2">
        {GAMES.map((game) => (
          <article key={game.id} className="flex flex-col items-center rounded-xl border-2 border-brand bg-sky p-5 text-center shadow-sm">
            <div className="text-brand"><Icon name="gamepad" className="h-12 w-12" /></div>
            <h3 className="mt-1 text-2xl font-bold text-brand">{game.name}</h3>
            <p className="mt-2 flex-1 text-lg text-muted">{game.text}</p>
            <BigButton className="mt-3 w-full" onClick={() => onPlay(game.id)}>Play {game.name}</BigButton>
          </article>
        ))}
      </div>
    </GameFrame>
  );
}
