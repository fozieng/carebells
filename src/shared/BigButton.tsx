import type { ReactNode } from "react";

// The one button of the app. Always at least 60px high, so it is easy to hit.
type Props = {
  children: ReactNode;
  onClick: () => void;
  look?: "blue" | "white"; // blue = main action, white = second action
  disabled?: boolean;
  className?: string;
};

export default function BigButton({ children, onClick, look = "blue", disabled = false, className = "" }: Props) {
  const colors =
    look === "blue"
      ? "bg-brand text-white hover:bg-brand-dark border-brand"
      : "bg-white text-brand hover:bg-sky-dark border-brand";
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      className={
        "inline-flex min-h-[64px] items-center justify-center gap-3 rounded-xl border-2 px-5 py-3 " +
        "text-xl font-bold shadow-sm disabled:cursor-not-allowed disabled:opacity-45 " +
        colors + " " + className
      }
    >
      {children}
    </button>
  );
}
