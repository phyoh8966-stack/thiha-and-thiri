"use client";

import { motion } from "framer-motion";
import { Heart } from "lucide-react";

export default function LoveNote() {
  return (
    <section className="bg-[#FAF7F2] px-6 py-20 text-center">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        className="relative mx-auto max-w-xl rounded-2xl border border-[#D4AF37]/45 bg-white/80 p-10 shadow-[0_12px_40px_rgba(139,30,30,0.06)] backdrop-blur-sm sm:p-14"
      >
        {/* Inner decorative frame */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-3 rounded-xl border border-[#D4AF37]/25"
        />

        {/* Top icon */}
        <div className="relative mx-auto mb-5 flex h-11 w-11 items-center justify-center rounded-full border border-[#D4AF37]/50 bg-[#8B1E1E]/5">
          <Heart className="h-4 w-4 fill-[#8B1E1E]/80 text-[#8B1E1E]" />
        </div>

        <p className="relative mb-2 text-[10px] font-medium uppercase tracking-[0.28em] text-[#B8860B]">
          A Note of Gratitude
        </p>

        <h3 className="relative font-serif text-2xl font-light tracking-wide text-stone-800 sm:text-3xl">
          With Love &amp; Appreciation
        </h3>

        {/* Ornamental divider */}
        <div className="relative mx-auto my-6 flex items-center justify-center gap-3">
          <span className="h-px w-10 bg-gradient-to-r from-transparent to-[#D4AF37]" />
          <span className="h-1.5 w-1.5 rotate-45 bg-[#8B1E1E]/75" />
          <span className="h-px w-10 bg-gradient-to-l from-transparent to-[#D4AF37]" />
        </div>

        <p className="relative mx-auto max-w-md text-sm font-light leading-7 tracking-wide text-stone-600 sm:text-base sm:leading-8">
          Bound by destiny and blessed by our families, our hearts are deeply
          grateful for your love and warm wishes. Having you with us makes the
          beginning of our forever truly complete.
        </p>

        <div className="relative mt-8">
          <p className="text-[10px] font-medium uppercase tracking-[0.24em] text-[#B8860B] sm:text-xs">
            With warmest love,
          </p>
          <p className="mt-2 font-serif text-lg italic tracking-wide text-[#8B1E1E] sm:text-xl">
            Kyaw Thiha &amp; Thiri Mon
          </p>
        </div>
      </motion.div>
    </section>
  );
}
