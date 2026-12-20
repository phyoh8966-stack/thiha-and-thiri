"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Check, Users, UserCheck, UserX } from "lucide-react";

export default function RSVP() {
  const [name, setName] = useState("");
  const [attending, setAttending] = useState<"yes" | "no">("yes");
  const [guests, setGuests] = useState("1");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    setSubmitted(true);
  };

  return (
    <section id="rsvp" className="py-16 px-5 sm:px-8">
      <div className="mx-auto max-w-lg">
        {/* Section Header */}
        <div className="mb-8 text-center">
          <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-amber-700">
            RSVP
          </p>
          <h2 className="mt-2 font-serif text-3xl italic text-stone-800 sm:text-4xl">
            ပွဲတက်ရောက်မှု အကြောင်းကြားရန်
          </h2>
          <p className="mt-2 text-xs text-stone-500 sm:text-sm">
            မင်္ဂလာအခမ်းအနားသို့ တက်ရောက်နိုင်ခြင်း ရှိ/မရှိ ကြိုတင်အကြောင်းကြားပေးပါရန်
          </p>
        </div>

        {/* Form Card */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="rounded-2xl border border-stone-200/80 bg-white/90 p-6 shadow-sm sm:p-8"
        >
          {submitted ? (
            <div className="py-6 text-center">
              <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200">
                <Check className="h-6 w-6" />
              </div>
              <h3 className="font-serif text-2xl text-stone-800">
                ကျေးဇူးတင်ပါသည်၊ {name}
              </h3>
              <p className="mt-2 text-sm text-stone-500">
                {attending === "yes"
                  ? `မင်္ဂလာပွဲသို့ လူဦးရေ (${guests}) ဦး တက်ရောက်မည်ဟု မှတ်သားပြီးပါပြီ။`
                  : "မင်္ဂလာပွဲသို့ မတက်ရောက်နိုင်ကြောင်း အကြောင်းကြားပေးသည့်အတွက် ကျေးဇူးတင်ပါသည်။"}
              </p>
              <button
                type="button"
                onClick={() => {
                  setSubmitted(false);
                  setName("");
                  setGuests("1");
                  setAttending("yes");
                }}
                className="mt-6 rounded-full border border-stone-200 px-5 py-2 text-xs text-stone-500 transition hover:text-stone-800"
              >
                ပြန်လည်ပြင်ဆင်မည်
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              {/* အမည် */}
              <div>
                <label className="mb-1.5 block text-xs font-medium text-stone-700">
                  ဧည့်သည်တော် အမည် *
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="ဥပမာ - ဦးမောင်မောင် / မအေးအေး"
                  className="w-full rounded-xl border border-stone-200 bg-[#FAF7F2] px-4 py-2.5 text-sm text-stone-800 outline-none transition focus:border-amber-600 focus:bg-white"
                />
              </div>

              {/* တက်မည် / မတက်ဘူး ရွေးချယ်မှု */}
              <div>
                <label className="mb-2 block text-xs font-medium text-stone-700">
                  တက်ရောက်နိုင်မှု အခြေအနေ *
                </label>
                <div className="grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => setAttending("yes")}
                    className={`flex items-center justify-center gap-2 rounded-xl border py-3 text-xs font-medium transition ${
                      attending === "yes"
                        ? "border-amber-700 bg-amber-700 text-white shadow-xs"
                        : "border-stone-200 bg-[#FAF7F2] text-stone-700 hover:bg-white"
                    }`}
                  >
                    <UserCheck className="h-4 w-4" />
                    <span>တက်ရောက်ပါမည်</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setAttending("no")}
                    className={`flex items-center justify-center gap-2 rounded-xl border py-3 text-xs font-medium transition ${
                      attending === "no"
                        ? "border-stone-700 bg-stone-700 text-white shadow-xs"
                        : "border-stone-200 bg-[#FAF7F2] text-stone-700 hover:bg-white"
                    }`}
                  >
                    <UserX className="h-4 w-4" />
                    <span>မတက်ရောက်နိုင်ပါ</span>
                  </button>
                </div>
              </div>

              {/* လူဘယ်လောက်တက်မည် */}
              {attending === "yes" && (
                <div>
                  <label className="mb-1.5 flex items-center gap-1.5 text-xs font-medium text-stone-700">
                    <Users className="h-3.5 w-3.5 text-amber-700" />
                    <span>တက်ရောက်မည့် လူဦးရေ</span>
                  </label>
                  <select
                    value={guests}
                    onChange={(e) => setGuests(e.target.value)}
                    className="w-full rounded-xl border border-stone-200 bg-[#FAF7F2] px-4 py-2.5 text-sm text-stone-800 outline-none transition focus:border-amber-600 focus:bg-white"
                  >
                    <option value="1">၁ ဦး (ကိုယ်တိုင်တစ်ဦးတည်း)</option>
                    <option value="2">၂ ဦး</option>
                    <option value="3">၃ ဦး</option>
                    <option value="4">၄ ဦး</option>
                    <option value="5">၅ ဦး နှင့်အထက်</option>
                  </select>
                </div>
              )}

              {/* Submit Button */}
              <button
                type="submit"
                className="mt-2 w-full rounded-full bg-amber-700 py-3 text-xs font-semibold tracking-widest text-white shadow-sm transition hover:bg-amber-800 active:scale-[0.99]"
              >
                အတည်ပြု ပေးပို့မည်
              </button>
            </form>
          )}
        </motion.div>
      </div>
    </section>
  );
}