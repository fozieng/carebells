import type { ReactNode } from "react";
import TopBar from "./TopBar";
import HostColumn from "./HostColumn";
import Icon from "./Icon";
import type { VoiceStatus } from "../voice/useVoiceTurn";

// The frame around every games screen: top bar, host on the left, grey panel on the right.
type Props = {
  title: string;
  backLabel: string;
  onBack: () => void;
  status: VoiceStatus;
  hostLine: string;
  heard?: string;
  sayings: string[]; // the words the user can say on this screen
  children: ReactNode;
};

export default function GameFrame({ title, backLabel, onBack, status, hostLine, heard, sayings, children }: Props) {
  return (
    <div className="mx-auto max-w-6xl px-3 pb-10">
      <TopBar />
      <div className="mt-4 grid gap-5 md:grid-cols-[230px_1fr]">
        <HostColumn status={status} line={hostLine} heard={heard} />

        <main className="rounded-lg bg-panel p-4">
          <div className="flex flex-wrap items-center gap-4">
            <button type="button" onClick={onBack}
              className="flex min-h-[60px] items-center gap-2 rounded-lg border-2 border-brand bg-white px-5 text-xl font-bold text-brand hover:bg-sky-dark">
              <Icon name="back" className="h-6 w-6" />{backLabel}
            </button>
            <h1 className="text-3xl font-bold">{title}</h1>
          </div>

          <div className="mt-4 rounded-lg bg-white p-4">
            {sayings.length > 0 && (
              <div className="mb-4 flex flex-wrap items-center gap-2 rounded-xl border-2 border-brand bg-sky px-4 py-3">
                <p className="mr-1 flex items-center gap-2 text-xl font-bold text-brand"><Icon name="mic" />You can say</p>
                {sayings.map((saying) => (
                  <span key={saying} className="rounded-full border-2 border-brand bg-white px-4 py-1 text-xl font-semibold">"{saying}"</span>
                ))}
              </div>
            )}
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}
