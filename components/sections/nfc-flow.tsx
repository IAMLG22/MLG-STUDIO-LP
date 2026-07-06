"use client";

import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  Check,
  ChevronRight,
  MapPin,
  Nfc,
  Smartphone,
  Star,
  Utensils,
} from "lucide-react";
import { InstagramIcon } from "@/components/ui/instagram-icon";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const STEPS = [
  {
    number: "01",
    icon: Smartphone,
    title: "Acerca el móvil",
    description:
      "El cliente toca la placa con su teléfono. Sin apps y sin fricción: NFC instantáneo con código QR de respaldo.",
  },
  {
    number: "02",
    icon: Nfc,
    title: "Se abre tu página",
    description:
      "Una página intermedia premium con tu marca: reseñas, Instagram, carta y cómo llegar. Todo en una sola pantalla.",
  },
  {
    number: "03",
    icon: Star,
    title: "Reseña de 5★ publicada",
    description:
      "En menos de 30 segundos tu negocio suma una nueva reseña en Google. Más visibilidad, más clientes.",
  },
];

const PAGE_LINKS = [
  { icon: Star, label: "Reseñas en Google" },
  { icon: InstagramIcon, label: "Instagram" },
  { icon: Utensils, label: "Carta / Servicios" },
  { icon: MapPin, label: "Cómo llegar" },
];

function GoldStars({ className }: { className?: string }) {
  return (
    <div className={`flex items-center gap-1.5 ${className || ""}`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <Star key={i} className="size-5 fill-gold text-gold" />
      ))}
    </div>
  );
}

