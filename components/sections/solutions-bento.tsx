"use client";

import React, { useRef } from "react";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Bot,
  Globe,
  MapPin,
  Nfc,
  QrCode,
  ShieldCheck,
  Star,
  Zap,
} from "lucide-react";
import { cn } from "@/lib/utils";

function GlowCard({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  const onMouseMove = (e: React.MouseEvent) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${e.clientX - rect.left}px`);
    el.style.setProperty("--my", `${e.clientY - rect.top}px`);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className={cn("h-full", className)}
    >
      <div
        ref={ref}
        onMouseMove={onMouseMove}
        className="group relative h-full overflow-hidden rounded-3xl border border-white/10 bg-[#111111] transition-colors duration-300 hover:border-gold/30"
      >
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
          style={{
            background:
              "radial-gradient(420px circle at var(--mx, 50%) var(--my, 50%), rgba(212,175,55,0.14), transparent 65%)",
          }}
        />
        <div className="relative z-10 flex h-full flex-col p-6 md:p-8">
          {children}
        </div>
      </div>
    </motion.div>
  );
}

function IconBadge({ icon: Icon }: { icon: React.ElementType }) {
  return (
    <div className="mb-5 flex size-12 items-center justify-center rounded-2xl border border-gold/25 bg-gold/10">
      <Icon className="size-6 text-gold" />
    </div>
  );
}

const FEATURE_CHIPS = [
  { icon: ShieldCheck, label: "Garantía 3 meses" },
  { icon: MapPin, label: "Entrega en mano · Málaga" },
  { icon: QrCode, label: "NFC + QR de respaldo" },
];

export function SolutionsBento() {
  return (
    <section id="soluciones" className="relative px-6 py-20 md:py-32">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-12 md:gap-16">
        <header className="flex flex-col items-center gap-4 text-center">
          <span className="glass-panel rounded-full px-4 py-1.5 text-[10px] uppercase tracking-[0.3em] text-gold/80">
            Soluciones
          </span>
          <h2 className="max-w-3xl font-heading text-3xl font-bold leading-tight text-white sm:text-4xl md:text-6xl">
            Un <span className="gold-text">ecosistema completo</span> para tu
            negocio
          </h2>
          <p className="max-w-2xl text-sm leading-relaxed text-white/50 md:text-base">
            Desde la placa en tu mostrador hasta la web que te representa y la
            IA que trabaja por ti. Todo diseñado desde cero, cero plantillas
            genéricas.
          </p>
        </header>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-3 md:gap-6">
          {/* Main card: NFC plates */}
          <GlowCard className="md:col-span-2 md:row-span-2">
            <span className="mb-4 w-fit rounded-full border border-gold/30 bg-gold/10 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.25em] text-gold">
              Producto estrella
            </span>
            <IconBadge icon={Nfc} />
            <h3 className="mb-3 font-heading text-2xl font-bold text-white md:text-4xl">
              Placas NFC + QR
            </h3>
            <p className="mb-6 max-w-lg text-sm leading-relaxed text-white/50 md:text-base">
              Placas de metacrilato con diseño creado desde cero para tu marca:
              tu logo, tus colores, tu estilo. Fabricadas, entregadas en mano y
              funcionando desde el primer día.
            </p>
            <div className="mb-8 flex flex-wrap gap-2.5">
              {FEATURE_CHIPS.map((chip) => (
                <span
                  key={chip.label}
                  className="flex items-center gap-2 rounded-full border border-white/10 bg-white/4 px-3.5 py-1.5 text-xs text-white/70"
                >
                  <chip.icon className="size-3.5 text-gold" />
                  {chip.label}
                </span>
              ))}
            </div>
            <div className="mt-auto flex flex-wrap items-end justify-between gap-6">
              <div className="flex flex-col gap-1">
                <span className="text-[10px] uppercase tracking-[0.3em] text-white/35">
                  Desde
                </span>
                <span className="gold-text font-heading text-5xl font-bold md:text-6xl">
                  20€
                </span>
                <span className="text-xs text-white/45">
                  Premium con página intermedia · 25€
                </span>
              </div>
              {/* Mini plate visual */}
              <div className="glass-panel hidden rotate-6 rounded-2xl border-gold/25 p-5 transition-transform duration-500 group-hover:rotate-3 sm:block">
                <div className="flex flex-col items-center gap-2.5">
                  <Nfc className="size-8 text-gold" />
                  <div className="flex gap-0.5">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} className="size-3 fill-gold text-gold" />
                    ))}
                  </div>
                  <span className="font-heading text-[9px] font-bold uppercase tracking-[0.2em] text-white/60">
                    Tu marca aquí
                  </span>
                </div>
              </div>
            </div>
          </GlowCard>

          {/* Web development */}
          <GlowCard>
            <IconBadge icon={Globe} />
            <h3 className="mb-2.5 font-heading text-xl font-bold text-white md:text-2xl">
              Desarrollo web premium
            </h3>
            <p className="text-sm leading-relaxed text-white/50">
              Landings y páginas intermedias que convierten visitas en
              clientes. Diseño a medida, rápido y pensado para móvil.
            </p>
          </GlowCard>

          {/* AI & automation */}
          <GlowCard>
            <IconBadge icon={Bot} />
            <h3 className="mb-2.5 font-heading text-xl font-bold text-white md:text-2xl">
              IA y automatización
            </h3>
            <p className="text-sm leading-relaxed text-white/50">
              Chatbots, respuestas automáticas a reseñas y flujos que trabajan
              por ti mientras atiendes tu negocio.
            </p>
          </GlowCard>

          {/* Real clients */}
          <GlowCard>
            <div className="mb-4 flex gap-1">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="size-4 fill-gold text-gold" />
              ))}
            </div>
            <h3 className="mb-2.5 font-heading text-lg font-bold text-white">
              Clientes reales, no renders
            </h3>
            <p className="text-sm leading-relaxed text-white/50">
              MataCopas · 1000 Tostas · IRU · MAPFRE · BLB &amp; Asociados. Ya
              están funcionando.
            </p>
          </GlowCard>

          {/* Price comparison */}
          <GlowCard>
            <IconBadge icon={Zap} />
            <h3 className="mb-2.5 font-heading text-lg font-bold text-white">
              Mismo resultado, a mitad de precio
            </h3>
            <p className="text-sm leading-relaxed text-white/50">
              20–25€ frente a los 39–50€ de otras plataformas. Sin
              suscripciones ni letra pequeña.
            </p>
          </GlowCard>

          {/* CTA card */}
          <motion.div
            initial={{ opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="h-full"
          >
            <a
              href="#contacto"
              className="group flex h-full min-h-44 flex-col justify-between rounded-3xl bg-linear-to-br from-[#f6e27a] via-[#d4af37] to-[#8a6d1d] p-6 transition-transform duration-300 hover:scale-[1.02] md:p-8"
            >
              <span className="font-heading text-xl font-bold leading-snug text-black md:text-2xl">
                ¿Hablamos de tu proyecto?
              </span>
              <span className="flex items-center gap-2 font-heading text-sm font-bold uppercase tracking-widest text-black/70">
                Pedir mi diseño
                <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1.5" />
              </span>
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
