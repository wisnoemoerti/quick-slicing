interface ButtonProps {
  text?: string;
  onClick?: () => void;
}

const DEFAULT_BUTTON_TEXT = "Done";

export default function Button({ text = DEFAULT_BUTTON_TEXT, onClick }: ButtonProps) {
  return (
    <button
      onClick={onClick}
      className="w-85 h-10 px-5 py-2.5 rounded bg-button-primary hover:bg-button-hover active:bg-button-primary text-text-primary transition-colors cursor-pointer"
    >
      {text}
    </button>
  );
}
