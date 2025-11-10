import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { MapPin, Building2 } from "lucide-react"

const empreendimentos = [
  {
    id: 1,
    title: "Bella Verona Residencial",
    location: "Itu/SP",
    description: "Sua Nova Fase Começa em Itu. Unidades de 2 dormitórios, varanda e vaga de garagem.",
    image:
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/%7BFB2A2AB4-9B1C-4F9A-8971-3135FAFB9184%7D-yx3eyUUMMv3nDo7vwchFCzBDRVo9uT.png",
    status: "Lançamento",
    totalUnits: 120,
  },
  {
    id: 2,
    title: "Vista Parque Residencial",
    location: "Salto/SP - Central Parque",
    description: "Viva em harmonia com a natureza. Casas modernas em condomínio fechado.",
    image: "/modern-house-exterior.png",
    status: "Em Construção",
    totalUnits: 45,
  },
  {
    id: 3,
    title: "Maxim Home Club",
    location: "Itu/SP - Nossa Senhora Aparecida",
    description: "Clube completo para toda a família. Área de lazer com mais de 15 itens.",
    image: "/condominium-with-pool.jpg",
    status: "Lançamento",
    totalUnits: 80,
  },
]

export default function EmpreendimentosPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Hero */}
      <section className="py-16 bg-gradient-to-br from-primary/5 via-background to-muted/20">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
              <Building2 className="w-8 h-8 text-primary" />
            </div>
            <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-6 text-balance">Nossos Empreendimentos</h1>
            <p className="text-lg md:text-xl text-muted-foreground text-pretty">
              Conheça os lançamentos e projetos exclusivos da Freedom
            </p>
          </div>
        </div>
      </section>

      {/* Empreendimentos Grid */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-7xl mx-auto">
            <div className="space-y-12">
              {empreendimentos.map((emp, index) => (
                <div
                  key={emp.id}
                  className={`grid lg:grid-cols-2 gap-8 items-center ${index % 2 === 1 ? "lg:flex-row-reverse" : ""}`}
                >
                  <div className={`${index % 2 === 1 ? "lg:order-2" : ""}`}>
                    <div className="relative aspect-[4/3] rounded-xl overflow-hidden bg-muted">
                      <img
                        src={emp.image || "/placeholder.svg"}
                        alt={emp.title}
                        className="w-full h-full object-cover"
                      />
                      <Badge className="absolute top-4 left-4 bg-primary text-primary-foreground font-semibold">
                        {emp.status}
                      </Badge>
                    </div>
                  </div>

                  <div className={`space-y-4 ${index % 2 === 1 ? "lg:order-1" : ""}`}>
                    <h2 className="text-3xl md:text-4xl font-bold text-foreground">{emp.title}</h2>
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <MapPin className="w-5 h-5" />
                      <span>{emp.location}</span>
                    </div>
                    <p className="text-lg text-muted-foreground leading-relaxed">{emp.description}</p>
                    <div className="flex items-center gap-4 text-sm text-muted-foreground">
                      <span className="font-semibold">{emp.totalUnits} unidades</span>
                    </div>
                    <div className="flex gap-4 pt-4">
                      <Button
                        size="lg"
                        className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold"
                        asChild
                      >
                        <Link href={`/empreendimentos/${emp.id}`}>Conhecer Empreendimento</Link>
                      </Button>
                      <Button size="lg" variant="outline" asChild>
                        <Link href="/contato">Agendar Visita</Link>
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
