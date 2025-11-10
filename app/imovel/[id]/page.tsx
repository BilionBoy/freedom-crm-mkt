import Image from "next/image"
import Link from "next/link"
import { MapPin, Bed, Bath, Square, Car, ChevronLeft, Heart, Share2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"

// Mock data - em produção viria do CRM
const propertyDetail = {
  id: 1,
  title: "Bella Verona Residencial",
  location: "Itu/SP",
  fullAddress: "Rua Exemplo, 123 - Centro, Itu - SP",
  type: "Apartamento",
  price: 450000,
  bedrooms: 2,
  bathrooms: 1,
  area: 65,
  parkingSpaces: 1,
  images: [
    "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/%7BFB2A2AB4-9B1C-4F9A-8971-3135FAFB9184%7D-yx3eyUUMMv3nDo7vwchFCzBDRVo9uT.png",
    "/modern-apartment-living-room.png",
    "/modern-kitchen-island.png",
    "/modern-bedroom-balcony.png",
    "/modern-bathroom.png",
  ],
  status: "Lançamento",
  description: `Descubra a essência de viver bem no Bella Verona Residencial. Com unidades de 2 dormitórios, varanda e vaga de garagem, esta é a oportunidade perfeita para iniciar uma nova fase da sua vida com conforto e estilo.

O empreendimento conta com excelente localização, próximo a comércios, escolas e principais vias de acesso. Ideal para quem busca qualidade de vida e valorização do investimento.`,
  features: [
    "Portaria 24h",
    "Salão de Festas",
    "Churrasqueira",
    "Área de Lazer",
    "Academia",
    "Playground",
    "Piscina",
    "Jardim",
  ],
  amenities: [
    "Ar-condicionado",
    "Armários Embutidos",
    "Box de Vidro",
    "Churrasqueira",
    "Cozinha Planejada",
    "Piso Porcelanato",
    "Sacada",
    "Varanda Gourmet",
  ],
}

export default function PropertyDetailPage({ params }: { params: { id: string } }) {
  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("pt-BR", {
      style: "currency",
      currency: "BRL",
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(price)
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header/Navigation */}
      <header className="border-b border-border bg-background sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Link href="/" className="flex items-center gap-2">
              <div className="w-8 h-8 bg-primary rotate-45" />
              <div>
                <span className="text-xl font-bold text-foreground">Freedom</span>
                <p className="text-xs text-muted-foreground uppercase tracking-wider">Planejamento Imobiliário</p>
              </div>
            </Link>

            <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold">
              Fale Conosco
            </Button>
          </div>
        </div>
      </header>

      {/* Breadcrumb */}
      <div className="border-b border-border bg-muted/30">
        <div className="container mx-auto px-4 py-3">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Link href="/" className="hover:text-primary transition-colors">
              Início
            </Link>
            <span>/</span>
            <Link href="/" className="hover:text-primary transition-colors">
              Imóveis
            </Link>
            <span>/</span>
            <span className="text-foreground">{propertyDetail.title}</span>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <div className="flex gap-8">
          {/* Main Content */}
          <div className="flex-1">
            {/* Back Button */}
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors mb-6"
            >
              <ChevronLeft className="w-4 h-4" />
              Voltar para imóveis
            </Link>

            {/* Image Gallery */}
            <div className="mb-8">
              <div className="grid grid-cols-4 gap-4">
                <div className="col-span-4 md:col-span-3 relative aspect-[16/10] rounded-lg overflow-hidden bg-muted">
                  <Image
                    src={propertyDetail.images[0] || "/placeholder.svg"}
                    alt={propertyDetail.title}
                    fill
                    className="object-cover"
                    priority
                  />
                  {propertyDetail.status === "Lançamento" && (
                    <Badge className="absolute top-4 left-4 bg-primary text-primary-foreground font-semibold text-sm px-4 py-2">
                      {propertyDetail.status}
                    </Badge>
                  )}
                </div>
                <div className="hidden md:grid col-span-1 gap-4">
                  {propertyDetail.images.slice(1, 3).map((img, idx) => (
                    <div key={idx} className="relative aspect-square rounded-lg overflow-hidden bg-muted">
                      <Image
                        src={img || "/placeholder.svg"}
                        alt={`${propertyDetail.title} - ${idx + 2}`}
                        fill
                        className="object-cover"
                      />
                    </div>
                  ))}
                </div>
              </div>
              <Button variant="outline" className="mt-4 w-full md:w-auto bg-transparent">
                Ver todas as fotos ({propertyDetail.images.length})
              </Button>
            </div>

            {/* Property Info */}
            <div className="mb-8">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <p className="text-sm font-medium text-primary uppercase tracking-wider mb-2">
                    {propertyDetail.type}
                  </p>
                  <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-3">{propertyDetail.title}</h1>
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <MapPin className="w-5 h-5" />
                    <span>{propertyDetail.fullAddress}</span>
                  </div>
                </div>
                <div className="flex gap-2">
                  <Button size="icon" variant="outline">
                    <Heart className="w-5 h-5" />
                  </Button>
                  <Button size="icon" variant="outline">
                    <Share2 className="w-5 h-5" />
                  </Button>
                </div>
              </div>

              {/* Features Grid */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 p-6 bg-muted/50 rounded-lg">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-lg bg-background flex items-center justify-center">
                    <Bed className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-foreground">{propertyDetail.bedrooms}</p>
                    <p className="text-sm text-muted-foreground">Quartos</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-lg bg-background flex items-center justify-center">
                    <Bath className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-foreground">{propertyDetail.bathrooms}</p>
                    <p className="text-sm text-muted-foreground">Banheiros</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-lg bg-background flex items-center justify-center">
                    <Square className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-foreground">{propertyDetail.area}</p>
                    <p className="text-sm text-muted-foreground">m²</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-lg bg-background flex items-center justify-center">
                    <Car className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-foreground">{propertyDetail.parkingSpaces}</p>
                    <p className="text-sm text-muted-foreground">Vaga</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Description */}
            <div className="mb-8">
              <h2 className="text-2xl font-bold text-foreground mb-4">Sobre o Imóvel</h2>
              <p className="text-muted-foreground leading-relaxed whitespace-pre-line">{propertyDetail.description}</p>
            </div>

            {/* Condominium Features */}
            <div className="mb-8">
              <h2 className="text-2xl font-bold text-foreground mb-4">Características do Condomínio</h2>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                {propertyDetail.features.map((feature, idx) => (
                  <div key={idx} className="flex items-center gap-2 text-sm text-muted-foreground">
                    <div className="w-2 h-2 rounded-full bg-primary" />
                    <span>{feature}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Property Amenities */}
            <div className="mb-8">
              <h2 className="text-2xl font-bold text-foreground mb-4">Comodidades do Imóvel</h2>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                {propertyDetail.amenities.map((amenity, idx) => (
                  <div key={idx} className="flex items-center gap-2 text-sm text-muted-foreground">
                    <div className="w-2 h-2 rounded-full bg-primary" />
                    <span>{amenity}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar - Contact Form */}
          <aside className="hidden lg:block w-96 shrink-0">
            <div className="sticky top-24 bg-card border border-border rounded-lg p-6">
              <div className="mb-6">
                <p className="text-sm text-muted-foreground mb-2">Valor do Imóvel</p>
                <p className="text-4xl font-bold text-foreground mb-1">{formatPrice(propertyDetail.price)}</p>
                <p className="text-sm text-muted-foreground">À vista</p>
              </div>

              <div className="space-y-4 mb-6">
                <Button className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-semibold py-6 text-lg">
                  Fale Conosco
                </Button>
                <Button
                  variant="outline"
                  className="w-full border-primary text-primary hover:bg-primary hover:text-primary-foreground font-semibold py-6 text-lg bg-transparent"
                >
                  Simular Financiamento
                </Button>
              </div>

              <div className="border-t border-border pt-6">
                <h3 className="font-bold text-foreground mb-4">Interessado? Entre em Contato</h3>
                <form className="space-y-4">
                  <div>
                    <label className="text-sm font-medium mb-2 block">Nome</label>
                    <Input placeholder="Seu nome completo" />
                  </div>
                  <div>
                    <label className="text-sm font-medium mb-2 block">Telefone</label>
                    <Input placeholder="(00) 00000-0000" />
                  </div>
                  <div>
                    <label className="text-sm font-medium mb-2 block">E-mail</label>
                    <Input type="email" placeholder="seu@email.com" />
                  </div>
                  <div>
                    <label className="text-sm font-medium mb-2 block">Mensagem</label>
                    <Textarea placeholder="Gostaria de mais informações sobre este imóvel..." rows={4} />
                  </div>
                  <Button
                    type="submit"
                    className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-semibold"
                  >
                    Enviar Mensagem
                  </Button>
                </form>
              </div>
            </div>
          </aside>
        </div>
      </div>

      {/* Mobile Contact Bar */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 bg-background border-t border-border p-4 z-50">
        <div className="flex items-center gap-3">
          <div className="flex-1">
            <p className="text-xs text-muted-foreground">Valor</p>
            <p className="text-xl font-bold text-foreground">{formatPrice(propertyDetail.price)}</p>
          </div>
          <Button className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold px-8">
            Fale Conosco
          </Button>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-card border-t border-border py-12 mt-20">
        <div className="container mx-auto px-4">
          <div className="text-center">
            <div className="flex items-center justify-center gap-2 mb-4">
              <div className="w-6 h-6 bg-primary rotate-45" />
              <span className="text-lg font-bold">Freedom</span>
            </div>
            <p className="text-sm text-muted-foreground">
              © 2025 Freedom Planejamento Imobiliário. Todos os direitos reservados.
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}
