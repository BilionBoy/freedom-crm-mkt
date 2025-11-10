"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { TrendingUp, DollarSign, Target, Award, Eye, Edit } from "lucide-react"

const salesData = {
  totalNegotiations: 12,
  totalValue: "R$ 4.620.000",
  conversionRate: "18%",
  avgTicket: "R$ 385.000",
}

const negotiations = [
  {
    id: 1,
    client: "Maria Silva",
    property: "Bella Verona Residencial",
    value: "R$ 385.000",
    stage: "Proposta Enviada",
    probability: 70,
    broker: "João Corretor",
    commission: "R$ 11.550",
    daysInStage: 3,
  },
  {
    id: 2,
    client: "Carlos Oliveira",
    property: "Vista Parque Residencial",
    value: "R$ 750.000",
    stage: "Negociação",
    probability: 60,
    broker: "Maria Corretora",
    commission: "R$ 22.500",
    daysInStage: 7,
  },
  {
    id: 3,
    client: "Ana Santos",
    property: "Maxim Home Club",
    value: "R$ 420.000",
    stage: "Análise de Crédito",
    probability: 85,
    broker: "João Corretor",
    commission: "R$ 12.600",
    daysInStage: 2,
  },
]

const salesFunnel = [
  { stage: "Captação", count: 24, value: "R$ 9.240.000" },
  { stage: "Qualificação", count: 18, value: "R$ 6.930.000" },
  { stage: "Visita Agendada", count: 12, value: "R$ 4.620.000" },
  { stage: "Visita Concluída", count: 8, value: "R$ 3.080.000" },
  { stage: "Negociação", count: 5, value: "R$ 1.925.000" },
  { stage: "Fechamento", count: 3, value: "R$ 1.155.000" },
]

