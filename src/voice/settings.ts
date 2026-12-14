// Small settings for the voice. Change the language here.
export const VOICE_LANGUAGE = "en-US";

let voiceOn = true;

export function isVoiceOn() {
  return voiceOn;
}

export function setVoiceOn(value: boolean) {
  voiceOn = value;
}
