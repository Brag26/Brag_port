import { MessageSquare, X, Send, Minimize2, Sparkles, RotateCcw } from 'lucide-react';
import { useState, useRef, useEffect } from 'react';

interface Message {
  id: string;
  text: string;
  sender: 'user' | 'bot';
  timestamp: Date;
}

const SUGGESTED_PROMPTS = [
  "Tell me about the AI Voice Receptionist project",
  "What automation tools does Sree work with?",
  "How can AI help my business?",
  "What's the Multi-Agent Workflow system?",
  "Show me Sree's tech stack",
  "Can you build custom AI solutions?",
  "What industries has Sree worked with?",
  "Tell me about the AR food visualization"
];

const INITIAL_MESSAGE: Message = {
  id: '1',
  text: "Hi! I'm Sree's AI assistant. I can answer questions about his work, projects, and expertise. How can I help you today?",
  sender: 'bot',
  timestamp: new Date()
};

export default function ChatBot() {
  const [isOpen, setIsOpen] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [showSuggestions, setShowSuggestions] = useState(true);
  const [messages, setMessages] = useState<Message[]>([INITIAL_MESSAGE]);
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleReset = () => {
    setMessages([{
      ...INITIAL_MESSAGE,
      id: Date.now().toString(),
      timestamp: new Date()
    }]);
    setShowSuggestions(true);
    setInputText('');
    setIsTyping(false);
  };

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputText.trim()) return;

    // Hide suggestions after first message
    setShowSuggestions(false);

    const userMessage: Message = {
      id: Date.now().toString(),
      text: inputText,
      sender: 'user',
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputText('');
    setIsTyping(true);

    try {
      // Connect directly to VAPI API for chat
      const response = await fetch('https://api.vapi.ai/assistant/message', {
        method: 'POST',
        headers: {
          'Authorization': 'Bearer YOUR_VAPI_API_KEY', // Replace with your VAPI API key
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          assistantId: '9fcc44c4-820c-47d9-8b77-d914dd839c85',
          message: {
            role: 'user',
            content: inputText
          },
          conversationHistory: messages.slice(-5).map(msg => ({
            role: msg.sender === 'user' ? 'user' : 'assistant',
            content: msg.text
          }))
        })
      });

      if (response.ok) {
        const data = await response.json();
        const botMessage: Message = {
          id: (Date.now() + 1).toString(),
          text: data.message || data.response || data.content || "Thanks for your message! I'll get back to you shortly.",
          sender: 'bot',
          timestamp: new Date()
        };
        setMessages(prev => [...prev, botMessage]);
      } else {
        // Fallback response if API fails
        const fallbackMessage: Message = {
          id: (Date.now() + 1).toString(),
          text: "I'm currently experiencing some technical difficulties. Please try using the 'Talk to Sree' button for voice assistance, or reach out via email at bragadeeshsundararajan@rocketmail.com.",
          sender: 'bot',
          timestamp: new Date()
        };
        setMessages(prev => [...prev, fallbackMessage]);
      }
    } catch (error) {
      // Error handling with helpful fallback
      const errorMessage: Message = {
        id: (Date.now() + 1).toString(),
        text: "I apologize, but I'm having trouble connecting right now. You can call me using the 'Talk to Sree' button or email bragadeeshsundararajan@rocketmail.com directly.",
        sender: 'bot',
        timestamp: new Date()
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsTyping(false);
    }
  };

  const handleSuggestedPrompt = (prompt: string) => {
    setInputText(prompt);
    setShowSuggestions(false);
  };

  if (!isOpen) {
    return (
      <button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-8 left-8 z-50 w-16 h-16 bg-gradient-to-r from-teal-500 to-cyan-500 hover:from-teal-400 hover:to-cyan-400 rounded-full shadow-2xl shadow-teal-500/30 hover:shadow-teal-500/50 flex items-center justify-center transition-all duration-300 hover:scale-110 group"
        aria-label="Open chat"
      >
        <MessageSquare className="w-7 h-7 text-white group-hover:scale-110 transition-transform" />
        <div className="absolute -top-1 -right-1 w-4 h-4 bg-emerald-400 rounded-full animate-pulse"></div>
      </button>
    );
  }

  return (
    <div 
      className={`fixed bottom-8 left-8 z-50 w-[420px] transition-all duration-300 ${
        isMinimized ? 'h-16' : 'h-[600px]'
      }`}
      style={{ maxWidth: 'calc(100vw - 32px)' }}
    >
      <div className="relative h-full backdrop-blur-2xl bg-gradient-to-br from-slate-900/95 to-slate-800/95 border border-white/10 rounded-2xl shadow-2xl overflow-hidden flex flex-col">
        {/* Glow effect */}
        <div className="absolute inset-0 bg-gradient-to-br from-teal-500/10 via-transparent to-cyan-500/10 pointer-events-none"></div>

        {/* Header */}
        <div className="relative p-4 border-b border-white/10 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-teal-500/20 to-cyan-500/20 rounded-full flex items-center justify-center">
              <MessageSquare className="w-5 h-5 text-teal-400" />
            </div>
            <div>
              <h3 className="text-white font-medium">Chat with Sree's AI</h3>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse"></div>
                <span className="text-xs text-gray-400">Online</span>
              </div>
            </div>
          </div>
          
          <div className="flex items-center gap-2">
            <button
              onClick={handleReset}
              className="w-8 h-8 backdrop-blur-xl bg-white/5 hover:bg-white/10 border border-white/10 hover:border-teal-400/50 rounded-lg flex items-center justify-center transition-all group"
              title="Reset conversation"
            >
              <RotateCcw className="w-4 h-4 text-gray-400 group-hover:text-white group-hover:rotate-180 transition-all duration-300" />
            </button>
            <button
              onClick={() => setIsMinimized(!isMinimized)}
              className="w-8 h-8 backdrop-blur-xl bg-white/5 hover:bg-white/10 border border-white/10 hover:border-teal-400/50 rounded-lg flex items-center justify-center transition-all"
            >
              <Minimize2 className="w-4 h-4 text-gray-400 hover:text-white" />
            </button>
            <button
              onClick={() => setIsOpen(false)}
              className="w-8 h-8 backdrop-blur-xl bg-white/5 hover:bg-white/10 border border-white/10 hover:border-teal-400/50 rounded-lg flex items-center justify-center transition-all"
            >
              <X className="w-4 h-4 text-gray-400 hover:text-white" />
            </button>
          </div>
        </div>

        {!isMinimized && (
          <>
            {/* Messages */}
            <div className="relative flex-1 overflow-y-auto p-4 space-y-4">
              {messages.map((message) => (
                <div
                  key={message.id}
                  className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[80%] px-4 py-3 rounded-2xl ${
                      message.sender === 'user'
                        ? 'bg-gradient-to-r from-teal-500 to-cyan-500 text-white'
                        : 'backdrop-blur-xl bg-white/10 border border-white/10 text-gray-100'
                    }`}
                  >
                    <p className="text-sm leading-relaxed">{message.text}</p>
                    <span className={`text-xs mt-1 block ${
                      message.sender === 'user' ? 'text-white/70' : 'text-gray-500'
                    }`}>
                      {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </span>
                  </div>
                </div>
              ))}

              {/* Suggested Prompts */}
              {showSuggestions && messages.length === 1 && (
                <div className="space-y-3 pt-2">
                  <div className="flex items-center gap-2 text-gray-400 text-xs">
                    <Sparkles className="w-4 h-4 text-teal-400" />
                    <span>Try asking about...</span>
                  </div>
                  <div className="grid grid-cols-1 gap-2">
                    {SUGGESTED_PROMPTS.slice(0, 4).map((prompt, index) => (
                      <button
                        key={index}
                        onClick={() => handleSuggestedPrompt(prompt)}
                        className="text-left px-4 py-3 backdrop-blur-xl bg-white/5 hover:bg-white/10 border border-white/10 hover:border-teal-400/50 rounded-xl text-sm text-gray-300 hover:text-white transition-all"
                      >
                        {prompt}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {isTyping && (
                <div className="flex justify-start">
                  <div className="backdrop-blur-xl bg-white/10 border border-white/10 px-4 py-3 rounded-2xl">
                    <div className="flex gap-2">
                      <div className="w-2 h-2 bg-teal-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
                      <div className="w-2 h-2 bg-teal-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
                      <div className="w-2 h-2 bg-teal-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
                    </div>
                  </div>
                </div>
              )}

              <div ref={messagesEndRef} />
            </div>

            {/* Input */}
            <form onSubmit={handleSendMessage} className="relative p-4 border-t border-white/10">
              <div className="flex gap-3">
                <input
                  type="text"
                  value={inputText}
                  onChange={(e) => setInputText(e.target.value)}
                  placeholder="Type your message..."
                  className="flex-1 px-4 py-3 backdrop-blur-xl bg-white/5 border border-white/10 rounded-xl text-white text-sm placeholder-gray-500 focus:outline-none focus:border-teal-400/50 transition-all"
                />
                <button
                  type="submit"
                  disabled={!inputText.trim() || isTyping}
                  className="px-4 py-3 bg-gradient-to-r from-teal-500 to-cyan-500 hover:from-teal-400 hover:to-cyan-400 disabled:from-gray-600 disabled:to-gray-700 disabled:cursor-not-allowed rounded-xl transition-all duration-300 shadow-lg shadow-teal-500/30 hover:shadow-teal-500/50 flex items-center justify-center"
                >
                  <Send className="w-5 h-5 text-white" />
                </button>
              </div>
            </form>
          </>
        )}
      </div>
    </div>
  );
}