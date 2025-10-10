import { Avatar, AvatarFallback } from "./ui/avatar";
import { Bot, User } from "lucide-react";

interface ChatMessageProps {
  message: string;
  isBot: boolean;
  timestamp: string;
}

export function ChatMessage({ message, isBot, timestamp }: ChatMessageProps) {
  return (
    <div className={`flex gap-3 mb-6 ${isBot ? 'justify-start' : 'justify-end'}`}>
      {isBot && (
        <Avatar className="w-8 h-8 bg-blue-500 flex-shrink-0">
          <AvatarFallback className="bg-blue-500 text-white">
            <Bot className="w-4 h-4" />
          </AvatarFallback>
        </Avatar>
      )}
      
      <div className={`max-w-[70%] ${isBot ? 'order-2' : 'order-1'}`}>
        <div
          className={`rounded-2xl px-4 py-3 ${
            isBot
              ? 'bg-gray-100 text-gray-800'
              : 'bg-blue-500 text-white'
          }`}
        >
          <p className="break-words">{message}</p>
        </div>
        <span className="text-xs text-gray-500 mt-1 block">
          {timestamp}
        </span>
      </div>

      {!isBot && (
        <Avatar className="w-8 h-8 bg-blue-400 flex-shrink-0">
          <AvatarFallback className="bg-blue-400 text-white">
            <User className="w-4 h-4" />
          </AvatarFallback>
        </Avatar>
      )}
    </div>
  );
}