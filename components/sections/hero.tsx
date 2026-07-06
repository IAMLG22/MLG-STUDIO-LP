"use client";

import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ChevronDown, Sparkles } from "lucide-react";
import { HeroCanvas } from "@/components/three/hero-canvas";
import { Magnetic } from "@/components/ui/magnetic-button";

type Word = { text: string; gold?: boolean };

const HEADLINE: Word[][] = [
  [{ text: "Convierte" }, { text: "cada" }, { text: "cliente" }],
  [{ text: "en" }, { text: "una" }, { text: "reseña" }],
  [{ text: "de" }, { text: "5", gold: true }, { text: "estrellas.", gold: true }],
];

const CLIENTS = ["MataCopas", "1000 Tostas", "IRU", "MAPFRE", "BLB & Asociados"];

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.set(headlineRef.current, { autoAlpha: 1 });
      gsap.fromTo(
        ".hero-char",
        { yPercent: 120, rotateX: -50, opacity: 0 },
        {
          yPercent: 0,
          rotateX: 0,
          opacity: 1,
          duration: 1.1,
          ease: "power4.out",
          stagger: 0.02,
          delay: 0.2,
        }
      );
      gsap.fromTo(
        "[data-hero-fade]",
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.9,
          ease: "power3.out",
          stagger: 0.13,
          delay: 0.75,
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative flex min-h-[100svh] flex-col items-center justify-center overflow-hidden px-6 text-center"
    >
      {/* Three.js particle wave */}
      <HeroCanvas className="absolute inset-0 z-0" />

      {/* Radial glow behind the headline + bottom fade into next section */}
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-1/2 z-0 h-[60vh] w-[90vw] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(212,175,55,0.10),transparent_65%)] blur-2xl"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 z-0 h-48 bg-linear-to-b from-transparent to-[#050505]"
      />

      <div className="relative z-10 mx-auto flex w-full max-w-5xl flex-col items-center gap-8 pb-24 pt-32 md:gap-10">
        <div
          data-hero-fade
          className="glass-panel flex items-center gap-2.5 rounded-full px-5 py-2 text-[10px] uppercase tracking-[0.3em] text-white/60 md:text-xs"
        >
          <Sparkles className="size-3.5 text-gold" />
          Placas NFC · Webs premium · IA
        </div>

        <h1
          ref={headlineRef}
          className="invisible font-heading text-4xl font-bold leading-[1.05] tracking-tight text-white sm:text-6xl md:text-7xl lg:text-8xl"
          style={{ perspective: "800px" }}
        >
          {HEADLINE.map((line, li) => (
            <span
              key={li}
              className="-mb-[0.12em] block overflow-hidden pb-[0.12em]"
            >
              {line.map((word, wi) => (
                <span key={wi} className="inline-block whitespace-nowrap">
                  {word.text.split("").map((ch, ci) => (
                    <span
                      key={ci}
                      className={`hero-char inline-block will-change-transform ${
                        word.gold ? "gold-text" : ""
                      }`}
                    >
                      {ch}
                    </span>
                  ))}
                  {wi < line.length - 1 && (
                    <span className="inline-block">&nbsp;</span>
                  )}
                </span>
              ))}
            </span>
          ))}
        </h1>

        <p
          data-hero-fade
          className="max-w-2xl text-base leading-relaxed text-white/55 md:text-lg"
        >
          Placas NFC + QR con diseño 100% personalizado y desarrollo web premium
          para tu negocio. Más reseñas, más visibilidad, más clientes.
        </p>

        <div
          data-hero-fade
          className="flex w-full flex-col items-center justify-center gap-4 sm:w-auto sm:flex-row"
        >
          <Magnetic strength={0.3} className="w-full sm:w-auto">
            <a
              href="#contacto"
              className="gold-glow inline-flex w-full items-center justify-center rounded-full bg-linear-to-r from-[#f6e27a] via-[#d4af37] to-[#b8860b] px-9 py-4 font-heading text-sm font-bold uppercase tracking-widest text-black transition-transform duration-300 hover:scale-[1.03] sm:w-auto"
            >
              Quiero mi placa
            </a>
          </Magnetic>
          <Magnetic strength={0.3} className="w-full sm:w-auto">
            <a
              href="#proyectos"
              className="inline-flex w-full items-center justify-center rounded-full border border-white/15 px-9 py-4 font-heading text-sm font-bold uppercase tracking-widest text-white/80 transition-colors duration-300 hover:border-gold/60 hover:text-gold sm:w-auto"
            >
              Ver proyectos
            </a>
          </Magnetic>
        </div>

        <div data-hero-fade className="mt-4 flex flex-col items-center gap-4">
          <span className="text-[10px] uppercase tracking-[0.35em] text-white/30">
            Confían en nosotros
          </span>
          <div className="flex flex-wrap items-center justify-center gap-x-7 gap-y-2">
            {CLIENTS.map((client) => (
              <span
                key={client}
                className="font-heading text-sm font-semibold text-white/30 transition-colors duration-300 hover:text-gold/70"
              >
                {client}
              </span>
            ))}
          </div>
        </div>
      </div>

      <div
        data-hero-fade
        className="absolute bottom-6 z-10 flex flex-col items-center gap-1 text-gold/60"
      >
        <span className="text-[9px] uppercase tracking-[0.3em]">Scroll</span>
        <ChevronDown className="size-4 animate-bounce" />
      </div>
    </section>
  );
}
