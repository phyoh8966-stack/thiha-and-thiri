"use client";

import { motion } from "framer-motion";
import { Gift } from "lucide-react";

export default function WeddingGift() {
  return (
    <section id="gift" className="bg-[#F1EAE3] px-5 py-20 sm:px-8">
      <motion.div
        initial={{ opacity: 0, y: 25 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="mx-auto max-w-4xl"
      >
        <div className="mb-10 text-center">
          <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#B08C4A]">
            Wedding Gift
          </p>
          <h3 className="font-display mt-1 text-2xl font-normal text-stone-800 sm:text-3xl">
            မင်္ဂလာလက်ဖွဲ့
          </h3>
          <div className="mx-auto mt-3 h-[1px] w-12 bg-[#B08C4A]/60" />
        </div>

        <div className="flex justify-center">
          {/* KPay Card (Decorative Sample QR) */}
          <div className="flex w-full max-w-sm flex-col items-center justify-between rounded-2xl border border-[#E3D9CD] bg-[#FCFAF6] p-7 text-center shadow-md transition-all hover:shadow-lg">
            <div className="w-full">
              <div className="mb-2 flex items-center justify-center gap-2 text-[#005BAC]">
                <Gift size={16} />
                <span className="text-[11px] font-bold uppercase tracking-[0.18em]">
                  KBZPay
                </span>
              </div>
              <h4 className="text-lg font-semibold text-stone-800">
                မင်္ဂလာလက်ဖွဲ့
              </h4>
              <p className="mt-1 text-xs text-stone-500">
                GROOM &amp; BRIDE (KBZPay)
              </p>
            </div>

            <div className="my-6 flex min-h-[260px] w-full max-w-[240px] items-center justify-center rounded-xl border border-stone-200 bg-white p-4 shadow-sm">
              <div className="relative flex h-44 w-44 select-none items-center justify-center">
                <svg
                  viewBox="0 0 120 120"
                  className="h-full w-full text-[#005BAC]/85"
                  fill="currentColor"
                >
                  <path d="M10 10h30v30H10V10zm6 6v18h18V16H16zm6 6h6v6h-6v-6z" />
                  <path d="M80 10h30v30H80V10zm6 6v18h18V16H86zm6 6h6v6h-6v-6z" />
                  <path d="M10 80h30v30H10V80zm6 6v18h18V86H16zm6 6h6v6h-6v-6z" />
                  <rect x="48" y="12" width="12" height="6" />
                  <rect x="66" y="18" width="6" height="12" />
                  <rect x="48" y="24" width="6" height="12" />
                  <rect x="60" y="36" width="12" height="6" />
                  <rect x="12" y="48" width="6" height="12" />
                  <rect x="24" y="48" width="12" height="6" />
                  <rect x="18" y="66" width="12" height="6" />
                  <rect x="84" y="48" width="12" height="6" />
                  <rect x="96" y="60" width="12" height="6" />
                  <rect x="84" y="66" width="6" height="12" />
                  <rect x="48" y="84" width="12" height="6" />
                  <rect x="66" y="84" width="6" height="12" />
                  <rect x="54" y="96" width="12" height="6" />
                  <rect x="84" y="84" width="6" height="12" />
                  <rect x="96" y="84" width="12" height="6" />
                  <rect x="90" y="102" width="18" height="6" />
                </svg>
                <span className="absolute rounded-md border border-[#005BAC]/30 bg-blue-50 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.18em] text-[#005BAC] shadow-xs">
                  SAMPLE QR
                </span>
              </div>
            </div>

            <span className="rounded-full bg-blue-50 px-4 py-2 text-xs font-medium text-[#005BAC]">
              မင်္ဂလာလက်ဖွဲ့ မေတ္တာလက်ဆောင် ပေးပို့ရန်
            </span>
          </div>
        </div>
      </motion.div>
    </section>
  );
}