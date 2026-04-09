"use client";
import Link from "next/link";
import { useState } from "react";
import { insforge } from "../../lib/insforge";

export default function SignUp() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const handleSignUp = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setMessage("");

    if (password !== confirmPassword) {
      setError("Security keys do not match.");
      return;
    }

    setLoading(true);

    try {
      const response = await fetch("http://localhost:5000/api/auth/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, password })
      });
      const data = await response.json();
      
      setLoading(false);
      
      if (response.ok) {
        setMessage("Entity registered successfully! You may now access the terminal.");
        setTimeout(() => {
            window.location.href = "/signin";
        }, 1500);
      } else {
        setError(data.error || "Registration failed.");
      }
    } catch (err) {
      setLoading(false);
      setError("Network error: Backend node unreachable.");
    }
  };


  return (
    <main className="pt-24 min-h-screen w-full flex items-center justify-center p-8 relative overflow-hidden">
      <div className="absolute top-[20%] right-[20%] w-[40vw] h-[40vw] bg-[#b6e5ed] blur-[150px] opacity-10 rounded-full pointer-events-none"></div>
      <div className="absolute bottom-[20%] left-[20%] w-[40vw] h-[40vw] bg-[#9ebaff] blur-[150px] opacity-10 rounded-full pointer-events-none"></div>

      <div className="glass-panel w-full max-w-md p-10 relative z-10 border border-white/10 shadow-[0_0_50px_rgba(158,186,255,0.05)]">
        <div className="text-center mb-8">
          <h1 className="font-orbitron text-3xl font-bold glow-text mb-2">INITIALIZE NODE</h1>
          <p className="text-sm text-gray-400 tracking-widest uppercase">Establish your neural presence</p>
        </div>

        {error && (
          <div className="mb-4 p-3 bg-red-500/20 border border-red-500/50 rounded text-red-200 text-xs tracking-wider text-center">
            {error}
          </div>
        )}
        {message && (
          <div className="mb-4 p-3 bg-[#b6e5ed]/20 border border-[#b6e5ed]/50 rounded text-[#b6e5ed] text-xs tracking-wider text-center">
            {message}
          </div>
        )}

        <form onSubmit={handleSignUp} className="space-y-5">
          <div>
            <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-2">Entity Name</label>
            <input 
              type="text" 
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full glass-input p-4 text-sm font-mono placeholder-gray-600 focus:bg-white/5 transition-all"
              placeholder="Agent Name"
              required
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-2">Email Designation</label>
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

          <div>
            <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-2">Verify Security Key</label>
            <input 
              type="password" 
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              className="w-full glass-input p-4 text-sm font-mono placeholder-gray-600 focus:bg-white/5 transition-all"
              placeholder="••••••••••••••••"
              required
            />
          </div>

          <button 
            type="submit" 
            disabled={loading}
            className="w-full mt-4 py-4 glass-button font-orbitron font-bold tracking-widest text-[#03001C] bg-gradient-to-r from-[#B6E5ED] to-[#9ebaff] hover:shadow-[0_0_20px_rgba(182,229,237,0.6)] border-none transition-all flex justify-center items-center disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? "INITIALIZING..." : "REGISTER ENTITY"}
          </button>
        </form>

        <div className="mt-8 text-center border-t border-white/10 pt-6">
          <p className="text-xs text-gray-500">
            Already registered? <Link href="/signin" className="text-[#9ebaff] hover:text-white transition-colors uppercase tracking-wider font-bold ml-1">Access Terminal</Link>
          </p>
        </div>
      </div>
    </main>
  );
}
