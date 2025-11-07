"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { ArrowLeft, Activity, Heart, Thermometer, Check, Bluetooth } from "lucide-react"

const vitalSigns = [
  {
    id: "bp",
    icon: Activity,
    name: "Presión arterial",
    instruction: "Coloca el brazalete y siéntate 5 min. Inicia medición.",
    unit: "mmHg",
  },
  {
    id: "pulse",
    icon: Heart,
    name: "Pulso y SpO₂",
    instruction: "Coloca el oxímetro en tu dedo índice.",
    unit: "lpm / %",
  },
  {
    id: "temp",
    icon: Thermometer,
    name: "Temperatura",
    instruction: "Acerca el termómetro a la frente.",
    unit: "°C",
  },
]

export function MeasurePage() {
  const [selectedSign, setSelectedSign] = useState<string | null>(null)
  const [measuring, setMeasuring] = useState(false)
  const [completed, setCompleted] = useState(false)

  const handleMeasure = () => {
    setMeasuring(true)
    setTimeout(() => {
      setMeasuring(false)
      setCompleted(true)
    }, 3000)
  }

  if (completed) {
    return (
      <div className="min-h-screen bg-[#f8fafc] flex flex-col items-center justify-center p-6">
        <div className="max-w-sm w-full text-center space-y-6">
          <div className="w-20 h-20 rounded-full bg-[#10b981]/10 flex items-center justify-center mx-auto">
            <Check className="w-10 h-10 text-[#10b981]" />
          </div>
          <div className="space-y-2">
            <h2 className="text-2xl font-bold text-[#0f172a]">¡Todo listo por hoy!</h2>
            <p className="text-[#64748b] leading-relaxed">Tus signos vitales quedaron registrados. ¡Bien hecho!</p>
          </div>
          <Button
            onClick={() => {
              setCompleted(false)
              setSelectedSign(null)
            }}
            className="w-full h-12 bg-[#0066cc] hover:bg-[#0052a3] text-white font-semibold rounded-lg"
          >
            Volver
          </Button>
        </div>
      </div>
    )
  }

  if (selectedSign) {
    const sign = vitalSigns.find((s) => s.id === selectedSign)!
    const Icon = sign.icon

    return (
      <div className="min-h-screen bg-[#f8fafc]">
        {/* Header */}
        <div className="bg-white border-b border-[#e2e8f0] px-6 py-4">
          <div className="flex items-center gap-4">
            <button onClick={() => setSelectedSign(null)} className="p-2 hover:bg-[#f1f5f9] rounded-lg">
              <ArrowLeft className="w-5 h-5 text-[#0f172a]" />
            </button>
            <h1 className="text-xl font-bold text-[#0f172a]">{sign.name}</h1>
          </div>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6">
          <Card className="p-6 border-[#e2e8f0]">
            <div className="flex flex-col items-center text-center space-y-4">
              <div className="w-16 h-16 rounded-full bg-[#0066cc]/10 flex items-center justify-center">
                <Icon className="w-8 h-8 text-[#0066cc]" />
              </div>
              <div className="space-y-2">
                <h3 className="font-bold text-[#0f172a]">Instrucciones</h3>
                <p className="text-[#64748b] leading-relaxed">{sign.instruction}</p>
              </div>
            </div>
          </Card>

          <Button
            onClick={handleMeasure}
            disabled={measuring}
            className="w-full h-12 bg-[#0066cc] hover:bg-[#0052a3] text-white font-semibold rounded-lg flex items-center justify-center gap-2"
          >
            <Bluetooth className="w-5 h-5" />
            {measuring ? "Midiendo..." : "Sincronizar dispositivo"}
          </Button>

          <Button
            variant="outline"
            className="w-full h-12 border-[#e2e8f0] text-[#0f172a] font-semibold rounded-lg bg-transparent"
          >
            Registrar manualmente
          </Button>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-[#f8fafc]">
      {/* Header */}
      <div className="bg-white border-b border-[#e2e8f0] px-6 py-4">
        <h1 className="text-xl font-bold text-[#0f172a]">Medir signos vitales</h1>
      </div>

      {/* Content */}
      <div className="p-6 space-y-3">
        {vitalSigns.map((sign) => {
          const Icon = sign.icon
          return (
            <Card
              key={sign.id}
              className="p-5 border-[#e2e8f0] hover:border-[#0066cc] cursor-pointer transition-all"
              onClick={() => setSelectedSign(sign.id)}
            >
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-lg bg-[#0066cc]/10 flex items-center justify-center flex-shrink-0">
                  <Icon className="w-6 h-6 text-[#0066cc]" />
                </div>
                <div className="flex-1">
                  <h3 className="font-bold text-[#0f172a]">{sign.name}</h3>
                  <p className="text-sm text-[#64748b] mt-1">{sign.instruction}</p>
                </div>
              </div>
            </Card>
          )
        })}
      </div>
    </div>
  )
}
