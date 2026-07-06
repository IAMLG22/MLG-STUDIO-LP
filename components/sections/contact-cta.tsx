"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Check, Mail, MapPin } from "lucide-react";
import { InstagramIcon } from "@/components/ui/instagram-icon";
import { Magnetic } from "@/components/ui/magnetic-button";
import { cn } from "@/lib/utils";

const SERVICES = ["Placas NFC", "Web premium", "IA y automatización"];

// Deterministic pseudo-random starfield. Values are rounded so the numbers
// the server serializes match what the browser normalizes (avoids hydration
// mismatches from precision differences).
const STARS = Array.from({ length: 90 }, (_, i) => {
  const rand = (salt: number) => {
    const x = Math.sin(i * 127.1 + salt * 311.7) * 43758.5453;
    return x - Math.floor(x);
  };
  const round = (n: number) => Math.round(n * 100) / 100;
  return {
    left: round(rand(1) * 100),
    top: round(rand(2) * 100),
    size: round(1 + rand(3) * 1.8),
    delay: round(rand(4) * 6),
    duration: round(3 + rand(5) * 5),
  };
});

const inputStyles =
  "w-full rounded-xl border border-white/10 bg-white/4 px-4 py-3.5 text-sm text-white placeholder:text-white/30 outline-none transition-all duration-300 focus:border-gold/70 focus:ring-2 focus:ring-gold/20";

