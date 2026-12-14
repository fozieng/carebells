import { useState } from "react";
import HomeScreen from "./home/HomeScreen";
import GamesHub from "./games/GamesHub";
import { GAMES } from "./games/gameList";

// Which screen is open now. This small state is our whole "router".
type Screen =
  | { name: "home" }
  | { name: "hub" }
  | { name: "game"; gameId: string };

export default function App() {
  const [screen, setScreen] = useState<Screen>({ name: "home" });

  if (screen.name === "home") {
    return <HomeScreen onOpenGames={() => setScreen({ name: "hub" })} />;
  }

  if (screen.name === "hub") {
    return (
      <GamesHub
        onBack={() => setScreen({ name: "home" })}
        onPlay={(gameId) => setScreen({ name: "game", gameId })}
      />
    );
  }

  // A game is open. Find it in the list and show its component.
  const game = GAMES.find((g) => g.id === screen.gameId);
  if (!game) {
    return <GamesHub onBack={() => setScreen({ name: "home" })} onPlay={(gameId) => setScreen({ name: "game", gameId })} />;
  }
  const GameComponent = game.component;
  return <GameComponent onExit={() => setScreen({ name: "hub" })} />;
}
