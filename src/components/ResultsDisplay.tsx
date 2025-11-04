import React from 'react'
import { Activity, Flame, Beef, Wheat, Droplet, RotateCcw, TrendingUp } from 'lucide-react'

interface Food {
  name: string
  quantity: string
  calories: number
  protein: number
  carbs: number
  fat: number
}

interface NutritionData {
  status: string
  food: Food[]
  total: {
    calories: number
    protein: number
    carbs: number
    fat: number
  }
}

interface ResultsDisplayProps {
  data: NutritionData
  onReset: () => void
}

const ResultsDisplay: React.FC<ResultsDisplayProps> = ({ data, onReset }) => {
  const MacroCard = ({ icon: Icon, label, value, unit, color }: any) => (
    <div className="bg-[#1B1B1B] border border-[#00FFFF]/20 rounded-xl p-6 hover:border-[#00FFFF]/40 transition-all duration-300 group">
      <div className="flex items-center gap-3 mb-3">
        <div className={`p-2 rounded-lg bg-${color}/10 border border-${color}/30`}>
          <Icon className={`w-6 h-6 text-${color}`} strokeWidth={1.5} />
        </div>
        <span className="text-gray-400 font-exo text-sm uppercase tracking-wider">{label}</span>
      </div>
      <div className="flex items-baseline gap-2">
        <span className={`text-4xl font-orbitron font-bold text-${color}`}>{value}</span>
        <span className="text-gray-500 font-exo">{unit}</span>
      </div>
      <div className="mt-3 h-1 bg-[#0F0F0F] rounded-full overflow-hidden">
        <div className={`h-full bg-gradient-to-r from-${color} to-${color}/50 animate-pulse-slow`} style={{ width: '75%' }}></div>
      </div>
    </div>
  )

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-orbitron font-bold text-white mb-2">
            ANALYSIS <span className="text-[#8AFF00]">COMPLETE</span>
          </h2>
          <p className="text-gray-400 font-exo">Nutritional breakdown detected</p>
        </div>
        <button
          onClick={onReset}
          className="flex items-center gap-2 px-6 py-3 bg-[#1B1B1B] border border-[#FF0080]/50 text-[#FF0080] rounded-lg hover:bg-[#FF0080]/10 transition-all duration-300 font-orbitron"
        >
          <RotateCcw className="w-5 h-5" />
          NEW SCAN
        </button>
      </div>

      {/* Total Macros */}
      <div className="bg-gradient-to-br from-[#1B1B1B] to-[#0F0F0F] border-2 border-[#00FFFF]/30 rounded-2xl p-8 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-[#00FFFF]/5 rounded-full blur-3xl"></div>
        
        <div className="relative z-10">
          <div className="flex items-center gap-3 mb-6">
            <TrendingUp className="w-8 h-8 text-[#00FFFF]" />
            <h3 className="text-2xl font-orbitron font-bold text-white">TOTAL INTAKE</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <MacroCard
              icon={Flame}
              label="Calories"
              value={data.total.calories}
              unit="kcal"
              color="[#FCEE09]"
            />
            <MacroCard
              icon={Beef}
              label="Protein"
              value={data.total.protein}
              unit="g"
              color="[#FF0080]"
            />
            <MacroCard
              icon={Wheat}
              label="Carbs"
              value={data.total.carbs}
              unit="g"
              color="[#8AFF00]"
            />
            <MacroCard
              icon={Droplet}
              label="Fat"
              value={data.total.fat}
              unit="g"
              color="[#00FFFF]"
            />
          </div>
        </div>
      </div>

      {/* Food Items */}
      <div>
        <h3 className="text-xl font-orbitron font-bold text-white mb-4 flex items-center gap-2">
          <Activity className="w-6 h-6 text-[#8AFF00]" />
          DETECTED ITEMS
        </h3>

        <div className="space-y-4">
          {data.food.map((item, index) => (
            <div
              key={index}
              className="bg-[#1B1B1B] border border-[#00FFFF]/20 rounded-xl p-6 hover:border-[#00FFFF]/40 transition-all duration-300 animate-slide-up"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="flex-1">
                  <h4 className="text-xl font-orbitron font-bold text-white mb-1">
                    {item.name}
                  </h4>
                  <p className="text-[#8AFF00] font-exo">{item.quantity}</p>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
                  <div className="text-center">
                    <div className="text-2xl font-orbitron font-bold text-[#FCEE09]">
                      {item.calories}
                    </div>
                    <div className="text-xs text-gray-500 font-exo mt-1">KCAL</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-orbitron font-bold text-[#FF0080]">
                      {item.protein}g
                    </div>
                    <div className="text-xs text-gray-500 font-exo mt-1">PROTEIN</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-orbitron font-bold text-[#8AFF00]">
                      {item.carbs}g
                    </div>
                    <div className="text-xs text-gray-500 font-exo mt-1">CARBS</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-orbitron font-bold text-[#00FFFF]">
                      {item.fat}g
                    </div>
                    <div className="text-xs text-gray-500 font-exo mt-1">FAT</div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default ResultsDisplay
