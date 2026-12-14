import TopBar from "../shared/TopBar";
import Icon, { type IconName } from "../shared/Icon";

// A DUMMY home screen. It only shows where the games sit in the real CAREBELLS app.
// Only the "Games" card works. Everything else is a picture of the real system.
const CARDS: { label: string; icon: IconName; works: boolean }[] = [
  { label: "Meet Friends via video call", icon: "people", works: false },
  { label: "Games", icon: "gamepad", works: true },
  { label: "News", icon: "news", works: false },
  { label: "Video Hub", icon: "video", works: false },
];

export default function HomeScreen({ onOpenGames }: { onOpenGames: () => void }) {
  return (
    <div className="mx-auto max-w-6xl px-3 pb-10">
      <TopBar />
      <div className="mx-auto mt-6 max-w-3xl">
        <section className="rounded-xl border-2 border-brand p-4">
          <h1 className="text-xl font-bold text-brand">Announcements:</h1>
          <p className="mt-2 text-lg">This is a dummy home screen. Open <b>Games</b> to see the first version of the voice games.</p>
        </section>

        <div className="mt-6 grid gap-5 sm:grid-cols-2">
          {CARDS.map((card) => (
            <button key={card.label} type="button" disabled={!card.works} onClick={onOpenGames}
              className="flex min-h-[130px] flex-col items-center justify-center gap-2 rounded-xl border-2 border-brand bg-white p-4 text-xl font-bold text-brand hover:bg-sky-dark disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:bg-white">
              <Icon name={card.icon} className="h-12 w-12" />
              {card.label}
              {!card.works && <span className="text-sm font-normal text-muted">not part of this version</span>}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
