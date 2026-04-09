"use client";
import Link from "next/link";
import { useState } from "react";
import { insforge } from "../../lib/insforge";

export default function SignIn() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleSignIn = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setSuccess("");
    setLoading(true);

    try {
      const response = await fetch("http://localhost:5000/api/auth/signin", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password })
      });
      const data = await response.json();
      
      setLoading(false);
      
      if (response.ok) {
        localStorage.setItem("token", data.token);
        setSuccess("Authentication verified. Rerouting to Workspace...");
        setTimeout(() => {
          window.location.href = "/app";
        }, 1000);
      } else {
        setError(data.error || "Authentication failed.");
      }
    } catch (err) {
      setLoading(false);
      setError("Network error: Backend node unreachable.");
    }
  };


  return (
    <main className="pt-24 min-h-screen w-full flex items-center justify-center p-8 relative overflow-hidden">
      <div className="absolute top-[20%] left-[20%] w-[40vw] h-[40vw] bg-[#9ebaff] blur-[150px] opacity-10 rounded-full pointer-events-none"></div>
      <div className="absolute bottom-[20%] right-[20%] w-[40vw] h-[40vw] bg-[#b6e5ed] blur-[150px] opacity-10 rounded-full pointer-events-none"></div>

      <div className="glass-panel w-full max-w-md p-10 relative z-10 border border-white/10 shadow-[0_0_50px_rgba(182,229,237,0.05)]">
        <div className="text-center mb-8">
          <h1 className="font-orbitron text-3xl font-bold glow-text mb-2">ACCESS TERMINAL</h1>
          <p className="text-sm text-gray-400 tracking-widest uppercase">Authenticate your identity</p>
        </div>

        {error && (
          <div className="mb-4 p-3 bg-red-500/20 border border-red-500/50 rounded text-red-200 text-xs tracking-wider text-center">
            {error}
          </div>
        )}
        {success && (
          <div className="mb-4 p-3 bg-[#b6e5ed]/20 border border-[#b6e5ed]/50 rounded text-[#b6e5ed] text-xs tracking-wider text-center">
            {success}
          </div>
        )}

        <form onSubmit={handleSignIn} className="space-y-6">
          <div>
            <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-2">Email Node</label>
            <input 
              type="email" 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full glass-input p-4 text-sm font-mono placeholder-gray-600 focus:bg-white/5 transition-all"
              placeholder="agent@singularity.ai"
              required
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-2">Security Key</label>
            <input 
              type="password" 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full glass-input p-4 text-sm font-mono placeholder-gray-600 focus:bg-white/5 transition-all"
              placeholder="••••••••••••••••"
              required
            />
          </div>

          <div className="flex items-center justify-between mt-2 mb-6">
            <label className="flex items-center gap-2 cursor-pointer">
              <input type="checkbox" className="accent-[#b6e5ed] w-4 h-4 rounded bg-white/5 border-white/10" />
              <span className="text-xs text-gray-400">Remember Connection</span>
            </label>
            <a href="#" className="text-xs text-[#b6e5ed] hover:text-white transition-colors">Forgot Key?</a>
          </div>

          <button 
            type="submit" 
            disabled={loading}
            className="w-full py-4 glass-button font-orbitron font-bold tracking-widest text-[#03001C] bg-gradient-to-r from-[#B6E5ED] to-[#9ebaff] hover:shadow-[0_0_20px_rgba(182,229,237,0.6)] border-none transition-all flex justify-center items-center disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? "VERIFYING..." : "INITIATE LINK"}
          </button>
        </form>

        <div className="mt-8 text-center border-t border-white/10 pt-6">
          <p className="text-xs text-gray-500">
            Unregistered Entity? <Link href="/signup" className="text-[#b6e5ed] hover:text-white transition-colors uppercase tracking-wider font-bold ml-1">Establish Node</Link>
          </p>
        </div>
      </div>
    </main>
  );
}
