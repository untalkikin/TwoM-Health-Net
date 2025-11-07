"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { ArrowLeft, Check } from "lucide-react"

const reasons = [
  { id: "general", label: "Consulta general" },
  { id: "followup", label: "Seguimiento" },
  { id: "mental", label: "Salud mental" },
]

const timeSlots = [
  { date: "Hoy 22 oct", times: ["18:30"] },
  { date: "Mañana 23 oct", times: ["09:00", "12:30", "16:00"] },
  { date: "Jue 24 oct", times: ["10:00", "14:30", "17:00"] },
]

export function SchedulePage() {
  const [selectedReason, setSelectedReason] = useState<string | null>(null)
  const [selectedSlot, setSelectedSlot] = useState<string | null>(null)
  const [confirmed, setConfirmed] = useState(false)

  const handleConfirm = () => {
    setConfirmed(true)
  }

  if (confirmed) {
    return (
      <div className="min-h-screen bg-[#f8fafc] flex flex-col items-center justify-center p-6">
        <div className="max-w-sm w-full text-center space-y-6">
          <div className="w-20 h-20 rounded-full bg-[#10b981]/10 flex items-center justify-center mx-auto">
            <Check className="w-10 h-10 text-[#10b981]" />
          </div>
          <div className="space-y-2">
            <h2 className="text-2xl font-bold text-[#0f172a]">¡Cita confirmada!</h2>
            <p className="text-[#64748b] leading-relaxed">
              Tu cita quedó para 23 oct 2025, 09:00. Te enviaremos un recordatorio.
            </p>
          </div>
          <Button
            onClick={() => setConfirmed(false)}
            className="w-full h-12 bg-[#0066cc] hover:bg-[#0052a3] text-white font-semibold rounded-lg"
          >
            Volver al inicio
          </Button>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-[#f8fafc]">
      {/* Header */}
      <div className="bg-white border-b border-[#e2e8f0] px-6 py-4">
        <div className="flex items-center gap-4">
          <button className="p-2 hover:bg-[#f1f5f9] rounded-lg">
            <ArrowLeft className="w-5 h-5 text-[#0f172a]" />
          </button>
          <h1 className="text-xl font-bold text-[#0f172a]">Agendar cita</h1>
        </div>
      </div>

      {/* Content */}
      <div className="p-6 space-y-6">
        {/* Reason Selection */}
        <div className="space-y-3">
          <h3 className="font-bold text-[#0f172a]">Motivo de consulta</h3>
          <div className="space-y-2">
            {reasons.map((reason) => (
              <button
                key={reason.id}
                onClick={() => setSelectedReason(reason.id)}
                className={`w-full p-4 rounded-lg border-2 text-left font-medium transition-all ${
                  selectedReason === reason.id
                    ? "border-[#0066cc] bg-[#0066cc]/5 text-[#0066cc]"
                    : "border-[#e2e8f0] bg-white text-[#0f172a] hover:border-[#0066cc]/30"
                }`}
              >
                {reason.label}
              </button>
            ))}
          </div>
        </div>

        {/* Time Slots */}
        {selectedReason && (
          <div className="space-y-3">
            <h3 className="font-bold text-[#0f172a]">Horarios disponibles</h3>
            <div className="space-y-4">
              {timeSlots.map((slot) => (
                <div key={slot.date} className="space-y-2">
                  <p className="text-sm font-medium text-[#64748b]">{slot.date}</p>
                  <div className="grid grid-cols-3 gap-2">
                    {slot.times.map((time) => (
                      <button
                        key={time}
                        onClick={() => setSelectedSlot(`${slot.date} ${time}`)}
                        className={`p-3 rounded-lg border-2 font-medium transition-all ${
                          selectedSlot === `${slot.date} ${time}`
                            ? "border-[#0066cc] bg-[#0066cc]/5 text-[#0066cc]"
                            : "border-[#e2e8f0] bg-white text-[#0f172a] hover:border-[#0066cc]/30"
                        }`}
                      >
                        {time}
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Confirm Button */}
        {selectedReason && selectedSlot && (
          <Button
            onClick={handleConfirm}
            className="w-full h-12 bg-[#0066cc] hover:bg-[#0052a3] text-white font-semibold rounded-lg"
          >
            Confirmar cita
          </Button>
        )}
      </div>
    </div>
  )
}
