export default function Home() {
  return (
    <main className="relative w-screen h-screen overflow-hidden bg-black grid">
      <img
        src="/Screenshot%202026-03-22%20070807.png"
        alt="Singularity AI Workspace Background"
        className="absolute inset-0 w-full h-full object-cover opacity-80"
      />
      <div className="absolute top-[20%] left-1/2 -translate-x-1/2 z-40">
        <a href="/app">
          <button className="px-8 py-4 rounded-full font-bold tracking-widest text-[#03001C] bg-gradient-to-r from-[#B6E5ED] to-[#9ebaff] hover:shadow-[0_0_30px_rgba(182,229,237,0.8)] transition-all duration-300 transform hover:scale-105">
            ENTER WORKSPACE
          </button>
        </a>
      </div>
      <div className="absolute bottom-[5%] left-[5%] md:left-[10%] w-[90%] md:w-[80%] z-40">
        <h1 className="font-orbitron text-5xl md:text-7xl lg:text-8xl font-black uppercase tracking-tighter leading-none glow-text drop-shadow-2xl">
          The Ultimate<br />AI Operating Interface
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12 w-full max-w-5xl">
          <div className="glass-panel p-6 floating bg-black/40" style={{ animationDelay: '0s' }}>
            <h3 className="font-orbitron text-xl font-bold mb-2 text-[#b6e5ed]">Multi-model AI</h3>
            <p className="text-gray-300 text-sm">Seamlessly switch between state-of-the-art AI models for optimal logic and tone.</p>
          </div>
          <div className="glass-panel p-6 floating bg-black/40" style={{ animationDelay: '1.5s' }}>
            <h3 className="font-orbitron text-xl font-bold mb-2 text-[#9ebaff]">Knowledge Absorption</h3>
            <p className="text-gray-300 text-sm">Ingest and process vast amounts of unstructured data into immediate actionable insights.</p>
          </div>
          <div className="glass-panel p-6 floating bg-black/40" style={{ animationDelay: '3s' }}>
            <h3 className="font-orbitron text-xl font-bold mb-2 text-white">Content Generation</h3>
            <p className="text-gray-300 text-sm">Generate structured outputs, cinematic visuals, and code with contextual precision.</p>
          </div>
        </div>
      </div>
    </main>
  );
}
