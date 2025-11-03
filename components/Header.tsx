"use client";

import { Code2, Sparkles } from "lucide-react";
import Link from "next/link";

export default function Header() {
  return (
    <header className="h-16 border-b border-white/10 bg-black/20 backdrop-blur-sm flex items-center justify-between px-6">
      <Link href="/" className="flex items-center gap-2 hover:opacity-80 transition-opacity">
        <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-pink-500 rounded-lg flex items-center justify-center">
          <Code2 className="w-6 h-6 text-white" />
        </div>
        <div>
          <h1 className="text-xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 text-transparent bg-clip-text">
            Vibe Coding
          </h1>
          <p className="text-xs text-gray-400">AI-Powered Platform</p>
        </div>
      </Link>

      <div className="flex items-center gap-4">
        <button className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-purple-600 to-pink-600 rounded-lg hover:shadow-lg hover:shadow-purple-500/50 transition-all duration-300 hover:scale-105">
          <Sparkles className="w-4 h-4" />
          <span className="text-sm font-semibold">AI Assistant</span>
        </button>
      </div>
    </header>
  );
}
