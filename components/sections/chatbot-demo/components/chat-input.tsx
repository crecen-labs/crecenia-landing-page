import { FormEvent } from "react";
import { Send } from "lucide-react";

interface ChatInputProps {
  value: string;
  onChange: (value: string) => void;
  onSubmit: () => void;
  isTyping: boolean;
}

export function ChatInput({ value, onChange, onSubmit, isTyping }: ChatInputProps) {
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    onSubmit();
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="sticky bottom-0 border-t border-brand-accent/20 bg-white/80 p-4 backdrop-blur-md"
    >
      <div className="flex items-center gap-3 rounded-full border border-brand-accent/40 bg-brand-white px-4 py-2.5 shadow-sm focus-within:border-brand-primary focus-within:shadow-brand-primary/30">
        <input
          value={value}
          onChange={(event) => onChange(event.target.value)}
          placeholder="Escribe tu mensaje como si hablaras con un asistente real..."
          className="flex-1 border-none bg-transparent font-inter text-sm text-brand-primary placeholder:text-brand-muted focus:outline-none"
          disabled={isTyping}
        />
        <button
          type="submit"
          disabled={isTyping || !value.trim()}
          className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-primary text-white transition-colors hover:bg-brand-secondary disabled:cursor-not-allowed disabled:bg-brand-accent/40"
        >
          <Send className="h-4 w-4" />
        </button>
      </div>
    </form>
  );
}
