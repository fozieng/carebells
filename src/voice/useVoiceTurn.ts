import { useEffect, useRef, useState } from "react";
import { voice } from "./voice";

export type VoiceStatus = "speaking" | "listening" | "waiting";

// One "voice turn": the host says something, then listens for the user.
//
//   turnKey     when this text changes, a new turn starts (for example "question-2")
//   say         what the host says
//   understand  gets the heard words and returns what they mean, or null if it is not clear
//   onHeard     is called with the meaning
//
// If the browser cannot listen, the host only speaks and the user plays with the buttons.
export function useVoiceTurn(
  turnKey: string,
  say: string,
  understand: (words: string) => string | null,
  onHeard: (value: string) => void
) {
  const [status, setStatus] = useState<VoiceStatus>("speaking");
  const [heard, setHeard] = useState("");

  // We keep the newest values here, so the turn always uses the current ones.
  const latest = useRef({ say, understand, onHeard });
  latest.current = { say, understand, onHeard };

  useEffect(() => {
    let cancelled = false;

    async function runTurn() {
      setHeard("");
      // No text means: no voice turn on this screen right now.
      if (!latest.current.say) {
        setStatus("waiting");
        return;
      }
      setStatus("speaking");
      await voice.speak(latest.current.say);

      // Listen up to 3 times. After that we wait for a button.
      for (let attempt = 0; attempt < 3; attempt++) {
        if (cancelled || !voice.canListen()) break;
        setStatus("listening");
        const words = await voice.listen();
        if (cancelled) return;
        if (!words) continue; // silence: listen again

        setHeard(words);
        const meaning = latest.current.understand(words);
        if (meaning !== null) {
          latest.current.onHeard(meaning);
          return;
        }
        setStatus("speaking");
        await voice.speak("Sorry, I did not understand. Please say it again, or use a button.");
      }
      if (!cancelled) setStatus("waiting");
    }

    runTurn();

    // When the turn changes or the screen closes: stop the voice.
    return () => {
      cancelled = true;
      voice.stop();
    };
  }, [turnKey]);

  return { status, heard };
}
