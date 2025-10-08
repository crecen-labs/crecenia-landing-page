"use client";

import { motion, useInView, useScroll, useTransform } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Lightbulb, Shield, Sparkles, Target } from "lucide-react";

const values = [
  {
    icon: Lightbulb,
    title: "Innovación",
    description: "Exploramos nuevas formas de aplicar la IA en cada proyecto.",
  },
  {
    icon: Shield,
    title: "Confianza",
    description: "Prácticas transparentes y éticas como base de cada entrega.",
  },
  {
    icon: Target,
    title: "Impacto",
    description: "Medimos resultados reales y los convertimos en crecimiento.",
  },
  {
    icon: Sparkles,
    title: "Creatividad",
    description: "Ideas humanas potenciadas con automatización inteligente.",
  },
];

const sceneOrder = [
  { id: "historia", label: "Nuestra Historia" },
  { id: "mision", label: "Misión y Visión" },
  { id: "valores", label: "Valores" },
  { id: "equipo", label: "Nuestro Equipo" },
];

export function AboutSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const historyRef = useRef<HTMLDivElement | null>(null);
  const missionRef = useRef<HTMLDivElement | null>(null);
  const valuesRef = useRef<HTMLDivElement | null>(null);
  const teamRef = useRef<HTMLDivElement | null>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start center", "end end"],
  });

  const historyImageX = useTransform(scrollYProgress, [0, 0.2], [-80, 0]);
  const missionLeftX = useTransform(scrollYProgress, [0.2, 0.45], [-60, 0]);
  const missionRightX = useTransform(scrollYProgress, [0.2, 0.45], [60, 0]);
  const valuesFloat = useTransform(scrollYProgress, [0.45, 0.75], [50, -30]);
  const teamParallax = useTransform(scrollYProgress, [0.7, 1], [80, -40]);

  const historyInView = useInView(historyRef, {
    amount: 0.55,
    margin: "-20% 0px",
  });
  const missionInView = useInView(missionRef, {
    amount: 0.55,
    margin: "-20% 0px",
  });
  const valuesInView = useInView(valuesRef, {
    amount: 0.55,
    margin: "-20% 0px",
  });
  const teamInView = useInView(teamRef, { amount: 0.4, margin: "-20% 0px" });

  const [activeScene, setActiveScene] = useState<string>("historia");

  useEffect(() => {
    if (teamInView) {
      setActiveScene("equipo");
    } else if (valuesInView) {
      setActiveScene("valores");
    } else if (missionInView) {
      setActiveScene("mision");
    } else if (historyInView) {
      setActiveScene("historia");
    }
  }, [historyInView, missionInView, valuesInView, teamInView]);

  return (
    <section
      id="sobre-nosotros"
      ref={sectionRef}
      className="relative bg-white py-32"
    >
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mx-auto mb-16 max-w-3xl text-center"
        >
          <h2 className="font-orbitron text-4xl md:text-6xl font-bold text-brand-primary mb-6">
            ¿Quiénes somos?
          </h2>
          <div className="w-32 h-1 bg-brand-primary mx-auto mb-6" />
          <p className="font-inter text-lg text-brand-secondary max-w-2xl mx-auto leading-relaxed">
            Conoce la historia, misión y valores que nos inspiran a fusionar
            talento humano con inteligencia artificial para crear experiencias
            memorables.
          </p>
        </motion.div>

        <div className="flex flex-col gap-16 lg:flex-row lg:gap-20">
          <aside className="hidden lg:block lg:w-48">
            <nav className="sticky top-1/2 -translate-y-1/8 space-y-6">
              {sceneOrder.map((scene) => {
                const isActive = activeScene === scene.id;
                return (
                  <a
                    key={scene.id}
                    href={`#${scene.id}`}
                    className="group flex items-center gap-3 text-sm font-roboto-mono uppercase tracking-[0.35em] text-slate-400 transition-colors hover:text-[color:var(--brand-primary)]"
                  >
                    <motion.span
                      layout
                      className="h-1 rounded-full bg-[color:var(--brand-secondary)]/70 transition-all"
                      animate={{
                        width: isActive ? 48 : 24,
                        opacity: isActive ? 1 : 0.3,
                      }}
                    />
                    <span className="transition group-hover:text-[color:var(--brand-primary)]">
                      {scene.label}
                    </span>
                  </a>
                );
              })}
            </nav>
          </aside>

          <div className="flex-1 space-y-32">
            <motion.section
              id="historia"
              ref={historyRef}
              className="relative min-h-[80vh] overflow-hidden rounded-[3rem] border border-[color:var(--brand-light)]/60 bg-white px-8 py-20 shadow-[0_40px_120px_rgba(15,23,42,0.08)] lg:px-16"
            >
              <div className="grid gap-12 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:items-center">
                <motion.div
                  initial={{ opacity: 0, x: -40 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ amount: 0.6, once: false }}
                  transition={{ duration: 0.8, ease: "easeOut" }}
                  className="space-y-6"
                >
                  <span className="font-roboto-mono text-xs uppercase tracking-[0.4em] text-[color:var(--brand-secondary)]">
                    Nuestra Historia
                  </span>
                  <h3 className="font-orbitron text-4xl text-[color:var(--brand-primary)] md:text-5xl">
                    Nacimos creando soluciones con IA antes de que fuera
                    tendencia.
                  </h3>
                  <p className="font-inter text-lg leading-relaxed text-slate-600">
                    Crecen IA empezó como un laboratorio de ideas entre
                    estrategas, creativos y desarrolladores. Hoy acompañamos a
                    agencias y marcas que quieren automatizar, aprender y
                    escalar sin perder el toque humano.
                  </p>
                  <p className="font-inter text-base text-slate-500">
                    Cada proyecto inició como un experimento; ahora es una
                    historia de adopción inteligente y crecimiento sostenible.
                  </p>
                </motion.div>

                <motion.figure
                  style={{ x: historyImageX }}
                  className="relative h-72 overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-[color:var(--brand-primary)]/10 via-white to-[color:var(--brand-secondary)]/10"
                >
                  <span className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(61,43,255,0.25),transparent_60%)]" />
                  <Image
                    src="/images/about/history.jpg"
                    alt="Laboratorio creativo de Crecen IA"
                    fill
                    className="object-cover opacity-80 mix-blend-multiply"
                    sizes="(min-width: 1024px) 40vw, 90vw"
                  />
                </motion.figure>
              </div>
            </motion.section>

            <motion.section
              id="mision"
              ref={missionRef}
              className="relative min-h-[70vh] rounded-[3rem] border border-[color:var(--brand-light)]/50 bg-white px-8 py-20 shadow-[0_30px_90px_rgba(15,23,42,0.08)] lg:px-20"
            >
              <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
                <motion.div
                  style={{ x: missionLeftX }}
                  initial={{ opacity: 0, x: -50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ amount: 0.6, once: false }}
                  transition={{ duration: 0.8 }}
                  className="space-y-5"
                >
                  <span className="font-roboto-mono text-xs uppercase tracking-[0.4em] text-[color:var(--brand-secondary)]/70">
                    Nuestra misión
                  </span>
                  <p className="font-orbitron text-3xl leading-snug text-[color:var(--brand-primary)]">
                    Diseñar experiencias inteligentes que automaticen hoy lo que
                    las empresas imaginarán mañana.
                  </p>
                </motion.div>
                <motion.div
                  style={{ x: missionRightX }}
                  initial={{ opacity: 0, x: 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ amount: 0.6, once: false }}
                  transition={{ duration: 0.8, delay: 0.1 }}
                  className="space-y-5 text-right lg:text-left"
                >
                  <span className="font-roboto-mono text-xs uppercase tracking-[0.4em] text-[color:var(--brand-secondary)]/70">
                    Nuestra visión
                  </span>
                  <p className="font-orbitron text-3xl leading-snug text-[color:var(--brand-primary)]">
                    Conectar talento humano y algoritmos para construir un
                    ecosistema creativo, medible y escalable.
                  </p>
                </motion.div>
              </div>
            </motion.section>

            <motion.section
              id="valores"
              ref={valuesRef}
              className="relative min-h-[70vh] overflow-hidden rounded-[3rem] border border-[color:var(--brand-light)]/50 bg-white px-8 py-20 shadow-[0_30px_90px_rgba(15,23,42,0.08)] lg:px-16"
            >
              <motion.div
                style={{ y: valuesFloat }}
                className="absolute inset-x-10 top-1/2 h-[60%] -translate-y-1/2 rounded-full bg-[radial-gradient(circle_at_center,_rgba(61,43,255,0.08),transparent_70%)] blur-2xl"
                aria-hidden
              />
              <div className="relative z-10 space-y-10">
                <div className="flex flex-col items-start gap-4 text-left lg:flex-row lg:items-center lg:justify-between">
                  <div>
                    <span className="font-roboto-mono text-xs uppercase tracking-[0.4em] text-[color:var(--brand-secondary)]">
                      Nuestros valores
                    </span>
                    <h4 className="mt-4 max-w-xl font-orbitron text-3xl text-[color:var(--brand-primary)]">
                      Cuatro principios que guían cada estrategia de Crecen IA.
                    </h4>
                  </div>
                  <p className="max-w-xl font-inter text-base text-slate-500">
                    Construimos relaciones duraderas combinando visión
                    estratégica, ética de datos y creatividad aplicada.
                  </p>
                </div>

                <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
                  {values.map((value, index) => {
                    const Icon = value.icon;
                    return (
                      <motion.article
                        key={value.title}
                        initial={{ opacity: 0, y: 40 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: false, amount: 0.4 }}
                        transition={{ duration: 0.6, delay: index * 0.08 }}
                        className="group relative overflow-hidden rounded-3xl border border-[color:var(--brand-light)]/60 bg-white/90 p-8 shadow-[0_20px_60px_rgba(15,23,42,0.06)] backdrop-blur"
                      >
                        <div className="absolute inset-0 -z-10 bg-gradient-to-br from-white via-white/70 to-[color:var(--brand-secondary)]/10 opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                        <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-[color:var(--brand-secondary)]/10 text-[color:var(--brand-secondary)]">
                          <Icon className="h-5 w-5" />
                        </div>
                        <h5 className="font-orbitron text-xl text-[color:var(--brand-primary)]">
                          {value.title}
                        </h5>
                        <p className="mt-3 font-inter text-sm text-slate-500">
                          {value.description}
                        </p>
                      </motion.article>
                    );
                  })}
                </div>
              </div>
            </motion.section>

            <motion.section
              id="equipo"
              ref={teamRef}
              className="relative overflow-hidden rounded-[3rem] border border-[color:var(--brand-light)]/60 bg-white px-8 py-20 shadow-[0_30px_120px_rgba(15,23,42,0.1)] lg:px-20"
            >
              <motion.div
                style={{ y: teamParallax }}
                className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(61,43,255,0.18),transparent_55%),radial-gradient(circle_at_70%_80%,rgba(142,79,255,0.18),transparent_55%)] opacity-80"
                aria-hidden
              />
              <div className="relative z-10 grid gap-10 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)] lg:items-center">
                <div className="space-y-6">
                  <span className="font-roboto-mono text-xs uppercase tracking-[0.4em] text-[color:var(--brand-secondary)]">
                    Nuestro equipo
                  </span>
                  <h4 className="font-orbitron text-4xl text-[color:var(--brand-primary)] md:text-5xl">
                    Personas reales impulsando un futuro inteligente.
                  </h4>
                  <p className="font-inter text-lg text-slate-600">
                    Estrategas, storytellers, data scientists y diseñadores
                    trabajan juntos para convertir la IA en experiencias
                    memorables para tus clientes.
                  </p>
                  <Link
                    href="/sobre-nosotros#equipo"
                    className="inline-flex items-center gap-3 font-roboto-mono text-xs uppercase tracking-[0.35em] text-[color:var(--brand-primary)] transition hover:text-[color:var(--brand-secondary)]"
                  >
                    <span>Conoce al equipo</span>
                    <span aria-hidden className="text-lg">
                      →
                    </span>
                  </Link>
                </div>
                <div className="relative h-72 overflow-hidden rounded-[2.5rem] border border-white/40 bg-[linear-gradient(135deg,rgba(61,43,255,0.12),rgba(15,23,42,0.75))]">
                  <div className="absolute inset-0 bg-[url('/images/about/team-grid.png')] opacity-40 mix-blend-overlay" />
                  <div className="absolute inset-10 grid grid-cols-3 gap-4">
                    {Array.from({ length: 6 }).map((_, index) => (
                      <motion.span
                        key={index}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: false, amount: 0.6 }}
                        transition={{ duration: 0.5, delay: index * 0.05 }}
                        className="aspect-square rounded-full border border-white/15 bg-white/10 backdrop-blur"
                      />
                    ))}
                  </div>
                </div>
              </div>
            </motion.section>
          </div>
        </div>
      </div>
    </section>
  );
}