export function NfcFlow() {
  const sectionRef = useRef<HTMLElement>(null);
  const pinRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const mm = gsap.matchMedia(sectionRef);

    const setInitial = () => {
      const steps = gsap.utils.toArray<HTMLElement>(".nfc-step");
      const bars = gsap.utils.toArray<HTMLElement>(".nfc-step-bar");
      const screens = gsap.utils.toArray<HTMLElement>(".nfc-screen");
      gsap.set(steps, { opacity: 0.3 });
      gsap.set(steps[0], { opacity: 1 });
      gsap.set(bars, { scaleY: 0, transformOrigin: "top" });
      gsap.set(bars[0], { scaleY: 1 });
      gsap.set(screens, { autoAlpha: 0, scale: 0.96 });
      gsap.set(screens[0], { autoAlpha: 1, scale: 1 });
      return { steps, bars, screens };
    };

    // Desktop: pin the section and drive steps + phone screens with scroll
    mm.add("(min-width: 768px)", () => {
      const { steps, bars, screens } = setInitial();

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "+=2400",
          scrub: 0.6,
          pin: pinRef.current,
          anticipatePin: 1,
        },
      });

      tl.to({}, { duration: 0.6 });
      for (let i = 1; i < STEPS.length; i++) {
        // Sequential (not crossfaded) screen swap: the outgoing screen is
        // fully invisible before the next appears, so two semi-transparent
        // screens can never show through each other mid-scrub.
        tl.to(steps[i - 1], { opacity: 0.3, duration: 0.3 })
          .to(bars[i - 1], { scaleY: 0, duration: 0.3 }, "<")
          .to(screens[i - 1], { autoAlpha: 0, scale: 0.96, duration: 0.3 }, "<")
          .to(screens[i], { autoAlpha: 1, scale: 1, duration: 0.3 }, ">")
          .to(steps[i], { opacity: 1, duration: 0.3 }, "<")
          .to(bars[i], { scaleY: 1, duration: 0.3 }, "<")
          .to({}, { duration: 0.6 });
      }
    });

    // Mobile: no pinning — steps fade in on scroll, screens auto-cycle
    mm.add("(max-width: 767px)", () => {
      const { steps, bars, screens } = setInitial();

      steps.forEach((step, i) => {
        gsap.fromTo(
          step,
          { opacity: 0, y: 32 },
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            ease: "power3.out",
            scrollTrigger: { trigger: step, start: "top 85%" },
          }
        );
        gsap.set(bars[i], { scaleY: 1 });
      });

      // Same sequential swap as desktop: never two screens visible at once
      const cycle = gsap.timeline({ repeat: -1 });
      screens.forEach((_, i) => {
        const next = screens[(i + 1) % screens.length];
        cycle
          .to({}, { duration: 2.4 })
          .to(screens[i], { autoAlpha: 0, scale: 0.96, duration: 0.4 })
          .to(next, { autoAlpha: 1, scale: 1, duration: 0.4 }, ">");
      });
    });

    return () => mm.revert();
  }, []);

  return (
    <section ref={sectionRef} id="como-funciona" className="relative">
      <div
        ref={pinRef}
        className="mx-auto flex min-h-screen w-full max-w-6xl flex-col justify-center gap-12 px-6 py-20 md:gap-16 md:py-0"
      >
        <header className="flex flex-col items-start gap-4">
          <span className="glass-panel rounded-full px-4 py-1.5 text-[10px] uppercase tracking-[0.3em] text-gold/80">
            Cómo funciona
          </span>
          <h2 className="font-heading text-3xl font-bold leading-tight text-white sm:text-4xl md:text-6xl">
            Un toque. <span className="gold-text">Una reseña.</span>
          </h2>
        </header>

        <div className="grid items-center gap-14 md:grid-cols-2 md:gap-10">
          {/* Steps */}
          <div className="order-2 flex flex-col gap-6 md:order-1 md:gap-7">
            {STEPS.map((step) => (
              // Solid background (no backdrop-filter): animating the opacity
              // of blurred panels during the scrub causes render flicker
              <article
                key={step.number}
                className="nfc-step relative overflow-hidden rounded-2xl border border-white/10 bg-[#121212] p-6 will-change-[opacity] md:p-7"
              >
                <span className="nfc-step-bar absolute inset-y-0 left-0 w-[3px] bg-linear-to-b from-[#ffd700] to-[#8a6d1d]" />
                <div className="flex items-start gap-5">
                  <span className="gold-text shrink-0 font-heading text-3xl font-bold md:text-4xl">
                    {step.number}
                  </span>
                  <div className="flex flex-col gap-2">
                    <h3 className="flex items-center gap-2.5 font-heading text-lg font-bold text-white md:text-xl">
                      <step.icon className="size-5 text-gold" />
                      {step.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-white/50 md:text-base">
                      {step.description}
                    </p>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {/* Phone mockup on a clean background. `isolate` creates a local
              stacking context so glow and phone layer cleanly */}
          <div className="order-1 flex items-center justify-center md:order-2">
            <div className="relative isolate">
              {/* Pure radial gradient, no filter blur: cheap to composite
                  and free of banding artifacts while the pin scrubs */}
              <div
                aria-hidden
                className="absolute -inset-24 z-0 rounded-full bg-[radial-gradient(circle,rgba(212,175,55,0.14),transparent_60%)]"
              />

              {/* Phone frame */}
              <div className="relative z-20 h-[520px] w-[250px] rounded-[3rem] border border-white/15 bg-[#0d0d0d] p-2 shadow-[0_40px_90px_rgba(0,0,0,0.85)] sm:h-[580px] sm:w-[280px]">
                {/* transform-gpu + isolate: the clip gets its own composited
                    layer, so the scaling screens never bleed past the
                    rounded corners mid-animation */}
                <div className="relative isolate h-full w-full transform-gpu overflow-hidden rounded-[2.6rem] bg-[#0a0a0a]">
                  <div className="absolute left-1/2 top-2.5 z-30 h-6 w-24 -translate-x-1/2 rounded-full border border-white/10 bg-black" />

                  {/* Screen 1: tap */}
                  <div className="nfc-screen absolute inset-0 rounded-[2.6rem] will-change-[transform,opacity] flex flex-col items-center justify-center gap-6 bg-linear-to-b from-[#111] to-[#050505] px-8 text-center">
                    <div className="relative flex size-24 items-center justify-center rounded-full bg-gold/10">
                      <span className="absolute inset-0 rounded-full border border-gold/60 [animation:nfc-ping_2s_ease-out_infinite]" />
                      <span className="absolute inset-0 rounded-full border border-gold/40 [animation:nfc-ping_2s_ease-out_0.5s_infinite]" />
                      <Nfc className="size-10 text-gold" />
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <span className="font-heading text-xl font-bold text-white">
                        Acerca tu móvil
                      </span>
                      <span className="text-sm text-gold/80">a la placa NFC</span>
                    </div>
                    <span className="text-xs text-white/35">
                      Sin apps · Sin escaneos · Un segundo
                    </span>
                  </div>

                  {/* Screen 2: brand intermediate page (generic, premium) */}
                  <div className="nfc-screen absolute inset-0 rounded-[2.6rem] will-change-[transform,opacity] flex flex-col bg-linear-to-b from-[#151310] to-[#050505] px-5 pb-6 pt-14">
                    <div className="flex flex-col items-center gap-2 pb-5">
                      <div className="flex size-14 items-center justify-center rounded-full border border-gold/40 bg-gold/10 font-heading text-xl font-bold text-gold">
                        M
                      </div>
                      <span className="font-heading text-lg font-bold text-white">
                        Tu Negocio
                      </span>
                      <div className="flex items-center gap-1.5 text-xs text-white/50">
                        <Star className="size-3.5 fill-gold text-gold" />
                        4,9 · Málaga
                      </div>
                    </div>
                    <div className="flex flex-col gap-2.5">
                      {PAGE_LINKS.map((link) => (
                        <div
                          key={link.label}
                          className="flex items-center justify-between rounded-xl border border-white/8 bg-white/4 px-4 py-3"
                        >
                          <span className="flex items-center gap-3 text-sm text-white/80">
                            <link.icon className="size-4 text-gold" />
                            {link.label}
                          </span>
                          <ChevronRight className="size-4 text-white/30" />
                        </div>
                      ))}
                    </div>
                    <div className="mt-auto rounded-xl bg-linear-to-r from-[#f6e27a] via-[#d4af37] to-[#b8860b] px-4 py-3 text-center font-heading text-sm font-bold text-black">
                      Dejar mi reseña
                    </div>
                  </div>

                  {/* Screen 3: review published */}
                  <div className="nfc-screen absolute inset-0 rounded-[2.6rem] will-change-[transform,opacity] flex flex-col items-center justify-center gap-6 bg-linear-to-b from-[#111] to-[#050505] px-8 text-center">
                    <div className="gold-glow flex size-20 items-center justify-center rounded-full bg-linear-to-br from-[#f6e27a] to-[#b8860b]">
                      <Check className="size-9 text-black" strokeWidth={3} />
                    </div>
                    <div className="flex flex-col items-center gap-3">
                      <span className="font-heading text-xl font-bold text-white">
                        ¡Reseña publicada!
                      </span>
                      <GoldStars />
                    </div>
                    <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/5 px-4 py-3">
                      <Star className="size-4 fill-gold text-gold" />
                      <span className="text-xs text-white/60">
                        +1 reseña de 5★ · ahora mismo
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
