"use client";

import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function Navbar() {
  const pathname = usePathname();

  const links = [
    { href: '/', label: 'Home' },
    { href: '/app', label: 'Workspace' },
    { href: '/absorb', label: 'Absorb' },
    { href: '/models', label: 'Models' },
    { href: '/settings', label: 'Settings' },
  ];


  const isHome = pathname === '/';

  return (
    <nav className={`fixed top-6 left-6 right-6 z-50 glass-panel grid grid-cols-2 md:grid-cols-3 items-center px-8 py-4 transition-all duration-300 ${isHome ? 'bg-black/20' : ''}`}>
      {/* Left: Brand */}
      <div className="flex items-center justify-start">
        <Link href="/" className="font-orbitron text-xl md:text-2xl font-bold tracking-wider flex items-center gap-2">
          <span className="text-white">SINGULARITY</span>
        </Link>
      </div>

      {/* Center: Links */}
      <div className="hidden md:flex items-center justify-center gap-8">
        {links.map(link => (
          <Link 
            key={link.href} 
            href={link.href}
            className={`text-sm tracking-widest uppercase transition-colors ${
              pathname === link.href ? 'text-[#b6e5ed] font-bold drop-shadow-[0_0_8px_rgba(182,229,237,0.8)]' : 'text-gray-300 hover:text-white'
            }`}
          >
            {link.label}
          </Link>
        ))}
      </div>

      {/* Right: Empty for future auth */}
      <div className="flex items-center justify-end gap-4 md:gap-6">
      </div>
    </nav>
  );
}
