"use client"

import { useState, useEffect } from "react"
import { Card } from "@/components/ui/card"
import { Video, Mic, MicOff, VideoOff, PhoneOff, MessageSquare, MoreVertical, Maximize2, Activity } from "lucide-react"

interface VideoConsultationProps {
  onEndCall: () => void
}

export function VideoConsultation({ onEndCall }: VideoConsultationProps) {
  const [videoEnabled, setVideoEnabled] = useState(true)
  const [audioEnabled, setAudioEnabled] = useState(true)
  const [callDuration, setCallDuration] = useState(0)
  const [showChat, setShowChat] = useState(false)
  const [showVitals, setShowVitals] = useState(false)

  useEffect(() => {
    const interval = setInterval(() => {
      setCallDuration((prev) => prev + 1)
    }, 1000)
    return () => clearInterval(interval)
  }, [])

  const formatDuration = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins}:${secs.toString().padStart(2, "0")}`
  }

  return (
    <div className="min-h-screen bg-[#0f172a] flex flex-col relative">
      {/* Doctor Video (Main) */}
      <div className="flex-1 relative">
        <div className="absolute inset-0 bg-gradient-to-br from-[#0066cc]/20 to-[#0052a3]/20">
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center space-y-3">
              <div className="w-24 h-24 rounded-full bg-[#0066cc] flex items-center justify-center mx-auto">
                <span className="text-white text-3xl font-bold">SL</span>
              </div>
              <div>
                <p className="text-white font-semibold text-lg">Dra. Sofía López</p>
                <p className="text-white/60 text-sm">Medicina General</p>
              </div>
            </div>
          </div>
        </div>

        {/* Call Duration */}
        <div className="absolute top-4 left-4 px-3 py-2 bg-black/40 backdrop-blur-sm rounded-lg">
          <p className="text-white text-sm font-medium">{formatDuration(callDuration)}</p>
        </div>

        {/* Patient Video (PiP) */}
        <div className="absolute top-4 right-4 w-24 h-32 bg-gradient-to-br from-[#10b981]/20 to-[#059669]/20 rounded-xl overflow-hidden border-2 border-white/20">
          <div className="absolute inset-0 flex items-center justify-center">
            {videoEnabled ? (
              <div className="w-12 h-12 rounded-full bg-[#10b981] flex items-center justify-center">
                <span className="text-white text-sm font-bold">MG</span>
              </div>
            ) : (
              <VideoOff className="w-6 h-6 text-white/60" />
            )}
          </div>
        </div>

        {/* Vitals Overlay */}
        {showVitals && (
          <div className="absolute bottom-24 left-4 right-4">
            <Card className="p-4 bg-black/60 backdrop-blur-md border-white/10">
              <div className="flex items-center gap-2 mb-3">
                <Activity className="w-5 h-5 text-[#10b981]" />
                <h3 className="text-white font-semibold">Signos vitales</h3>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <p className="text-white/60 text-xs">Presión arterial</p>
                  <p className="text-white font-semibold">118/76</p>
                </div>
                <div className="space-y-1">
                  <p className="text-white/60 text-xs">Pulso</p>
                  <p className="text-white font-semibold">72 lpm</p>
                </div>
                <div className="space-y-1">
                  <p className="text-white/60 text-xs">SpO₂</p>
                  <p className="text-white font-semibold">98%</p>
                </div>
                <div className="space-y-1">
                  <p className="text-white/60 text-xs">Temperatura</p>
                  <p className="text-white font-semibold">36.5°C</p>
                </div>
              </div>
            </Card>
          </div>
        )}

        {/* Chat Overlay */}
        {showChat && (
          <div className="absolute bottom-24 left-4 right-4">
            <Card className="p-4 bg-black/60 backdrop-blur-md border-white/10 max-h-64 overflow-y-auto">
              <div className="space-y-3">
                <div className="flex gap-2">
                  <div className="w-8 h-8 rounded-full bg-[#0066cc] flex items-center justify-center flex-shrink-0">
                    <span className="text-white text-xs font-bold">SL</span>
                  </div>
                  <div className="flex-1">
                    <p className="text-white/60 text-xs mb-1">Dra. Sofía López</p>
                    <div className="bg-white/10 rounded-lg p-2">
                      <p className="text-white text-sm">¿Cómo te has sentido desde la última consulta?</p>
                    </div>
                  </div>
                </div>
              </div>
            </Card>
          </div>
        )}
      </div>

      {/* Controls */}
      <div className="p-6 safe-bottom">
        <div className="flex items-center justify-center gap-4 mb-4">
          <button
            onClick={() => setShowVitals(!showVitals)}
            className={`w-12 h-12 rounded-full flex items-center justify-center transition-colors ${
              showVitals ? "bg-[#0066cc]" : "bg-white/10 hover:bg-white/20"
            }`}
          >
            <Activity className="w-5 h-5 text-white" />
          </button>
          <button
            onClick={() => setShowChat(!showChat)}
            className={`w-12 h-12 rounded-full flex items-center justify-center transition-colors ${
              showChat ? "bg-[#0066cc]" : "bg-white/10 hover:bg-white/20"
            }`}
          >
            <MessageSquare className="w-5 h-5 text-white" />
          </button>
          <button className="w-12 h-12 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors">
            <Maximize2 className="w-5 h-5 text-white" />
          </button>
          <button className="w-12 h-12 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors">
            <MoreVertical className="w-5 h-5 text-white" />
          </button>
        </div>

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
            onClick={onEndCall}
            className="w-16 h-16 rounded-full bg-[#ef4444] hover:bg-[#dc2626] flex items-center justify-center transition-colors"
          >
            <PhoneOff className="w-7 h-7 text-white" />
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
      </div>
    </div>
  )
}
