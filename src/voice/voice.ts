import type { VoiceProvider } from "./types";
import { browserVoice } from "./browserVoice";
// import { vapiVoice } from "./vapiVoice";

// The ONE place that decides which voice the whole app uses.
// To move to Vapi later: write vapiVoice.ts and change this line.
export const voice: VoiceProvider = browserVoice;
