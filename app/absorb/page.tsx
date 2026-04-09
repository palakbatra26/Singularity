"use client";
import { useState } from "react";

export default function Absorb() {
  const [url, setUrl] = useState("");

  return (
    <main className="pt-28 pb-12 px-8 min-h-screen w-full flex flex-col items-center">
      <div className="max-w-4xl w-full">
        <h1 className="font-orbitron text-4xl font-bold mb-2 glow-text">Knowledge Absorption</h1>
        <p className="text-gray-400 mb-10 tracking-wider text-sm uppercase">Upload documents or provide URLs to expand system neural memory.</p>

        <div className="grid md:grid-cols-2 gap-8 mb-12">
          <div className="glass-panel p-8 border-dashed border-2 border-white/20 hover:border-[#b6e5ed]/50 transition-all flex flex-col items-center justify-center text-center cursor-pointer min-h-[250px] relative overflow-hidden group hover:shadow-[0_0_30px_rgba(182,229,237,0.1)]">
            <div className="absolute inset-0 bg-gradient-to-br from-[#b6e5ed]/5 to-[#9ebaff]/5 opacity-0 group-hover:opacity-100 transition-opacity"></div>
            <div className="w-16 h-16 rounded-full bg-white/5 border border-white/10 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform shadow-lg">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-[#b6e5ed]"><path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z"/><polyline points="14 2 14 8 20 8"/><path d="M12 12v6"/><path d="m9 15 3-3 3 3"/></svg>
            </div>
            <h3 className="font-orbitron text-xl font-bold mb-2 text-white">Initialize Data Matrix</h3>
            <p className="text-sm text-gray-400">Drag & Drop files here, or click to browse</p>
            <p className="text-xs text-gray-500 mt-4 tracking-widest">PDF, MD, CSV (MAX 50MB)</p>
          </div>

          <div className="glass-panel p-8 flex flex-col justify-center min-h-[250px]">
             <h3 className="font-orbitron text-xl font-bold mb-6 text-white flex items-center gap-2">
               <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-[#9ebaff]"><circle cx="12" cy="12" r="10"/><line x1="2" x2="22" y1="12" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>
               Scan Network Node
             </h3>
             <div className="relative mb-6">
               <input 
                  type="url" 
                  placeholder="https://" 
                  value={url}
                  onChange={(e) => setUrl(e.target.value)}
                  className="w-full glass-input p-4 pl-4 text-sm font-mono placeholder-gray-600 focus:bg-white/5"
               />
             </div>
             <button className="glass-button w-full py-4 font-orbitron font-bold tracking-widest text-[#B6E5ED] hover:text-white border border-[#b6e5ed]/40 flex justify-center items-center gap-2">
               INITIATE SCAN
             </button>
          </div>
        </div>

        <h2 className="font-orbitron text-xl font-bold mb-6 pt-6 border-t border-white/10 flex items-center gap-2 text-white">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-[#b6e5ed]"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><polyline points="3.27 6.96 12 12.01 20.73 6.96"/><line x1="12" y1="22.08" x2="12" y2="12"/></svg>
          Absorbed Insights
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
           <div className="glass-panel p-6 shadow-[0_0_20px_rgba(182,229,237,0.05)] border-l-4 border-l-[#b6e5ed] relative overflow-hidden group hover:bg-white/5 transition-colors cursor-default">
              <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl from-[#b6e5ed]/10 to-transparent blur-xl pointer-events-none"></div>
              <div className="flex justify-between items-start mb-4">
                 <h4 className="font-bold text-gray-200">Advanced_RAG_Params.pdf</h4>
                 <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-1 bg-[#b6e5ed]/10 text-[#b6e5ed] border border-[#b6e5ed]/30 rounded-sm">PROCESSED</span>
              </div>
              <p className="text-sm text-gray-400 mb-4 line-clamp-3 leading-relaxed">
                Methodologies for combining large language models with specialized document databases to reduce hallucination and improve context relevancy across multiple vector spaces.
              </p>
              <div className="flex gap-3 text-xs tracking-wide">
                 <span className="text-gray-500 font-mono">1.2 MB</span>
                 <span className="text-gray-600">/</span>
                 <span className="text-gray-500">SYS_TIME: TODAY</span>
              </div>
           </div>
           
           <div className="glass-panel p-6 shadow-[0_0_20px_rgba(182,229,237,0.05)] border-l-4 border-l-[#9ebaff] relative overflow-hidden group hover:bg-white/5 transition-colors cursor-default">
              <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl from-[#9ebaff]/10 to-transparent blur-xl pointer-events-none"></div>
              <div className="flex justify-between items-start mb-4">
                 <h4 className="font-bold text-gray-200">arxiv.org/abs/23...</h4>
                 <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-1 bg-[#9ebaff]/10 text-[#9ebaff] border border-[#9ebaff]/30 rounded-sm">INDEXED</span>
              </div>
              <p className="text-sm text-gray-400 mb-4 line-clamp-3 leading-relaxed">
                Key points extracted relating to emergent behaviors in transformer models scaled beyond 100 billion parameters and their latent understanding of physics simulators.
              </p>
              <div className="flex gap-3 text-xs tracking-wide">
                 <span className="text-gray-500 font-mono">NETWORK</span>
                 <span className="text-gray-600">/</span>
                 <span className="text-gray-500">SYS_TIME: T-2 DAYS</span>
              </div>
           </div>
        </div>
      </div>
    </main>
  );
}
