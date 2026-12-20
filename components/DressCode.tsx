"use client";

import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";

const palette = [
  { name: "Champagne Gold", hex: "#D8C39E" },
  { name: "Warm Ivory", hex: "#F7F3EB" },
  { name: "Soft Taupe", hex: "#C5B4A2" },
  { name: "Sage Olive", hex: "#9AA38E" },
];

export default function DressCode() {
  return (
    <section id="dress-code" className="bg-[#FAF7F2] px-5 py-20 sm:px-8 sm:py-28">
      <div className="mx-auto max-w-4xl text-center">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <div className="inline-flex items-center justify-center gap-2 text-[#B08C4A]">
            <Sparkles size={15} />
            <span className="text-[11px] font-semibold uppercase tracking-[0.25em]">
              Attire & Palette
            </span>
          </div>

          <h2 className="font-display mt-3 text-4xl font-light text-stone-900 sm:text-5xl">
            Dress Code
          </h2>

          <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-stone-600">
            We kindly invite you to dress in formal or semi-formal attire in soft neutral and warm earth tones.
          </p>
          <p className="mx-auto mt-1.5 max-w-xl text-xs leading-relaxed text-stone-500">
            မင်္ဂလာပွဲတက်ရောက်ရာတွင် အောက်ပါ အရောင်အသွေးလေးများဖြင့် ကြွရောက်ချီးမြှင့်ပေးပါရန် မေတ္တာရပ်ခံအပ်ပါသည်
          </p>
        </motion.div>

        {/* Color Palette Circles */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="mt-10 flex flex-wrap items-center justify-center gap-6 sm:gap-10"
        >
          {palette.map((color) => (
            <div key={color.name} className="flex flex-col items-center">
              <div
                className="h-14 w-14 rounded-full border border-stone-300/80 shadow-sm sm:h-16 sm:w-16"
                style={{ backgroundColor: color.hex }}
              />
              <span className="mt-2.5 text-[11px] font-medium tracking-wider text-stone-700">
                {color.name}
              </span>
            </div>
          ))}
        </motion.div>

        {/* Ladies & Gentlemen Cards */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="mx-auto mt-12 grid max-w-2xl grid-cols-1 gap-5 sm:grid-cols-2"
        >
          <div className="rounded-2xl border border-[#E3D9CD] bg-[#FCFAF6] p-6 text-center shadow-xs">
            <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#B08C4A]">
              For Ladies
            </p>
            <p className="mt-2.5 text-sm text-stone-700">
              Traditional Myanmar attire, elegant long dress, or formal wear
            </p>
          </div>

          <div className="rounded-2xl border border-[#E3D9CD] bg-[#FCFAF6] p-6 text-center shadow-xs">
            <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#B08C4A]">
              For Gentlemen
            </p>
            <p className="mt-2.5 text-sm text-stone-700">
              Traditional Myanmar attire, formal suit, or collared shirt & trousers
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}