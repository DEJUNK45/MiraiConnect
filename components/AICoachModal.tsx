import React, { useState, useEffect, useRef } from 'react';
import { X, Mic, Send, Bot, User as UserIcon, MicOff, SpellCheck } from 'lucide-react';
import { createInterviewChat, sendMessageStream } from '../services/geminiService';
import { ChatMessage } from '../types';
import { Chat } from "@google/genai";

interface AICoachModalProps {
  isOpen: boolean;
  onClose: () => void;
  jobLabel: string;
}

const AICoachModal: React.FC<AICoachModalProps> = ({ isOpen, onClose, jobLabel }) => {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [chatSession, setChatSession] = useState<Chat | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Speech Recognition State
  const [isListening, setIsListening] = useState(false);
  const recognitionRef = useRef<any>(null);

  useEffect(() => {
    if (isOpen && !chatSession) {
      // Initialize chat
      const chat = createInterviewChat(jobLabel);
      setChatSession(chat);
      setMessages([]);
      
      // Auto-start conversation
      setIsLoading(true);
      sendMessageStream(chat, "Start the interview, please introduce yourself first.", (text) => {
        setMessages([{ role: 'model', text }]);
      }).then(() => setIsLoading(false));
    }
  }, [isOpen, jobLabel, chatSession]);

  useEffect(() => {
    if (isOpen && messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isOpen]);

  // Initialize Speech Recognition
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
      if (SpeechRecognition) {
        const recognition = new SpeechRecognition();
        recognition.continuous = false;
        recognition.lang = 'ja-JP'; // Set to Japanese for interview practice
        recognition.interimResults = false;

        recognition.onresult = (event: any) => {
          const transcript = event.results[0][0].transcript;
          if (transcript) {
            // Append text instead of replacing it, for better user experience
            setInput((prev) => prev ? `${prev} ${transcript}` : transcript);
          }
        };

        recognition.onend = () => {
          setIsListening(false);
        };

        recognition.onerror = (event: any) => {
          console.error("Speech recognition error", event.error);
          setIsListening(false);
        };

        recognitionRef.current = recognition;
      }
    }
  }, []);

  const toggleListening = () => {
    if (!recognitionRef.current) {
      alert("Browser Anda tidak mendukung fitur input suara.");
      return;
    }

    if (isListening) {
      recognitionRef.current.stop();
      setIsListening(false);
    } else {
      try {
        recognitionRef.current.start();
        setIsListening(true);
      } catch (error) {
        console.error("Error starting recognition:", error);
        setIsListening(false);
      }
    }
  };

  const handleSend = async () => {
    if (!input.trim() || !chatSession) return;

    const userMsg = input;
    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: userMsg }]);
    setIsLoading(true);

    // Create a placeholder for the AI response
    setMessages(prev => [...prev, { role: 'model', text: '', isThinking: true }]);

    await sendMessageStream(chatSession, userMsg, (streamedText) => {
        setMessages(prev => {
            const newHistory = [...prev];
            // Update the last message (which is the model's response)
            const lastMsg = newHistory[newHistory.length - 1];
            if (lastMsg.role === 'model') {
                lastMsg.text = streamedText;
                lastMsg.isThinking = false;
            }
            return newHistory;
        });
    });
    
    setIsLoading(false);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm transition-opacity duration-300">
      <div className="bg-white rounded-2xl w-full max-w-2xl h-[600px] flex flex-col shadow-2xl overflow-hidden animate-fade-in transform transition-all">
        {/* Header */}
        <div className="bg-indigo-600 p-4 flex justify-between items-center text-white shadow-md z-10">
            <div className="flex items-center gap-3">
                <div className="p-2 bg-indigo-500 rounded-lg shadow-inner">
                    <Bot size={24} />
                </div>
                <div>
                    <h3 className="font-bold text-lg leading-tight">AI Interview Coach</h3>
                    <p className="text-xs text-indigo-100 flex items-center gap-1">
                      <SpellCheck size={12} /> Feedback Grammar & Pronunciation: ON
                    </p>
                </div>
            </div>
            <button onClick={onClose} className="p-2 hover:bg-indigo-500 rounded-full transition">
                <X size={20} />
            </button>
        </div>

        {/* Chat Area */}
        <div className="flex-1 overflow-y-auto p-4 bg-gray-50 space-y-4">
            {messages.map((msg, idx) => (
                <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                    <div className={`flex gap-3 max-w-[85%] ${msg.role === 'user' ? 'flex-row-reverse' : 'flex-row'}`}>
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 shadow-sm ${msg.role === 'user' ? 'bg-blue-100 text-blue-600' : 'bg-indigo-100 text-indigo-600'}`}>
                            {msg.role === 'user' ? <UserIcon size={16}/> : <Bot size={16}/>}
                        </div>
                        <div className={`p-4 rounded-2xl text-sm leading-relaxed whitespace-pre-wrap shadow-sm ${
                            msg.role === 'user' 
                                ? 'bg-blue-600 text-white rounded-tr-none' 
                                : 'bg-white text-gray-800 border border-gray-200 rounded-tl-none'
                        }`}>
                            {msg.text}
                            {msg.isThinking && <span className="inline-block w-2 h-4 ml-1 bg-indigo-400 animate-pulse"/>}
                        </div>
                    </div>
                </div>
            ))}
            <div ref={messagesEndRef} />
        </div>

        {/* Input Area */}
        <div className="p-4 bg-white border-t border-gray-100 shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.05)]">
            <div className="flex gap-2 items-center">
                <div className="relative flex-1">
                  <input 
                      type="text" 
                      value={input}
                      onChange={(e) => setInput(e.target.value)}
                      onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                      placeholder={isListening ? "Mendengarkan (Bicara dalam bahasa Jepang)..." : "Ketik jawaban dalam bahasa Jepang..."}
                      className={`w-full rounded-xl px-4 py-3 focus:outline-none transition-all duration-300 ${
                        isListening 
                          ? 'border-2 border-red-500 bg-red-50 text-red-900 placeholder-red-500/70 shadow-[0_0_15px_rgba(239,68,68,0.15)]' 
                          : 'border border-gray-300 focus:ring-2 focus:ring-indigo-500 focus:border-transparent'
                      }`}
                      disabled={isLoading}
                  />
                  {isListening && (
                    <div className="absolute right-3 top-1/2 -translate-y-1/2 flex space-x-1">
                      <div className="w-2 h-2 bg-red-500 rounded-full animate-bounce [animation-delay:-0.3s]"></div>
                      <div className="w-2 h-2 bg-red-500 rounded-full animate-bounce [animation-delay:-0.15s]"></div>
                      <div className="w-2 h-2 bg-red-500 rounded-full animate-bounce"></div>
                    </div>
                  )}
                </div>
                
                <button 
                    onClick={toggleListening}
                    className={`p-3 rounded-xl transition-all duration-300 flex items-center justify-center shadow-sm ${
                      isListening 
                        ? 'bg-red-500 text-white ring-4 ring-red-100 scale-105 shadow-red-500/30' 
                        : 'bg-gray-100 text-gray-600 hover:bg-gray-200 border border-gray-200 hover:scale-105'
                    }`}
                    title={isListening ? "Stop Listening" : "Voice Input (Japanese)"}
                >
                    {isListening ? (
                      <MicOff size={20} className="animate-pulse" />
                    ) : (
                      <Mic size={20} />
                    )}
                </button>

                <button 
                    onClick={handleSend}
                    disabled={isLoading || !input.trim()}
                    className="bg-indigo-600 text-white p-3 rounded-xl hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed transition shadow-sm hover:scale-105 active:scale-95"
                >
                    <Send size={20} />
                </button>
            </div>
            <p className={`text-center text-[10px] mt-2 transition-colors ${isListening ? 'text-red-500 font-medium' : 'text-gray-400'}`}>
                {isListening ? "Microphone active - Speaking Japanese..." : "AI can make mistakes. Please verify important information."}
            </p>
        </div>
      </div>
    </div>
  );
};

export default AICoachModal;