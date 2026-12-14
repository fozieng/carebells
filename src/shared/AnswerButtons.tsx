// Three big answer buttons: A, B, C. They are the second way to answer (the first is the voice).
type Props = {
  answers: string[];
  picked: number | null; // which answer was chosen (null = none yet)
  right: number;         // the index of the right answer
  onPick: (index: number) => void;
};

const LETTERS = ["A", "B", "C"];

export default function AnswerButtons({ answers, picked, right, onPick }: Props) {
  const answered = picked !== null;
  return (
    <div className="grid gap-4">
      {answers.map((answer, index) => {
        const isRight = answered && index === right;
        const isPicked = picked === index;
        let colors = "border-brand bg-white hover:bg-sky-dark";
        if (isRight) colors = "border-good bg-good-soft";
        else if (isPicked) colors = "border-brand bg-sky-dark";
        return (
          <button key={answer} type="button" disabled={answered} onClick={() => onPick(index)}
            className={"flex min-h-[72px] items-center gap-4 rounded-xl border-2 px-5 py-3 text-left text-2xl font-semibold disabled:cursor-default " + colors}>
            <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-brand text-2xl font-bold text-white">{LETTERS[index]}</span>
            <span>{answer}</span>
            {isRight && <span className="ml-auto text-lg font-bold text-good">Right answer</span>}
          </button>
        );
      })}
    </div>
  );
}
