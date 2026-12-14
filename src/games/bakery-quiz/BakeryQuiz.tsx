import ChoiceGame from "../../shared/ChoiceGame";
import { QUESTIONS } from "./questions";

// Game 1. A quiz about bread, rolls and cakes.
export default function BakeryQuiz({ onExit }: { onExit: () => void }) {
  return <ChoiceGame gameName="Bakery quiz" questions={QUESTIONS} onExit={onExit} />;
}
