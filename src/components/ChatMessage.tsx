import { cn } from "@/lib/utils";

interface ChatMessageProps {
  message: string;
  isAi?: boolean;
}

export const ChatMessage = ({ message, isAi = false }: ChatMessageProps) => {
  return (
    <div
      className={cn(
        "p-4 rounded-lg mb-4 animate-fade-up backdrop-blur-sm",
        isAi
          ? "bg-white/80 border border-gray-200 ml-4"
          : "bg-primary/5 border border-primary/10 mr-4"
      )}
    >
      <p className="text-sm text-gray-800">{message}</p>
    </div>
  );
};