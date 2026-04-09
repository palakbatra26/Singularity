"use client";
import { useState, useRef, useEffect } from "react";
import Navbar from "../../components/Navbar";

export default function Workspace() {
  const [input, setInput] = useState("");
  const [selectedModel, setSelectedModel] = useState("GPT-4o");
  const [messages, setMessages] = useState([
    { role: 'assistant', content: 'The technological singularity is a hypothetical future point in time at which technological growth becomes uncontrollable and irreversible, resulting in unforeseeable changes to human civilization.\n\nIn the context of AI, it usually refers to the emergence of Artificial General Intelligence (AGI) that can recursively self-improve exponentially, creating superintelligence far beyond cognitive human capacity.' }
  ]);
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef(null);

  const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api";

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = async (e) => {
    e.preventDefault();
    if (!input.trim() || loading) return;

    const userMessage = input;
    setInput("");
    setMessages(prev => [...prev, { role: 'user', content: userMessage }]);
    setLoading(true);

    try {
      const response = await fetch(`${API_URL}/chat`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: userMessage, model: selectedModel })
      });
      const data = await response.json();
      setMessages(prev => [...prev, { role: 'assistant', content: data.response || "No response received." }]);
    } catch (err) {
      setMessages(prev => [...prev, { role: 'assistant', content: "Neural link failure. Unable to reach backend processing unit." }]);
    } finally {
      setLoading(false);
    }
  };

  const models = [
    { name: "GPT-4o", label: "Primary (GPT-4o)", color: "#b6e5ed" },
    { name: "Claude 3.5", label: "Creative (Claude 3.5)", color: "#9ebaff" },
    { name: "Gemini Flash", label: "Fast (Gemini Flash)", color: "#ffffff" }
  ];

  return (
    <main className="pt-28 pb-8 px-8 h-[100dvh] w-full flex gap-6 overflow-hidden bg-black text-white">
      <Navbar />
      <aside className="w-80 glass-panel flex flex-col h-full rounded-2xl overflow-hidden shrink-0 hidden lg:flex border-white/5">
        <div className="p-6 border-b border-white/10">
          <h2 className="font-orbitron text-lg text-[#b6e5ed] font-bold tracking-wider mb-4">MODELS</h2>
          <div className="flex flex-col gap-2">
            {models.map((m) => (
              <button 
                key={m.name}
                onClick={() => setSelectedModel(m.name)}
                className={`glass-button w-full py-3 px-4 text-left font-medium transition-all ${
                  selectedModel === m.name 
                    ? "border-[rgba(182,229,237,0.6)] shadow-[0_0_15px_rgba(182,229,237,0.3)] opacity-100" 
                    : "opacity-60 hover:opacity-100"
                } text-sm`}
              >
                <span className="mr-2" style={{ color: selectedModel === m.name ? m.color : '#666' }}>●</span> {m.label}
              </button>
            ))}
          </div>
        </div>
        
        <div className="p-6 flex-1 overflow-y-auto">
          <h2 className="font-orbitron text-sm text-gray-400 font-bold tracking-wider mb-4">HISTORY</h2>
          <div className="flex flex-col gap-3">
            {['Quantum Computing', 'Neural Networks', 'Bio-Intelligence'].map((title, i) => (
              <div key={i} className="p-3 rounded-xl bg-white/5 hover:bg-white/10 cursor-pointer transition-colors border border-transparent hover:border-white/10 text-sm">
                <div className="truncate text-gray-200">{title} Extrapolations</div>
                <div className="text-xs text-gray-500 mt-1">{i + 1} hours ago</div>
              </div>
            ))}
          </div>
        </div>
      </aside>

      <section className="flex-1 glass-panel rounded-2xl flex flex-col h-full relative overflow-hidden border-white/5">
        <div className="flex-1 overflow-y-auto p-8 flex flex-col gap-6 scroll-smooth">
          {messages.map((msg, idx) => (
            <div key={idx} className={`${msg.role === 'user' ? 'self-end max-w-[80%]' : 'self-start max-w-[80%] flex items-start gap-4'}`}>
              {msg.role === 'assistant' && (
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#B6E5ED] to-[#9ebaff] flex items-center justify-center shrink-0 shadow-[0_0_15px_rgba(182,229,237,0.4)]">
                  <span className="font-orbitron text-sm font-bold text-[#03001C]">AI</span>
                </div>
              )}
              <div className={`glass-panel px-6 py-4 rounded-2xl ${msg.role === 'user' ? 'rounded-tr-sm bg-gradient-to-br from-[#1a1435] to-[#0a0f25] border-white/10' : 'rounded-tl-sm border-[#b6e5ed]/30 shadow-[0_0_15px_rgba(182,229,237,0.1)] relative'}`}>
                {msg.role === 'assistant' && <div className="w-2 h-2 rounded-full bg-[#b6e5ed] absolute -left-1 top-4 shadow-[0_0_8px_#b6e5ed]"></div>}
                <p className="text-sm leading-relaxed text-gray-100 whitespace-pre-wrap">{msg.content}</p>
              </div>
            </div>
          ))}
          {loading && (
            <div className="self-start flex items-start gap-4">
              <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center shrink-0 animate-pulse">
                <span className="text-gray-500">...</span>
              </div>
              <div className="px-4 py-2 text-xs text-[#b6e5ed] tracking-widest font-bold">ANALYZING SIGNAL...</div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        <div className="p-6 border-t border-white/10 bg-black/20 backdrop-blur-md">
          <form onSubmit={handleSendMessage} className="relative">
            <input 
              type="text" 
              placeholder="Initialize query sequence..." 
              value={input}
              onChange={(e) => setInput(e.target.value)}
              className="w-full bg-[#0a0f25]/80 block glass-input p-4 pl-6 pr-16 text-sm placeholder-gray-500 shadow-inner outline-none focus:border-[#b6e5ed]/50 transition-colors"
            />
            <button 
              type="submit"
              className="absolute right-2 top-2 bottom-2 aspect-square rounded-xl bg-gradient-to-r from-[#B6E5ED] to-[#9ebaff] flex items-center justify-center text-[#03001C] font-bold hover:shadow-[0_0_20px_rgba(182,229,237,0.6)] transition-all hover:scale-105"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
            </button>
          </form>
        </div>
      </section>
    </main>
  );
}


