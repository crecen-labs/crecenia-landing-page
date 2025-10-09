import { Send } from "lucide-react";

export function ChatInput() {
  return (
    <div className="border-t border-brand-primary/10 p-4 bg-white/40 backdrop-blur-sm">
      <div className="flex gap-2">
        <input
          type="text"
          disabled
          placeholder="Escribe un mensaje (demo no funcional)"
          className="flex-1 px-4 py-2.5 rounded-full bg-white border border-brand-primary/20 text-brand-primary/50 font-inter text-sm placeholder:text-brand-primary/40 cursor-not-allowed"
        />
        <button
          disabled
          className="w-10 h-10 rounded-full bg-brand-primary/30 flex items-center justify-center cursor-not-allowed"
        >
          <Send className="w-4 h-4 text-brand-primary/50" />
        </button>
      </div>
    </div>
  );
}
