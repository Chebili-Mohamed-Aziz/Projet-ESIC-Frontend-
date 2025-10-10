import { Avatar, AvatarFallback } from "./ui/avatar";
import { Bot, LogOut, User } from "lucide-react";
import { Button } from "./ui/button";

export function ChatHeader() {
  return (
    <div className="flex items-center justify-between p-4 bg-white border-b border-gray-200 shadow-sm">
      <div className="flex items-center gap-3">
        <Avatar className="w-10 h-10 bg-blue-500">
          <AvatarFallback className="bg-blue-500 text-white">
            <Bot className="w-5 h-5" />
          </AvatarFallback>
        </Avatar>
        <div>
          <h1 className="text-gray-900">Assistant IA</h1>
          <p className="text-sm text-green-500">En ligne</p>
        </div>
      </div>
      
      <div className="flex items-center gap-2">
        <Avatar className="w-8 h-8 bg-blue-400">
          <AvatarFallback className="bg-blue-400 text-white">
            <User className="w-4 h-4" />
          </AvatarFallback>
        </Avatar>
        
        <Button 
          variant="ghost" 
          size="sm" 
          className="text-gray-500 hover:text-red-600 hover:bg-red-50 gap-2"
          onClick={() => console.log("Déconnexion...")}
        >
          <LogOut className="w-4 h-4" />
          Déconnexion
        </Button>
      </div>
    </div>
  );
}