import type { VoiceProvider } from "./types";

// ---------------------------------------------------------------------------
// NOT CONNECTED YET. This file is the place for the real CAREBELLS voice (Vapi.ai).
//
// What to do here (for the team):
//   1. npm install @vapi-ai/web
//   2. Copy ".env.example" to ".env.local" and fill in the two VITE_VAPI_ values.
//   3. Create the client:   const vapi = new Vapi(import.meta.env.VITE_VAPI_PUBLIC_KEY)
//   4. Write the four functions below with the Vapi client:
//        speak(text)  -> let the assistant say the text, end the promise when it finished
//        listen()     -> wait for the next final transcript of the user and return it
//        stop()       -> stop the call
//        canListen()  -> true when a call is running
//   5. In "voice.ts" change one line:  export const voice = vapiVoice
//
// No game file has to change, because the games only use "voice".
// ---------------------------------------------------------------------------

export const vapiVoice: VoiceProvider = {
  name: "vapi",
  canListen: () => false,
  speak: async (text) => {
    console.warn("Vapi is not connected yet. Text that should be spoken:", text);
  },
  listen: async () => "",
  stop: () => {},
};
