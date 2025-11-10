import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Users, Calendar, TrendingUp, CheckCircle, Phone, MessageSquare, Mail, CalendarCheck } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"

export default function CRMDashboard() {
  return (
    <div className="p-8 space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
          <p className="text-gray-500 mt-1">Bem-vindo de volta! Aqui está o resumo de hoje.</p>
        </div>
        <div className="flex items-center gap-4">
          <div className="relative">
            <input
              type="search"
              placeholder="Buscar..."
              className="w-80 px-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-red-500"
            />
          </div>
          <Button variant="outline" size="icon">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"
              />
            </svg>
            <span className="absolute -top-1 -right-1 w-2 h-2 bg-red-600 rounded-full"></span>
          </Button>
          <Button className="bg-red-600 hover:bg-red-700">+ Novo Lead</Button>
        </div>
      </div>

      {/* Metrics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm text-gray-500 mb-2">Leads Novos</p>
                <h3 className="text-3xl font-bold text-gray-900">24</h3>
              </div>
              <div className="w-12 h-12 rounded-lg bg-red-100 flex items-center justify-center">
                <Users className="w-6 h-6 text-red-600" />
              </div>
            </div>
            <div className="mt-4 flex items-center gap-2">
              <Badge className="bg-green-100 text-green-700 hover:bg-green-100">+12%</Badge>
              <span className="text-xs text-gray-500">vs. mês anterior</span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm text-gray-500 mb-2">Visitas Agendadas</p>
                <h3 className="text-3xl font-bold text-gray-900">8</h3>
              </div>
              <div className="w-12 h-12 rounded-lg bg-blue-100 flex items-center justify-center">
                <Calendar className="w-6 h-6 text-blue-600" />
              </div>
            </div>
            <div className="mt-4 flex items-center gap-2">
              <Badge className="bg-green-100 text-green-700 hover:bg-green-100">+5%</Badge>
              <span className="text-xs text-gray-500">esta semana</span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm text-gray-500 mb-2">Em Negociação</p>
                <h3 className="text-3xl font-bold text-gray-900">12</h3>
              </div>
              <div className="w-12 h-12 rounded-lg bg-yellow-100 flex items-center justify-center">
                <TrendingUp className="w-6 h-6 text-yellow-600" />
              </div>
            </div>
            <div className="mt-4 flex items-center gap-2">
              <Badge className="bg-green-100 text-green-700 hover:bg-green-100">+8%</Badge>
              <span className="text-xs text-gray-500">em andamento</span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm text-gray-500 mb-2">Fechamentos</p>
                <h3 className="text-3xl font-bold text-gray-900">3</h3>
              </div>
              <div className="w-12 h-12 rounded-lg bg-green-100 flex items-center justify-center">
                <CheckCircle className="w-6 h-6 text-green-600" />
              </div>
            </div>
            <div className="mt-4 flex items-center gap-2">
              <Badge className="bg-green-100 text-green-700 hover:bg-green-100">+2</Badge>
              <span className="text-xs text-gray-500">este mês</span>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Funil de Vendas */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Funil de Vendas</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {[
              { stage: "Captação", leads: 24, color: "bg-red-600", width: "100%" },
              { stage: "Qualificação", leads: 18, color: "bg-red-500", width: "75%" },
              { stage: "Visita Agendada", leads: 12, color: "bg-red-400", width: "50%" },
              { stage: "Visita Concluída", leads: 8, color: "bg-red-300", width: "33%" },
              { stage: "Negociação", leads: 5, color: "bg-red-200", width: "21%" },
              { stage: "Fechamento", leads: 3, color: "bg-gray-700", width: "12%" },
            ].map((item) => (
              <div key={item.stage}>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-gray-700">{item.stage}</span>
                  <span className="text-sm text-gray-500">{item.leads} leads</span>
                </div>
                <div className="h-8 bg-gray-100 rounded-lg overflow-hidden">
                  <div
                    className={`h-full ${item.color} flex items-center justify-end px-3 transition-all duration-500`}
                    style={{ width: item.width }}
                  ></div>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Ações Rápidas */}
        <Card>
          <CardHeader>
            <CardTitle>Ações Rápidas</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <Button variant="outline" className="w-full justify-start gap-3 bg-transparent" size="lg">
              <Phone className="w-5 h-5 text-red-600" />
              Ligar para Lead
            </Button>
            <Button variant="outline" className="w-full justify-start gap-3 bg-transparent" size="lg">
              <MessageSquare className="w-5 h-5 text-green-600" />
              Enviar WhatsApp
            </Button>
            <Button variant="outline" className="w-full justify-start gap-3 bg-transparent" size="lg">
              <Mail className="w-5 h-5 text-blue-600" />
              Enviar E-mail
            </Button>
            <Button variant="outline" className="w-full justify-start gap-3 bg-transparent" size="lg">
              <CalendarCheck className="w-5 h-5 text-purple-600" />
              Agendar Visita
            </Button>
          </CardContent>
        </Card>
      </div>

      {/* Leads Recentes */}
      <Card>
        <CardHeader>
          <CardTitle>Leads Recentes</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {[
              {
                name: "Maria Silva",
                status: "Novo Lead",
                property: "Bella Verona Residencial",
                time: "5 min atrás",
                priority: true,
              },
              {
                name: "Carlos Oliveira",
                status: "Visita Agendada",
                property: "Vista Parque Residencial",
                time: "1 hora atrás",
                priority: false,
              },
              {
                name: "Ana Santos",
                status: "Em Negociação",
                property: "Maxim Home Club",
                time: "2 horas atrás",
                priority: true,
              },
              {
                name: "Pedro Costa",
                status: "Qualificação",
                property: "Bella Verona Residencial",
                time: "3 horas atrás",
                priority: false,
              },
            ].map((lead) => (
              <div
                key={lead.name}
                className="flex items-center justify-between p-4 rounded-lg border border-gray-200 hover:border-red-300 transition-colors"
              >
                <div className="flex items-center gap-4">
                  <Avatar>
                    <AvatarFallback className="bg-gray-200">
                      {lead.name
                        .split(" ")
                        .map((n) => n[0])
                        .join("")}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <div className="flex items-center gap-2">
                      <h4 className="font-semibold text-gray-900">{lead.name}</h4>
                      {lead.priority && (
                        <span className="w-2 h-2 bg-red-600 rounded-full" title="Alta prioridade"></span>
                      )}
                    </div>
                    <p className="text-sm text-gray-500">{lead.property}</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <Badge variant={lead.status === "Novo Lead" ? "destructive" : "secondary"}>{lead.status}</Badge>
                  <span className="text-sm text-gray-500 min-w-[100px] text-right">{lead.time}</span>
                  <div className="flex gap-2">
                    <Button variant="ghost" size="icon">
                      <Phone className="w-4 h-4" />
                    </Button>
                    <Button variant="ghost" size="icon">
                      <MessageSquare className="w-4 h-4" />
                    </Button>
                    <Button variant="ghost" size="icon">
                      <Mail className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
