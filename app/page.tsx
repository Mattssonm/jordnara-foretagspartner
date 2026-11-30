import { Phone, Mail, BookOpen, TrendingUp, Heart, Globe } from "lucide-react"
import Image from "next/image"

export default function Home() {
  return (
    <div className="min-h-screen">
      {/* Hero Section - Nature Background with Dark Green Overlay */}
      <section className="relative px-6 py-16 md:py-24 lg:py-32">
        <Image
          src="/images/hero-nature.png"
          alt=""
          fill
          priority
          className="object-cover"
        />
        <div className="absolute inset-0 bg-primary/85" />
        <div className="relative mx-auto max-w-4xl text-center">
          <div className="mx-auto w-full max-w-xl">
            <Image
              src="/images/logo.png"
              alt="Jordnära Företagspartner"
              width={1536}
              height={1024}
              priority
              className="mx-auto h-auto w-full mix-blend-screen"
            />
          </div>
          <h1 className="-mt-4 text-balance text-2xl font-semibold leading-tight tracking-tight text-primary-foreground md:-mt-6 md:text-3xl lg:text-4xl">
            En trygg företagspartner för småföretagare som vill få bättre koll, mer struktur och ett mer hållbart företag
          </h1>
          
          <div className="mt-8 text-xl font-medium leading-relaxed text-primary-foreground/75 md:text-2xl">
            Redovisning | Coaching | Affärsutveckling
          </div>
          
          <div className="mt-12">
            <a
              href="tel:0738180343"
              className="inline-flex items-center gap-3 rounded-full bg-white px-8 py-4 text-lg font-medium text-primary transition-all hover:bg-white/90 hover:shadow-lg"
            >
              <Phone className="h-5 w-5" />
              Ring oss på 0738180343
            </a>
          </div>
        </div>
      </section>

      {/* Introduction Section - Beige Background */}
      <section className="bg-background px-6 py-16 md:py-24">
        <div className="mx-auto max-w-3xl space-y-6 text-center text-lg leading-relaxed text-muted-foreground md:text-xl">
          <p>
            På Jordnära Företagspartner hjälper vi småföretagare att få bättre kontroll över företaget, ekonomin och vardagen som företagare.
          </p>
          
          <p>
            Vi arbetar med både aktiebolag och enskilda firmor och finns för dig som vill ha mer än någon som bara bokför det som redan hänt. Du får en företagspartner som förstår både siffrorna och verkligheten bakom dem.
          </p>
        </div>
      </section>

      {/* Tjänster Section - White Background */}
      <section className="bg-card px-6 py-16 md:py-24">
        <div className="mx-auto max-w-5xl">
          <div className="text-center">
            <h2 className="text-3xl font-semibold text-primary md:text-4xl">
              Tjänster
            </h2>
            <p className="mt-4 text-lg text-muted-foreground">
              Vi hjälper småföretagare med både ekonomi, struktur och utveckling.
            </p>
          </div>
          
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            <ServiceCard
              icon={<BookOpen className="h-6 w-6" />}
              title="Bokföring och ekonomi"
              description="Löpande bokföring, bokslut, deklaration, ekonomiarbete och rådgivning kring företagets siffror."
            />
            
            <ServiceCard
              icon={<TrendingUp className="h-6 w-6" />}
              title="Företagsrådgivning och utveckling"
              description="Stöd i företagets nästa steg, struktur, prioriteringar och utveckling."
            />
            
            <ServiceCard
              icon={<Heart className="h-6 w-6" />}
              title="Coaching och hållbart företagande"
              description="Hjälp att skapa bättre struktur, produktivitet och en vardag där företaget blir mer hållbart att driva."
            />
            
            <ServiceCard
              icon={<Globe className="h-6 w-6" />}
              title="Sälj och marknadsföring"
              description="Stöd med att hitta rätt kunder, tydliggöra erbjudandet och skapa en marknadsföring som leder till fler affärer."
            />
          </div>
        </div>
      </section>

      {/* Om oss Section - Dark Green Background with Photos */}
      <section className="bg-primary px-6 py-16 md:py-24">
        <div className="mx-auto max-w-4xl">
          <h2 className="text-center text-3xl font-semibold text-primary-foreground md:text-4xl">
            Om oss
          </h2>
          
          {/* Team Photos */}
          <div className="mt-12 flex flex-col items-center justify-center gap-8 md:flex-row md:gap-16">
            <div className="text-center">
              <div className="relative mx-auto h-48 w-48 overflow-hidden rounded-full border-4 border-white/20">
                <Image
                  src="/images/markus-mattsson.png"
                  alt="Markus Mattsson"
                  fill
                  className="object-cover"
                />
              </div>
              <p className="mt-4 text-xl font-semibold text-primary-foreground">Markus Mattsson</p>
            </div>
            
            <div className="text-center">
              <div className="relative mx-auto h-48 w-48 overflow-hidden rounded-full border-4 border-white/20">
                <Image
                  src="/images/jan-erik-mattsson.png"
                  alt="Jan-Erik Mattsson"
                  fill
                  className="object-cover"
                />
              </div>
              <p className="mt-4 text-xl font-semibold text-primary-foreground">Jan-Erik Mattsson</p>
            </div>
          </div>
          
          <div className="mt-12 space-y-6 text-center text-lg leading-relaxed text-primary-foreground/90">
            <p>
              Vi hjälper småföretagare som vill ha en trygg, erfaren och personlig partner vid sin sida.
            </p>
            
            <p>
              Det som gör oss annorlunda är bredden. Vi är inte bara bokföring. Vi är inte bara coaching. Vi är inte bara rådgivning.
            </p>
            
            <p>
              Vi kombinerar ekonomi, företagsförståelse, struktur, utveckling och hållbarhet för dig som företagsledare.
            </p>
          </div>
        </div>
      </section>

      {/* Why Us Section - Beige Background */}
      <section className="bg-background px-6 py-16 md:py-24">
        <div className="mx-auto max-w-3xl space-y-6 text-center text-lg leading-relaxed text-muted-foreground md:text-xl">
          <p>
            För många småföretagare finns det ingen ekonomichef, affärsutvecklare, coach eller rådgivare internt i företaget. Då kan det vara värdefullt att ha någon utifrån som ändå lär känna företaget på riktigt.
          </p>
          
          <p className="font-medium text-foreground">
            Någon som förstår både siffrorna och vardagen. Någon som vågar säga som det är. Någon som hjälper dig få ordning, tänka klart och ta nästa steg.
          </p>
        </div>
      </section>

      {/* Kontakt Section - White Background with Green Card */}
      <section className="bg-card px-6 py-16 md:py-24">
        <div className="mx-auto max-w-2xl">
          <div className="rounded-2xl bg-primary p-8 text-center md:p-12">
            <h2 className="text-3xl font-semibold text-primary-foreground md:text-4xl">
              Kontakt
            </h2>
            
            <div className="mt-8 space-y-4 text-lg text-primary-foreground/90">
              <p>
                Vill du veta om vi kan hjälpa dig och ditt företag?
              </p>
              <p>
                Då är du varmt välkommen att höra av dig. Du kan ringa oss eller skicka ett mejl, så tar vi det därifrån.
              </p>
            </div>
            
            <div className="mt-10 flex flex-col items-center gap-4">
              <a
                href="tel:0738180343"
                className="flex items-center gap-3 rounded-full bg-white px-6 py-3 font-medium text-primary transition-all hover:bg-white/90"
              >
                <Phone className="h-5 w-5" />
                0738180343
              </a>
              
              <a
                href="mailto:markus@jordnaraforetagspartner.se"
                className="flex items-center gap-3 rounded-full border-2 border-white px-6 py-3 font-medium text-white transition-all hover:bg-white hover:text-primary"
              >
                <Mail className="h-5 w-5" />
                markus@jordnaraforetagspartner.se
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Footer - Dark Green */}
      <footer className="bg-primary px-6 py-12">
        <div className="mx-auto max-w-4xl text-center">
          <div className="mx-auto w-full max-w-sm">
            <Image
              src="/images/logo.png"
              alt="Jordnära Företagspartner"
              width={1536}
              height={1024}
              className="mx-auto h-auto w-full mix-blend-screen"
            />
          </div>
          <p className="-mt-10 text-primary-foreground/80 md:-mt-12">
            För småföretagare som vill ha bättre koll, mer struktur och ett mer hållbart företag.
          </p>

          <div className="mx-auto mt-8 max-w-md border-t border-primary-foreground/20 pt-8 text-primary-foreground/80">
            <p className="font-medium text-primary-foreground">Markus Mattsson</p>
            <p className="mt-1">Broddesonsgatan 24, 30234 Halmstad</p>
            <p className="mt-4">073 81 80 343</p>
            <p className="mt-1">Org.nr: SE900306053101</p>
            <p className="mt-4">Godkänd för F-Skatt</p>
          </div>
        </div>
      </footer>
    </div>
  )
}

function ServiceCard({
  icon,
  title,
  description,
}: {
  icon: React.ReactNode
  title: string
  description: string
}) {
  return (
    <div className="rounded-2xl border border-primary/20 bg-background p-8 transition-shadow hover:shadow-md">
      <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-primary text-primary-foreground">
        {icon}
      </div>
      <h3 className="text-xl font-semibold text-primary">{title}</h3>
      <p className="mt-3 leading-relaxed text-muted-foreground">{description}</p>
    </div>
  )
}
