"use client"

import { useState } from "react"
import { Input } from "@/components/ui/input"
import { Send, Paperclip } from "lucide-react"

const initialMessages = [
  {
    id: 1,
    sender: "clinic",
    text: "Hola Mariana, ¿cómo te has sentido desde tu última consulta?",
    time: "10:30",
    read: true,
  },
  {
    id: 2,
    sender: "user",
    text: "Hola, me he sentido mejor. La presión ha estado estable.",
    time: "11:15",
    read: true,
  },
  {
    id: 3,
    sender: "clinic",
    text: "Excelente. Recuerda tomar tus medicamentos a la misma hora cada día.",
    time: "11:20",
    read: true,
  },
  {
    id: 4,
    sender: "clinic",
    text: "Tu próxima cita es hoy a las 17:30. Te esperamos.",
    time: "14:45",
    read: false,
  },
]

export function MessagesPage() {
  const [messages, setMessages] = useState(initialMessages)
  const [newMessage, setNewMessage] = useState("")

  const handleSend = () => {
    if (!newMessage.trim()) return

    setMessages([
      ...messages,
      {
        id: messages.length + 1,
        sender: "user",
        text: newMessage,
        time: new Date().toLocaleTimeString("es-MX", {
          hour: "2-digit",
          minute: "2-digit",
        }),
        read: true,
      },
    ])
    setNewMessage("")
  }

  return (
    <div className="min-h-screen bg-[#f8fafc] flex flex-col">
      {/* Header */}
      <div className="bg-white border-b border-[#e2e8f0] px-6 py-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-[#0066cc]/10 flex items-center justify-center">
            <span className="text-[#0066cc] font-semibold text-sm">SC</span>
          </div>
          <div>
            <h1 className="text-lg font-bold text-[#0f172a]">Equipo clínico</h1>
            <p className="text-xs text-[#64748b]">Responde en minutos</p>
          </div>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-6 space-y-4">
        {messages.map((message) => (
          <div key={message.id} className={`flex ${message.sender === "user" ? "justify-end" : "justify-start"}`}>
            <div
              className={`max-w-[80%] rounded-2xl px-4 py-3 ${
                message.sender === "user"
                  ? "bg-[#0066cc] text-white"
                  : "bg-white border border-[#e2e8f0] text-[#0f172a]"
              }`}
            >
              <p className="text-sm leading-relaxed">{message.text}</p>
              <p className={`text-xs mt-1 ${message.sender === "user" ? "text-white/70" : "text-[#64748b]"}`}>
                {message.time}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Input */}
      <div className="bg-white border-t border-[#e2e8f0] p-4 safe-bottom">
        <div className="flex items-center gap-2">
          <button className="p-2 hover:bg-[#f1f5f9] rounded-lg">
            <Paperclip className="w-5 h-5 text-[#64748b]" />
          </button>
          <Input
            value={newMessage}
            onChange={(e) => setNewMessage(e.target.value)}
            onKeyPress={(e) => e.key === "Enter" && handleSend()}
            placeholder="Escribe un mensaje..."
            className="flex-1 h-10 rounded-full border-[#e2e8f0] focus:border-[#0066cc] focus:ring-[#0066cc]"
          />
          <button
            onClick={handleSend}
            className="w-10 h-10 rounded-full bg-[#0066cc] hover:bg-[#0052a3] flex items-center justify-center"
          >
            <Send className="w-5 h-5 text-white" />
          </button>
        </div>
      </div>
    </div>
  )
}
