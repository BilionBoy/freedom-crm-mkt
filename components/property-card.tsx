"use client"

import Link from "next/link"
import Image from "next/image"
import { MapPin, Bed, Bath, Square, Heart, Car } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"

interface Property {
  id: number
  title: string
  location: string
  type: string
  price: number
  bedrooms: number
  bathrooms: number
  area: number
  parkingSpaces?: number
  image: string
  featured?: boolean
  status: string
}

interface PropertyCardProps {
  property: Property
  featured?: boolean
}

export function PropertyCard({ property, featured }: PropertyCardProps) {
  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("pt-BR", {
      style: "currency",
      currency: "BRL",
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(price)
  }

  return (
    <Link href={`/imovel/${property.id}`}>
      <div className="group bg-card border border-border rounded-xl overflow-hidden hover:shadow-xl hover:border-primary/20 transition-all duration-300">
        {/* Image */}
        <div className="relative aspect-[4/3] overflow-hidden bg-muted">
          <Image
            src={property.image || "/placeholder.svg"}
            alt={property.title}
            fill
            className="object-cover group-hover:scale-110 transition-transform duration-500"
          />

          {/* Status Badge */}
          {property.status === "Lançamento" && (
            <Badge className="absolute top-3 left-3 bg-primary text-primary-foreground font-semibold shadow-lg">
              {property.status}
            </Badge>
          )}

          {property.status === "Novo" && (
            <Badge className="absolute top-3 left-3 bg-primary text-primary-foreground font-semibold shadow-lg">
              NOVO
            </Badge>
          )}

          {/* Favorite Button */}
          <Button
            size="icon"
            variant="secondary"
            className="absolute top-3 right-3 bg-background/90 backdrop-blur-sm hover:bg-background shadow-lg"
            onClick={(e) => {
              e.preventDefault()
              // Handle favorite toggle
            }}
          >
            <Heart className="w-4 h-4" />
          </Button>
        </div>

        {/* Content */}
        <div className="p-5">
          {/* Type */}
          <p className="text-xs font-semibold text-primary uppercase tracking-wider mb-2">{property.type}</p>

          {/* Title */}
          <h3 className="text-lg font-bold text-foreground mb-2 line-clamp-1 group-hover:text-primary transition-colors">
            {property.title}
          </h3>

          {/* Location */}
          <div className="flex items-center gap-1.5 text-sm text-muted-foreground mb-4">
            <MapPin className="w-4 h-4 shrink-0" />
            <span className="line-clamp-1">{property.location}</span>
          </div>

          {/* Features */}
          <div className="flex items-center gap-4 mb-4 pb-4 border-b border-border">
            <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
              <Bed className="w-4 h-4" />
              <span>{property.bedrooms}</span>
            </div>
            <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
              <Bath className="w-4 h-4" />
              <span>{property.bathrooms}</span>
            </div>
            <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
              <Square className="w-4 h-4" />
              <span>{property.area}m²</span>
            </div>
            {property.parkingSpaces && (
              <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
                <Car className="w-4 h-4" />
                <span>{property.parkingSpaces}</span>
              </div>
            )}
          </div>

          {/* Price */}
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs text-muted-foreground mb-1">A partir de</p>
              <p className="text-2xl font-bold text-foreground">{formatPrice(property.price)}</p>
            </div>
            <Button
              size="sm"
              className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold shadow-sm"
              onClick={(e) => {
                e.preventDefault()
                // Handle contact
              }}
            >
              Ver Mais
            </Button>
          </div>
        </div>
      </div>
    </Link>
  )
}
