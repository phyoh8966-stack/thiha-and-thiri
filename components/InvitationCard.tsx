"use client";

import { useEffect, useState } from "react";

function getFormattedFutureDate(daysToAdd = 100): string {
  const target = new Date();
  target.setDate(target.getDate() + daysToAdd);
  const day = String(target.getDate()).padStart(2, "0");
  const month = target
    .toLocaleDateString("en-US", { month: "long" })
    .toUpperCase();
  const year = target.getFullYear();
  return `${day}. ${month}. ${year}`;
}

export default function InvitationCard() {
  const [weddingDate, setWeddingDate] = useState("13. MARCH. 2027");

  useEffect(() => {
    setWeddingDate(getFormattedFutureDate(100));
  }, []);

  return (
    <section className="flex justify-center items-center py-12 px-4 bg-[#fdfbf7]">
      {/* Vintage Frame Card Box */}
      <div className="relative max-w-lg w-full bg-[#fcfaf6] border-[6px] border-double border-[#2c2c2c] p-6 sm:p-10 text-center text-neutral-800 shadow-2xl rounded-sm">
        {/* Header Title */}
        <h2 className="text-2xl sm:text-3xl font-bold tracking-wide text-neutral-900 mb-2">
          မင်္ဂလာဧည့်ခံပွဲ ဖိတ်ကြားလွှာ
        </h2>

        {/* Vintage Divider Ornament */}
        <div className="flex justify-center items-center my-3 text-neutral-500">
          <span className="h-[1px] w-12 bg-neutral-400"></span>
          <span className="mx-3 text-sm">❦</span>
          <span className="h-[1px] w-12 bg-neutral-400"></span>
        </div>

        {/* Groom & Parents Section (Sample Names) */}
        <div className="text-sm sm:text-base leading-relaxed space-y-1 mb-5">
          <p className="font-semibold text-neutral-900">
            (ဦးဘစိန်) + (ဒေါ်မြခင်) တို့၏မြေး
          </p>
          <p className="text-xs sm:text-sm text-neutral-600">
            ရန်ကုန်မြို့နေ
          </p>
          <p>ဦးကျော်ဇော + ဒေါ်ခင်သီတာ တို့၏သား</p>
          <h3 className="text-2xl font-bold py-2 text-neutral-900 tracking-wider">
            မောင်မင်းခန့်သူ
          </h3>
          <p className="text-xs sm:text-sm text-neutral-600 font-medium">
            B.E. (Civil)
          </p>
        </div>

        <p className="font-bold text-sm my-1 text-neutral-700">နှင့်</p>

        {/* Bride & Parents Section (Sample Names) */}
        <div className="text-sm sm:text-base leading-relaxed space-y-1 mb-5">
          <p className="font-semibold text-neutral-900">
            (ဦးတင်မောင်) + (ဒေါ်အေးကြည်) တို့၏မြေး
          </p>
          <p className="text-xs sm:text-sm text-neutral-600">
            ရန်ကုန်မြို့နေ
          </p>
          <p>ဦးသန်းထွန်း + ဒေါ်မေသူဇာ တို့၏သမီး</p>
          <h3 className="text-2xl font-bold py-2 text-neutral-900 tracking-wider">
            မဆုမြတ်နိုး
          </h3>
          <p className="text-xs sm:text-sm text-neutral-600 font-medium">
            B.Com. (Hons)
          </p>
        </div>

        {/* Invitation Text */}
        <p className="text-xs sm:text-sm text-neutral-700 my-4 leading-relaxed font-medium">
          တို့၏ "မင်္ဂလာဧည့်ခံပွဲ" သို့ ကြွရောက်ချီးမြှင့်ပေးပါရန် နှစ်ဖက်မိဘများနှင့် မင်္ဂလာမောင်နှံတို့မှ ခင်မင်လေးစားစွာဖြင့် ဖိတ်ကြားအပ်ပါသည်။
        </p>

        {/* Ornament Line */}
        <div className="flex justify-center items-center my-4 text-neutral-500">
          <span className="h-[1px] w-16 bg-neutral-400"></span>
          <span className="mx-2 text-xs">◆</span>
          <span className="h-[1px] w-16 bg-neutral-400"></span>
        </div>

        {/* Date, Time & Venue */}
        <div className="space-y-3 text-neutral-800">
          <div className="flex items-center justify-center gap-2">
            <span className="text-lg">📅</span>
            <span className="font-bold tracking-wider text-base sm:text-lg">
              {weddingDate}
            </span>
          </div>
          <div className="flex items-center justify-center gap-2">
            <span className="text-lg">🕒</span>
            <span className="font-semibold text-sm sm:text-base text-neutral-700">
              2:00 PM - 4:00 PM
            </span>
          </div>
          <div className="pt-2">
            <div className="flex items-center justify-center gap-1">
              <span className="text-lg">📍</span>
              <p className="font-bold text-sm sm:text-base text-neutral-900">
                INYA LAKE HOTEL (Mingalar Ballrooms)
              </p>
            </div>
            <p className="text-xs text-neutral-600 mt-0.5">
              No.37, Kabar Aye Pagoda Road, Yangon
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}