"use client";

import { motion } from "framer-motion";
import { Gift } from "lucide-react";

export default function WeddingGift() {
  return (
    <section id="gift" className="bg-[#FAF7F2] px-5 py-20 sm:px-8">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.8 }}
        className="mx-auto max-w-4xl"
      >
        <div className="mb-10 text-center">
          <p className="text-[10px] font-medium uppercase tracking-[0.3em] text-[#9E8A78]">
            Wedding Gift
          </p>
          <h3 className="font-display mt-2 text-3xl font-light text-[#2E2722] sm:text-4xl">
            မင်္ဂလာလက်ဖွဲ့
          </h3>
          <div className="mx-auto mt-4 flex items-center justify-center gap-3 text-[#C4A484]">
            <span className="h-px w-10 bg-[#E5DACB]" />
            <span className="text-[10px]">✧</span>
            <span className="h-px w-10 bg-[#E5DACB]" />
          </div>
        </div>

        <div className="flex justify-center">
          <div className="flex w-full max-w-sm flex-col items-center justify-between rounded-2xl border border-[#E5DACB] bg-white p-8 text-center shadow-[0_12px_40px_rgba(140,122,107,0.08)]">
            <div className="w-full">
              <div className="mb-2 flex items-center justify-center gap-2 text-[#8C7A6B]">
                <Gift size={15} strokeWidth={1.7} />
                <span className="text-[11px] font-semibold uppercase tracking-[0.2em]">
                  KBZPay
                </span>
              </div>
              <h4 className="text-lg font-semibold text-[#2E2722]">
                မင်္ဂလာလက်ဖွဲ့
              </h4>
              <p className="mt-1 text-xs tracking-wide text-[#7A6B5D]">
                Kyaw Thiha &amp; Thiri Mon
              </p>
            </div>

            {/* တကယ့် QR ပုံ ထည့်ရန် နေရာ */}
            <div className="my-6 flex w-full max-w-[240px] items-center justify-center overflow-hidden rounded-xl border border-[#E5DACB] bg-[#FAF7F2] p-3">
              <img
                src="/kpay-qr.jpg"
                alt="Wedding Gift QR Code"
                className="aspect-square w-full rounded-lg object-contain"
              />
            </div>

            <span className="rounded-full border border-[#E5DACB] bg-[#FAF7F2] px-5 py-2 text-xs font-medium text-[#5C5046]">
              မင်္ဂလာလက်ဖွဲ့ မေတ္တာလက်ဆောင် ပေးပို့ရန်
            </span>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
