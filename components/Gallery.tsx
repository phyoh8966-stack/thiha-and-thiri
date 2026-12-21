"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, X } from "lucide-react";

const photos = [
  { src: "/gallery-1.jpg", alt: "Wedding Memory 1", span: "md:col-span-2 md:row-span-2" },
  { src: "/gallery-2.jpg", alt: "Wedding Memory 2", span: "" },
  { src: "/gallery-3.jpg", alt: "Wedding Memory 3", span: "" },
  { src: "/gallery-4.jpg", alt: "Wedding Memory 4", span: "md:row-span-2" },
  { src: "/gallery-5.jpg", alt: "Wedding Memory 5", span: "" },
  { src: "/gallery-6.jpg", alt: "Wedding Memory 6", span: "md:col-span-2" },
  { src: "/gallery-7.jpg", alt: "Wedding Memory 7", span: "" },
  { src: "/gallery-8.jpg", alt: "Wedding Memory 8", span: "" },
  { src: "/gallery-9.jpg", alt: "Wedding Memory 9", span: "md:col-span-2" },
  { src: "/gallery-10.jpg", alt: "Wedding Memory 10", span: "" },
];

export default function Gallery() {
  const [active, setActive] = useState<number | null>(null);

  function move(direction: number) {
    setActive((current) =>
      current === null ? null : (current + direction + photos.length) % photos.length
    );
  }

  useEffect(() => {
    if (active === null) return;
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setActive(null);
      if (event.key === "ArrowRight") move(1);
      if (event.key === "ArrowLeft") move(-1);
    }
    window.addEventListener("keydown", onKeyDown);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [active]);

  return (
    <section id="gallery" className="bg-[#FAF7F2] px-5 py-20 sm:px-8 sm:py-28">
      <div className="mx-auto max-w-6xl">
        {/* Korean Minimalist Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8 }}
          className="mb-12 text-center sm:mb-16"
        >
          <p className="text-[10px] font-medium uppercase tracking-[0.3em] text-[#9E8A78] sm:text-xs">
            Moments of Love
          </p>
          <h2 className="font-display mt-3 text-4xl font-light tracking-wide text-[#2E2722] sm:text-5xl md:text-6xl">
            Our Gallery
          </h2>
          <div className="mx-auto mt-5 flex items-center justify-center gap-3 text-[#C4A484]">
            <span className="h-px w-10 bg-[#E5DACB]" />
            <span className="text-[10px]">✧</span>
            <span className="h-px w-10 bg-[#E5DACB]" />
          </div>
          <p className="mt-4 text-xs tracking-wide text-[#7A6B5D] sm:text-sm">
            Every picture holds a quiet, cherished memory of us.
          </p>
        </motion.div>

        {/* Editorial Grid */}
        <div className="grid auto-rows-[200px] grid-cols-2 gap-3 sm:auto-rows-[240px] sm:gap-4 md:grid-cols-4">
          {photos.map((photo, index) => (
            <motion.button
              type="button"
              key={photo.src}
              onClick={() => setActive(index)}
              aria-label={`View photo: ${photo.alt}`}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.65, delay: (index % 4) * 0.08 }}
              className={`group relative overflow-hidden rounded-xl border border-[#E5DACB]/80 bg-[#F0E8DD] shadow-[0_8px_24px_rgba(140,122,107,0.06)] transition hover:shadow-[0_12px_32px_rgba(140,122,107,0.14)] ${photo.span}`}
            >
              <img
                src={photo.src}
                alt={photo.alt}
                className="h-full w-full object-cover transition duration-700 ease-out group-hover:scale-105"
                loading="lazy"
              />
              {/* Soft warm hover overlay */}
              <div className="pointer-events-none absolute inset-0 bg-[#2E2722]/0 transition duration-500 group-hover:bg-[#2E2722]/10" />
            </motion.button>
          ))}
        </div>
      </div>

      {/* Lightbox Viewer */}
      <AnimatePresence>
        {active !== null && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Photo viewer"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActive(null)}
            className="fixed inset-0 z-[60] flex items-center justify-center bg-[#2E2722]/92 p-4 backdrop-blur-sm sm:p-10"
          >
            {/* Photo counter */}
            <div className="absolute left-6 top-6 text-xs font-medium tracking-[0.2em] text-[#E5DACB]">
              {active + 1} / {photos.length}
            </div>

            <button
              onClick={() => setActive(null)}
              aria-label="Close gallery"
              className="absolute right-5 top-5 rounded-full border border-[#E5DACB]/30 bg-white/10 p-2 text-[#FAF7F2] transition hover:bg-white/20"
            >
              <X size={20} strokeWidth={1.6} />
            </button>

            <button
              onClick={(event) => {
                event.stopPropagation();
                move(-1);
              }}
              aria-label="Previous photo"
              className="absolute left-3 z-10 rounded-full border border-[#E5DACB]/30 bg-white/10 p-2.5 text-[#FAF7F2] transition hover:bg-white/20 sm:left-8 sm:p-3"
            >
              <ChevronLeft size={20} strokeWidth={1.6} />
            </button>

            <motion.img
              key={photos[active].src}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.25 }}
              onClick={(event) => event.stopPropagation()}
              src={photos[active].src}
              alt={photos[active].alt}
              className="max-h-[82vh] max-w-full rounded-xl border border-[#E5DACB]/20 object-contain shadow-2xl"
            />

            <button
              onClick={(event) => {
                event.stopPropagation();
                move(1);
              }}
              aria-label="Next photo"
              className="absolute right-3 z-10 rounded-full border border-[#E5DACB]/30 bg-white/10 p-2.5 text-[#FAF7F2] transition hover:bg-white/20 sm:right-8 sm:p-3"
            >
              <ChevronRight size={20} strokeWidth={1.6} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
