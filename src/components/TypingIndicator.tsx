import { Avatar, AvatarFallback } from "./ui/avatar";
import { Bot } from "lucide-react";

export function TypingIndicator() {
  return (
    <div className="flex gap-3 mb-6">
      <Avatar className="w-8 h-8 bg-blue-500 flex-shrink-0">
        <AvatarFallback className="bg-blue-500 text-white">
          <Bot className="w-4 h-4" />
        </AvatarFallback>
      </Avatar>
      
      <div className="bg-gray-100 rounded-2xl px-4 py-3 max-w-[70%]">
        <div className="flex space-x-1">
          <div className="w-2 h-2 bg-gray-400 rounded-full animate-pulse"></div>
          <div className="w-2 h-2 bg-gray-400 rounded-full animate-pulse delay-100"></div>
          <div className="w-2 h-2 bg-gray-400 rounded-full animate-pulse delay-200"></div>
        </div>
      </div>
    </div>
  );
}