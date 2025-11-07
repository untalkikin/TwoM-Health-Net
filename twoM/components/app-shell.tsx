"use client"

import { useState } from "react"
import { Home, Calendar, Activity, MessageSquare, User } from "lucide-react"
import { HomePage } from "@/components/pages/home-page"
import { SchedulePage } from "@/components/pages/schedule-page"
import { MeasurePage } from "@/components/pages/measure-page"
import { MessagesPage } from "@/components/pages/messages-page"
import { AccountPage } from "@/components/pages/account-page"

type Tab = "home" | "schedule" | "measure" | "messages" | "account"

export function AppShell() {
  const [activeTab, setActiveTab] = useState<Tab>("home")

  const tabs = [
    { id: "home" as Tab, label: "Inicio", icon: Home },
    { id: "schedule" as Tab, label: "Agendar", icon: Calendar },
    { id: "measure" as Tab, label: "Medir", icon: Activity },
    { id: "messages" as Tab, label: "Mensajes", icon: MessageSquare },
    { id: "account" as Tab, label: "Cuenta", icon: User },
  ]

  return (
    <div className="min-h-screen bg-[#f8fafc] flex flex-col">
      {/* Content */}
      <div className="flex-1 overflow-y-auto pb-20">
        {activeTab === "home" && <HomePage />}
        {activeTab === "schedule" && <SchedulePage />}
        {activeTab === "measure" && <MeasurePage />}
        {activeTab === "messages" && <MessagesPage />}
        {activeTab === "account" && <AccountPage />}
      </div>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-[#e2e8f0] safe-bottom">
        <div className="flex items-center justify-around h-16">
          {tabs.map((tab) => {
            const Icon = tab.icon
            const isActive = activeTab === tab.id
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className="flex flex-col items-center justify-center gap-1 flex-1 h-full"
              >
                <Icon className={`w-6 h-6 ${isActive ? "text-[#0066cc]" : "text-[#64748b]"}`} />
                <span className={`text-xs font-medium ${isActive ? "text-[#0066cc]" : "text-[#64748b]"}`}>
                  {tab.label}
                </span>
              </button>
            )
          })}
        </div>
      </nav>
    </div>
  )
}
