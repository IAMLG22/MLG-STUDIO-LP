"use client";

import { motion } from "framer-motion";
import {
  InteractiveFolderGallery,
  type GalleryPhoto,
} from "@/components/ui/interactive-folder-gallery";

// ────────────────────────────────────────────────────────────────────────────
// TUS PROYECTOS — placas reales servidas desde /public/proyectos/
//
// Para añadir más: copia la foto a /public/proyectos/ y añade una entrada
// con la ruta SIN "/public". El abanico se adapta solo a cualquier número
// de fotos (se solapan como una baraja y nunca se salen de la pantalla).
// ────────────────────────────────────────────────────────────────────────────
const PROJECT_PHOTOS: GalleryPhoto[] = [
  { id: "matacopas", image: "/proyectos/placa-matacopas.jpg" },
  { id: "1000tostas", image: "/proyectos/placa-1000tostas.jpg" },
  { id: "blb", image: "/proyectos/placa-blb.jpg" },
  { id: "iru", image: "/proyectos/placa-iru.jpg" },
  { id: "mapfre", image: "/proyectos/placa-mapfre.jpg" },
];

export function Showcase() {
  return (
    <section
      id="proyectos"
      className="relative overflow-hidden px-6 py-20 md:py-32"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-1/3 h-[50vh] w-[80vw] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(212,175,55,0.07),transparent_65%)] blur-3xl"
      />

      <div className="relative mx-auto flex w-full max-w-6xl flex-col gap-4">
        <motion.header
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col items-center gap-4 text-center"
        >
          <span className="glass-panel rounded-full px-4 py-1.5 text-[10px] uppercase tracking-[0.3em] text-gold/80">
            Proyectos
          </span>
          <h2 className="max-w-3xl font-heading text-3xl font-bold leading-tight text-white sm:text-4xl md:text-6xl">
            No es un render. <span className="gold-text">Ya funcionan.</span>
          </h2>
          <p className="max-w-2xl text-sm leading-relaxed text-white/50 md:text-base">
            Placas fabricadas, entregadas en mano y en uso hoy mismo. Abre la
            carpeta y explora nuestros trabajos.
          </p>
        </motion.header>

        {/* Generous min-height so the drag physics never break the layout */}
        <div className="min-h-[700px]">
          <InteractiveFolderGallery
            photos={PROJECT_PHOTOS}
            folderName="MLG.proyectos"
            dragHintText="Arrastra una foto hacia abajo para cerrar"
          />
        </div>
      </div>
    </section>
  );
}
