"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { ArrowLeft } from "lucide-react"

interface AuthFlowProps {
  onComplete: () => void
}

export function AuthFlow({ onComplete }: AuthFlowProps) {
  const [step, setStep] = useState<"phone" | "code" | "details">("phone")
  const [phone, setPhone] = useState("")
  const [code, setCode] = useState("")
  const [name, setName] = useState("")
  const [birthDate, setBirthDate] = useState("")

  const handlePhoneSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setStep("code")
  }

  const handleCodeSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setStep("details")
  }

  const handleDetailsSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onComplete()
  }

  return (
    <div className="min-h-screen bg-white flex flex-col">
      {/* Header */}
      <div className="p-4 flex items-center gap-4">
        {step !== "phone" && (
          <button
            onClick={() => {
              if (step === "code") setStep("phone")
              if (step === "details") setStep("code")
            }}
            className="p-2 hover:bg-[#f1f5f9] rounded-lg"
          >
            <ArrowLeft className="w-5 h-5 text-[#0f172a]" />
          </button>
        )}
        <div className="flex-1" />
      </div>

      {/* Content */}
      <div className="flex-1 px-6 pt-8">
        <div className="max-w-sm mx-auto space-y-8">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-[#0066cc] flex items-center justify-center">
              <div className="w-6 h-6 border-2 border-white rounded-full relative">
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-2 h-2 bg-white rounded-full" />
                </div>
              </div>
            </div>
            <span className="text-2xl font-bold text-[#0f172a]">SaludCerca</span>
          </div>

          {/* Phone step */}
          {step === "phone" && (
            <form onSubmit={handlePhoneSubmit} className="space-y-6">
              <div className="space-y-2">
                <h1 className="text-3xl font-bold text-[#0f172a]">Ingresa tu teléfono</h1>
                <p className="text-[#64748b] leading-relaxed">Te enviaremos un código de verificación por SMS</p>
              </div>

              <div className="space-y-2">
                <Label htmlFor="phone" className="text-[#0f172a] font-medium">
                  Número de teléfono
                </Label>
                <div className="flex gap-2">
                  <div className="w-16 h-12 rounded-lg border border-[#e2e8f0] flex items-center justify-center text-[#64748b] font-medium">
                    +52
                  </div>
                  <Input
                    id="phone"
                    type="tel"
                    placeholder="55 1234 5678"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="flex-1 h-12 rounded-lg border-[#e2e8f0] focus:border-[#0066cc] focus:ring-[#0066cc]"
                    required
                  />
                </div>
              </div>

              <p className="text-sm text-[#64748b] leading-relaxed">Solo usaremos tus datos para atenderte mejor.</p>

              <Button
                type="submit"
                className="w-full h-12 bg-[#0066cc] hover:bg-[#0052a3] text-white font-semibold rounded-lg"
              >
                Continuar
              </Button>
            </form>
          )}

          {/* Code step */}
          {step === "code" && (
            <form onSubmit={handleCodeSubmit} className="space-y-6">
              <div className="space-y-2">
                <h1 className="text-3xl font-bold text-[#0f172a]">Verifica tu código</h1>
                <p className="text-[#64748b] leading-relaxed">Enviamos un código al +52 {phone}</p>
              </div>

              <div className="space-y-2">
                <Label htmlFor="code" className="text-[#0f172a] font-medium">
                  Código de verificación
                </Label>
                <Input
                  id="code"
                  type="text"
                  placeholder="123456"
                  value={code}
                  onChange={(e) => setCode(e.target.value)}
                  className="h-12 rounded-lg border-[#e2e8f0] focus:border-[#0066cc] focus:ring-[#0066cc] text-center text-2xl tracking-widest"
                  maxLength={6}
                  required
                />
              </div>

              <button type="button" className="text-sm text-[#0066cc] font-medium hover:underline">
                Reenviar código
              </button>

              <Button
                type="submit"
                className="w-full h-12 bg-[#0066cc] hover:bg-[#0052a3] text-white font-semibold rounded-lg"
              >
                Verificar
              </Button>
            </form>
          )}

          {/* Details step */}
          {step === "details" && (
            <form onSubmit={handleDetailsSubmit} className="space-y-6">
              <div className="space-y-2">
                <h1 className="text-3xl font-bold text-[#0f172a]">Completa tu perfil</h1>
                <p className="text-[#64748b] leading-relaxed">Necesitamos algunos datos para tu atención médica</p>
              </div>

              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="name" className="text-[#0f172a] font-medium">
                    Nombre completo
                  </Label>
                  <Input
                    id="name"
                    type="text"
                    placeholder="Mariana Gómez"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="h-12 rounded-lg border-[#e2e8f0] focus:border-[#0066cc] focus:ring-[#0066cc]"
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="birthDate" className="text-[#0f172a] font-medium">
                    Fecha de nacimiento
                  </Label>
                  <Input
                    id="birthDate"
                    type="date"
                    value={birthDate}
                    onChange={(e) => setBirthDate(e.target.value)}
                    className="h-12 rounded-lg border-[#e2e8f0] focus:border-[#0066cc] focus:ring-[#0066cc]"
                    required
                  />
                </div>
              </div>

              <Button
                type="submit"
                className="w-full h-12 bg-[#0066cc] hover:bg-[#0052a3] text-white font-semibold rounded-lg"
              >
                Completar registro
              </Button>
            </form>
          )}
        </div>
      </div>
    </div>
  )
}
