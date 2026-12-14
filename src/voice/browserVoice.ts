import type { VoiceProvider } from "./types";
import { VOICE_LANGUAGE, isVoiceOn } from "./settings";

// Voice with the tools that are built into the browser. Free, no key.
//   speaking  = SpeechSynthesis   (works in all modern browsers)
//   listening = SpeechRecognition (works in Chrome and Edge)
// This is only for the first version. Later we swap it for Vapi (see vapiVoice.ts).

// TypeScript does not know SpeechRecognition, so we read it from "window" like this.
const SpeechRecognitionClass =
  (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;

let recognition: any = null;

function speak(text: string): Promise<void> {
  return new Promise((resolve) => {
    if (!isVoiceOn() || !("speechSynthesis" in window)) {
      resolve();
      return;
    }
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = VOICE_LANGUAGE;
    utterance.rate = 0.9; // a little slower, for older users

    // Safety: if the browser never tells us it finished, we go on anyway.
    const safety = window.setTimeout(resolve, 4000 + text.length * 110);
    const done = () => {
      window.clearTimeout(safety);
      resolve();
    };
    utterance.onend = done;
    utterance.onerror = done;
    window.speechSynthesis.speak(utterance);
  });
}

function listen(): Promise<string> {
  return new Promise((resolve) => {
    if (!canListen()) {
      resolve("");
      return;
    }
    let heard = "";
    recognition = new SpeechRecognitionClass();
    recognition.lang = VOICE_LANGUAGE;
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;
    recognition.onresult = (event: any) => {
      heard = event.results[0][0].transcript;
    };
    // "onend" always comes last: after a result, after silence, and after an error.
    recognition.onend = () => {
      recognition = null;
      resolve(heard);
    };
    recognition.onerror = () => {};
    try {
      recognition.start();
    } catch {
      resolve("");
    }
  });
}

function canListen() {
  return isVoiceOn() && Boolean(SpeechRecognitionClass);
}

function stop() {
  if ("speechSynthesis" in window) window.speechSynthesis.cancel();
  if (recognition) recognition.abort();
}

export const browserVoice: VoiceProvider = { name: "browser", canListen, speak, listen, stop };
