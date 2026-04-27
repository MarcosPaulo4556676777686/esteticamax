import { motion } from "framer-motion";
import { Clock3, Instagram, MessageCircle, Phone, Sparkles, Star } from "lucide-react";
import { FloatingWhatsApp } from "./components/FloatingWhatsApp";
import { LeadForm } from "./components/LeadForm";
import { Reveal } from "./components/Reveal";
import { SectionTitle } from "./components/SectionTitle";
import { WhatsAppButton } from "./components/WhatsAppButton";
import {
  authorityItems,
  clinic,
  differentials,
  footerLinks,
  leadHighlights,
  services,
} from "./lib/content";

function App() {
  return (
    <div className="overflow-x-hidden">
      <header className="sticky top-0 z-40 border-b border-white/40 bg-[#fffaf5]/80 backdrop-blur-xl">
        <div className="section-shell flex h-20 items-center justify-between gap-6">
          <a href="#inicio" className="min-w-0">
            <p className="font-display text-3xl leading-none text-wine">Débora</p>
            <p className="mt-1 text-[10px] uppercase tracking-[0.35em] text-gold">
              Estética Avançada
            </p>
          </a>

          <nav className="hidden items-center gap-8 text-sm font-medium text-ink lg:flex">
            {footerLinks.map((link) => (
              <a key={link.href} href={link.href} className="transition hover:text-wine">
                {link.label}
              </a>
            ))}
          </nav>

          <WhatsAppButton
            number={clinic.whatsapp}
            text="Olá! Quero agendar uma avaliação personalizada."
            className="hidden lg:inline-flex"
          >
            Agende sua avaliação
          </WhatsAppButton>
        </div>
      </header>

      <main>
        <section id="inicio" className="relative isolate pt-10 sm:pt-16">
          <div className="section-shell grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr]">
            <div className="relative z-10">
              <Reveal>
                <span className="eyebrow">Realce sua presença</span>
                <h1 className="max-w-2xl font-display text-[3.35rem] leading-[0.92] text-ink sm:text-[4.8rem]">
                  Sua melhor versão,
                  <span className="block text-wine">todos os dias.</span>
                </h1>
                <p className="mt-6 max-w-xl text-lg leading-8 text-taupe">
                  Tratamentos estéticos personalizados para valorizar sua beleza natural
                  com segurança, acolhimento e tecnologia.
                </p>
              </Reveal>

              <Reveal delay={0.15} className="mt-8 flex flex-col gap-4 sm:flex-row">
                <WhatsAppButton
                  number={clinic.whatsapp}
                  text="Olá! Quero agendar minha avaliação estética."
                  size="lg"
                >
                  Agendar avaliação
                </WhatsAppButton>
                <a
                  href="#tratamentos"
                  className="inline-flex h-14 items-center justify-center rounded-full border border-gold/70 bg-white/75 px-7 text-base font-semibold text-wine transition hover:-translate-y-0.5 hover:bg-white"
                >
                  Ver tratamentos
                </a>
              </Reveal>

              <Reveal delay={0.22} className="mt-10 grid gap-4 sm:grid-cols-3">
                {authorityItems.map(({ icon: Icon, title, description }) => (
                  <div key={title} className="glass-card rounded-[1.75rem] p-5 shadow-panel">
                    <Icon className="h-8 w-8 text-gold" />
                    <h3 className="mt-4 text-base font-semibold text-ink">{title}</h3>
                    <p className="mt-2 text-sm leading-6 text-taupe">{description}</p>
                  </div>
                ))}
              </Reveal>
            </div>

            <Reveal className="relative pb-6 lg:pb-0">
              <div className="absolute -right-10 top-0 hidden h-[84%] w-[72%] rounded-bl-[7rem] rounded-tl-[7rem] bg-gradient-to-b from-wine to-wineDeep lg:block" />
              <div className="absolute left-0 top-3 hidden h-40 w-40 rounded-full bg-[#f6ddd4] blur-3xl lg:block" />
              <div className="relative mx-auto max-w-[36rem]">
                <div className="absolute -left-8 top-12 hidden h-28 w-28 rounded-full border border-gold/40 bg-white/50 blur-sm lg:block" />
                <div className="overflow-hidden rounded-[2.5rem] border border-white/60 bg-bloom p-3 shadow-glow">
                  <img
                    src="/assets/hero-professional.png"
                    alt="Profissional da clínica em look branco sofisticado"
                    className="h-full w-full rounded-[2rem] object-cover"
                    fetchPriority="high"
                  />
                </div>
                <div className="ornament-ring absolute -bottom-2 -right-6 hidden h-40 w-40 items-center justify-center rounded-full shadow-panel lg:flex">
                  <div className="text-center">
                    <p className="font-display text-6xl leading-none text-wine">D</p>
                    <p className="mt-2 text-[10px] uppercase tracking-[0.35em] text-gold">
                      Cuidado que transforma
                    </p>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        <section id="sobre" className="py-24">
          <div className="section-shell grid items-center gap-10 lg:grid-cols-[0.95fr_1.05fr]">
            <Reveal>
              <SectionTitle
                eyebrow="Sobre"
                title="Estética que acolhe, transforma e respeita sua identidade."
                description="Com dedicação e olhar atento à individualidade de cada paciente, os tratamentos vão além da estética: promovem autoestima, confiança e bem-estar em uma experiência serena e exclusiva."
              />
              <p className="mt-8 max-w-xl text-base leading-7 text-taupe">
                Nosso compromisso é unir técnica, escuta e sofisticação para criar um
                cuidado contínuo, onde cada sessão parece feita sob medida.
              </p>
              <a
                href="#contato"
                className="mt-8 inline-flex h-12 items-center justify-center rounded-full border border-gold/70 px-6 text-sm font-semibold text-wine transition hover:bg-white"
              >
                Saiba mais
              </a>
            </Reveal>

            <Reveal className="relative">
              <div className="absolute inset-0 translate-x-5 translate-y-5 rounded-[2.5rem] bg-[#ead9c9]/50" />
              <div className="relative overflow-hidden rounded-[2.5rem] shadow-panel">
                <img
                  src="/assets/about-professional.png"
                  alt="Retrato acolhedor da profissional da clínica"
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              </div>
            </Reveal>
          </div>
        </section>

        <section id="tratamentos" className="py-10">
          <div className="section-shell">
            <Reveal>
              <SectionTitle
                eyebrow="Tratamentos"
                title="Protocolos exclusivos para realçar viço, elegância e confiança."
                description="Do glow imediato à renovação profunda da pele, cada tratamento combina técnica precisa com uma experiência premium."
                align="center"
              />
            </Reveal>

            <div className="mt-12 grid gap-6 lg:grid-cols-2">
              {services.map((service, index) => {
                const Icon = service.icon;

                return (
                  <Reveal key={service.name} delay={index * 0.12}>
                    <article className="group overflow-hidden rounded-[2rem] border border-white/70 bg-white/80 shadow-panel transition duration-500 hover:-translate-y-1">
                      <div className={`relative h-52 overflow-hidden bg-gradient-to-br ${service.accent}`}>
                        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(255,255,255,0.85),transparent_35%),radial-gradient(circle_at_80%_30%,rgba(122,22,38,0.12),transparent_28%),linear-gradient(135deg,rgba(255,255,255,0.05),rgba(199,154,94,0.18))]" />
                        <div className="absolute -bottom-8 right-8 h-28 w-28 rounded-full border border-white/50 bg-white/30 backdrop-blur-md transition duration-500 group-hover:scale-110" />
                        <div className="absolute left-8 top-8 flex h-16 w-16 items-center justify-center rounded-2xl bg-white/75 text-wine shadow-md">
                          <Icon className="h-8 w-8" />
                        </div>
                        <div className="absolute bottom-8 left-8 max-w-xs">
                          <span className="text-xs font-semibold uppercase tracking-[0.32em] text-gold">
                            Tratamento premium
                          </span>
                          <h3 className="mt-3 font-display text-4xl leading-none text-wine">
                            {service.name}
                          </h3>
                        </div>
                      </div>

                      <div className="p-7">
                        <p className="text-base leading-7 text-taupe">{service.description}</p>

                        <div className="mt-6 grid gap-3 text-sm text-ink">
                          <div className="flex items-center gap-3">
                            <Sparkles className="h-4 w-4 text-gold" />
                            <span>{service.price}</span>
                          </div>
                          <div className="flex items-center gap-3">
                            <Star className="h-4 w-4 text-gold" />
                            <span>{service.packageInfo}</span>
                          </div>
                          <div className="flex items-center gap-3">
                            <Clock3 className="h-4 w-4 text-gold" />
                            <span>{service.extra}</span>
                          </div>
                        </div>

                        <WhatsAppButton
                          number={clinic.whatsapp}
                          text={`Olá! Quero agendar o tratamento ${service.name}.`}
                          className="mt-7 w-full"
                        >
                          {service.buttonLabel}
                        </WhatsAppButton>
                      </div>
                    </article>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </section>

        <section className="py-24">
          <div className="section-shell">
            <Reveal>
              <SectionTitle
                eyebrow="Diferenciais"
                title="Uma clínica pensada para quem busca resultado com refinamento."
                align="center"
              />
            </Reveal>

            <div className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
              {differentials.map(({ icon: Icon, title, description }, index) => (
                <Reveal key={title} delay={index * 0.08}>
                  <div className="glass-card rounded-[1.75rem] p-6 shadow-panel">
                    <Icon className="h-9 w-9 text-gold" />
                    <h3 className="mt-5 text-lg font-semibold text-ink">{title}</h3>
                    <p className="mt-3 text-sm leading-6 text-taupe">{description}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section id="contato" className="py-24">
          <div className="section-shell">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              className="overflow-hidden rounded-[2.5rem] bg-gradient-to-r from-wineDeep via-wine to-[#9a3045] px-6 py-10 text-white shadow-glow sm:px-10 lg:px-14 lg:py-14"
            >
              <div className="grid gap-10 lg:grid-cols-[1fr_0.88fr] lg:items-center">
                <div>
                  <span className="inline-flex items-center rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.3em] text-[#f8dcc0]">
                    CTA Final
                  </span>
                  <h2 className="mt-6 max-w-2xl font-display text-4xl leading-none sm:text-5xl">
                    Pronta para transformar sua pele e elevar sua autoestima?
                  </h2>
                  <p className="mt-5 max-w-xl text-base leading-7 text-white/80">
                    Agende sua avaliação e receba uma recomendação cuidadosa para o seu
                    momento, sua pele e seus objetivos.
                  </p>

                  <div className="mt-8 grid gap-4">
                    {leadHighlights.map(({ icon: Icon, text }) => (
                      <div key={text} className="flex items-center gap-3 text-sm text-white/85">
                        <Icon className="h-4 w-4 text-[#f8dcc0]" />
                        <span>{text}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <LeadForm whatsappNumber={clinic.whatsapp} />
              </div>
            </motion.div>
          </div>
        </section>
      </main>

      <footer className="border-t border-[#ead9c9] py-10">
        <div className="section-shell grid gap-8 lg:grid-cols-[1fr_0.8fr_0.8fr]">
          <div>
            <p className="font-display text-4xl leading-none text-wine">Débora</p>
            <p className="mt-2 text-xs uppercase tracking-[0.32em] text-gold">
              Estética Avançada
            </p>
            <p className="mt-5 max-w-sm text-sm leading-6 text-taupe">{clinic.address}</p>
          </div>

          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.25em] text-wine">
              Navegação
            </p>
            <div className="mt-4 grid gap-3 text-sm text-taupe">
              {footerLinks.map((link) => (
                <a key={link.href} href={link.href} className="transition hover:text-wine">
                  {link.label}
                </a>
              ))}
            </div>
          </div>

          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.25em] text-wine">
              Contato
            </p>
            <div className="mt-4 grid gap-3 text-sm text-taupe">
              <a href={`tel:${clinic.whatsappLabel}`} className="flex items-center gap-3 hover:text-wine">
                <Phone className="h-4 w-4 text-gold" />
                {clinic.whatsappLabel}
              </a>
              <a
                href={`https://instagram.com/${clinic.instagram.replace("@", "")}`}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-3 hover:text-wine"
              >
                <Instagram className="h-4 w-4 text-gold" />
                {clinic.instagram}
              </a>
              <a
                href={`https://wa.me/${clinic.whatsapp}`}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-3 hover:text-wine"
              >
                <MessageCircle className="h-4 w-4 text-gold" />
                Atendimento via WhatsApp
              </a>
            </div>
          </div>
        </div>

        <div className="section-shell mt-8 border-t border-[#ead9c9] pt-5 text-xs text-taupe">
          © 2026 Débora Estética Avançada. Todos os direitos reservados.
        </div>
      </footer>

      <FloatingWhatsApp
        number={clinic.whatsapp}
        text="Olá! Vim pelo site e quero agendar minha avaliação."
      />
    </div>
  );
}

export default App;
