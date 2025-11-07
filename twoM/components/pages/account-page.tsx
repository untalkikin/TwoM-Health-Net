"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { ChevronRight, User, Bell, HelpCircle, FileText, Shield, LogOut, Pill } from "lucide-react"
import { PrescriptionsView } from "@/components/prescriptions-view"

const menuItems = [
  {
    section: "Salud",
    items: [{ icon: Pill, label: "Mis recetas", action: "prescriptions" }],
  },
  {
    section: "Perfil",
    items: [
      { icon: User, label: "Datos personales", href: "#" },
      { icon: Bell, label: "Notificaciones", href: "#" },
    ],
  },
  {
    section: "Soporte",
    items: [
      { icon: HelpCircle, label: "Ayuda", href: "#" },
      { icon: FileText, label: "Términos y condiciones", href: "#" },
      { icon: Shield, label: "Aviso de privacidad", href: "#" },
    ],
  },
]

export function AccountPage() {
  const [view, setView] = useState<"account" | "prescriptions">("account")

  if (view === "prescriptions") {
    return <PrescriptionsView onBack={() => setView("account")} />
  }

  return (
    <div className="min-h-screen bg-[#f8fafc]">
      {/* Header */}
      <div className="bg-white border-b border-[#e2e8f0] px-6 py-4">
        <h1 className="text-xl font-bold text-[#0f172a]">Cuenta</h1>
      </div>

      {/* Profile Card */}
      <div className="p-6">
        <Card className="p-6 border-[#e2e8f0]">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-full bg-[#0066cc]/10 flex items-center justify-center">
              <span className="text-[#0066cc] font-bold text-xl">MG</span>
            </div>
            <div>
              <h2 className="text-lg font-bold text-[#0f172a]">Mariana Gómez</h2>
              <p className="text-sm text-[#64748b]">+52 55 1234 5678</p>
            </div>
          </div>
        </Card>
      </div>

      {/* Menu Sections */}
      <div className="px-6 space-y-6">
        {menuItems.map((section) => (
          <div key={section.section} className="space-y-2">
            <h3 className="text-sm font-semibold text-[#64748b] px-1">{section.section}</h3>
            <Card className="divide-y divide-[#e2e8f0] border-[#e2e8f0] overflow-hidden">
              {section.items.map((item) => {
                const Icon = item.icon
                return (
                  <button
                    key={item.label}
                    onClick={() => {
                      if ("action" in item && item.action === "prescriptions") {
                        setView("prescriptions")
                      }
                    }}
                    className="w-full flex items-center justify-between p-4 hover:bg-[#f8fafc] transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      <Icon className="w-5 h-5 text-[#64748b]" />
                      <span className="text-[#0f172a] font-medium">{item.label}</span>
                    </div>
                    <ChevronRight className="w-5 h-5 text-[#64748b]" />
                  </button>
                )
              })}
            </Card>
          </div>
        ))}

        {/* Logout */}
        <button className="w-full flex items-center justify-center gap-2 p-4 text-[#ef4444] font-semibold hover:bg-white rounded-lg transition-colors">
          <LogOut className="w-5 h-5" />
          Cerrar sesión
        </button>
      </div>

      {/* Version */}
      <div className="p-6 text-center">
        <p className="text-xs text-[#64748b]">Versión 1.0.0</p>
      </div>
    </div>
  )
}
