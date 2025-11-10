import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Target, Award, TrendingUp } from "lucide-react"
import { Button } from "@/components/ui/button"
import Link from "next/link"

export default function SobrePage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-primary/5 via-background to-muted/20">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-6 text-balance">
              Sobre a <span className="text-primary">Freedom</span>
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground text-pretty leading-relaxed">
              Mais do que uma imobiliária, somos o seu parceiro na realização do sonho da casa própria. Com
              transparência, profissionalismo e um atendimento humanizado, transformamos a busca pelo imóvel ideal em
              uma experiência única.
            </p>
          </div>
        </div>
      </section>

      {/* Nossa História */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">Nossa História</h2>
                <div className="space-y-4 text-muted-foreground leading-relaxed">
                  <p>
                    A Freedom nasceu da vontade de revolucionar o mercado imobiliário, oferecendo uma experiência
                    diferenciada para quem busca realizar o sonho da casa própria.
                  </p>
                  <p>
                    Com mais de 15 anos de experiência no mercado, construímos uma trajetória sólida baseada em três
                    pilares fundamentais: transparência, qualidade e atendimento humanizado.
                  </p>
                  <p>
                    Hoje, somos referência em planejamento imobiliário na região de Itu/SP e cidades vizinhas, com
                    centenas de famílias realizadas e empreendimentos de sucesso.
                  </p>
                </div>
              </div>
              <div className="relative aspect-square rounded-2xl overflow-hidden bg-muted">
                <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-transparent" />
                <img src="/modern-real-estate-office-team.jpg" alt="Equipe Freedom" className="w-full h-full object-cover" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Missão, Visão e Valores */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="max-w-5xl mx-auto">
            <div className="grid md:grid-cols-3 gap-8">
              <div className="bg-card p-8 rounded-xl border border-border">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                  <Target className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-xl font-bold text-foreground mb-3">Missão</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Proporcionar liberdade através do planejamento imobiliário, conectando pessoas aos seus sonhos com
                  transparência e excelência.
                </p>
              </div>

              <div className="bg-card p-8 rounded-xl border border-border">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                  <TrendingUp className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-xl font-bold text-foreground mb-3">Visão</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Ser a imobiliária mais confiável e inovadora da região, reconhecida pela qualidade dos empreendimentos
                  e pelo atendimento diferenciado.
                </p>
              </div>

              <div className="bg-card p-8 rounded-xl border border-border">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                  <Award className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-xl font-bold text-foreground mb-3">Valores</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Transparência, ética, compromisso com o cliente, inovação e responsabilidade social são os pilares que
                  guiam todas as nossas ações.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Números */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Freedom em Números</h2>
            <p className="text-lg text-muted-foreground">Resultados que comprovam nosso compromisso com a excelência</p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-5xl mx-auto">
            <div className="text-center p-6 bg-card rounded-xl border border-border">
              <p className="text-4xl md:text-5xl font-bold text-primary mb-2">15+</p>
              <p className="text-sm text-muted-foreground">Anos de Experiência</p>
            </div>
            <div className="text-center p-6 bg-card rounded-xl border border-border">
              <p className="text-4xl md:text-5xl font-bold text-primary mb-2">500+</p>
              <p className="text-sm text-muted-foreground">Famílias Realizadas</p>
            </div>
            <div className="text-center p-6 bg-card rounded-xl border border-border">
              <p className="text-4xl md:text-5xl font-bold text-primary mb-2">50+</p>
              <p className="text-sm text-muted-foreground">Imóveis Disponíveis</p>
            </div>
            <div className="text-center p-6 bg-card rounded-xl border border-border">
              <p className="text-4xl md:text-5xl font-bold text-primary mb-2">98%</p>
              <p className="text-sm text-muted-foreground">Satisfação dos Clientes</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-br from-primary/5 via-background to-primary/5">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4 text-balance">
            Pronto para conquistar sua liberdade?
          </h2>
          <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
            Entre em contato com nossa equipe e descubra como podemos te ajudar
          </p>
          <Button
            size="lg"
            className="bg-primary hover:bg-primary/90 text-primary-foreground px-12 py-6 text-base font-semibold"
            asChild
          >
            <Link href="/contato">Fale Conosco</Link>
          </Button>
        </div>
      </section>

      <Footer />
    </div>
  )
}
