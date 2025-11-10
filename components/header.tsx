"use client"

import Link from "next/link"
import { useState } from "react"
import { Menu, X, Heart, User } from "lucide-react"
import { Button } from "@/components/ui/button"

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <header className="border-b border-border bg-background sticky top-0 z-50 backdrop-blur-sm bg-background/95">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3">
            <div className="relative w-10 h-10">
              <div className="absolute inset-0 bg-primary rotate-45" />
            </div>
            <div>
              <span className="text-xl font-bold text-foreground">Freedom</span>
              <p className="text-[10px] text-muted-foreground uppercase tracking-wider leading-tight">
                Planejamento Imobiliário
              </p>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-8">
            <Link href="/" className="text-sm font-medium text-foreground hover:text-primary transition-colors">
              Imóveis
            </Link>
            <Link
              href="/empreendimentos"
              className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors"
            >
              Empreendimentos
            </Link>
            <Link
              href="/sobre"
              className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors"
            >
              Sobre Nós
            </Link>
            <Link
              href="/contato"
              className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors"
            >
              Contato
            </Link>
            <Link
              href="/crm"
              className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors"
            >
              CRM
            </Link>
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-3">
            <Button variant="ghost" size="icon" className="hidden md:inline-flex hover:text-primary" asChild>
              <Link href="/favoritos">
                <Heart className="w-5 h-5" />
              </Link>
            </Button>

            <Button variant="ghost" size="icon" className="hidden md:inline-flex hover:text-primary">
              <User className="w-5 h-5" />
            </Button>

            <Button
              size="default"
              className="hidden md:inline-flex bg-primary hover:bg-primary/90 text-primary-foreground font-semibold"
            >
              Fale Conosco
            </Button>

            {/* Mobile Menu Toggle */}
            <Button
              variant="ghost"
              size="icon"
              className="lg:hidden"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </Button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <nav className="lg:hidden pt-4 pb-2 space-y-3 border-t border-border mt-4">
            <Link
              href="/"
              className="block text-sm font-medium text-foreground hover:text-primary transition-colors py-2"
              onClick={() => setMobileMenuOpen(false)}
            >
              Imóveis
            </Link>
            <Link
              href="/empreendimentos"
              className="block text-sm font-medium text-muted-foreground hover:text-primary transition-colors py-2"
              onClick={() => setMobileMenuOpen(false)}
            >
              Empreendimentos
            </Link>
            <Link
              href="/sobre"
              className="block text-sm font-medium text-muted-foreground hover:text-primary transition-colors py-2"
              onClick={() => setMobileMenuOpen(false)}
            >
              Sobre Nós
            </Link>
            <Link
              href="/contato"
              className="block text-sm font-medium text-muted-foreground hover:text-primary transition-colors py-2"
              onClick={() => setMobileMenuOpen(false)}
            >
              Contato
            </Link>
            <Link
              href="/crm"
              className="block text-sm font-medium text-muted-foreground hover:text-primary transition-colors py-2"
              onClick={() => setMobileMenuOpen(false)}
            >
              CRM
            </Link>
            <Button
              size="default"
              className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-semibold mt-4"
            >
              Fale Conosco
            </Button>
          </nav>
        )}
      </div>
    </header>
  )
}
