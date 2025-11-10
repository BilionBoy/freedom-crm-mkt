import Link from "next/link"
import { Search, TrendingUp, Shield, Heart } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { PropertyCard } from "@/components/property-card"
import { PropertyFilters } from "@/components/property-filters"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"

const properties = [
  {
    id: 1,
    title: "Bella Verona Residencial",
    location: "Itu/SP",
    type: "Apartamento",
    price: 450000,
    bedrooms: 2,
    bathrooms: 1,
    area: 65,
    parkingSpaces: 1,
    image:
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/%7BFB2A2AB4-9B1C-4F9A-8971-3135FAFB9184%7D-yx3eyUUMMv3nDo7vwchFCzBDRVo9uT.png",
    featured: true,
    status: "Lançamento",
  },
  {
    id: 2,
    title: "Vista Parque Residencial",
    location: "Salto/SP - Central Parque",
    type: "Casa",
    price: 680000,
    bedrooms: 3,
    bathrooms: 2,
    area: 120,
    parkingSpaces: 2,
    image: "/modern-house-exterior.png",
    featured: true,
    status: "Novo",
  },
  {
    id: 3,
    title: "Maxim Home Club",
    location: "Itu/SP - Nossa Senhora Aparecida",
    type: "Condomínio",
    price: 520000,
    bedrooms: 2,
    bathrooms: 2,
    area: 78,
    parkingSpaces: 2,
    image: "/condominium-with-pool.jpg",
    featured: true,
    status: "Disponível",
  },
  {
    id: 4,
    title: "Residencial Jardim das Flores",
    location: "Sorocaba/SP",
    type: "Apartamento",
    price: 380000,
    bedrooms: 2,
    bathrooms: 1,
    area: 58,
    parkingSpaces: 1,
    image: "/modern-apartment-building.png",
    featured: false,
    status: "Disponível",
  },
  {
    id: 5,
    title: "Condomínio Horizonte",
    location: "Indaiatuba/SP",
    type: "Casa",
    price: 750000,
    bedrooms: 3,
    bathrooms: 3,
    area: 145,
    parkingSpaces: 2,
    image: "/luxury-house-with-garage.jpg",
    featured: false,
    status: "Disponível",
  },
  {
    id: 6,
    title: "Edifício Central Park",
    location: "Campinas/SP",
    type: "Apartamento",
    price: 620000,
    bedrooms: 3,
    bathrooms: 2,
    area: 95,
    parkingSpaces: 2,
    image: "/modern-apartment.png",
    featured: false,
    status: "Disponível",
  },
  {
    id: 7,
    title: "Residencial Primavera",
    location: "Itu/SP - Centro",
    type: "Apartamento",
    price: 420000,
    bedrooms: 2,
    bathrooms: 2,
    area: 72,
    parkingSpaces: 1,
    image: "/modern-apartment-facade.png",
    featured: false,
    status: "Disponível",
  },
  {
    id: 8,
    title: "Casa de Alto Padrão Vista Verde",
    location: "Sorocaba/SP - Condomínio Fechado",
    type: "Casa",
    price: 980000,
    bedrooms: 4,
    bathrooms: 4,
    area: 220,
    parkingSpaces: 3,
    image: "/luxury-house-garden.png",
    featured: false,
    status: "Novo",
  },
  {
    id: 9,
    title: "Studio Moderno Centro",
    location: "Campinas/SP - Centro",
    type: "Apartamento",
    price: 280000,
    bedrooms: 1,
    bathrooms: 1,
    area: 38,
    parkingSpaces: 1,
    image: "/modern-studio-apartment.png",
    featured: false,
    status: "Disponível",
  },
]

