import { useState } from "react";
import Icon from "./Icon";
import { voice } from "../voice/voice";
import { isVoiceOn, setVoiceOn } from "../voice/settings";
import type { VoiceStatus } from "../voice/useVoiceTurn";

// The left column: the picture of the game host Spielo, what he is doing, and what he says.
type Props = {
  status: VoiceStatus;
  line: string;   // the text the host says now
  heard?: string; // the last words the host heard
};

const STATUS_TEXT = {
  speaking: "Spielo is speaking",
  listening: "Spielo is listening",
  waiting: "Use the buttons",
};

export default function HostColumn({ status, line, heard = "" }: Props) {
  const [voiceOn, setVoiceOnState] = useState(isVoiceOn());
  const listening = status === "listening";

  function toggleVoice() {
    const next = !voiceOn;
    setVoiceOn(next);
    setVoiceOnState(next);
    if (!next) voice.stop();
  }

  return (
    <aside aria-live="polite" className="flex flex-col gap-3">
      {/* A simple drawing stands in for the real picture of Spielo. */}
      <svg viewBox="0 0 100 100" aria-hidden="true"
        className={"mx-auto my-2 h-40 w-40 rounded-full border-4 bg-sky " + (listening ? "border-gold" : "border-brand")}>
        <circle cx="50" cy="42" r="20" fill="#F3D2B3" />
        <path d="M30 40a20 20 0 0 1 40 0c-4-9-12-12-20-12s-16 3-20 12Z" fill="#E5E7EB" />
        <circle cx="43" cy="42" r="2" fill="#172554" /><circle cx="57" cy="42" r="2" fill="#172554" />
        <path d="M42 50q8 7 16 0" fill="none" stroke="#172554" strokeWidth="2" strokeLinecap="round" />
        <path d="M18 100a32 32 0 0 1 64 0Z" fill="#1E3A8A" />
      </svg>

      <p className={"flex min-h-[60px] items-center justify-center gap-2 rounded-xl px-3 text-center text-xl font-bold text-white " + (listening ? "bg-gold" : "bg-brand")}>
        <Icon name={listening ? "mic" : "speaker"} className="h-7 w-7 shrink-0" />
        <span>{STATUS_TEXT[status]}</span>
      </p>

      <p className="rounded-xl border-2 border-brand bg-white px-3 py-3 text-center text-lg">{line}</p>

      {heard && <p className="rounded-xl bg-sky px-3 py-2 text-center text-lg">Spielo heard: <b>"{heard}"</b></p>}

      <button type="button" onClick={toggleVoice}
        className="min-h-[60px] rounded-xl border-2 border-brand bg-white px-3 text-lg font-bold text-brand hover:bg-sky-dark">
        {voiceOn ? "Voice is on (turn off)" : "Voice is off (turn on)"}
      </button>
      {voiceOn && !voice.canListen() && (
        <p className="text-center text-base text-muted">This browser cannot listen. Use Chrome or Edge, or play with the buttons.</p>
      )}
    </aside>
  );
}
