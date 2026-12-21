"use client";

import { useEffect, useState } from "react";
import { Music } from "lucide-react";

const START_TIME_SECONDS = 14; // သီချင်းကို ၁၄ စက္ကန့်မှစပြီး play လုပ်မယ် (သီချင်း intro ကို skip လုပ်ဖို့)

export default function MusicPlayer() {
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    const audio = document.getElementById("bg-audio") as HTMLAudioElement | null;
    if (!audio) return;

    const handlePlay = () => setIsPlaying(true);
    const handlePause = () => setIsPlaying(false);

    const setStartTime = () => {
      if (audio.currentTime < START_TIME_SECONDS) {
        audio.currentTime = START_TIME_SECONDS;
      }
    };

    const handleEnded = () => {
      audio.currentTime = START_TIME_SECONDS;
      audio.play().catch((err) => console.log(err));
    };

    audio.addEventListener("play", handlePlay);
    audio.addEventListener("pause", handlePause);
    audio.addEventListener("loadedmetadata", setStartTime);
    audio.addEventListener("ended", handleEnded);

    return () => {
      audio.removeEventListener("play", handlePlay);
      audio.removeEventListener("pause", handlePause);
      audio.removeEventListener("loadedmetadata", setStartTime);
      audio.removeEventListener("ended", handleEnded);
    };
  }, []);

  const toggleMusic = () => {
    const audio = document.getElementById("bg-audio") as HTMLAudioElement | null;
    if (!audio) return;

    if (audio.paused) {
      if (audio.currentTime < START_TIME_SECONDS) {
        audio.currentTime = START_TIME_SECONDS;
      }
      audio.play().catch((err) => console.log(err));
    } else {
      audio.pause();
    }
  };

  return (
    <div className="fixed bottom-5 right-5 z-50 flex items-center gap-2.5 rounded-full border border-[#D6C7B2] bg-[#FAF7F2]/90 py-1.5 pl-4 pr-1.5 shadow-md backdrop-blur-md">
      <audio id="bg-audio" src="/music.mp3?v=new4" preload="auto" playsInline />

      <span className="text-[11px] font-medium tracking-[0.06em] text-[#5C4E41]">
        {isPlaying ? "Playing melody" : "Tap for music"}
      </span>

      <button
        type="button"
        onClick={toggleMusic}
        className="relative flex h-9 w-9 items-center justify-center rounded-full border border-[#C4A484] bg-[#8C7A6B] text-white shadow-sm transition hover:scale-105 hover:bg-[#736255] active:scale-95"
        aria-label="Toggle music"
      >
        {isPlaying ? (
          /* သီချင်းဖွင့်နေချိန် Equalizer လှိုင်းလေး ၃ ချောင်း ခုန်နေမည့်ပုံစံ */
          <div className="flex h-3.5 items-end gap-[2.5px]">
            <span className="w-[2.5px] animate-[bounce_0.8s_infinite] rounded-full bg-white h-2" />
            <span className="w-[2.5px] animate-[bounce_0.6s_infinite_0.2s] rounded-full bg-white h-3.5" />
            <span className="w-[2.5px] animate-[bounce_0.9s_infinite_0.4s] rounded-full bg-white h-2.5" />
          </div>
        ) : (
          /* သီချင်းပိတ်ထားချိန် Music Note icon */
          <Music size={15} strokeWidth={1.8} />
        )}
      </button>
    </div>
  );
}
