import ChoiceGame from "../../shared/ChoiceGame";
import { QUESTIONS } from "./questions";

// Game 2. The host makes a sound and the user says what it is.
export default function SoundQuiz({ onExit }: { onExit: () => void }) {
  return <ChoiceGame gameName="What is that sound?" questions={QUESTIONS} onExit={onExit} />;
}
