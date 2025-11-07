"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Video, Activity, MessageSquare, Calendar, FileText, Clock, CheckCircle2, AlertCircle } from "lucide-react"
import { WaitingRoom } from "@/components/waiting-room"
import { VideoConsultation } from "@/components/video-consultation"

export function HomePage() {
  const [consultationState, setConsultationState] = useState<"home" | "waiting" | "call">("home")

  const handleEnterWaitingRoom = () => {
    setConsultationState("waiting")
  }

  const handleJoinCall = () => {
    setConsultationState("call")
  }

  const handleEndCall = () => {
    setConsultationState("home")
  }

  const handleCancelWaiting = () => {
    setConsultationState("home")
  }

  if (consultationState === "waiting") {
    return <WaitingRoom onJoinCall={handleJoinCall} onCancel={handleCancelWaiting} />
  }

  if (consultationState === "call") {
    return <VideoConsultation onEndCall={handleEndCall} />
  }

  return (
    <div className="min-h-screen bg-[#f8fafc]">
      {/* Header */}
      <div className="bg-white border-b border-[#e2e8f0] px-6 py-4">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-[#0f172a]">Hola, Mariana</h1>
            <p className="text-sm text-[#64748b]">22 oct 2025</p>
          </div>
          <div className="w-10 h-10 rounded-full bg-[#0066cc]/10 flex items-center justify-center">
            <span className="text-[#0066cc] font-semibold">MG</span>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="p-6 space-y-4">
        {/* Next Appointment Card */}
        <Card className="p-5 bg-gradient-to-br from-[#0066cc] to-[#0052a3] text-white border-0 shadow-lg">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center flex-shrink-0">
              <Video className="w-6 h-6" />
            </div>
            <div className="flex-1 space-y-3">
              <div>
                <p className="text-sm text-white/80 font-medium">Tu próxima cita</p>
                <h3 className="text-lg font-bold mt-1">Videoconsulta con Dra. Sofía López</h3>
                <div className="flex items-center gap-2 mt-2 text-sm">
                  <Clock className="w-4 h-4" />
                  <span>Hoy 17:30</span>
                </div>
              </div>
              <Button
                onClick={handleEnterWaitingRoom}
                className="w-full bg-white text-[#0066cc] hover:bg-white/90 font-semibold h-11 rounded-lg"
              >
                Entrar a la sala
              </Button>
            </div>
          </div>
        </Card>

        {/* Vital Signs Monitoring */}
        <Card className="p-5 border-[#e2e8f0]">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-[#10b981]/10 flex items-center justify-center">
                <Activity className="w-5 h-5 text-[#10b981]" />
              </div>
              <h3 className="font-bold text-[#0f172a]">Monitoreo de hoy</h3>
            </div>
          </div>
          <div className="space-y-3">
            <div className="flex items-center justify-between p-3 bg-[#f8fafc] rounded-lg">
              <div className="flex items-center gap-3">
                <CheckCircle2 className="w-5 h-5 text-[#10b981]" />
                <div>
                  <p className="text-sm font-medium text-[#0f172a]">Presión arterial</p>
                  <p className="text-xs text-[#64748b]">Completado hace 2 h</p>
                </div>
              </div>
              <span className="text-sm font-semibold text-[#0f172a]">118/76</span>
            </div>
            <div className="flex items-center justify-between p-3 bg-[#f8fafc] rounded-lg">
              <div className="flex items-center gap-3">
                <CheckCircle2 className="w-5 h-5 text-[#10b981]" />
                <div>
                  <p className="text-sm font-medium text-[#0f172a]">Pulso</p>
                  <p className="text-xs text-[#64748b]">Completado hace 2 h</p>
                </div>
              </div>
              <span className="text-sm font-semibold text-[#0f172a]">72 lpm</span>
            </div>
            <div className="flex items-center justify-between p-3 bg-[#f8fafc] rounded-lg">
              <div className="flex items-center gap-3">
                <AlertCircle className="w-5 h-5 text-[#f59e0b]" />
                <div>
                  <p className="text-sm font-medium text-[#0f172a]">SpO₂</p>
                  <p className="text-xs text-[#64748b]">Pendiente</p>
                </div>
              </div>
            </div>
            <div className="flex items-center justify-between p-3 bg-[#f8fafc] rounded-lg">
              <div className="flex items-center gap-3">
                <AlertCircle className="w-5 h-5 text-[#f59e0b]" />
                <div>
                  <p className="text-sm font-medium text-[#0f172a]">Temperatura</p>
                  <p className="text-xs text-[#64748b]">Pendiente</p>
                </div>
              </div>
            </div>
          </div>
        </Card>

        {/* Messages Card */}
        <Card className="p-5 border-[#e2e8f0]">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 rounded-lg bg-[#3b82f6]/10 flex items-center justify-center">
              <MessageSquare className="w-5 h-5 text-[#3b82f6]" />
            </div>
            <div className="flex-1">
              <h3 className="font-bold text-[#0f172a]">Mensajes</h3>
              <p className="text-sm text-[#64748b]">Tienes 1 mensaje nuevo del equipo clínico</p>
            </div>
          </div>
        </Card>

        {/* Quick Actions */}
        <div>
          <h3 className="font-bold text-[#0f172a] mb-3 px-1">Accesos rápidos</h3>
          <div className="grid grid-cols-4 gap-3">
            <button className="flex flex-col items-center gap-2 p-3 rounded-xl hover:bg-white">
              <div className="w-12 h-12 rounded-xl bg-[#0066cc]/10 flex items-center justify-center">
                <Calendar className="w-6 h-6 text-[#0066cc]" />
              </div>
              <span className="text-xs font-medium text-[#0f172a] text-center">Agendar</span>
            </button>
            <button className="flex flex-col items-center gap-2 p-3 rounded-xl hover:bg-white">
              <div className="w-12 h-12 rounded-xl bg-[#10b981]/10 flex items-center justify-center">
                <Activity className="w-6 h-6 text-[#10b981]" />
              </div>
              <span className="text-xs font-medium text-[#0f172a] text-center">Medir signos</span>
            </button>
            <button className="flex flex-col items-center gap-2 p-3 rounded-xl hover:bg-white">
              <div className="w-12 h-12 rounded-xl bg-[#3b82f6]/10 flex items-center justify-center">
                <FileText className="w-6 h-6 text-[#3b82f6]" />
              </div>
              <span className="text-xs font-medium text-[#0f172a] text-center">Recetas</span>
            </button>
            <button className="flex flex-col items-center gap-2 p-3 rounded-xl hover:bg-white">
              <div className="w-12 h-12 rounded-xl bg-[#f59e0b]/10 flex items-center justify-center">
                <Clock className="w-6 h-6 text-[#f59e0b]" />
              </div>
              <span className="text-xs font-medium text-[#0f172a] text-center">Historial</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