export default function VendasPage() {
  return (
    <div className="p-8 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Controle de Vendas</h1>
          <p className="text-gray-500 mt-1">Acompanhe todas as negociações em andamento</p>
        </div>
        <Button className="bg-red-600 hover:bg-red-700">+ Nova Negociação</Button>
      </div>

      {/* Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm text-gray-500 mb-2">Em Negociação</p>
                <h3 className="text-3xl font-bold text-gray-900">{salesData.totalNegotiations}</h3>
              </div>
              <div className="w-12 h-12 rounded-lg bg-blue-100 flex items-center justify-center">
                <TrendingUp className="w-6 h-6 text-blue-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm text-gray-500 mb-2">Valor Total</p>
                <h3 className="text-2xl font-bold text-gray-900">{salesData.totalValue}</h3>
              </div>
              <div className="w-12 h-12 rounded-lg bg-green-100 flex items-center justify-center">
                <DollarSign className="w-6 h-6 text-green-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm text-gray-500 mb-2">Taxa de Conversão</p>
                <h3 className="text-3xl font-bold text-gray-900">{salesData.conversionRate}</h3>
              </div>
              <div className="w-12 h-12 rounded-lg bg-purple-100 flex items-center justify-center">
                <Target className="w-6 h-6 text-purple-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm text-gray-500 mb-2">Ticket Médio</p>
                <h3 className="text-2xl font-bold text-gray-900">{salesData.avgTicket}</h3>
              </div>
              <div className="w-12 h-12 rounded-lg bg-orange-100 flex items-center justify-center">
                <Award className="w-6 h-6 text-orange-600" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Sales Funnel */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Funil de Vendas</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {salesFunnel.map((item, index) => {
              const width = ((item.count / salesFunnel[0].count) * 100).toFixed(0)
              const colors = ["bg-red-600", "bg-red-500", "bg-red-400", "bg-red-300", "bg-red-200", "bg-gray-700"]
              return (
                <div key={item.stage}>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium text-gray-700">{item.stage}</span>
                    <div className="flex items-center gap-4">
                      <span className="text-sm text-gray-500">{item.count} leads</span>
                      <span className="text-sm font-semibold text-gray-900">{item.value}</span>
                    </div>
                  </div>
                  <div className="h-10 bg-gray-100 rounded-lg overflow-hidden">
                    <div
                      className={`h-full ${colors[index]} flex items-center px-4 transition-all duration-500`}
                      style={{ width: `${width}%` }}
                    >
                      <span className="text-white text-xs font-medium">{width}%</span>
                    </div>
                  </div>
                </div>
              )
            })}
          </CardContent>
        </Card>

        {/* Top Performers */}
        <Card>
          <CardHeader>
            <CardTitle>Performance por Corretor</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {[
              { name: "João Corretor", deals: 8, value: "R$ 3.080.000", avatar: "JC" },
              { name: "Maria Corretora", deals: 5, value: "R$ 1.925.000", avatar: "MC" },
              { name: "Ana Corretora", deals: 3, value: "R$ 1.155.000", avatar: "AC" },
            ].map((broker, index) => (
              <div key={broker.name} className="flex items-center gap-3 p-3 rounded-lg bg-gray-50">
                <div className="flex items-center gap-3 flex-1">
                  <div className="relative">
                    <Avatar>
                      <AvatarFallback
                        className={
                          index === 0
                            ? "bg-yellow-500 text-white"
                            : index === 1
                              ? "bg-gray-400 text-white"
                              : "bg-orange-600 text-white"
                        }
                      >
                        {broker.avatar}
                      </AvatarFallback>
                    </Avatar>
                    {index === 0 && (
                      <div className="absolute -top-1 -right-1 w-5 h-5 bg-yellow-500 rounded-full flex items-center justify-center">
                        <Award className="w-3 h-3 text-white" />
                      </div>
                    )}
                  </div>
                  <div>
                    <p className="font-medium text-sm text-gray-900">{broker.name}</p>
                    <p className="text-xs text-gray-500">{broker.deals} negociações</p>
                  </div>
                </div>
                <p className="text-sm font-semibold text-gray-900">{broker.value}</p>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      {/* Active Negotiations */}
      <Card>
        <CardHeader>
          <CardTitle>Negociações Ativas</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {negotiations.map((negotiation) => (
              <div
                key={negotiation.id}
                className="p-4 rounded-lg border border-gray-200 hover:border-red-300 transition-colors"
              >
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <Avatar>
                      <AvatarFallback className="bg-gray-200">
                        {negotiation.client
                          .split(" ")
                          .map((n) => n[0])
                          .join("")}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <h4 className="font-semibold text-gray-900">{negotiation.client}</h4>
                      <p className="text-sm text-gray-500">{negotiation.property}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-xl font-bold text-red-600">{negotiation.value}</p>
                    <p className="text-xs text-gray-500">Comissão: {negotiation.commission}</p>
                  </div>
                </div>

                <div className="grid grid-cols-4 gap-4 mb-3">
                  <div>
                    <p className="text-xs text-gray-500 mb-1">Etapa</p>
                    <Badge variant="outline">{negotiation.stage}</Badge>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 mb-1">Probabilidade</p>
                    <div className="flex items-center gap-2">
                      <div className="flex-1 h-2 bg-gray-200 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-green-500 rounded-full"
                          style={{ width: `${negotiation.probability}%` }}
                        />
                      </div>
                      <span className="text-xs font-medium text-gray-700">{negotiation.probability}%</span>
                    </div>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 mb-1">Corretor</p>
                    <p className="text-sm font-medium text-gray-900">{negotiation.broker}</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 mb-1">Tempo na Etapa</p>
                    <p className="text-sm font-medium text-gray-900">{negotiation.daysInStage} dias</p>
                  </div>
                </div>

                <div className="flex gap-2">
                  <Button variant="outline" size="sm" className="flex-1 bg-transparent">
                    <Eye className="w-4 h-4 mr-2" />
                    Ver Detalhes
                  </Button>
                  <Button variant="outline" size="sm" className="flex-1 bg-transparent">
                    <Edit className="w-4 h-4 mr-2" />
                    Atualizar Status
                  </Button>
                  <Button size="sm" className="flex-1 bg-red-600 hover:bg-red-700">
                    Registrar Proposta
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
