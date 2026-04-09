"use client";
import { useState } from "react";

export default function Settings() {
  const [streamEngines, setStreamEngines] = useState(true);
  const [saveHistory, setSaveHistory] = useState(true);

  return (
    <main className="pt-28 pb-12 px-8 min-h-screen w-full flex flex-col items-center">
      <div className="max-w-3xl w-full">
        <h1 className="font-orbitron text-4xl font-bold mb-2 glow-text">System Configuration</h1>
        <p className="text-gray-400 mb-10 tracking-wider text-sm uppercase">Manage preferences, security, and workspace parameters.</p>

        <div className="glass-panel p-8 mb-8 relative overflow-hidden">
          <div className="absolute -left-10 -bottom-10 w-40 h-40 bg-[#9ebaff]/10 blur-3xl rounded-full"></div>
          <h2 className="font-orbitron text-xl font-bold mb-6 text-white border-b border-white/10 pb-4">Account Terminal</h2>
          <div className="flex flex-col md:flex-row gap-6 md:items-center justify-between">
            <div>
              <p className="text-gray-200 font-bold text-lg mb-1">Agent Alpha</p>
              <p className="text-sm text-gray-500 font-mono tracking-wide">ID: usr_0x8F92A • Access: Admin</p>
            </div>
            <button className="glass-button px-6 py-3 text-sm font-bold tracking-widest text-[#B6E5ED] border border-[#B6E5ED]/30 hover:text-white">
              MANAGE KEYS
            </button>
          </div>
        </div>

        <div className="glass-panel p-8 relative overflow-hidden">
          <div className="absolute -right-10 -bottom-10 w-40 h-40 bg-[#b6e5ed]/10 blur-3xl rounded-full"></div>
          <h2 className="font-orbitron text-xl font-bold mb-6 text-white border-b border-white/10 pb-4">Behavioral Parameters</h2>
          
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-200 font-bold mb-1">Stream Engine Responses</p>
                <p className="text-sm text-gray-500">Render text procedurally as it returns from the neural backbone.</p>
              </div>
              <button 
                onClick={() => setStreamEngines(!streamEngines)}
                className={`w-14 h-8 rounded-full p-1 transition-colors duration-300 relative border cursor-pointer ${streamEngines ? 'bg-[#b6e5ed]/20 border-[#b6e5ed]/50' : 'bg-black/40 border-white/10'}`}
              >
                <div 
                  className={`w-6 h-6 rounded-full transition-transform duration-300 ${streamEngines ? 'translate-x-6 bg-[#b6e5ed] shadow-[0_0_10px_#b6e5ed]' : 'translate-x-0 bg-gray-500'}`}
                />
              </button>
            </div>

            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-200 font-bold mb-1">Persist Context History</p>
                <p className="text-sm text-gray-500">Save workspace interactions to the InsForge MCP storage grid.</p>
              </div>
              <button 
                onClick={() => setSaveHistory(!saveHistory)}
                className={`w-14 h-8 rounded-full p-1 transition-colors duration-300 relative border cursor-pointer ${saveHistory ? 'bg-[#9ebaff]/20 border-[#9ebaff]/50' : 'bg-black/40 border-white/10'}`}
              >
                <div 
                  className={`w-6 h-6 rounded-full transition-transform duration-300 ${saveHistory ? 'translate-x-6 bg-[#9ebaff] shadow-[0_0_10px_#9ebaff]' : 'translate-x-0 bg-gray-500'}`}
                />
              </button>
            </div>
            
            <div className="flex items-center justify-between opacity-50">
              <div>
                <p className="text-gray-200 font-bold mb-1 text-gray-400">Advanced RAG Citations <span className="text-xs bg-white/10 px-2 py-0.5 rounded text-gray-400 ml-2">PRO</span></p>
                <p className="text-sm text-gray-600">Include source file chunks in localized response blocks.</p>
              </div>
              <button className="w-14 h-8 rounded-full p-1 transition-colors duration-300 relative border bg-black/40 border-white/10 cursor-not-allowed">
                <div className="w-6 h-6 rounded-full bg-gray-700" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
