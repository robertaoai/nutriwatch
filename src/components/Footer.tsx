import React from 'react'
import { Heart, Code } from 'lucide-react'

const Footer: React.FC = () => {
  return (
    <footer className="mt-20 py-8 border-t border-[#00FFFF]/20">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-gray-400 font-exo">
            <span>Built with</span>
            <Heart className="w-4 h-4 text-[#FF0080] animate-pulse" />
            <span>using</span>
            <Code className="w-4 h-4 text-[#00FFFF]" />
            <span className="text-[#8AFF00]">ChatAndBuild</span>
          </div>
          
          <div className="text-gray-500 font-exo text-sm">
            © 2024 Nutrition Watcher. All rights reserved.
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
