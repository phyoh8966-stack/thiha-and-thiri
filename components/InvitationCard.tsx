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
      {/* Outer Frame */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.8 }}
        className="relative w-full max-w-lg rounded-sm border-[3px] border-[#8C7A6B] bg-white p-2.5 shadow-[0_12px_40px_rgba(140,122,107,0.12)] sm:p-3.5"
      >
        {/* Inner Thin Border Frame */}
        <div
          className="relative border border-[#C4A484]/75 px-6 py-10 text-center text-[#3D352E] sm:px-10 sm:py-12"
          style={{ fontFamily: "var(--font-padauk), 'Padauk', 'Myanmar Text', serif" }}
        >
          {/* Groom & Parents Section */}
          <div className="mb-4 space-y-1 text-sm leading-relaxed sm:text-base">
            <p className="text-[#5C5046]">
              <TypeText
                text="ဦးကျော်လင်း + ဒေါ်မြစိန် တို့၏သား"
                delay={0.2}
                speed={0.035}
              />
            </p>
            <h3 className="py-1.5 text-2xl font-bold tracking-wider text-[#2E2722] sm:text-3xl">
              <TypeText text="မောင်ကျော်သီဟ" delay={0.9} speed={0.06} />
            </h3>
          </div>

          <p className="my-2 text-xs font-medium tracking-widest text-[#8C7A6B]">
            <TypeText text="နှင့်" delay={1.35} speed={0.06} />
          </p>

          {/* Bride & Parents Section */}
          <div className="mb-6 space-y-1 text-sm leading-relaxed sm:text-base">
            <p className="text-[#5C5046]">
              <TypeText
                text="ဦးအေးကို + ဒေါ်ခင်ဝင်းမြင့် တို့၏သမီး"
                delay={1.55}
                speed={0.035}
              />
            </p>
            <h3 className="py-1.5 text-2xl font-bold tracking-wider text-[#2E2722] sm:text-3xl">
              <TypeText text="မသီရိမွန်" delay={2.25} speed={0.06} />
            </h3>
          </div>

          {/* Invitation Text */}
          <p className="mx-auto my-5 max-w-sm text-xs leading-relaxed text-[#4A3F35] sm:text-sm">
            <TypeText
              text='တို့၏ "မင်္ဂလာဧည့်ခံပွဲ" သို့ ကြွရောက်ချီးမြှင့်ပေးပါရန် နှစ်ဖက်မိဘများနှင့် မင်္ဂလာမောင်နှံတို့မှ ခင်မင်လေးစားစွာဖြင့် ဖိတ်ကြားအပ်ပါသည်။'
              delay={2.7}
              speed={0.022}
            />
          </p>

          <motion.div
            initial={{ opacity: 0, scaleX: 0 }}
            whileInView={{ opacity: 1, scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 3.9 }}
            className="mx-auto my-6 h-[1px] w-4/5 bg-[#E5DACB]"
          />

          {/* Date, Time & Venue */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 4.0 }}
            className="space-y-3.5 text-[#3D352E]"
          >
            <div className="flex items-center justify-center gap-2">
              <Calendar size={15} strokeWidth={1.8} className="text-[#8C7A6B]" />
              <span className="text-sm font-bold tracking-wider sm:text-base">
                08. FEBRUARY. 2027
              </span>
            </div>

            <div className="flex items-center justify-center gap-2">
              <Clock size={15} strokeWidth={1.8} className="text-[#8C7A6B]" />
              <span className="text-xs font-medium text-[#5C5046] sm:text-sm">
                10:00 AM – 2:00 PM (KST)
              </span>
            </div>

            <div className="pt-2">
              <div className="flex items-center justify-center gap-1.5">
                <MapPin size={15} strokeWidth={1.8} className="shrink-0 text-[#8C7A6B]" />
                <p className="text-sm font-bold text-[#2E2722] sm:text-base">
                  충남 천안시 동남구 대흥로 227
                </p>
              </div>
              <p className="mt-1 text-xs text-[#7A6B5D]">
                227, Daeheung-ro, Dongnam-gu, Cheonan-si, Chungcheongnam-do, South Korea
              </p>
              <p className="mt-1.5 text-sm font-bold tracking-wide text-[#8C7A6B] sm:text-base">
                Lucky Seven Myanmar Restaurant
              </p>
            </div>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
