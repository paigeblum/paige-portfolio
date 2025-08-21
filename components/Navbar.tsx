'use client';
import Link from 'next/link';
import { useState } from 'react';

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const toggleMenu = () => setMenuOpen(!menuOpen);
  return (
    <header className="w-full py-4 bg-brand-dark/60 backdrop-blur border-b border-white/10">
      <div className="section flex items-center justify-between">
        <Link href="/" className="text-xl font-bold">
          <span className="accent">Paige</span> Blum
        </Link>
        <nav className="hidden md:flex gap-6 text-gray-200">
          <Link href="/" className="hover:text-brand-pink transition-colors">
            Home
          </Link>
          <Link href="/projects" className="hover:text-brand-pink transition-colors">
            Projects
          </Link>
          <Link href="/resume" className="hover:text-brand-pink transition-colors">
            Resume
          </Link>
        </nav>
        <button
          className="md:hidden text-gray-200 hover:text-brand-pink"
          onClick={toggleMenu}
          aria-label="Toggle menu"
        >
          <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2">
            <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>
      </div>
      {menuOpen && (
        <div className="md:hidden border-t border-white/10 bg-brand-dark/80 backdrop-blur">
          <nav className="flex flex-col p-4 gap-4 text-gray-200">
            <Link
              href="/"
              className="hover:text-brand-pink transition-colors"
              onClick={() => setMenuOpen(false)}
            >
              Home
            </Link>
            <Link
              href="/projects"
              className="hover:text-brand-pink transition-colors"
              onClick={() => setMenuOpen(false)}
            >
              Projects
            </Link>
            <Link
              href="/resume"
              className="hover:text-brand-pink transition-colors"
              onClick={() => setMenuOpen(false)}
            >
              Resume
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}