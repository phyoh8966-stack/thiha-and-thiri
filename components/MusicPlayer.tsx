"use client";

import { useEffect, useState } from "react";

export default function MusicPlayer() {
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    const audio = document.getElementById("bg-audio") as HTMLAudioElement | null;
    if (!audio) return;

    const handlePlay = () => setIsPlaying(true);
    const handlePause = () => setIsPlaying(false);

    audio.addEventListener("play", handlePlay);
    audio.addEventListener("pause", handlePause);

    return () => {
      audio.removeEventListener("play", handlePlay);
      audio.removeEventListener("pause", handlePause);
    };
  }, []);

  const toggleMusic = () => {
    const audio = document.getElementById("bg-audio") as HTMLAudioElement | null;
    if (!audio) return;

    if (audio.paused) {
      audio.play().catch((err) => console.log(err));
    } else {
      audio.pause();
    }
  };

  return (
    <div className="fixed bottom-5 right-5 z-50 flex items-center gap-2.5 rounded-full border border-[#D4AF37]/60 bg-[#2B0C0C]/85 py-1.5 pl-4 pr-1.5 shadow-[0_8px_24px_rgba(0,0,0,0.35)] backdrop-blur-md">
      {/* တစ်ခုတည်းသော audio element */}
      <audio id="bg-audio" src="/music.mp3?v=new3" loop preload="auto" playsInline />

      <span className="text-[11px] font-medium tracking-[0.06em] text-[#F5EFEB]">
        {isPlaying ? "Playing melody" : "Tap for music"}
      </span>

      <button
        type="button"
        onClick={toggleMusic}
        className={`relative flex h-10 w-10 items-center justify-center rounded-full border border-[#D4AF37] bg-gradient-to-br from-[#9B1C1C] to-[#5E0E0E] text-[#F6E2A1] shadow-md transition hover:scale-105 active:scale-95 ${
          isPlaying ? "animate-[spin_6s_linear_infinite]" : ""
        }`}
        aria-label="Toggle music"
      >
        <span className="font-serif text-base leading-none select-none">囍</span>
      </button>
    </div>
  );
}
