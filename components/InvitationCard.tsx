"use client";

import { Calendar, Clock, MapPin } from "lucide-react";

export default function InvitationCard() {
  return (
    <section className="flex items-center justify-center bg-[#FAF7F2] px-4 py-16">
      {/* Korean Minimalist Card */}
      <div className="relative w-full max-w-lg rounded-xl border border-[#E5DACB] bg-white p-8 text-center text-[#3D352E] shadow-[0_12px_40px_rgba(140,122,107,0.08)] sm:p-12">
        <p className="text-[10px] font-medium uppercase tracking-[0.3em] text-[#9E8A78]">
          Wedding Invitation
        </p>

        {/* Header Title */}
        <h2 className="mt-2 text-2xl font-semibold tracking-wide text-[#2E2722] sm:text-3xl">
          မင်္ဂလာဧည့်ခံပွဲ ဖိတ်ကြားလွှာ
        </h2>

        {/* Soft Minimal Divider */}
        <div className="my-5 flex items-center justify-center gap-3 text-[#C4A484]">
          <span className="h-[1px] w-10 bg-[#E5DACB]" />
          <span className="text-[10px]">✧</span>
          <span className="h-[1px] w-10 bg-[#E5DACB]" />
        </div>

        {/* Groom & Parents Section */}
        <div className="mb-5 space-y-1 text-sm leading-relaxed sm:text-base">
          <p className="text-[#6E6054]">ဦးကျော်လင်း + ဒေါ်မြစိန် တို့၏သား</p>
          <h3 className="py-1.5 text-2xl font-bold tracking-wider text-[#2E2722]">
            မောင်ကျော်သီဟ
          </h3>
        </div>

        <p className="my-1 text-xs font-medium tracking-widest text-[#9E8A78]">နှင့်</p>

        {/* Bride & Parents Section */}
        <div className="mb-6 space-y-1 text-sm leading-relaxed sm:text-base">
          <p className="text-[#6E6054]">ဦးအေးကို + ဒေါ်ခင်ဝင်းမြင့် တို့၏သမီး</p>
          <h3 className="py-1.5 text-2xl font-bold tracking-wider text-[#2E2722]">
            မသီရိမွန်
          </h3>
        </div>

        {/* Invitation Text */}
        <p className="mx-auto my-5 max-w-sm text-xs leading-relaxed text-[#5C5046] sm:text-sm">
          တို့၏ &quot;မင်္ဂလာဧည့်ခံပွဲ&quot; သို့ ကြွရောက်ချီးမြှင့်ပေးပါရန် နှစ်ဖက်မိဘများနှင့် မင်္ဂလာမောင်နှံတို့မှ ခင်မင်လေးစားစွာဖြင့် ဖိတ်ကြားအပ်ပါသည်။
        </p>

        <div className="my-6 h-[1px] w-full bg-[#F0E8DD]" />

        {/* Date, Time & Venue */}
        <div className="space-y-4 text-[#3D352E]">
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
        </div>
      </div>
    </section>
  );
}
