import { useState, useRef, useEffect } from "react";
import { Send, Trash2 } from "lucide-react";
import { Button } from "./components/ui/button";
import { Input } from "./components/ui/input";
import { Avatar, AvatarFallback } from "./components/ui/avatar";
import logoImage from './assets/logo_2.png';

interface Message {
  id: string;
  type: 'user' | 'bot';
  content: string;
  timestamp: Date;
}

interface Conversation {
  id: string;
  title: string;
  messages: Message[];
  isActive: boolean;
}

export default function App() {
  const [conversations, setConversations] = useState<Conversation[]>([]);
  const [activeChat, setActiveChat] = useState<string | null>(null);
  const [inputValue, setInputValue] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const chatContainerRef = useRef<HTMLDivElement>(null);

  const currentConversation = conversations.find(conv => conv.id === activeChat);

  // Auto-scroll to bottom
  useEffect(() => {
    if (chatContainerRef.current) {
      chatContainerRef.current.scrollTop = chatContainerRef.current.scrollHeight;
    }
  }, [currentConversation?.messages, isTyping]);

  // Simulate AI responses
  const generateAIResponse = (userMessage: string): string => {
    const responses = [
      "C'est une excellente question ! Permettez-moi de vous expliquer en détail...",
      "Voici ce que je peux vous dire à ce sujet. L'intelligence artificielle est un domaine fascinant qui...",
      "Pour répondre à votre question, il faut comprendre que...",
      "Excellente observation ! En effet, ce sujet mérite une explication approfondie...",
      "Je serais ravi de vous aider avec cette question. Voici mon analyse..."
    ];

    const randomResponse = responses[Math.floor(Math.random() * responses.length)];

    // Add some relevant content based on keywords
    if (userMessage.toLowerCase().includes('ia') || userMessage.toLowerCase().includes('intelligence')) {
      return randomResponse + " L'intelligence artificielle représente l'une des avancées technologiques les plus importantes de notre époque. Elle permet d'automatiser des tâches complexes, d'analyser d'énormes quantités de données et de prendre des décisions intelligentes. Les applications sont nombreuses : reconnaissance vocale, traitement d'images, prédictions, assistants virtuels, etc.";
    }

    if (userMessage.toLowerCase().includes('machine learning') || userMessage.toLowerCase().includes('apprentissage')) {
      return randomResponse + " L'apprentissage automatique est une branche de l'IA qui permet aux machines d'apprendre à partir de données sans être explicitement programmées pour chaque tâche. Il existe plusieurs types : apprentissage supervisé, non supervisé et par renforcement.";
    }

    return randomResponse + " Merci pour cette question intéressante. Je suis là pour vous aider avec toutes vos interrogations sur l'intelligence artificielle et les technologies connexes.";
  };

  const handleSendMessage = async () => {
    if (!inputValue.trim() || !activeChat) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      type: 'user',
      content: inputValue,
      timestamp: new Date()
    };

    // Add user message
    setConversations(prev => prev.map(conv =>
      conv.id === activeChat
        ? { ...conv, messages: [...conv.messages, userMessage] }
        : conv
    ));

    setInputValue("");
    setIsTyping(true);

    // Simulate AI response delay
    setTimeout(() => {
      const aiResponse: Message = {
        id: (Date.now() + 1).toString(),
        type: 'bot',
        content: generateAIResponse(inputValue),
        timestamp: new Date()
      };

      setConversations(prev => prev.map(conv =>
        conv.id === activeChat
          ? { ...conv, messages: [...conv.messages, aiResponse] }
          : conv
      ));

      setIsTyping(false);
    }, 1500 + Math.random() * 2000); // Random delay between 1.5-3.5s
  };

  const handleNewChat = () => {
    const newChatId = `chat-${Date.now()}`;
    const newChat: Conversation = {
      id: newChatId,
      title: "Nouvelle conversation",
      messages: [],
      isActive: true
    };

    setConversations(prev => [
      ...prev.map(conv => ({ ...conv, isActive: false })),
      newChat
    ]);
    setActiveChat(newChatId);
  };

  const handleSelectChat = (chatId: string) => {
    setConversations(prev => prev.map(conv => ({
      ...conv,
      isActive: conv.id === chatId
    })));
    setActiveChat(chatId);
  };

  const handleDeleteChat = (chatId: string, e: React.MouseEvent) => {
    e.stopPropagation(); // Empêche la sélection de la conversation lors du clic sur supprimer

    setConversations(prev => {
      const updatedConversations = prev.filter(conv => conv.id !== chatId);

      // Si on supprime la conversation active, sélectionner la première disponible
      if (chatId === activeChat) {
        if (updatedConversations.length > 0) {
          const newActiveChat = updatedConversations[0];
          setActiveChat(newActiveChat.id);
          return updatedConversations.map(conv => ({
            ...conv,
            isActive: conv.id === newActiveChat.id
          }));
        } else {
          // Aucune conversation restante
          setActiveChat(null);
          return [];
        }
      }

      return updatedConversations;
    });
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  return (
    <div className="flex h-screen bg-gray-50">
      {/* Sidebar */}
      <div className="w-64 bg-white border-r border-gray-200 flex flex-col">
        {/* Logo */}
        <div className="p-6 border-b border-gray-100">
          <img
            src={logoImage}
            alt="Logo"
            className="h-8 w-auto"
          />
        </div>

        {/* New Chat Button */}
        <div className="p-4">
          <Button
            onClick={handleNewChat}
            className="w-full bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white rounded-lg py-3"
          >
            ✨ New Chat
          </Button>
        </div>

        {/* Chat List */}
        <div className="flex-1 px-4 pb-4 overflow-y-auto">
          <div className="space-y-1">
            {conversations.map((conv) => (
              <div
                key={conv.id}
                className={`group relative rounded-lg ${conv.isActive
                  ? 'bg-blue-50 text-blue-600 border border-blue-200'
                  : 'text-gray-600 hover:bg-gray-50'
                  }`}
              >
                <button
                  onClick={() => handleSelectChat(conv.id)}
                  className="w-full text-left px-3 py-2 text-sm flex items-center gap-2"
                >
                  <span className={`w-2 h-2 rounded-full ${conv.isActive ? 'bg-blue-500' : 'bg-gray-300'}`}></span>
                  <span className="truncate flex-1">{conv.title}</span>
                </button>

                {/* Bouton de suppression */}
                <button
                  onClick={(e) => handleDeleteChat(conv.id, e)}
                  className="absolute right-2 top-1/2 transform -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity p-1 rounded hover:bg-red-100 text-gray-400 hover:text-red-600"
                  title="Supprimer la conversation"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        {/* Header */}
        <div className="bg-white border-b border-gray-200 px-6 py-4">
          <div className="flex items-center justify-between">
            <h1 className="text-xl text-gray-900">Chat UI</h1>

            <div className="flex items-center gap-4">
              {/* User Avatar */}
              <Avatar className="w-8 h-8">
                <AvatarFallback className="bg-blue-500 text-white text-sm">U</AvatarFallback>
              </Avatar>
            </div>
          </div>
        </div>

        {/* Chat Content */}
        <div ref={chatContainerRef} className="flex-1 overflow-y-auto p-6">
          <div className="max-w-4xl mx-auto">
            {/* Model Selection */}

            {!currentConversation ? (
              <div className="text-center text-gray-500 py-16">
                <div className="text-6xl mb-4">💬</div>
                <h2 className="text-xl mb-2">Bienvenue dans votre assistant IA</h2>
                <p className="text-sm">Cliquez sur "New Chat" pour commencer une nouvelle conversation</p>
              </div>
            ) : currentConversation.messages.length === 0 ? (
              <div className="text-center text-gray-500 text-sm mb-8">
                Commencez une nouvelle conversation...
              </div>
            ) : (
              <div className="text-center text-gray-500 text-sm mb-8">
              </div>
            )}

            {/* Messages */}
            {currentConversation && currentConversation.messages.map((message) => (
              <div key={message.id} className="flex items-start gap-4 mb-8">
                <Avatar className={`w-8 h-8 ${message.type === 'user' ? 'bg-gray-100' : 'bg-blue-500'}`}>
                  <AvatarFallback className={message.type === 'user' ? 'text-gray-600' : 'text-white'}>
                    {message.type === 'user' ? '👤' : '🤖'}
                  </AvatarFallback>
                </Avatar>
                <div className="flex-1">
                  <div className="text-gray-900 mb-2 whitespace-pre-wrap">
                    {message.content}
                  </div>
                </div>
              </div>
            ))}

            {/* Typing Indicator */}
            {isTyping && (
              <div className="flex items-start gap-4 mb-8">
                <Avatar className="w-8 h-8 bg-blue-500">
                  <AvatarFallback className="text-white">🤖</AvatarFallback>
                </Avatar>
                <div className="flex-1">
                  <div className="text-gray-500 italic">L'IA est en train d'écrire...</div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Input Area */}
        <div className="border-t border-gray-200 bg-white p-6">
          <div className="max-w-4xl mx-auto">
            <div className="flex gap-4">
              <div className="flex-1">
                <Input
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  onKeyPress={handleKeyPress}
                  placeholder="Tapez votre message ici..."
                  className="w-full h-12 px-4 border-gray-200 rounded-lg"
                  disabled={isTyping || !activeChat}
                />
              </div>
              <Button
                onClick={handleSendMessage}
                disabled={!inputValue.trim() || isTyping || !activeChat}
                className="h-12 px-8 bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white rounded-lg disabled:opacity-50"
              >
                <Send className="w-4 h-4 mr-2" />
                Submit
              </Button>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="bg-white border-t border-gray-100 px-6 py-4">
          <div className="max-w-4xl mx-auto flex items-center justify-center text-xs text-gray-500">
            <div className="flex items-center gap-6">
              <div className="flex gap-4">
                <a href="#" className="hover:text-gray-700">Homepage</a>
                <a href="#" className="hover:text-gray-700">License</a>
                <a href="#" className="hover:text-gray-700">Terms of Use</a>
                <a href="#" className="hover:text-gray-700">Privacy Policy</a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