export default function MarketplacePage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Hero Section with Search */}
      <section className="relative bg-gradient-to-br from-muted/30 via-background to-muted/20 py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center mb-10">
            <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-4 text-balance">
              Encontre o Imóvel dos Seus Sonhos
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground text-pretty">
              Chegou a sua hora de ter <span className="text-primary font-bold">LIBERDADE</span>
            </p>
          </div>

          {/* Search Bar */}
          <div className="max-w-3xl mx-auto">
            <div className="bg-card border border-border rounded-xl p-2 shadow-xl">
              <div className="flex gap-2">
                <div className="flex-1 relative">
                  <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                  <Input
                    placeholder="Busque por localização, empreendimento ou código..."
                    className="pl-12 h-12 border-0 focus-visible:ring-0 bg-transparent text-base"
                  />
                </div>
                <Button
                  size="lg"
                  className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 h-12 font-semibold"
                >
                  Buscar
                </Button>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-4 max-w-3xl mx-auto mt-12">
            <div className="text-center p-4 bg-card/50 rounded-lg backdrop-blur-sm">
              <p className="text-2xl md:text-3xl font-bold text-primary mb-1">{properties.length}+</p>
              <p className="text-xs md:text-sm text-muted-foreground">Imóveis Disponíveis</p>
            </div>
            <div className="text-center p-4 bg-card/50 rounded-lg backdrop-blur-sm">
              <p className="text-2xl md:text-3xl font-bold text-primary mb-1">15+</p>
              <p className="text-xs md:text-sm text-muted-foreground">Anos de Experiência</p>
            </div>
            <div className="text-center p-4 bg-card/50 rounded-lg backdrop-blur-sm">
              <p className="text-2xl md:text-3xl font-bold text-primary mb-1">500+</p>
              <p className="text-xs md:text-sm text-muted-foreground">Famílias Realizadas</p>
            </div>
          </div>
        </div>
      </section>

      {/* Filters and Listings */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="flex gap-8">
            {/* Sidebar Filters */}
            <aside className="hidden lg:block w-72 shrink-0">
              <PropertyFilters />
            </aside>

            {/* Property Listings */}
            <div className="flex-1">
              {/* Featured Properties */}
              <div className="mb-12">
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-1">Imóveis em Destaque</h2>
                    <p className="text-sm text-muted-foreground">Oportunidades especiais selecionadas para você</p>
                  </div>
                  <span className="text-sm text-muted-foreground">
                    {properties.filter((p) => p.featured).length} imóveis
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 mb-8">
                  {properties
                    .filter((p) => p.featured)
                    .map((property) => (
                      <PropertyCard key={property.id} property={property} featured />
                    ))}
                </div>
              </div>

              {/* All Properties */}
              <div>
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-1">Todos os Imóveis</h2>
                    <p className="text-sm text-muted-foreground">Explore nosso portfólio completo</p>
                  </div>
                  <span className="text-sm text-muted-foreground">{properties.length} imóveis</span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                  {properties.map((property) => (
                    <PropertyCard key={property.id} property={property} />
                  ))}
                </div>

                <div className="text-center mt-12">
                  <Button variant="outline" size="lg" className="px-12 bg-transparent">
                    Carregar Mais Imóveis
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Por que escolher a Freedom?</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Somos mais do que uma imobiliária, somos o seu parceiro na realização de sonhos
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <div className="text-center p-6">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <TrendingUp className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-xl font-bold text-foreground mb-2">Valorização Garantida</h3>
              <p className="text-muted-foreground text-sm">
                Imóveis em regiões estratégicas com alto potencial de valorização
              </p>
            </div>

            <div className="text-center p-6">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Shield className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-xl font-bold text-foreground mb-2">Transparência Total</h3>
              <p className="text-muted-foreground text-sm">
                Todas as informações claras e documentação completa sem surpresas
              </p>
            </div>

            <div className="text-center p-6">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Heart className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-xl font-bold text-foreground mb-2">Atendimento Humanizado</h3>
              <p className="text-muted-foreground text-sm">
                Equipe especializada pronta para tirar todas as suas dúvidas
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-primary/5 via-background to-primary/5">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-4 text-balance">
            Realize seu sonho com a <span className="text-primary">FREEDOM!</span>
          </h2>
          <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-2xl mx-auto text-pretty">
            Chegou a sua hora de ter LIBERDADE.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              size="lg"
              className="bg-primary hover:bg-primary/90 text-primary-foreground px-12 py-6 text-base font-semibold"
            >
              Fale com um Especialista
            </Button>
            <Button size="lg" variant="outline" className="px-12 py-6 text-base font-semibold bg-transparent" asChild>
              <Link href="/sobre">Conheça a Freedom</Link>
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
