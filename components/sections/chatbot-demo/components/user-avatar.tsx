import { User } from "lucide-react";

export function UserAvatar() {
  return (
    <div className="flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center shadow-md bg-brand-primary/10 border-2 border-brand-primary">
      <User className="w-4 h-4 text-brand-primary" />
    </div>
  );
}
