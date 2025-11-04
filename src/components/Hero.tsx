import React from 'react'
import { Zap, Scan } from 'lucide-react'

const Hero: React.FC = () => {
  return (
    <header className="relative pt-20 pb-12 overflow-hidden">
      {/* Circuit pattern overlay */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-1/4 w-px h-full bg-gradient-to-b from-transparent via-[#00FFFF] to-transparent"></div>
        <div className="absolute top-0 right-1/4 w-px h-full bg-gradient-to-b from-transparent via-[#FF0080] to-transparent"></div>
      </div>

      <div className="container mx-auto px-4 text-center relative z-10">
        {/* Logo */}
        <div className="inline-flex items-center gap-3 mb-6 group cursor-pointer">
          <div className="relative">
            <Scan className="w-12 h-12 text-[#00FFFF] animate-pulse" strokeWidth={1.5} />
            <div className="absolute inset-0 bg-[#00FFFF] blur-xl opacity-50 group-hover:opacity-75 transition-opacity"></div>
          </div>
          <h1 className="text-4xl md:text-5xl font-orbitron font-black tracking-wider">
            <span className="text-white">NUTRITION</span>
            <span className="text-[#00FFFF] ml-2 glitch-text" data-text="WATCHER">WATCHER</span>
          </h1>
        </div>

        {/* Tagline */}
        <p className="text-lg md:text-xl text-gray-400 font-exo max-w-2xl mx-auto mb-8">
          <span className="text-[#8AFF00]">AI-POWERED</span> meal analysis in seconds. 
          Upload your food photo and get instant <span className="text-[#FF0080]">macro breakdown</span>.
        </p>

        {/* Status badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 bg-[#1B1B1B] border border-[#00FFFF]/30 rounded-full">
          <Zap className="w-4 h-4 text-[#FCEE09] animate-pulse" />
          <span className="text-sm font-orbitron text-[#00FFFF]">SYSTEM ONLINE</span>
          <div className="w-2 h-2 bg-[#8AFF00] rounded-full animate-ping"></div>
        </div>
      </div>
    </header>
  )
}

export default Hero
