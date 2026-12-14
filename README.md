# CAREBELLS Games, first version

Six voice-first games for the CAREBELLS project (team B12, Braude).
Built with React, Vite, TypeScript and Tailwind.

## How to run it

You need Node.js 20 or newer.

```bash
npm install
npm run dev
```

Then open the address that the terminal shows (usually http://localhost:5173).
Use Chrome or Edge, because only they can listen to the microphone. Allow the microphone when the browser asks.
In other browsers the host still speaks, and you play with the buttons.

## What is inside

| Folder | What it holds |
|---|---|
| `src/App.tsx` | Decides which screen is open: home, game library, or one game |
| `src/home/` | A dummy home screen. Only the Games card works |
| `src/games/` | The game library and one folder for each game |
| `src/shared/` | Parts that all games use: frame, buttons, quiz, end summary |
| `src/voice/` | Everything about speaking and listening |
| `src/ai/` | The place for the AI. Not connected yet |

## The six games

| # | Game | Folder | How it plays |
|---|---|---|---|
| 1 | Bakery quiz | `games/bakery-quiz` | Quiz with three answers |
| 2 | What is that sound? | `games/sound-quiz` | The host makes a sound, the user says what it is |
| 3 | Guess the price | `games/price-quiz` | Prices back then and today |
| 4 | Finish the proverb | `games/proverb-quiz` | The host starts a saying, the user ends it |
| 5 | What's my profession? | `games/profession` | The host gives clues, the user guesses the job |
| 6 | Sequence game | `games/sequence` | The host says colors, the user repeats them |

Games 1 to 4 are the same kind of game with different questions. They all use `shared/ChoiceGame.tsx`.
Each of these folders has a `questions.ts` file. Change the questions there.

## How the voice works

A game never talks to the browser or to Vapi itself. It uses one hook:

```ts
const turn = useVoiceTurn(turnKey, say, understand, onHeard);
```

- `say` is the text the host speaks.
- `understand` turns the heard words into a meaning, for example `"answer-1"` or `"hint"`.
- `onHeard` gets that meaning and changes the game.

The hook uses `voice` from `src/voice/voice.ts`. Today `voice` is the browser voice (`browserVoice.ts`).

## What is not connected yet

| Thing | File | What to do |
|---|---|---|
| Vapi | `src/voice/vapiVoice.ts` | Follow the steps in the file, then change one line in `voice.ts` |
| AI | `src/ai/aiHost.ts` | Replace the fixed texts with calls to a backend |
| Real sounds | `games/sound-quiz/questions.ts` | Add sound files and play them instead of speaking the word |

Keys go only in `.env.local` (see `.env.example`). Never in the code and never in git.

## How to add a new game

1. Make a new folder in `src/games/`.
2. Build a component that takes `onExit`. For a quiz, copy `bakery-quiz`.
3. Add one entry to `src/games/gameList.ts`.

Rules: a game imports from `shared`, `voice` and `ai`. It never imports from another game.
