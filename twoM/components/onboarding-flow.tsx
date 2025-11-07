"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { ChevronRight, Video, Activity, FileText } from "lucide-react"

interface OnboardingFlowProps {
  onComplete: () => void
}

const slides = [
  {
    icon: Video,
    title: "Consulta médica sin traslados",
    description: "Agenda, conéctate por video y recibe seguimiento en tu teléfono.",
  },
  {
    icon: Activity,
    title: "Signos vitales conectados",
    description: "Presión, pulso, oxígeno y temperatura en un solo lugar.",
  },
  {
    icon: FileText,
    title: "Tu información, contigo",
    description: "Historial, recetas y recordatorios siempre disponibles.",
  },
]

export function OnboardingFlow({ onComplete }: OnboardingFlowProps) {
  const [currentSlide, setCurrentSlide] = useState(0)

  const handleNext = () => {
    if (currentSlide < slides.length - 1) {
      setCurrentSlide(currentSlide + 1)
    } else {
      onComplete()
    }
  }

  const handleSkip = () => {
    onComplete()
  }

  const CurrentIcon = slides[currentSlide].icon

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#0066cc]/5 to-white flex flex-col">
      {/* Skip button */}
      <div className="p-4 flex justify-end">
        <button onClick={handleSkip} className="text-[#64748b] text-sm font-medium hover:text-[#0f172a]">
          Saltar
        </button>
      </div>

      {/* Content */}
      <div className="flex-1 flex flex-col items-center justify-center px-6 pb-20">
        <div className="w-full max-w-sm space-y-8">
          {/* Icon */}
          <div className="flex justify-center">
            <div className="w-24 h-24 rounded-full bg-[#0066cc]/10 flex items-center justify-center">
              <CurrentIcon className="w-12 h-12 text-[#0066cc]" />
            </div>
          </div>

          {/* Text */}
          <div className="text-center space-y-4">
            <h1 className="text-2xl font-bold text-[#0f172a] text-balance">{slides[currentSlide].title}</h1>
            <p className="text-[#64748b] text-lg leading-relaxed">{slides[currentSlide].description}</p>
          </div>

          {/* Dots indicator */}
          <div className="flex justify-center gap-2">
            {slides.map((_, index) => (
              <div
                key={index}
                className={`h-2 rounded-full transition-all ${
                  index === currentSlide ? "w-8 bg-[#0066cc]" : "w-2 bg-[#e2e8f0]"
                }`}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Bottom button */}
      <div className="p-6 safe-bottom">
        <Button
          onClick={handleNext}
          className="w-full h-14 bg-[#0066cc] hover:bg-[#0052a3] text-white text-base font-semibold rounded-xl"
        >
          {currentSlide < slides.length - 1 ? "Siguiente" : "Comenzar"}
          <ChevronRight className="ml-2 w-5 h-5" />
        </Button>
      </div>
    </div>
  )
}
