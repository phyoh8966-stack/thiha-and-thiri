"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Hero from "@/components/Hero";
import Venue from "@/components/Venue";
import DressCode from "@/components/DressCode";
import WeddingGift from "@/components/WeddingGift";
import Gallery from "@/components/Gallery";
import MusicPlayer from "@/components/MusicPlayer";
import InvitationCard from "@/components/InvitationCard";
import LoveNote from "@/components/LoveNote";
import RSVP from "@/components/RSVP";
import { Phone } from "lucide-react";

const revealVariants = {
  hidden: { opacity: 0, y: 28 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: 0.15 + i * 0.1,
      duration: 0.85,
      ease: [0.22, 1, 0.36, 1],
    },
  }),
};

export default function WeddingPage() {
  const [isOpen, setIsOpen] = useState(false);
  const [showCurtain, setShowCurtain] = useState(false);

  const handleOpenInvitation = () => {
    setShowCurtain(true);
    setIsOpen(true);

    // တံခါးဖွင့် animation စတင်ပြီးမှ အောက်က content ဆီ ညင်သာစွာ ဆင်းမယ်
    setTimeout(() => {
      document.getElementById("main-content")?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }, 550);

    // animation ပြီးရင် curtain overlay ကို ဖယ်လိုက်မယ်
    setTimeout(() => {
      setShowCurtain(false);
    }, 1400);
  };

  return (
    <main className="relative min-h-screen overflow-x-clip bg-[#FAF7F2] text-stone-800 selection:bg-amber-100">
      {/* Open နှိပ်လိုက်ရင် ဘယ်/ညာ ပွင့်ထွက်သွားမယ့် Silk Curtain Animation */}
      <AnimatePresence>
        {showCurtain && (
          <div className="pointer-events-none fixed inset-0 z-50 flex">
            <motion.div
              initial={{ x: "0%" }}
              animate={{ x: "-100%" }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1.05, ease: [0.77, 0, 0.175, 1] }}
              className="h-full w-1/2 border-r border-[#D4AF37]/60 bg-gradient-to-l from-[#6B1515] to-[#3B0A0A] shadow-2xl"
            />
            <motion.div
              initial={{ x: "0%" }}
              animate={{ x: "100%" }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1.05, ease: [0.77, 0, 0.175, 1] }}
              className="h-full w-1/2 border-l border-[#D4AF37]/60 bg-gradient-to-r from-[#6B1515] to-[#3B0A0A] shadow-2xl"
            />
          </div>
        )}
      </AnimatePresence>

      <Hero onOpenInvitation={handleOpenInvitation} isOpen={isOpen} />

      <AnimatePresence>
        {isOpen && (
          <motion.div
            id="main-content"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
          >
            <motion.div custom={0} initial="hidden" animate="visible" variants={revealVariants}>
              <InvitationCard />
            </motion.div>

            <motion.div custom={1} initial="hidden" animate="visible" variants={revealVariants}>
              <Venue />
            </motion.div>

            <motion.div custom={2} initial="hidden" animate="visible" variants={revealVariants}>
              <DressCode />
            </motion.div>

            <motion.div custom={3} initial="hidden" animate="visible" variants={revealVariants}>
              <WeddingGift />
            </motion.div>

            <motion.div custom={4} initial="hidden" animate="visible" variants={revealVariants}>
              <Gallery />
            </motion.div>

            <motion.div custom={5} initial="hidden" animate="visible" variants={revealVariants}>
              <RSVP />
            </motion.div>

            <motion.div custom={6} initial="hidden" animate="visible" variants={revealVariants}>
              <LoveNote />
            </motion.div>

            {/* အောက်ဆုံး Footer - Design By Surprise & Phone */}
            <footer className="mt-12 border-t border-stone-200/60 py-10 text-center">
              <p className="font-serif text-sm italic tracking-widest text-stone-500">
                Design By{" "}
                <span className="font-semibold not-italic text-stone-800">Surprise</span>
              </p>

              {/* Design By Surprise အောက်ရှိ ဖုန်းနံပါတ် */}
              <div className="mt-2.5">
                <a
                  href="tel:09970360380"
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-stone-500 transition-colors duration-200 hover:text-amber-800"
                >
                  <Phone className="h-3.5 w-3.5 text-amber-700/80" />
                  <span>09-970360380</span>
                </a>
              </div>

              <div className="mx-auto mt-4 h-0.5 w-6 rounded-full bg-amber-600/25" />
            </footer>
          </motion.div>
        )}
      </AnimatePresence>

      <MusicPlayer />
    </main>
  );
}