export function ContactCta() {
  const [selected, setSelected] = useState<string[]>([]);
  const [sent, setSent] = useState(false);

  const toggleService = (service: string) =>
    setSelected((prev) =>
      prev.includes(service)
        ? prev.filter((s) => s !== service)
        : [...prev, service]
    );

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const subject = encodeURIComponent(
      `Nueva solicitud — ${selected.join(", ") || "Información general"}`
    );
    const body = encodeURIComponent(
      [
        `Nombre: ${data.get("nombre")}`,
        `Negocio: ${data.get("negocio")}`,
        `Contacto: ${data.get("contacto")}`,
        `Servicios: ${selected.join(", ") || "—"}`,
        "",
        `${data.get("mensaje")}`,
      ].join("\n")
    );
    window.location.href = `mailto:manuvega2003@gmail.com?subject=${subject}&body=${body}`;
    setSent(true);
  };

  return (
    <section id="contacto" className="relative overflow-hidden">
      {/* Outer-space depth: starfield + nebula gradients */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_0%,rgba(212,175,55,0.09),transparent_60%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_40%_at_80%_100%,rgba(138,109,29,0.08),transparent_60%)]" />
        {STARS.map((star, i) => (
          <span
            key={i}
            className="absolute rounded-full bg-white"
            style={{
              left: `${star.left}%`,
              top: `${star.top}%`,
              width: star.size,
              height: star.size,
              animation: `twinkle ${star.duration}s ease-in-out ${star.delay}s infinite`,
            }}
          />
        ))}
      </div>

      <div className="relative mx-auto flex w-full max-w-6xl flex-col gap-16 px-6 py-20 md:py-32">
        <motion.header
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col items-center gap-4 text-center"
        >
          <span className="glass-panel rounded-full px-4 py-1.5 text-[10px] uppercase tracking-[0.3em] text-gold/80">
            Contacto
          </span>
          <h2 className="max-w-3xl font-heading text-3xl font-bold leading-tight text-white sm:text-4xl md:text-6xl">
            ¿Listo para <span className="gold-text">brillar</span> en Google?
          </h2>
          <p className="max-w-2xl text-sm leading-relaxed text-white/50 md:text-base">
            Cuéntanos qué necesitas y te enviamos una propuesta con diseño
            incluido en menos de 24 horas.
          </p>
        </motion.header>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="glass-panel mx-auto w-full max-w-2xl rounded-3xl p-6 md:p-10"
        >
          {sent ? (
            <div className="flex flex-col items-center gap-5 py-10 text-center">
              <div className="gold-glow flex size-16 items-center justify-center rounded-full bg-linear-to-br from-[#f6e27a] to-[#b8860b]">
                <Check className="size-8 text-black" strokeWidth={3} />
              </div>
              <h3 className="font-heading text-2xl font-bold text-white">
                ¡Recibido!
              </h3>
              <p className="max-w-sm text-sm text-white/50">
                Se ha abierto tu cliente de correo con el mensaje preparado.
                Te contactamos en menos de 24 horas.
              </p>
              <button
                onClick={() => setSent(false)}
                className="text-xs uppercase tracking-widest text-gold/70 underline-offset-4 hover:underline"
              >
                Enviar otro mensaje
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col gap-6">
              <fieldset className="flex flex-col gap-3">
                <legend className="mb-3 text-[10px] uppercase tracking-[0.3em] text-white/40">
                  ¿Qué te interesa?
                </legend>
                <div className="flex flex-wrap gap-2.5">
                  {SERVICES.map((service) => {
                    const active = selected.includes(service);
                    return (
                      <button
                        key={service}
                        type="button"
                        onClick={() => toggleService(service)}
                        aria-pressed={active}
                        className={cn(
                          "rounded-full border px-5 py-2.5 text-sm transition-all duration-300",
                          active
                            ? "gold-glow border-gold bg-gold font-semibold text-black"
                            : "border-white/15 bg-white/4 text-white/60 hover:border-gold/50 hover:text-gold"
                        )}
                      >
                        {service}
                      </button>
                    );
                  })}
                </div>
              </fieldset>

              <div className="grid gap-4 sm:grid-cols-2">
                <input
                  name="nombre"
                  required
                  placeholder="Tu nombre"
                  className={inputStyles}
                />
                <input
                  name="negocio"
                  placeholder="Tu negocio"
                  className={inputStyles}
                />
              </div>
              <input
                name="contacto"
                required
                placeholder="Email o teléfono"
                className={inputStyles}
              />
              <textarea
                name="mensaje"
                rows={4}
                placeholder="Cuéntanos tu idea…"
                className={cn(inputStyles, "resize-none")}
              />

              <Magnetic strength={0.25} className="self-center">
                <button
                  type="submit"
                  className="gold-glow inline-flex items-center gap-3 rounded-full bg-linear-to-r from-[#f6e27a] via-[#d4af37] to-[#b8860b] px-10 py-4 font-heading text-sm font-bold uppercase tracking-widest text-black transition-transform duration-300 hover:scale-[1.03]"
                >
                  Enviar propuesta
                  <ArrowRight className="size-4" />
                </button>
              </Magnetic>
            </form>
          )}
        </motion.div>

        {/* Footer */}
        <footer className="flex flex-col gap-8 border-t border-white/10 pt-10">
          <div className="flex flex-col items-center justify-between gap-6 md:flex-row">
            <div className="flex flex-col items-center gap-1.5 md:items-start">
              <span className="font-heading text-xl font-bold text-white">
                MLG <span className="gold-text">Studio</span>
              </span>
              <span className="text-xs text-white/40">
                Placas NFC · Webs premium · IA
              </span>
            </div>
            <div className="flex items-center gap-3">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="flex size-10 items-center justify-center rounded-full border border-white/10 text-white/50 transition-colors duration-300 hover:border-gold/60 hover:text-gold"
              >
                <InstagramIcon className="size-4" />
              </a>
              <a
                href="mailto:manuvega2003@gmail.com"
                aria-label="Email"
                className="flex size-10 items-center justify-center rounded-full border border-white/10 text-white/50 transition-colors duration-300 hover:border-gold/60 hover:text-gold"
              >
                <Mail className="size-4" />
              </a>
            </div>
          </div>
          <div className="flex flex-col items-center justify-between gap-3 text-[11px] text-white/30 md:flex-row">
            <span className="flex items-center gap-1.5">
              <MapPin className="size-3 text-gold/60" />
              Málaga, España · Entrega en mano
            </span>
            <span>© {new Date().getFullYear()} MLG Studio. Todos los derechos reservados.</span>
          </div>
        </footer>
      </div>
    </section>
  );
}
