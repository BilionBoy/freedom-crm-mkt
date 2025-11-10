"use client"

import { useState } from "react"
import { Slider } from "@/components/ui/slider"
import { Checkbox } from "@/components/ui/checkbox"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"
import { X } from "lucide-react"

export function PropertyFilters() {
  const [priceRange, setPriceRange] = useState([0, 1000000])

  return (
    <div className="bg-card border border-border rounded-lg p-6 sticky top-24">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-bold text-foreground">Filtros</h3>
        <Button variant="ghost" size="sm" className="text-primary hover:text-primary/80">
          <X className="w-4 h-4 mr-1" />
          Limpar
        </Button>
      </div>

      {/* Property Type */}
      <div className="mb-6">
        <Label className="text-sm font-semibold mb-3 block">Tipo de Imóvel</Label>
        <div className="space-y-3">
          <div className="flex items-center space-x-2">
            <Checkbox id="apartamento" />
            <label htmlFor="apartamento" className="text-sm text-muted-foreground cursor-pointer">
              Apartamento
            </label>
          </div>
          <div className="flex items-center space-x-2">
            <Checkbox id="casa" />
            <label htmlFor="casa" className="text-sm text-muted-foreground cursor-pointer">
              Casa
            </label>
          </div>
          <div className="flex items-center space-x-2">
            <Checkbox id="condominio" />
            <label htmlFor="condominio" className="text-sm text-muted-foreground cursor-pointer">
              Condomínio
            </label>
          </div>
        </div>
      </div>

      {/* Price Range */}
      <div className="mb-6">
        <Label className="text-sm font-semibold mb-3 block">Faixa de Preço</Label>
        <div className="mb-4">
          <Slider value={priceRange} onValueChange={setPriceRange} max={1000000} step={10000} className="mb-2" />
          <div className="flex items-center justify-between text-sm text-muted-foreground">
            <span>
              {new Intl.NumberFormat("pt-BR", {
                style: "currency",
                currency: "BRL",
                minimumFractionDigits: 0,
              }).format(priceRange[0])}
            </span>
            <span>
              {new Intl.NumberFormat("pt-BR", {
                style: "currency",
                currency: "BRL",
                minimumFractionDigits: 0,
              }).format(priceRange[1])}
            </span>
          </div>
        </div>
      </div>

      {/* Bedrooms */}
      <div className="mb-6">
        <Label className="text-sm font-semibold mb-3 block">Quartos</Label>
        <div className="grid grid-cols-4 gap-2">
          {[1, 2, 3, 4].map((num) => (
            <Button
              key={num}
              variant="outline"
              size="sm"
              className="hover:bg-primary hover:text-primary-foreground hover:border-primary bg-transparent"
            >
              {num}+
            </Button>
          ))}
        </div>
      </div>

      {/* Bathrooms */}
      <div className="mb-6">
        <Label className="text-sm font-semibold mb-3 block">Banheiros</Label>
        <div className="grid grid-cols-4 gap-2">
          {[1, 2, 3, 4].map((num) => (
            <Button
              key={num}
              variant="outline"
              size="sm"
              className="hover:bg-primary hover:text-primary-foreground hover:border-primary bg-transparent"
            >
              {num}+
            </Button>
          ))}
        </div>
      </div>

      {/* Apply Filters */}
      <Button className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-semibold">
        Aplicar Filtros
      </Button>
    </div>
  )
}
