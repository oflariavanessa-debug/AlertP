import { useState, useRef, useEffect } from "react";
import { ShieldCheck, Send, Bot, User, ArrowLeft } from "lucide-react";
import { Link } from "react-router";
import { cn } from "../utils/cn";
import { motion } from "motion/react";

export function ChatScreen() {
  const [messages, setMessages] = useState([
    { id: 1, type: "bot", text: "Magandang araw! Ako si Alerto AI. May natanggap ka bang kahina-hinalang text o link? Paano kita matutulungan ngayon?" }
  ]);
  const [input, setInput] = useState("");
  const endOfMessagesRef = useRef<HTMLDivElement>(null);

  const handleSend = () => {
    if (!input.trim()) return;
    
    setMessages(prev => [...prev, { id: Date.now(), type: "user", text: input }]);
    setInput("");

    // Mock bot reply
    setTimeout(() => {
      setMessages(prev => [...prev, { 
        id: Date.now(), 
        type: "bot", 
        text: "Salamat sa impormasyon. Batay sa aking pagsusuri, maaari itong isang scam. Huwag ibigay ang iyong OTP o personal na detalye. Mas mabuting i-block ang numero." 
      }]);
    }, 1500);
  };

  useEffect(() => {
    endOfMessagesRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  return (
    <div className="flex flex-col h-full bg-white relative">
      {/* Header */}
      <header className="px-6 py-4 flex items-center gap-4 bg-emerald-600 text-white z-10 shadow-md">
        <Link to="/" className="p-2 -ml-2 rounded-full hover:bg-emerald-500 transition-colors">
          <ArrowLeft size={24} />
        </Link>
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center">
            <Bot size={24} className="text-emerald-600" />
          </div>
          <div>
            <h1 className="text-lg font-bold">Alerto AI</h1>
            <p className="text-xs text-emerald-100 flex items-center gap-1">
              <span className="w-2 h-2 rounded-full bg-green-300"></span> Online
            </p>
          </div>
        </div>
      </header>

      {/* Chat Area */}
      <main className="flex-1 overflow-y-auto p-6 bg-gray-50 flex flex-col gap-4">
        {messages.map((msg) => (
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            key={msg.id} 
            className={cn(
              "flex gap-3 max-w-[85%]",
              msg.type === "user" ? "ml-auto flex-row-reverse" : "mr-auto"
            )}
          >
            <div className={cn(
              "w-8 h-8 rounded-full flex items-center justify-center shrink-0 mt-auto",
              msg.type === "user" ? "bg-gray-200 text-gray-600" : "bg-emerald-100 text-emerald-600"
            )}>
              {msg.type === "user" ? <User size={16} /> : <Bot size={16} />}
            </div>
            <div className={cn(
              "p-4 rounded-2xl text-sm leading-relaxed shadow-sm",
              msg.type === "user" 
                ? "bg-emerald-600 text-white rounded-br-sm" 
                : "bg-white text-gray-800 border border-gray-100 rounded-bl-sm"
            )}>
              {msg.text}
            </div>
          </motion.div>
        ))}
        <div ref={endOfMessagesRef} />
      </main>

      {/* Input Area */}
      <div className="p-4 bg-white border-t border-gray-100">
        <div className="flex items-end gap-2 bg-gray-50 p-2 rounded-3xl border border-gray-200 focus-within:border-emerald-500 focus-within:ring-1 focus-within:ring-emerald-500 transition-all">
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Magtanong dito..."
            className="flex-1 max-h-32 min-h-[44px] bg-transparent outline-none resize-none p-3 text-sm text-gray-800 placeholder:text-gray-400"
            rows={1}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                handleSend();
              }
            }}
          />
          <button 
            onClick={handleSend}
            disabled={!input.trim()}
            className="w-11 h-11 rounded-full bg-emerald-600 text-white flex items-center justify-center shrink-0 disabled:bg-gray-300 disabled:text-gray-500 transition-colors mb-1 mr-1"
          >
            <Send size={18} className="ml-1" />
          </button>
        </div>
      </div>
    </div>
  );
}
