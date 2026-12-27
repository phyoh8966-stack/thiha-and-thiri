"use client";

export default function InvitationCard() {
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

        {/* Groom & Parents Section */}
        <div className="text-sm sm:text-base leading-relaxed space-y-1 mb-5">
          <p className="text-xs sm:text-sm text-neutral-600">
            မန္တလေးတိုင်းဒေသကြီး၊ ညောင်ဦးခရိုင်၊ ကျောက်ပန်းတောင်းမြို့နေ
          </p>
          <p>ဦးကျော်လင်း + ဒေါ်မြစိန် တို့၏သား</p>
          <h3 className="text-2xl font-bold py-2 text-neutral-900 tracking-wider">
            မောင်ကျော်သီဟ
          </h3>
        </div>

        <p className="font-bold text-sm my-1 text-neutral-700">နှင့်</p>

        {/* Bride & Parents Section */}
        <div className="text-sm sm:text-base leading-relaxed space-y-1 mb-5">
          <p className="text-xs sm:text-sm text-neutral-600">
            မန္တလေးတိုင်းဒေသကြီး၊ ညောင်ဦးခရိုင်၊ ကျောက်ပန်းတောင်းမြို့၊
            အမှတ်(၅)ရပ်ကွက်နေ
          </p>
          <p>ဦးအေးကို + ဒေါ်ခင်ဝင်းမြင့် (ထင်ပေါ်-ကဖီး) တို့၏သမီး</p>
          <h3 className="text-2xl font-bold py-2 text-neutral-900 tracking-wider">
            မသီရိမွန်
          </h3>
          <p className="text-xs sm:text-sm text-neutral-600 font-medium">
            (B.A, English)
          </p>
        </div>

        {/* Invitation Text */}
        <p className="text-xs sm:text-sm text-neutral-700 my-4 leading-relaxed font-medium">
          တို့၏ &quot;မင်္ဂလာဧည့်ခံပွဲ&quot; သို့ ကြွရောက်ချီးမြှင့်ပေးပါရန်
          နှစ်ဖက်မိဘများနှင့် မင်္ဂလာမောင်နှံတို့မှ ခင်မင်လေးစားစွာဖြင့်
          ဖိတ်ကြားအပ်ပါသည်။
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
              08. FEBRUARY. 2027
            </span>
          </div>
          <div className="flex items-center justify-center gap-2">
            <span className="text-lg">🕒</span>
            <span className="font-semibold text-sm sm:text-base text-neutral-700">
              10:00 AM - 2:00 PM (KST)
            </span>
          </div>
          <div className="pt-2">
            <div className="flex items-center justify-center gap-1">
              <span className="text-lg">📍</span>
              <p className="font-bold text-sm sm:text-base text-neutral-900">
                충남 천안시 동남구 대흥로 227, 2층
              </p>
            </div>
            <p className="text-xs text-neutral-600 mt-0.5">
              227, Daeheung-ro, Dongnam-gu, Cheonan-si, Chungcheongnam-do, South
              Korea
            </p>
            <p className="font-bold text-sm sm:text-base text-neutral-900 mt-1">
              Lucky Seven Myanmar Restaurant
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
