"use client"

import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { PropertyCard } from "@/components/property-card"
import { Button } from "@/components/ui/button"
import { Heart } from "lucide-react"
import Link from "next/link"

// Mock - em produção viria do localStorage ou backend
const favoriteProperties = [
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
    featured: false,
    status: "Disponível",
  },
]

export default function FavoritosPage() {
  const hasFavorites = favoriteProperties.length > 0

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <section className="py-16 bg-gradient-to-br from-primary/5 via-background to-muted/20">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
              <Heart className="w-8 h-8 text-primary" />
            </div>
            <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-4 text-balance">Meus Favoritos</h1>
            <p className="text-lg text-muted-foreground">Seus imóveis salvos em um só lugar</p>
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="container mx-auto px-4">
          {hasFavorites ? (
            <div className="max-w-7xl mx-auto">
              <div className="flex items-center justify-between mb-8">
                <p className="text-muted-foreground">
                  {favoriteProperties.length} {favoriteProperties.length === 1 ? "imóvel salvo" : "imóveis salvos"}
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {favoriteProperties.map((property) => (
                  <PropertyCard key={property.id} property={property} />
                ))}
              </div>
            </div>
          ) : (
            <div className="max-w-md mx-auto text-center py-12">
              <div className="w-24 h-24 bg-muted rounded-full flex items-center justify-center mx-auto mb-6">
                <Heart className="w-12 h-12 text-muted-foreground" />
              </div>
              <h2 className="text-2xl font-bold text-foreground mb-3">Nenhum favorito ainda</h2>
              <p className="text-muted-foreground mb-8">
                Comece a salvar seus imóveis favoritos para acessá-los facilmente depois
              </p>
              <Button
                size="lg"
                className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold"
                asChild
              >
                <Link href="/">Explorar Imóveis</Link>
              </Button>
            </div>
          )}
        </div>
      </section>

      <Footer />
    </div>
  )
}
