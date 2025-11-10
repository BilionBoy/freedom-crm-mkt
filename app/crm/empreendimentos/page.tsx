"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Building2, MapPin, Bed, Bath, Car, Edit, Eye, MoreVertical, ImageIcon } from "lucide-react"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"

const properties = [
  {
    id: 1,
    name: "Bella Verona Residencial",
    location: "Itu/SP",
    image: "/modern-apartment-building.png",
    price: "R$ 385.000",
    status: "Lançamento",
    bedrooms: 2,
    bathrooms: 2,
    parking: 1,
    broker: "João Corretor",
    leads: 24,
  },
  {
    id: 2,
    name: "Vista Parque Residencial",
    location: "Salto/SP - Central Parque",
    image: "/luxury-house-garden.png",
    price: "R$ 750.000",
    status: "Construção",
    bedrooms: 3,
    bathrooms: 3,
    parking: 2,
    broker: "Maria Corretora",
    leads: 18,
  },
  {
    id: 3,
    name: "Maxim Home Club",
    location: "Itu/SP - Nossa Senhora Aparecida",
    image: "/condominium-with-pool.jpg",
    price: "R$ 420.000",
    status: "Venda",
    bedrooms: 2,
    bathrooms: 2,
    parking: 2,
    broker: "Ana Corretora",
    leads: 31,
  },
]

export default function EmpreendimentosPage() {
  const getStatusColor = (status: string) => {
    const colors = {
      Lançamento: "bg-blue-100 text-blue-700",
      Construção: "bg-yellow-100 text-yellow-700",
      Venda: "bg-green-100 text-green-700",
    }
    return colors[status as keyof typeof colors] || "bg-gray-100 text-gray-700"
  }

  return (
    <div className="p-8 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Gestão de Imóveis e Empreendimentos</h1>
          <p className="text-gray-500 mt-1">Gerencie todos os seus empreendimentos e propriedades</p>
        </div>
        <Button className="bg-red-600 hover:bg-red-700">+ Novo Empreendimento</Button>
      </div>

      {/* Info Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="bg-gradient-to-br from-blue-500 to-blue-600 text-white">
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center">
                <ImageIcon className="w-6 h-6" />
              </div>
            </div>
            <h3 className="text-xl font-bold">Cadastro completo</h3>
            <p className="text-blue-100 text-sm mt-2">com galeria e documentação</p>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-purple-500 to-purple-600 text-white">
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"
                  />
                </svg>
              </div>
            </div>
            <h3 className="text-xl font-bold">Status em tempo real</h3>
            <p className="text-purple-100 text-sm mt-2">Lançamento → Construção → Venda</p>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-orange-500 to-orange-600 text-white">
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
                  />
                </svg>
              </div>
            </div>
            <h3 className="text-xl font-bold">Sincronização automática</h3>
            <p className="text-orange-100 text-sm mt-2">com o Marketplace</p>
          </CardContent>
        </Card>
      </div>

      {/* Properties Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
        {properties.map((property) => (
          <Card key={property.id} className="overflow-hidden hover:shadow-lg transition-shadow">
            <div className="relative h-48">
              <img
                src={property.image || "/placeholder.svg"}
                alt={property.name}
                className="w-full h-full object-cover"
              />
              <Badge className={`absolute top-4 right-4 ${getStatusColor(property.status)}`}>{property.status}</Badge>
            </div>
            <CardContent className="p-6 space-y-4">
              <div>
                <h3 className="font-bold text-lg text-gray-900">{property.name}</h3>
                <div className="flex items-center gap-1 text-sm text-gray-500 mt-1">
                  <MapPin className="w-4 h-4" />
                  {property.location}
                </div>
              </div>

              <div className="flex items-center gap-4 py-3 border-y border-gray-200">
                <div className="flex items-center gap-1 text-sm text-gray-600">
                  <Bed className="w-4 h-4" />
                  {property.bedrooms}
                </div>
                <div className="flex items-center gap-1 text-sm text-gray-600">
                  <Bath className="w-4 h-4" />
                  {property.bathrooms}
                </div>
                <div className="flex items-center gap-1 text-sm text-gray-600">
                  <Car className="w-4 h-4" />
                  {property.parking}
                </div>
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-500">A partir de</p>
                  <p className="text-2xl font-bold text-red-600">{property.price}</p>
                </div>
                <Badge variant="outline" className="text-xs">
                  {property.leads} leads
                </Badge>
              </div>

              <div className="text-sm text-gray-500">
                <span className="font-medium">Corretor:</span> {property.broker}
              </div>

              <div className="flex gap-2 pt-2">
                <Button variant="outline" className="flex-1 bg-transparent" size="sm">
                  <Eye className="w-4 h-4 mr-2" />
                  Ver
                </Button>
                <Button variant="outline" className="flex-1 bg-transparent" size="sm">
                  <Edit className="w-4 h-4 mr-2" />
                  Editar
                </Button>
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="outline" size="sm">
                      <MoreVertical className="w-4 h-4" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuItem>Adicionar fotos</DropdownMenuItem>
                    <DropdownMenuItem>Alterar status</DropdownMenuItem>
                    <DropdownMenuItem>Duplicar</DropdownMenuItem>
                    <DropdownMenuItem className="text-red-600">Excluir</DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Add Property CTA */}
      <Card className="border-2 border-dashed border-gray-300 hover:border-red-400 transition-colors">
        <CardContent className="p-12 text-center">
          <Building2 className="w-12 h-12 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-gray-900 mb-2">Adicione um novo empreendimento</h3>
          <p className="text-gray-500 mb-4">Cadastre fotos, documentos e todas as informações do imóvel</p>
          <Button className="bg-red-600 hover:bg-red-700">+ Cadastrar Empreendimento</Button>
        </CardContent>
      </Card>
    </div>
  )
}
