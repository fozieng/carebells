import ChoiceGame from "../../shared/ChoiceGame";
import { QUESTIONS } from "./questions";

// Game 4. The host starts a saying and the user ends it.
export default function ProverbQuiz({ onExit }: { onExit: () => void }) {
  return <ChoiceGame gameName="Finish the proverb" questions={QUESTIONS} onExit={onExit} />;
}
