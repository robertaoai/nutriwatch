import React from 'react'
import { Zap, Shield, Cpu, Sparkles } from 'lucide-react'

const Features: React.FC = () => {
  const features = [
    {
      icon: Zap,
      title: 'INSTANT ANALYSIS',
      description: 'Get macro breakdown in seconds with AI-powered recognition',
      color: '#FCEE09'
    },
    {
      icon: Shield,
      title: 'SECURE & PRIVATE',
      description: 'Your photos are processed securely and never stored',
      color: '#FF0080'
    },
    {
      icon: Cpu,
      title: 'AI-POWERED',
      description: 'Advanced neural networks for accurate food detection',
      color: '#00FFFF'
    },
    {
      icon: Sparkles,
      title: 'DETAILED BREAKDOWN',
      description: 'Complete nutritional info for every item detected',
      color: '#8AFF00'
    }
  ]

  return (
    <section className="mt-20">
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-orbitron font-bold text-white mb-4">
          WHY <span className="text-[#00FFFF]">NUTRITION WATCHER</span>?
        </h2>
        <p className="text-gray-400 font-exo max-w-2xl mx-auto">
          Cutting-edge technology meets nutrition tracking
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {features.map((feature, index) => (
          <div
            key={index}
            className="bg-[#1B1B1B] border border-[#00FFFF]/20 rounded-xl p-6 hover:border-[#00FFFF]/40 transition-all duration-300 group hover:transform hover:scale-105"
          >
            <div className="relative mb-4">
              <feature.icon 
                className="w-12 h-12 transition-all duration-300" 
                style={{ color: feature.color }}
                strokeWidth={1.5}
              />
              <div 
                className="absolute inset-0 blur-xl opacity-30 group-hover:opacity-50 transition-opacity"
                style={{ backgroundColor: feature.color }}
              ></div>
            </div>
            <h3 className="text-lg font-orbitron font-bold text-white mb-2">
              {feature.title}
            </h3>
            <p className="text-gray-400 font-exo text-sm leading-relaxed">
              {feature.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Features
