"use client";

import Link from "next/link";
import { useState } from "react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    // Ganti className di <nav>
<nav className="sticky top-0 z-50" style={{ background: "rgba(10,15,30,0.8)", backdropFilter: "blur(12px)", borderBottom: "1px solid rgba(255,255,255,0.08)" }}>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">

          {/* Logo */}
          <Link href="/" className="text-xl font-bold text-blue-600">
            English<span className="text-gray-900">Up</span>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8">
            <Link href="/" className="text-gray-600 hover:text-blue-600 transition-colors text-sm font-medium">
              Home
            </Link>
            <Link href="/learn" className="text-gray-600 hover:text-blue-600 transition-colors text-sm font-medium">
              Learn
            </Link>
            <Link href="/quiz" className="text-gray-600 hover:text-blue-600 transition-colors text-sm font-medium">
              Quiz
            </Link>
            <Link href="/translator" className="text-gray-600 hover:text-blue-600 transition-colors text-sm font-medium">
              Translator
            </Link>
            <Link href="/about" className="text-gray-600 hover:text-blue-600 transition-colors text-sm font-medium">
              About
            </Link>
            <Link
              href="/quiz"
              className="bg-blue-600 text-white text-sm font-medium px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
            >
              Start Quiz
            </Link>
          </div>

          {/* Mobile Hamburger */}
          <button
            className="md:hidden p-2 rounded-lg text-gray-600 hover:bg-gray-100"
            onClick={() => setIsOpen(!isOpen)}
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {isOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden border-t border-gray-100 py-3 flex flex-col gap-1">
            <Link href="/" className="px-3 py-2 text-sm text-gray-600 hover:bg-gray-50 rounded-lg" onClick={() => setIsOpen(false)}>Home</Link>
            <Link href="/learn" className="px-3 py-2 text-sm text-gray-600 hover:bg-gray-50 rounded-lg" onClick={() => setIsOpen(false)}>Learn</Link>
            <Link href="/quiz" className="px-3 py-2 text-sm text-gray-600 hover:bg-gray-50 rounded-lg" onClick={() => setIsOpen(false)}>Quiz</Link>
            <Link href="/about" className="px-3 py-2 text-sm text-gray-600 hover:bg-gray-50 rounded-lg" onClick={() => setIsOpen(false)}>About</Link>
          </div>
        )}
      </div>
    </nav>
  );
}