"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Video, Mic, MicOff, VideoOff, X, Clock } from "lucide-react"

interface WaitingRoomProps {
  onJoinCall: () => void
  onCancel: () => void
}

export function WaitingRoom({ onJoinCall, onCancel }: WaitingRoomProps) {
  const [videoEnabled, setVideoEnabled] = useState(true)
  const [audioEnabled, setAudioEnabled] = useState(true)
  const [waitTime, setWaitTime] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setWaitTime((prev) => prev + 1)
    }, 1000)
    return () => clearInterval(interval)
  }, [])

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins}:${secs.toString().padStart(2, "0")}`
  }

  return (
    <div className="min-h-screen bg-[#0f172a] flex flex-col">
      {/* Header */}
      <div className="p-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center">
            <Clock className="w-5 h-5 text-white" />
          </div>
          <div>
            <p className="text-white font-medium">Sala de espera</p>
            <p className="text-white/60 text-sm">Tiempo de espera: {formatTime(waitTime)}</p>
          </div>
        </div>
        <button onClick={onCancel} className="p-2 hover:bg-white/10 rounded-lg transition-colors">
          <X className="w-6 h-6 text-white" />
        </button>
      </div>

      {/* Video Preview */}
      <div className="flex-1 flex flex-col items-center justify-center p-6">
        <div className="w-full max-w-md space-y-6">
          {/* Camera Preview */}
          <div className="relative aspect-[3/4] bg-gradient-to-br from-[#0066cc]/20 to-[#0052a3]/20 rounded-2xl overflow-hidden border-2 border-white/10">
            <div className="absolute inset-0 flex items-center justify-center">
              {videoEnabled ? (
                <div className="text-center space-y-2">
                  <div className="w-20 h-20 rounded-full bg-[#0066cc] flex items-center justify-center mx-auto">
                    <span className="text-white text-2xl font-bold">MG</span>
                  </div>
                  <p className="text-white/80 text-sm">Vista previa de cámara</p>
                </div>
              ) : (
                <div className="text-center space-y-2">
                  <div className="w-16 h-16 rounded-full bg-white/10 flex items-center justify-center mx-auto">
                    <VideoOff className="w-8 h-8 text-white/60" />
                  </div>
                  <p className="text-white/60 text-sm">Cámara desactivada</p>
                </div>
              )}
            </div>
          </div>

          {/* Controls */}
          <div className="flex items-center justify-center gap-4">
            <button
              onClick={() => setVideoEnabled(!videoEnabled)}
              className={`w-14 h-14 rounded-full flex items-center justify-center transition-colors ${
                videoEnabled ? "bg-white/10 hover:bg-white/20" : "bg-[#ef4444] hover:bg-[#dc2626]"
              }`}
            >
              {videoEnabled ? <Video className="w-6 h-6 text-white" /> : <VideoOff className="w-6 h-6 text-white" />}
            </button>
            <button
              onClick={() => setAudioEnabled(!audioEnabled)}
              className={`w-14 h-14 rounded-full flex items-center justify-center transition-colors ${
                audioEnabled ? "bg-white/10 hover:bg-white/20" : "bg-[#ef4444] hover:bg-[#dc2626]"
              }`}
            >
              {audioEnabled ? <Mic className="w-6 h-6 text-white" /> : <MicOff className="w-6 h-6 text-white" />}
            </button>
          </div>

          {/* Info Card */}
          <Card className="p-4 bg-white/5 border-white/10 backdrop-blur-sm">
            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <div className="w-12 h-12 rounded-full bg-[#0066cc]/20 flex items-center justify-center flex-shrink-0">
                  <span className="text-[#0066cc] font-semibold">SL</span>
                </div>
                <div className="flex-1">
                  <p className="text-white font-medium">Dra. Sofía López</p>
                  <p className="text-white/60 text-sm">Medicina General</p>
                </div>
              </div>
              <p className="text-white/80 text-sm leading-relaxed">
                La doctora se unirá en breve. Asegúrate de que tu cámara y micrófono funcionen correctamente.
              </p>
            </div>
          </Card>

          {/* Join Button */}
          <Button
            onClick={onJoinCall}
            className="w-full h-14 bg-[#10b981] hover:bg-[#059669] text-white font-semibold rounded-xl text-base"
          >
            Entrar a la consulta
          </Button>
        </div>
      </div>
    </div>
  )
}
