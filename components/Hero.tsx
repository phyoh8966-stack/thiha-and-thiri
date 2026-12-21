"use client";

import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowDown, MapPin } from "lucide-react";
import confetti from "canvas-confetti";
import CountdownTimer from "@/components/CountdownTimer";

// Feb 8, 2027 10:00 AM KST (South Korea time)
const weddingDate = "2027-02-08T10:00:00+09:00";
const START_TIME_SECONDS = 14;

interface HeroProps {
  onOpenInvitation?: () => void;
  isOpen?: boolean;
}

export default function Hero({ onOpenInvitation, isOpen }: HeroProps) {
  const [isOpening, setIsOpening] = useState(false);

  const petals = useMemo(
    () =>
      Array.from({ length: 16 }, (_, index) => ({
        left: `${(index * 37 + 8) % 100}%`,
        delay: `${(index % 8) * -1.7}s`,
        duration: `${12 + (index % 5) * 2}s`,
      })),
    []
  );

  function celebrate() {
    setIsOpening(true);

    confetti({
      particleCount: 90,
      spread: 75,
      origin: { y: 0.72 },
      colors: ["#C4A484", "#E5DACB", "#FAF7F2", "#FFFFFF"],
    });

    const audio = document.getElementById("bg-audio") as HTMLAudioElement | null;
    if (audio) {
      if (audio.currentTime < START_TIME_SECONDS) {
        audio.currentTime = START_TIME_SECONDS;
      }
      audio.play().catch((err) => console.log("Play error:", err));
    }

    if (onOpenInvitation) {
      onOpenInvitation();
    }

    // Content animation စတင်ဖို့ 450ms စောင့်ပြီးမှ ညင်သာစွာ scroll ဆင်းမယ်
    setTimeout(() => {
      document.getElementById("main-content")?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }, 450);
  }

  return (
    <section className="relative flex min-h-[100svh] flex-col overflow-hidden bg-[#2E2722] text-center text-white">
      <div
        className="absolute inset-0 bg-cover bg-center opacity-55 transition-transform duration-1000 ease-out"
        style={{
          backgroundImage:
            "linear-gradient(180deg,rgba(46,39,34,.18),rgba(46,39,34,.78)),url('/hero-bg.jpg')",
          transform: isOpen || isOpening ? "scale(1.04)" : "scale(1)",
        }}
      />
      {petals.map((petal, index) => (
        <span
          key={index}
          aria-hidden="true"
          className="petal"
          style={{
            left: petal.left,
            animationDelay: petal.delay,
            animationDuration: petal.duration,
          }}
        />
      ))}
      <div className="relative z-10 flex flex-1 flex-col items-center justify-center px-5 pb-12 pt-16">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9 }}
          className="section-kicker text-[10px] tracking-[0.28em] text-[#E5DACB] sm:text-xs"
        >
          WE ARE GETTING MARRIED
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.15 }}
          className="font-display mt-5 text-[3rem] font-light leading-[0.9] tracking-[-0.04em] sm:mt-7 sm:text-7xl md:text-8xl"
        >
          Kyaw Thiha{" "}
          <span className="block py-3 text-[1.8rem] italic text-[#D6C7B2] sm:text-4xl">
            &amp;
          </span>{" "}
          Thiri Mon
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="mt-5 max-w-xs text-[10px] leading-5 tracking-[0.16em] text-white/85 sm:mt-7 sm:max-w-md sm:text-sm sm:leading-6"
        >
          WITH THE BLESSINGS OF OUR FAMILIES,
          <br />
          WE INVITE YOU TO CELEBRATE OUR SPECIAL DAY
        </motion.p>

        <div className="mt-6 flex items-center gap-2 text-sm text-white/85 sm:mt-9">
          <MapPin size={14} strokeWidth={1.6} className="text-[#D6C7B2]" />
          <span>Cheonan, South Korea</span>
        </div>

        <div className="my-5 h-px w-12 bg-[#D6C7B2]/60 sm:my-8" />

        <p className="mb-2 text-[10px] uppercase tracking-[0.26em] text-white/70 sm:mb-3">
          SAVE THE DATE
        </p>
        <p className="mb-4 text-xs tracking-[0.14em] text-[#E5DACB] sm:text-sm">
          February 8, 2027 &bull; 10:00 AM – 2:00 PM (KST)
        </p>

        <CountdownTimer date={weddingDate} />

        <AnimatePresence>
          {!isOpen && !isOpening && (
            <motion.button
              key="open-btn"
              onClick={celebrate}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: -6 }}
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              transition={{ duration: 0.35 }}
              className="mt-6 inline-flex items-center gap-3 rounded-full border border-[#D6C7B2]/80 bg-[#8C7A6B]/40 px-7 py-3 text-[10px] font-medium uppercase tracking-[0.18em] backdrop-blur-xs transition hover:border-[#FAF7F2] hover:bg-[#FAF7F2] hover:text-[#2E2722] sm:mt-10"
            >
              Open Invitation <ArrowDown size={14} />
            </motion.button>
          )}
        </AnimatePresence>
      </div>
      <span className="relative z-10 pb-5 text-[9px] tracking-[0.25em] text-white/45">
        SCROLL TO EXPLORE
      </span>
    </section>
  );
}
