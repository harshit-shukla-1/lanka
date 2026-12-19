import { motion } from "framer-motion";
import { ArrowRight, ArrowUpRight, Mail } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import HeroVisual from "@/components/HeroVisual";
import T from "@/components/Placeholder";
import { Eyebrow, Reveal, Section } from "@/components/Section";
import { careers, company, contact, focus, hero, mission, principles, site } from "@/content/site";

const Index = () => (
  <div className="min-h-screen bg-background text-foreground">
    <Navbar />

    <main>
      {/* Hero */}
      <section className="relative flex min-h-[92vh] items-center overflow-hidden pt-24">
        <HeroVisual />
        <div className="container relative z-10 mx-auto px-6">
          <div className="max-w-3xl">
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-secondary/60 px-3 py-1 text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground backdrop-blur"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-primary" />
              {hero.eyebrow}
            </motion.p>
            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="text-[2.6rem] font-semibold leading-[1.05] sm:text-6xl md:text-7xl"
            >
              {hero.title[0]}
              <br />
              <span className="gold-text">{hero.title[1]}</span>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="mt-7 max-w-xl text-lg leading-relaxed text-muted-foreground md:text-xl"
            >
              {hero.body}
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.3 }}
              className="mt-10 flex flex-col gap-3 sm:flex-row"
            >
              <a
                href="#mission"
                className="group inline-flex h-12 items-center justify-center gap-2 rounded-full bg-primary px-7 font-medium text-primary-foreground transition-colors hover:bg-amber-400"
              >
                Our mission
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </a>
              <a
                href="#contact"
                className="inline-flex h-12 items-center justify-center rounded-full border border-border px-7 font-medium transition-colors hover:border-foreground/30 hover:bg-secondary"
              >
                Get in touch
              </a>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Mission */}
      <Section id="mission" className="border-t border-border/60">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.3fr] lg:gap-20">
          <Reveal>
            <Eyebrow index="01">Mission</Eyebrow>
            <h2 className="text-3xl font-semibold md:text-5xl">{mission.heading}</h2>
            <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
              <T value={mission.intro} />
            </p>
          </Reveal>
          <div className="grid gap-4">
            {mission.pillars.map((p, i) => (
              <Reveal key={p.title} delay={i * 0.08}>
                <div className="group flex gap-6 rounded-2xl border border-border bg-card/60 p-7 transition-colors hover:border-primary/40">
                  <span className="font-display text-sm text-primary">0{i + 1}</span>
                  <div>
                    <h3 className="text-xl font-medium">{p.title}</h3>
                    <p className="mt-2 leading-relaxed text-muted-foreground">{p.body}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </Section>

      {/* Focus */}
      <Section id="focus">
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl border border-border bg-gradient-to-br from-secondary to-background p-8 md:p-16">
            <div className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-primary/10 blur-[90px]" />
            <div className="relative max-w-3xl">
              <Eyebrow index="02">Focus</Eyebrow>
              <h2 className="text-3xl font-semibold md:text-5xl">{focus.heading}</h2>
              <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
                <T value={focus.body} />
              </p>
              <p className="mt-8 text-sm text-muted-foreground">{focus.note}</p>
            </div>
          </div>
        </Reveal>
      </Section>

      {/* Principles */}
      <Section id="principles" className="border-t border-border/60">
        <Reveal>
          <Eyebrow index="03">Principles</Eyebrow>
          <h2 className="max-w-2xl text-3xl font-semibold md:text-5xl">{principles.heading}</h2>
        </Reveal>
        <div className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-border bg-border sm:grid-cols-2">
          {principles.items.map((item, i) => (
            <Reveal key={item.title} delay={i * 0.06} className="bg-background">
              <div className="h-full p-8 md:p-10">
                <h3 className="text-lg font-medium">{item.title}</h3>
                <p className="mt-3 leading-relaxed text-muted-foreground">{item.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* Company */}
      <Section id="company" className="border-t border-border/60">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-20">
          <Reveal>
            <Eyebrow index="04">Company</Eyebrow>
            <h2 className="text-3xl font-semibold md:text-5xl">{company.heading}</h2>
            <dl className="mt-10 divide-y divide-border border-y border-border">
              {company.facts.map((f) => (
                <div key={f.label} className="flex items-center justify-between gap-6 py-4">
                  <dt className="text-sm text-muted-foreground">{f.label}</dt>
                  <dd className="text-right font-medium"><T value={f.value} /></dd>
                </div>
              ))}
            </dl>
          </Reveal>
          <div className="grid content-start gap-4">
            {company.team.map((m, i) => (
              <Reveal key={i} delay={0.1}>
                <div className="flex items-start gap-5 rounded-2xl border border-border bg-card/60 p-7">
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-primary/30 bg-primary/10 font-display text-lg text-primary">
                    {m.name.placeholder ? "?" : m.name.text.charAt(0)}
                  </div>
                  <div>
                    <p className="text-lg font-medium"><T value={m.name} /></p>
                    <p className="text-sm text-primary">{m.role}</p>
                    <p className="mt-3 leading-relaxed text-muted-foreground"><T value={m.bio} /></p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </Section>

      {/* Careers */}
      <Section id="careers" className="border-t border-border/60">
        <Reveal>
          <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl">
              <Eyebrow index="05">Careers</Eyebrow>
              <h2 className="text-3xl font-semibold md:text-5xl">{careers.heading}</h2>
              <p className="mt-6 text-lg leading-relaxed text-muted-foreground">{careers.body}</p>
            </div>
            <a
              href={`mailto:${site.email.text}?subject=${encodeURIComponent("Introduction")}`}
              className="group inline-flex h-12 shrink-0 items-center gap-2 self-start rounded-full border border-border px-6 font-medium transition-colors hover:border-primary/50 hover:text-primary md:self-auto"
            >
              {careers.cta}
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
          </div>
        </Reveal>
      </Section>

      {/* Contact */}
      <Section id="contact" className="pb-28">
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl border border-primary/25 bg-gradient-to-br from-primary/15 via-secondary to-background p-8 text-center md:p-20">
            <div className="grid-bg fade-mask absolute inset-0 opacity-60" aria-hidden="true" />
            <div className="relative mx-auto max-w-2xl">
              <h2 className="text-3xl font-semibold md:text-5xl">{contact.heading}</h2>
              <p className="mt-5 text-lg text-muted-foreground">{contact.body}</p>
              <a
                href={`mailto:${site.email.text}`}
                className="mt-10 inline-flex h-12 items-center gap-2 rounded-full bg-primary px-7 font-medium text-primary-foreground transition-colors hover:bg-amber-400"
              >
                <Mail className="h-4 w-4" />
                Email us
              </a>
              <p className="mt-5 text-sm text-muted-foreground"><T value={site.email} /></p>
            </div>
          </div>
        </Reveal>
      </Section>
    </main>

    <Footer />
  </div>
);

export default Index;
