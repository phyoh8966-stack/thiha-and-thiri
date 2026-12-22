"use client";

import { motion } from "framer-motion";
import { Calendar, Clock, MapPin } from "lucide-react";

// မြန်မာစာလုံးပေါင်း မပျက်စေဘဲ တစ်လုံးချင်း (grapheme) ခွဲထုတ်ရန် helper
function splitGraphemes(text: string): string[] {
  if (typeof Intl !== "undefined" && "Segmenter" in Intl) {
    const segmenter = new Intl.Segmenter("my", { granularity: "grapheme" });
    return Array.from(segmenter.segment(text), (s) => s.segment);
  }
  return Array.from(text);
}

interface TypeTextProps {
  text: string;
  className?: string;
  delay?: number;
  speed?: number;
}

function TypeText({
  text,
  className = "",
  delay = 0,
  speed = 0.045,
}: TypeTextProps) {
  const chars = splitGraphemes(text);

  return (
    <motion.span
      className={`inline-block ${className}`}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.4 }}
      variants={{
        hidden: {},
        visible: {
          transition: {
            delayChildren: delay,
            staggerChildren: speed,
          },
        },
      }}
    >
      {chars.map((char, index) => (
        <motion.span
          key={index}
          variants={{
            hidden: { opacity: 0, y: 4 },
            visible: {
              opacity: 1,
              y: 0,
              transition: { duration: 0.25, ease: "easeOut" },
            },
          }}
        >
          {char === " " ? "\u00A0" : char}
        </motion.span>
      ))}
    </motion.span>
  );
}

export default function InvitationCard() {
  return (
    <section className="flex items-center justify-center bg-[#FAF7F2] px-4 py-16">
      {/* Korean Minimalist Card */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.8 }}
        className="relative w-full max-w-lg rounded-xl border border-[#E5DACB] bg-white p-8 text-center text-[#3D352E] shadow-[0_12px_40px_rgba(140,122,107,0.08)] sm:p-12"
      >
        <p className="text-[10px] font-medium uppercase tracking-[0.3em] text-[#9E8A78]">
          <TypeText text="Wedding Invitation" delay={0.1} speed={0.04} />
        </p>

        {/* Header Title */}
        <h2 className="mt-2 text-2xl font-semibold tracking-wide text-[#2E2722] sm:text-3xl">
          <TypeText
            text="မင်္ဂလာဧည့်ခံပွဲ ဖိတ်ကြားလွှာ"
            delay={0.45}
            speed={0.05}
          />
        </h2>

        {/* Soft Minimal Divider */}
        <motion.div
          initial={{ opacity: 0, scaleX: 0.5 }}
          whileInView={{ opacity: 1, scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 1.0 }}
          className="my-5 flex items-center justify-center gap-3 text-[#C4A484]"
        >
          <span className="h-[1px] w-10 bg-[#E5DACB]" />
          <span className="text-[10px]">✧</span>
          <span className="h-[1px] w-10 bg-[#E5DACB]" />
        </motion.div>

        {/* Groom & Parents Section */}
        <div className="mb-5 space-y-1 text-sm leading-relaxed sm:text-base">
          <p className="text-[#6E6054]">
            <TypeText
              text="ဦးကျော်လင်း + ဒေါ်မြစိန် တို့၏သား"
              delay={1.2}
              speed={0.035}
            />
          </p>
          <h3 className="py-1.5 text-2xl font-bold tracking-wider text-[#2E2722]">
            <TypeText text="မောင်ကျော်သီဟ" delay={1.9} speed={0.06} />
          </h3>
        </div>

        <p className="my-1 text-xs font-medium tracking-widest text-[#9E8A78]">
          <TypeText text="နှင့်" delay={2.35} speed={0.06} />
        </p>

        {/* Bride & Parents Section */}
        <div className="mb-6 space-y-1 text-sm leading-relaxed sm:text-base">
          <p className="text-[#6E6054]">
            <TypeText
              text="ဦးအေးကို + ဒေါ်ခင်ဝင်းမြင့် တို့၏သမီး"
              delay={2.55}
              speed={0.035}
            />
          </p>
          <h3 className="py-1.5 text-2xl font-bold tracking-wider text-[#2E2722]">
            <TypeText text="မသီရိမွန်" delay={3.25} speed={0.06} />
          </h3>
        </div>

        {/* Invitation Text */}
        <p className="mx-auto my-5 max-w-sm text-xs leading-relaxed text-[#5C5046] sm:text-sm">
          <TypeText
            text='တို့၏ "မင်္ဂလာဧည့်ခံပွဲ" သို့ ကြွရောက်ချီးမြှင့်ပေးပါရန် နှစ်ဖက်မိဘများနှင့် မင်္ဂလာမောင်နှံတို့မှ ခင်မင်လေးစားစွာဖြင့် ဖိတ်ကြားအပ်ပါသည်။'
            delay={3.7}
            speed={0.022}
          />
        </p>

        <motion.div
          initial={{ opacity: 0, scaleX: 0 }}
          whileInView={{ opacity: 1, scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 4.9 }}
          className="my-6 h-[1px] w-full bg-[#F0E8DD]"
        />

        {/* Date, Time & Venue */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 5.0 }}
          className="space-y-4 text-[#3D352E]"
        >
          <div className="flex items-center justify-center gap-2.5">
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#FAF7F2] text-[#8C7A6B]">
              <Calendar size={14} strokeWidth={1.8} />
            </span>
            <span className="text-sm font-semibold tracking-wider sm:text-base">
              08. FEBRUARY. 2027
            </span>
          </div>

          <div className="flex items-center justify-center gap-2.5">
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#FAF7F2] text-[#8C7A6B]">
              <Clock size={14} strokeWidth={1.8} />
            </span>
            <span className="text-sm text-[#5C5046]">
              10:00 AM – 2:00 PM (KST)
            </span>
          </div>

          <div className="pt-2">
            <div className="flex items-center justify-center gap-2">
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#FAF7F2] text-[#8C7A6B]">
                <MapPin size={14} strokeWidth={1.8} />
              </span>
              <p className="text-sm font-semibold text-[#2E2722] sm:text-base">
                충남 천안시 동남구 대흥로 227
              </p>
            </div>
            <p className="mt-1 text-xs text-[#7A6B5D]">
              227, Daeheung-ro, Dongnam-gu, Cheonan-si, Chungcheongnam-do, South Korea
            </p>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}
