import React, { useState, useRef } from 'react'
import { Upload, Camera, AlertCircle, X } from 'lucide-react'

interface UploadSectionProps {
  onAnalysisComplete: (data: any) => void
  onAnalysisStart: () => void
}

const UploadSection: React.FC<UploadSectionProps> = ({ onAnalysisComplete, onAnalysisStart }) => {
  const [selectedFile, setSelectedFile] = useState<File | null>(null)
  const [previewUrl, setPreviewUrl] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [isDragging, setIsDragging] = useState(false)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const validateFile = (file: File): boolean => {
    const validTypes = ['image/jpeg', 'image/jpg', 'image/png']
    if (!validTypes.includes(file.type)) {
      setError('Only JPG and PNG files are accepted')
      return false
    }
    if (file.size > 10 * 1024 * 1024) {
      setError('File size must be less than 10MB')
      return false
    }
    return true
  }

  const handleFileSelect = (file: File) => {
    setError(null)
    if (validateFile(file)) {
      setSelectedFile(file)
      const reader = new FileReader()
      reader.onloadend = () => {
        setPreviewUrl(reader.result as string)
      }
      reader.readAsDataURL(file)
    }
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(false)
    const file = e.dataTransfer.files[0]
    if (file) {
      handleFileSelect(file)
    }
  }

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(true)
  }

  const handleDragLeave = () => {
    setIsDragging(false)
  }

  const handleFileInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      handleFileSelect(file)
    }
  }

  const handleAnalyze = async () => {
    if (!selectedFile) return

    onAnalysisStart()

    try {
      const formData = new FormData()
      formData.append('file', selectedFile)

      const response = await fetch('https://robertcoach.app.n8n.cloud/webhook/vibe-coder', {
        method: 'POST',
        body: formData,
        mode: 'cors',
      })

      if (!response.ok) {
        throw new Error('Analysis failed')
      }

      const data = await response.json()
      onAnalysisComplete(data.output)
    } catch (err) {
      setError('Failed to analyze image. Please try again.')
      onAnalysisComplete(null)
    }
  }

  const clearSelection = () => {
    setSelectedFile(null)
    setPreviewUrl(null)
    setError(null)
    if (fileInputRef.current) {
      fileInputRef.current.value = ''
    }
  }

  return (
    <section className="max-w-3xl mx-auto">
      <div className="bg-[#1B1B1B] border-2 border-[#00FFFF]/20 rounded-2xl p-8 relative overflow-hidden group hover:border-[#00FFFF]/40 transition-all duration-300">
        {/* Corner accents */}
        <div className="absolute top-0 left-0 w-20 h-20 border-t-2 border-l-2 border-[#FF0080] opacity-50"></div>
        <div className="absolute bottom-0 right-0 w-20 h-20 border-b-2 border-r-2 border-[#8AFF00] opacity-50"></div>

        {!previewUrl ? (
          <div
            onDrop={handleDrop}
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            className={`relative border-2 border-dashed rounded-xl p-12 text-center transition-all duration-300 ${
              isDragging
                ? 'border-[#00FFFF] bg-[#00FFFF]/5'
                : 'border-[#00FFFF]/30 hover:border-[#00FFFF]/60 hover:bg-[#00FFFF]/5'
            }`}
          >
            <input
              ref={fileInputRef}
              type="file"
              accept=".jpg,.jpeg,.png"
              onChange={handleFileInputChange}
              className="hidden"
              id="file-upload"
            />

            <div className="flex flex-col items-center gap-6">
              <div className="relative">
                <Upload className="w-16 h-16 text-[#00FFFF] animate-bounce-slow" strokeWidth={1.5} />
                <div className="absolute inset-0 bg-[#00FFFF] blur-2xl opacity-30"></div>
              </div>

              <div>
                <h3 className="text-2xl font-orbitron font-bold text-white mb-2">
                  UPLOAD MEAL PHOTO
                </h3>
                <p className="text-gray-400 font-exo">
                  Drag & drop or click to select
                </p>
                <p className="text-sm text-[#8AFF00] mt-2 font-exo">
                  Accepts: JPG, PNG • Max: 10MB
                </p>
              </div>

              <label
                htmlFor="file-upload"
                className="px-8 py-3 bg-gradient-to-r from-[#00FFFF] to-[#FF0080] text-black font-orbitron font-bold rounded-lg cursor-pointer hover:shadow-[0_0_30px_rgba(0,255,255,0.5)] transition-all duration-300 transform hover:scale-105"
              >
                SELECT FILE
              </label>

              <div className="flex items-center gap-4 text-gray-500">
                <div className="h-px w-12 bg-gradient-to-r from-transparent to-gray-600"></div>
                <span className="text-sm font-exo">OR</span>
                <div className="h-px w-12 bg-gradient-to-l from-transparent to-gray-600"></div>
              </div>

              <button
                onClick={() => fileInputRef.current?.click()}
                className="flex items-center gap-2 px-6 py-2 border border-[#FF0080]/50 text-[#FF0080] rounded-lg hover:bg-[#FF0080]/10 transition-all duration-300 font-orbitron"
              >
                <Camera className="w-5 h-5" />
                CAPTURE PHOTO
              </button>
            </div>
          </div>
        ) : (
          <div className="space-y-6">
            <div className="relative rounded-xl overflow-hidden border-2 border-[#00FFFF]/30">
              <img
                src={previewUrl}
                alt="Selected meal"
                className="w-full h-auto max-h-96 object-cover"
              />
              <button
                onClick={clearSelection}
                className="absolute top-4 right-4 p-2 bg-[#0F0F0F]/80 backdrop-blur-sm border border-[#FF0080] rounded-lg hover:bg-[#FF0080]/20 transition-all duration-300"
              >
                <X className="w-5 h-5 text-[#FF0080]" />
              </button>
            </div>

            <button
              onClick={handleAnalyze}
              className="w-full py-4 bg-gradient-to-r from-[#8AFF00] via-[#00FFFF] to-[#FF0080] text-black font-orbitron font-bold text-lg rounded-xl hover:shadow-[0_0_40px_rgba(138,255,0,0.6)] transition-all duration-300 transform hover:scale-[1.02] relative overflow-hidden group"
            >
              <span className="relative z-10">ANALYZE NUTRITION</span>
              <div className="absolute inset-0 bg-gradient-to-r from-[#FF0080] via-[#00FFFF] to-[#8AFF00] opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </button>
          </div>
        )}

        {error && (
          <div className="mt-4 p-4 bg-[#FF0080]/10 border border-[#FF0080] rounded-lg flex items-center gap-3">
            <AlertCircle className="w-5 h-5 text-[#FF0080] flex-shrink-0" />
            <p className="text-[#FF0080] font-exo">{error}</p>
          </div>
        )}
      </div>
    </section>
  )
}

export default UploadSection
