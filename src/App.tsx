import React, { useState } from 'react'
import { Upload, Camera, Zap, Activity, TrendingUp } from 'lucide-react'
import Hero from './components/Hero'
import UploadSection from './components/UploadSection'
import ResultsDisplay from './components/ResultsDisplay'
import Features from './components/Features'
import Footer from './components/Footer'

interface NutritionData {
  status: string
  food: Array<{
    name: string
    quantity: string
    calories: number
    protein: number
    carbs: number
    fat: number
  }>
  total: {
    calories: number
    protein: number
    carbs: number
    fat: number
  }
}

function App() {
  const [nutritionData, setNutritionData] = useState<NutritionData | null>(null)
  const [isAnalyzing, setIsAnalyzing] = useState(false)

  const handleAnalysisComplete = (data: NutritionData) => {
    setNutritionData(data)
    setIsAnalyzing(false)
  }

  const handleAnalysisStart = () => {
    setIsAnalyzing(true)
    setNutritionData(null)
  }

  const handleReset = () => {
    setNutritionData(null)
    setIsAnalyzing(false)
  }

  return (
    <div className="min-h-screen bg-[#0F0F0F] text-white overflow-x-hidden">
      {/* Animated background grid */}
      <div className="fixed inset-0 bg-grid-pattern opacity-20 pointer-events-none"></div>
      <div className="fixed inset-0 bg-gradient-radial from-[#FF0080]/5 via-transparent to-transparent pointer-events-none"></div>
      
      {/* Glowing orbs */}
      <div className="fixed top-20 left-10 w-96 h-96 bg-[#00FFFF]/10 rounded-full blur-[120px] pointer-events-none animate-pulse-slow"></div>
      <div className="fixed bottom-20 right-10 w-96 h-96 bg-[#FF0080]/10 rounded-full blur-[120px] pointer-events-none animate-pulse-slow-delayed"></div>

      <div className="relative z-10">
        <Hero />
        
        <main className="container mx-auto px-4 py-16 max-w-6xl">
          {!nutritionData && !isAnalyzing && (
            <>
              <UploadSection 
                onAnalysisComplete={handleAnalysisComplete}
                onAnalysisStart={handleAnalysisStart}
              />
              <Features />
            </>
          )}

          {isAnalyzing && (
            <div className="flex flex-col items-center justify-center py-20">
              <div className="relative">
                <div className="w-24 h-24 border-4 border-[#00FFFF]/20 border-t-[#00FFFF] rounded-full animate-spin"></div>
                <div className="absolute inset-0 w-24 h-24 border-4 border-[#FF0080]/20 border-b-[#FF0080] rounded-full animate-spin-reverse"></div>
              </div>
              <p className="mt-8 text-xl font-orbitron text-[#00FFFF] animate-pulse">
                ANALYZING MEAL DATA...
              </p>
              <div className="mt-4 flex gap-1">
                <span className="w-2 h-2 bg-[#8AFF00] rounded-full animate-bounce"></span>
                <span className="w-2 h-2 bg-[#00FFFF] rounded-full animate-bounce delay-100"></span>
                <span className="w-2 h-2 bg-[#FF0080] rounded-full animate-bounce delay-200"></span>
              </div>
            </div>
          )}

          {nutritionData && (
            <ResultsDisplay data={nutritionData} onReset={handleReset} />
          )}
        </main>

        <Footer />
      </div>
    </div>
  )
}

export default App
