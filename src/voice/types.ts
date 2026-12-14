// Every voice provider (browser, Vapi, ...) must have these four things.
// The games only know this type. They never know which provider is used.
export type VoiceProvider = {
  name: string;
  // Can this provider hear the user on this device?
  canListen: () => boolean;
  // Say a text aloud. The promise ends when the text was spoken.
  speak: (text: string) => Promise<void>;
  // Listen once. The promise ends with the words that were heard ("" if nothing).
  listen: () => Promise<string>;
  // Stop speaking and listening right now.
  stop: () => void;
};
