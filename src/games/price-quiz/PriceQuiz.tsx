import ChoiceGame from "../../shared/ChoiceGame";
import { QUESTIONS } from "./questions";

// Game 3. Prices back then and today.
export default function PriceQuiz({ onExit }: { onExit: () => void }) {
  return <ChoiceGame gameName="Guess the price" questions={QUESTIONS} onExit={onExit} />;
}
