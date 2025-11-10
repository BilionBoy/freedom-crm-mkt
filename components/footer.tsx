import Link from "next/link"
import { Facebook, Instagram, Linkedin, Mail, Phone, MapPin } from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-card border-t border-border">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="relative w-8 h-8">
                <div className="absolute inset-0 bg-primary rotate-45" />
              </div>
              <span className="text-lg font-bold">Freedom</span>
            </div>
            <p className="text-sm text-muted-foreground mb-4 text-pretty">
              Planejamento Imobiliário com liberdade e transparência para você realizar seus sonhos.
            </p>
            <div className="flex gap-3">
              <Link
                href="#"
                className="w-9 h-9 rounded-full bg-muted flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-colors"
              >
                <Facebook className="w-4 h-4" />
              </Link>
              <Link
                href="#"
                className="w-9 h-9 rounded-full bg-muted flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-colors"
              >
                <Instagram className="w-4 h-4" />
              </Link>
              <Link
                href="#"
                className="w-9 h-9 rounded-full bg-muted flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-colors"
              >
                <Linkedin className="w-4 h-4" />
              </Link>
            </div>
          </div>

          {/* Links - Imóveis */}
          <div>
            <h3 className="font-semibold mb-4 text-foreground">Imóveis</h3>
            <ul className="space-y-3 text-sm text-muted-foreground">
              <li>
                <Link href="/busca?tipo=apartamento" className="hover:text-primary transition-colors">
                  Apartamentos
                </Link>
              </li>
              <li>
                <Link href="/busca?tipo=casa" className="hover:text-primary transition-colors">
                  Casas
                </Link>
              </li>
              <li>
                <Link href="/busca?tipo=condominio" className="hover:text-primary transition-colors">
                  Condomínios
                </Link>
              </li>
              <li>
                <Link href="/empreendimentos" className="hover:text-primary transition-colors">
                  Lançamentos
                </Link>
              </li>
            </ul>
          </div>

          {/* Links - Empresa */}
          <div>
            <h3 className="font-semibold mb-4 text-foreground">Empresa</h3>
            <ul className="space-y-3 text-sm text-muted-foreground">
              <li>
                <Link href="/sobre" className="hover:text-primary transition-colors">
                  Sobre Nós
                </Link>
              </li>
              <li>
                <Link href="/contato" className="hover:text-primary transition-colors">
                  Contato
                </Link>
              </li>
              <li>
                <Link href="/trabalhe-conosco" className="hover:text-primary transition-colors">
                  Trabalhe Conosco
                </Link>
              </li>
              <li>
                <Link href="/parceiros" className="hover:text-primary transition-colors">
                  Seja Parceiro
                </Link>
              </li>
            </ul>
          </div>

          {/* Contato */}
          <div>
            <h3 className="font-semibold mb-4 text-foreground">Contato</h3>
            <ul className="space-y-3 text-sm text-muted-foreground">
              <li className="flex items-start gap-2">
                <Mail className="w-4 h-4 mt-0.5 shrink-0" />
                <span>contato@freedom.com.br</span>
              </li>
              <li className="flex items-start gap-2">
                <Phone className="w-4 h-4 mt-0.5 shrink-0" />
                <span>(11) 99999-9999</span>
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="w-4 h-4 mt-0.5 shrink-0" />
                <span>Itu/SP - Brasil</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-border pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-muted-foreground">
          <p>© 2025 Freedom Planejamento Imobiliário. Todos os direitos reservados.</p>
          <div className="flex gap-6">
            <Link href="/privacidade" className="hover:text-primary transition-colors">
              Política de Privacidade
            </Link>
            <Link href="/termos" className="hover:text-primary transition-colors">
              Termos de Uso
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
