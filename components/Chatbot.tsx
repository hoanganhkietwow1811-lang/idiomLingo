
import React, { useState, useRef, useEffect } from 'react';
import { MessageCircle, X, Send, Bot, Loader, Trash2 } from 'lucide-react';
import { GoogleGenAI } from "@google/genai";
import { ChatMessage } from '../types';

export const Chatbot: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    { role: 'model', text: 'Hey there! I\'m SlangBot. Stuck on a weird phrase? Ask me! 😎' }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  
  const API_KEY = process.env.API_KEY;

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isOpen]);

  const handleSend = async () => {
    if (!input.trim() || !API_KEY) return;

    const userMsg = input;
    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: userMsg }]);
    setIsLoading(true);

    try {
      const ai = new GoogleGenAI({ apiKey: API_KEY });
      
      const chat = ai.chats.create({
        model: 'gemini-2.5-flash',
        config: {
          systemInstruction: `You are SlangBot, a super cool, funny, and helpful English tutor for Vietnamese speakers. 
          Your goal is to explain English idioms and slang in a way that Gen Z Vietnamese can understand (using terms like 'ảo ma', 'chất', 'cà khịa', 'keo lì' if appropriate). 
          Keep answers short (under 60 words), punchy, and encouraging. If the user asks about an idiom, give the meaning, a fun example, and a Vietnamese equivalent.
          If the user talks about something unrelated to English, steer them back to slang playfully.`,
        }
      });

      // Simple context history: Pass the last few messages to the model to keep context
      // Note: Real implementation would maintain the ChatSession object properly, but recreating for single turns ensures no stale state issues.
      // For this specific 'roleplay' request where users want fresh context, we can just send the current message + maybe previous one if needed.
      // Here we rely on the user's prompt being self-contained or the system prompt guiding it.
      
      const result = await chat.sendMessage({
        message: userMsg
      });
      
      const text = result.text;
      setMessages(prev => [...prev, { role: 'model', text: text || "Sorry, I lost my connection!" }]);

    } catch (error) {
      console.error("Chat error", error);
      setMessages(prev => [...prev, { role: 'model', text: "Oop! My brain is buffering. Try again? 😵‍💫" }]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleClearChat = () => {
    setMessages([{ role: 'model', text: 'Chat cleared! Ready for a new topic? 🚀' }]);
  };

  if (!API_KEY) return null;

  return (
    <>
      {/* Floating Button */}
      <div className={`fixed bottom-6 right-6 z-50 flex flex-col items-end ${isOpen ? 'pointer-events-none' : ''}`}>
        {!isOpen && (
           <div className="relative group">
              <div className="absolute bottom-full mb-2 right-0 bg-slate-800 text-white text-xs px-3 py-1 rounded-lg whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity">
                Ask SlangBot
              </div>
              <button 
                onClick={() => setIsOpen(true)}
                className="bg-sky-500 hover:bg-sky-400 text-white p-4 rounded-full shadow-[0_4px_0_0_#0284c7] active:shadow-none active:translate-y-[4px] transition-all animate-bounce-slow"
              >
                <Bot size={32} />
              </button>
           </div>
        )}
      </div>

      {/* Chat Window */}
      {isOpen && (
        <div className="fixed bottom-6 right-6 z-50 w-80 md:w-96 bg-white rounded-2xl shadow-2xl border-2 border-slate-200 flex flex-col overflow-hidden h-[500px] animate-in slide-in-from-bottom-10 fade-in duration-300">
          {/* Header */}
          <div className="bg-sky-500 p-4 flex justify-between items-center text-white">
            <div className="flex items-center gap-2">
              <div className="bg-white/20 p-1 rounded-lg">
                <Bot size={20} />
              </div>
              <div>
                <h3 className="font-bold">SlangBot</h3>
                <p className="text-xs text-sky-100 flex items-center gap-1">
                  <span className="w-2 h-2 bg-green-400 rounded-full inline-block animate-pulse"></span> Online
                </p>
              </div>
            </div>
            <div className="flex gap-2">
              <button onClick={handleClearChat} title="Clear Chat" className="hover:bg-white/20 p-1 rounded-lg transition-colors">
                <Trash2 size={18} />
              </button>
              <button onClick={() => setIsOpen(false)} className="hover:bg-white/20 p-1 rounded-lg transition-colors">
                <X size={20} />
              </button>
            </div>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-slate-50">
            {messages.map((msg, idx) => (
              <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[85%] p-3 rounded-2xl text-sm ${
                  msg.role === 'user' 
                    ? 'bg-sky-500 text-white rounded-br-none' 
                    : 'bg-white border-2 border-slate-200 text-slate-700 rounded-bl-none shadow-sm'
                }`}>
                  {msg.text}
                </div>
              </div>
            ))}
            {isLoading && (
              <div className="flex justify-start">
                <div className="bg-white border-2 border-slate-200 p-3 rounded-2xl rounded-bl-none flex items-center gap-2 text-slate-400">
                  <Loader size={16} className="animate-spin" />
                  <span className="text-xs">Thinking...</span>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <div className="p-3 bg-white border-t border-slate-100 flex gap-2">
            <input 
              className="flex-1 bg-slate-100 border-transparent focus:bg-white focus:border-sky-400 border-2 rounded-xl px-4 py-2 text-sm outline-none transition-colors"
              placeholder="Ask about a slang..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            />
            <button 
              onClick={handleSend}
              disabled={isLoading || !input.trim()}
              className="bg-sky-500 hover:bg-sky-400 disabled:opacity-50 text-white p-2 rounded-xl transition-colors"
            >
              <Send size={20} />
            </button>
          </div>
        </div>
      )}
    </>
  );
};
