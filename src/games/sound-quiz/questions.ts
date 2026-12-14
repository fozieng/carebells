import type { ChoiceQuestion } from "../../shared/ChoiceGame";

// In this first version the "sound" is a word that the host says aloud.
// Later: put real sound files in /public/sounds and play them instead (see the task in Sunday).
export const QUESTIONS: ChoiceQuestion[] = [
  {
    sound: "Kikeriki! Kikeriki!",
    text: "Which animal makes this sound?",
    answers: ["A rooster", "A cow", "A dog"],
    right: 0,
    hint: "It wakes the farm in the morning.",
  },
  {
    sound: "Ding, dong. Ding, dong.",
    text: "What do you hear?",
    answers: ["A kettle", "Church bells", "A tram"],
    right: 1,
    hint: "You hear it on Sunday morning.",
  },
  {
    sound: "Kuckuck! Kuckuck!",
    text: "Which bird is calling?",
    answers: ["An owl", "A duck", "A cuckoo"],
    right: 2,
    hint: "A famous clock from the Black Forest has this bird.",
  },
  {
    sound: "Miau. Miau.",
    text: "Which animal is this?",
    answers: ["A cat", "A sheep", "A horse"],
    right: 0,
    hint: "It likes milk and sleeps on the sofa.",
  },
];
