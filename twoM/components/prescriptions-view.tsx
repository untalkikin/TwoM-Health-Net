"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { FileText, Download, Calendar, Clock, ChevronRight, ArrowLeft } from "lucide-react"

interface Prescription {
  id: number
  medication: string
  dosage: string
  frequency: string
  duration: string
  doctor: string
  date: string
  instructions: string
}

const prescriptions: Prescription[] = [
  {
    id: 1,
    medication: "Losartán",
    dosage: "50 mg",
    frequency: "1 vez al día",
    duration: "30 días",
    doctor: "Dra. Sofía López",
    date: "15 oct 2025",
    instructions: "Tomar en ayunas, preferiblemente por la mañana. No suspender sin consultar al médico.",
  },
  {
    id: 2,
    medication: "Metformina",
    dosage: "850 mg",
    frequency: "2 veces al día",
    duration: "30 días",
    doctor: "Dra. Sofía López",
    date: "15 oct 2025",
    instructions: "Tomar con alimentos. Una tableta en el desayuno y otra en la cena.",
  },
  {
    id: 3,
    medication: "Atorvastatina",
    dosage: "20 mg",
    frequency: "1 vez al día",
    duration: "30 días",
    doctor: "Dra. Sofía López",
    date: "15 oct 2025",
    instructions: "Tomar por la noche antes de dormir.",
  },
]

interface PrescriptionsViewProps {
  onBack?: () => void
}

export function PrescriptionsView({ onBack }: PrescriptionsViewProps) {
  const [selectedPrescription, setSelectedPrescription] = useState<Prescription | null>(null)

  if (selectedPrescription) {
    return (
      <div className="min-h-screen bg-[#f8fafc]">
        {/* Header */}
        <div className="bg-white border-b border-[#e2e8f0] px-6 py-4">
          <div className="flex items-center gap-4">
            <button onClick={() => setSelectedPrescription(null)} className="p-2 hover:bg-[#f1f5f9] rounded-lg">
              <ArrowLeft className="w-5 h-5 text-[#0f172a]" />
            </button>
            <h1 className="text-xl font-bold text-[#0f172a]">Detalle de receta</h1>
          </div>
        </div>

        {/* Content */}
        <div className="p-6 space-y-4">
          {/* Medication Card */}
          <Card className="p-6 border-[#e2e8f0]">
            <div className="space-y-4">
              <div>
                <h2 className="text-2xl font-bold text-[#0f172a]">{selectedPrescription.medication}</h2>
                <p className="text-[#64748b] mt-1">{selectedPrescription.dosage}</p>
              </div>

              <div className="grid grid-cols-2 gap-4 pt-4 border-t border-[#e2e8f0]">
                <div>
                  <p className="text-sm text-[#64748b] mb-1">Frecuencia</p>
                  <p className="font-semibold text-[#0f172a]">{selectedPrescription.frequency}</p>
                </div>
                <div>
                  <p className="text-sm text-[#64748b] mb-1">Duración</p>
                  <p className="font-semibold text-[#0f172a]">{selectedPrescription.duration}</p>
                </div>
              </div>
            </div>
          </Card>

          {/* Instructions */}
          <Card className="p-6 border-[#e2e8f0]">
            <h3 className="font-bold text-[#0f172a] mb-3">Instrucciones</h3>
            <p className="text-[#64748b] leading-relaxed">{selectedPrescription.instructions}</p>
          </Card>

          {/* Doctor Info */}
          <Card className="p-6 border-[#e2e8f0]">
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-[#0066cc]/10 flex items-center justify-center">
                  <span className="text-[#0066cc] font-semibold text-sm">SL</span>
                </div>
                <div>
                  <p className="font-semibold text-[#0f172a]">{selectedPrescription.doctor}</p>
                  <p className="text-sm text-[#64748b]">Medicina General</p>
                </div>
              </div>
              <div className="flex items-center gap-2 text-sm text-[#64748b]">
                <Calendar className="w-4 h-4" />
                <span>Recetado el {selectedPrescription.date}</span>
              </div>
            </div>
          </Card>

          {/* Actions */}
          <Button className="w-full h-12 bg-[#0066cc] hover:bg-[#0052a3] text-white font-semibold rounded-lg flex items-center justify-center gap-2">
            <Download className="w-5 h-5" />
            Descargar receta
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
          {onBack && (
            <button onClick={onBack} className="p-2 hover:bg-[#f1f5f9] rounded-lg">
              <ArrowLeft className="w-5 h-5 text-[#0f172a]" />
            </button>
          )}
          <h1 className="text-xl font-bold text-[#0f172a]">Mis recetas</h1>
        </div>
      </div>

      {/* Active Prescriptions */}
      <div className="p-6 space-y-4">
        <div>
          <h2 className="text-sm font-semibold text-[#64748b] mb-3 px-1">Recetas activas</h2>
          <div className="space-y-3">
            {prescriptions.map((prescription) => (
              <Card
                key={prescription.id}
                className="p-5 border-[#e2e8f0] hover:border-[#0066cc] cursor-pointer transition-all"
                onClick={() => setSelectedPrescription(prescription)}
              >
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-lg bg-[#0066cc]/10 flex items-center justify-center flex-shrink-0">
                    <FileText className="w-6 h-6 text-[#0066cc]" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex-1 min-w-0">
                        <h3 className="font-bold text-[#0f172a]">{prescription.medication}</h3>
                        <p className="text-sm text-[#64748b] mt-1">
                          {prescription.dosage} • {prescription.frequency}
                        </p>
                      </div>
                      <ChevronRight className="w-5 h-5 text-[#64748b] flex-shrink-0" />
                    </div>
                    <div className="flex items-center gap-4 mt-3 text-xs text-[#64748b]">
                      <div className="flex items-center gap-1">
                        <Calendar className="w-3 h-3" />
                        <span>{prescription.date}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        <span>{prescription.duration}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>

        {/* Reminders Card */}
        <Card className="p-5 bg-gradient-to-br from-[#10b981]/5 to-[#059669]/5 border-[#10b981]/20">
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-lg bg-[#10b981]/10 flex items-center justify-center flex-shrink-0">
              <Clock className="w-5 h-5 text-[#10b981]" />
            </div>
            <div className="flex-1">
              <h3 className="font-bold text-[#0f172a] mb-1">Recordatorios activos</h3>
              <p className="text-sm text-[#64748b] leading-relaxed">
                Te enviaremos notificaciones para que no olvides tomar tus medicamentos.
              </p>
            </div>
          </div>
        </Card>
      </div>
    </div>
  )
}
