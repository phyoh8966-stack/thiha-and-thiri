"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Check, Copy, Landmark } from "lucide-react";

const accounts = [
  {
    id: "groom",
    role: "သတို့သား",
    name: "KYAW THIHA",
    bank: "Hana Bank",
    number: "600-910640-02607",
  },
  {
    id: "bride",
    role: "သတို့သမီး",
    name: "THIRI MON",
    bank: "Hana Bank",
    number: "923-910245-04707",
  },
];

export default function WeddingGift() {
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleCopy = async (id: string, number: string) => {
    try {
      await navigator.clipboard.writeText(number);
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 2000);
    } catch (err) {
      console.error("Failed to copy:", err);
    }
  };

  return (
    <section id="gift" className="bg-[#FAF7F2] px-5 py-20 sm:px-8 sm:py-24">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.8 }}
        className="mx-auto max-w-2xl"
      >
        {/* Section Header */}
        <div className="mb-10 text-center">
          <p className="text-[11px] font-medium tracking-[0.2em] text-[#9E8A78]">
            မင်္ဂလာလက်ဖွဲ့
          </p>
          <h3 className="mt-2 text-3xl font-semibold text-[#2E2722] sm:text-4xl">
            မင်္ဂလာလက်ဆောင် ပေးပို့ရန်
          </h3>
          <div className="mx-auto mt-4 flex items-center justify-center gap-3 text-[#C4A484]">
            <span className="h-px w-10 bg-[#E5DACB]" />
            <span className="text-[10px]">✧</span>
            <span className="h-px w-10 bg-[#E5DACB]" />
          </div>
          <p className="mx-auto mt-4 max-w-md text-xs leading-relaxed text-[#7A6B5D] sm:text-sm">
            ကြွရောက်ချီးမြှင့်ပေးခြင်းသည်ပင် ကျွန်ုပ်တို့အတွက် အကောင်းဆုံး
            မင်္ဂလာလက်ဆောင် ဖြစ်ပါသည်။ အဝေးမှ မေတ္တာလက်ဆောင် ပေးပို့လိုသူများအတွက်
            အောက်ပါဘဏ်အကောင့်များမှတစ်ဆင့် ပေးပို့နိုင်ပါသည်။
          </p>
        </div>

        {/* Account Cards */}
        <div className="grid gap-4 sm:grid-cols-2 sm:gap-5">
          {accounts.map((acc) => {
            const isCopied = copiedId === acc.id;
            return (
              <div
                key={acc.id}
                className="flex flex-col justify-between rounded-2xl border border-[#E5DACB] bg-white p-6 shadow-[0_10px_30px_rgba(140,122,107,0.06)] transition hover:shadow-[0_12px_36px_rgba(140,122,107,0.12)] sm:p-7"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold tracking-wide text-[#9E8A78]">
                      {acc.role}
                    </span>
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F4F8F7] px-2.5 py-1 text-[10px] font-medium text-[#008485]">
                      <Landmark size={11} />
                      {acc.bank}
                    </span>
                  </div>

                  <h4 className="mt-4 text-lg font-semibold tracking-wide text-[#2E2722]">
                    {acc.name}
                  </h4>

                  <p className="mt-1 font-mono text-sm tracking-wider text-[#5C5046]">
                    {acc.number}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => handleCopy(acc.id, acc.number)}
                  className={`mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full border px-4 py-2.5 text-xs font-medium tracking-wide transition active:scale-[0.98] ${
                    isCopied
                      ? "border-[#008485]/30 bg-[#008485] text-white"
                      : "border-[#E5DACB] bg-[#FAF7F2] text-[#5C5046] hover:border-[#8C7A6B] hover:bg-[#8C7A6B] hover:text-white"
                  }`}
                >
                  {isCopied ? (
                    <>
                      <Check size={14} strokeWidth={2} />
                      <span>ကူးယူပြီးပါပြီ</span>
                    </>
                  ) : (
                    <>
                      <Copy size={14} strokeWidth={1.8} />
                      <span>အကောင့်နံပါတ် ကူးယူရန်</span>
                    </>
                  )}
                </button>
              </div>
            );
          })}
        </div>
      </motion.div>
    </section>
  );
}
