export default function Models() {
  const models = [
    {
      name: "GPT-4o (Primary)",
      speed: "Fast",
      cost: "Moderate",
      strength: "Advanced Reasoning & General Tasks",
      color: "#B6E5ED"
    },
    {
      name: "Claude 3.5 Sonnet",
      speed: "Very Fast",
      cost: "Moderate",
      strength: "Coding, UX Design & Creativity",
      color: "#9ebaff"
    },
    {
      name: "Gemini 1.5 Flash",
      speed: "Hyper Fast",
      cost: "Low",
      strength: "Long Context & Data Extraction",
      color: "#ffffff"
    }
  ];

  return (
    <main className="pt-28 pb-12 px-8 min-h-screen w-full flex flex-col items-center">
      <div className="max-w-5xl w-full">
        <h1 className="font-orbitron text-4xl font-bold mb-2 glow-text">Neural Models</h1>
        <p className="text-gray-400 mb-10 tracking-wider text-sm uppercase">Select and configure the cognitive engines powering your workspace.</p>

        <div className="grid md:grid-cols-3 gap-6">
          {models.map((m, i) => (
            <div key={i} className="glass-panel p-8 relative overflow-hidden group hover:scale-[1.02] transition-transform duration-300 cursor-pointer">
              <div 
                className="absolute top-0 right-0 w-32 h-32 blur-[60px] opacity-20 pointer-events-none transition-opacity group-hover:opacity-40" 
                style={{ backgroundColor: m.color }}
              ></div>
              <h3 className="font-orbitron text-xl font-bold mb-6" style={{ color: m.color }}>{m.name}</h3>
              
              <div className="space-y-4 mb-8">
                <div>
                  <div className="text-xs text-gray-500 uppercase tracking-widest mb-1">Execution Speed</div>
                  <div className="text-gray-200 font-bold">{m.speed}</div>
                </div>
                <div>
                  <div className="text-xs text-gray-500 uppercase tracking-widest mb-1">Compute Cost</div>
                  <div className="text-gray-200 font-bold">{m.cost}</div>
                </div>
                <div>
                  <div className="text-xs text-gray-500 uppercase tracking-widest mb-1">Core Strength</div>
                  <div className="text-gray-200 text-sm leading-relaxed">{m.strength}</div>
                </div>
              </div>

              <button 
                className="w-full py-3 glass-button font-bold text-sm tracking-widest text-[#03001C] bg-gradient-to-r from-[#B6E5ED] to-[#9ebaff] transition-all hover:shadow-[0_0_15px_rgba(182,229,237,0.5)] border-none"
              >
                SELECT CORE
              </button>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
