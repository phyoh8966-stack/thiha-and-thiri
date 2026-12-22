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
        className="relative mx-auto max-w-xl rounded-2xl border border-[#E5DACB] bg-white/90 p-10 shadow-[0_12px_40px_rgba(140,122,107,0.08)] backdrop-blur-sm sm:p-14"
      >
        {/* Inner decorative frame */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-3 rounded-xl border border-[#E5DACB]/60"
        />

        {/* Top icon */}
        <div className="relative mx-auto mb-5 flex h-11 w-11 items-center justify-center rounded-full border border-[#E5DACB] bg-[#FAF7F2]">
          <Heart className="h-4 w-4 fill-[#C4A484]/70 text-[#8C7A6B]" />
        </div>

        <p className="relative mb-2 text-[11px] font-medium tracking-[0.2em] text-[#9E8A78]">
          ကျေးဇူးတင်စကား
        </p>

        <h3 className="relative text-2xl font-semibold tracking-wide text-[#2E2722] sm:text-3xl">
          မေတ္တာနှင့် ကျေးဇူးတင်လွှာ
        </h3>

        {/* Minimalist divider */}
        <div className="relative mx-auto my-6 flex items-center justify-center gap-3 text-[#C4A484]">
          <span className="h-px w-10 bg-gradient-to-r from-transparent to-[#E5DACB]" />
          <span className="text-[10px]">✧</span>
          <span className="h-px w-10 bg-gradient-to-l from-transparent to-[#E5DACB]" />
        </div>

        <p className="relative mx-auto max-w-md text-sm font-normal leading-7 text-[#5C5046] sm:text-base sm:leading-8">
          ကျွန်ုပ်တို့၏ ဘဝခရီးစဉ်တစ်လျှောက်တွင် အတူတကွ ပါဝင်အားပေးခဲ့ကြသော
          ချစ်ခင်ရသူအားလုံးကို ကျေးဇူးအထူးတင်ရှိပါသည်။ ဤဘဝသစ်၏
          အစပျိုးချိန်တွင် မိတ်ဆွေတို့၏ မေတ္တာ၊ ဆုတောင်းပေးမှုနှင့်
          နွေးထွေးစွာ ကြွရောက်ချီးမြှင့်ပေးခြင်းသည် ကျွန်ုပ်တို့အတွက်
          တန်ဖိုးမဖြတ်နိုင်သော အမှတ်တရ ဖြစ်ပါသည်။
        </p>

        <div className="relative mt-8">
          <p className="text-xs font-medium tracking-wide text-[#9E8A78]">
            နွေးထွေးသော မေတ္တာဖြင့်
          </p>
          <p className="mt-2 text-lg font-semibold tracking-wide text-[#8C7A6B] sm:text-xl">
            ကျော်သီဟ &amp; သီရိမွန်
          </p>
        </div>
      </motion.div>
    </section>
  );
}
