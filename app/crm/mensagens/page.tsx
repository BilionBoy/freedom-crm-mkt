"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { MessageSquare, Phone, Mail, Send, Search, Paperclip, Smile } from "lucide-react"
import { useState } from "react"

const conversations = [
  {
    id: 1,
    name: "Maria Silva",
    lastMessage: "Gostaria de agendar uma visita para amanhã",
    time: "10:30",
    unread: 2,
    channel: "whatsapp",
    online: true,
  },
  {
    id: 2,
    name: "Carlos Oliveira",
    lastMessage: "Obrigado pelas informações!",
    time: "09:15",
    unread: 0,
    channel: "email",
    online: false,
  },
  {
    id: 3,
    name: "Ana Santos",
    lastMessage: "Qual o valor das parcelas?",
    time: "Ontem",
    unread: 1,
    channel: "whatsapp",
    online: true,
  },
]

const messages = [
  {
    id: 1,
    sender: "Maria Silva",
    text: "Olá! Gostaria de mais informações sobre o Bella Verona.",
    time: "10:25",
    isClient: true,
  },
  {
    id: 2,
    sender: "Você",
    text: "Olá Maria! Claro, o Bella Verona é um empreendimento com unidades de 2 dormitórios em Itu/SP. Posso te enviar a planta?",
    time: "10:27",
    isClient: false,
  },
  {
    id: 3,
    sender: "Maria Silva",
    text: "Sim, por favor! E gostaria de agendar uma visita para amanhã.",
    time: "10:30",
    isClient: true,
  },
]

export default function MensagensPage() {
  const [selectedConversation, setSelectedConversation] = useState(conversations[0])

  return (
    <div className="p-8 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Mensagens</h1>
          <p className="text-gray-500 mt-1">Centralize todas as conversas com seus leads</p>
        </div>
      </div>

      {/* Chat Interface */}
      <Card className="h-[calc(100vh-240px)]">
        <CardContent className="p-0 h-full">
          <div className="grid grid-cols-12 h-full">
            {/* Conversations List */}
            <div className="col-span-4 border-r border-gray-200 flex flex-col">
              <div className="p-4 border-b border-gray-200">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <input
                    type="search"
                    placeholder="Buscar conversas..."
                    className="w-full pl-10 pr-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-red-500"
                  />
                </div>
              </div>

              <div className="flex-1 overflow-y-auto">
                {conversations.map((conversation) => (
                  <button
                    key={conversation.id}
                    onClick={() => setSelectedConversation(conversation)}
                    className={`w-full p-4 border-b border-gray-200 hover:bg-gray-50 transition-colors text-left ${
                      selectedConversation.id === conversation.id ? "bg-red-50" : ""
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      <div className="relative">
                        <Avatar>
                          <AvatarFallback className="bg-gray-200">
                            {conversation.name
                              .split(" ")
                              .map((n) => n[0])
                              .join("")}
                          </AvatarFallback>
                        </Avatar>
                        {conversation.online && (
                          <span className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 rounded-full border-2 border-white" />
                        )}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between mb-1">
                          <h4 className="font-semibold text-sm text-gray-900 truncate">{conversation.name}</h4>
                          <span className="text-xs text-gray-500">{conversation.time}</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <p className="text-sm text-gray-600 truncate">{conversation.lastMessage}</p>
                          {conversation.unread > 0 && (
                            <Badge className="bg-red-600 text-white ml-2">{conversation.unread}</Badge>
                          )}
                        </div>
                        <div className="mt-1">
                          {conversation.channel === "whatsapp" && (
                            <Badge variant="outline" className="text-xs">
                              <MessageSquare className="w-3 h-3 mr-1 text-green-600" />
                              WhatsApp
                            </Badge>
                          )}
                          {conversation.channel === "email" && (
                            <Badge variant="outline" className="text-xs">
                              <Mail className="w-3 h-3 mr-1 text-blue-600" />
                              E-mail
                            </Badge>
                          )}
                        </div>
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Chat Area */}
            <div className="col-span-8 flex flex-col">
              {/* Chat Header */}
              <div className="p-4 border-b border-gray-200 bg-white">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <Avatar>
                      <AvatarFallback className="bg-red-100 text-red-600">
                        {selectedConversation.name
                          .split(" ")
                          .map((n) => n[0])
                          .join("")}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <h3 className="font-semibold text-gray-900">{selectedConversation.name}</h3>
                      <p className="text-sm text-gray-500">
                        {selectedConversation.online ? "Online agora" : "Offline"}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Button variant="outline" size="icon">
                      <Phone className="w-4 h-4" />
                    </Button>
                    <Button variant="outline" size="icon">
                      <MessageSquare className="w-4 h-4" />
                    </Button>
                    <Button variant="outline" size="icon">
                      <Mail className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </div>

              {/* Messages */}
              <div className="flex-1 overflow-y-auto p-6 space-y-4 bg-gray-50">
                {messages.map((message) => (
                  <div key={message.id} className={`flex ${message.isClient ? "justify-start" : "justify-end"}`}>
                    <div className={`flex gap-3 max-w-[70%] ${message.isClient ? "" : "flex-row-reverse"}`}>
                      {message.isClient && (
                        <Avatar className="w-8 h-8">
                          <AvatarFallback className="bg-gray-200 text-xs">
                            {message.sender
                              .split(" ")
                              .map((n) => n[0])
                              .join("")}
                          </AvatarFallback>
                        </Avatar>
                      )}
                      <div>
                        <div
                          className={`rounded-2xl px-4 py-3 ${message.isClient ? "bg-white" : "bg-red-600 text-white"}`}
                        >
                          <p className="text-sm">{message.text}</p>
                        </div>
                        <p className={`text-xs text-gray-500 mt-1 ${message.isClient ? "" : "text-right"}`}>
                          {message.time}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Message Input */}
              <div className="p-4 border-t border-gray-200 bg-white">
                <div className="flex items-center gap-2">
                  <Button variant="ghost" size="icon">
                    <Paperclip className="w-5 h-5 text-gray-400" />
                  </Button>
                  <Button variant="ghost" size="icon">
                    <Smile className="w-5 h-5 text-gray-400" />
                  </Button>
                  <input
                    type="text"
                    placeholder="Digite sua mensagem..."
                    className="flex-1 px-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-red-500"
                  />
                  <Button className="bg-red-600 hover:bg-red-700">
                    <Send className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
