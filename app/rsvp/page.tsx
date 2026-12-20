"use client";

import { FormEvent, useState } from "react";
import Link from "next/link";
import confetti from "canvas-confetti";
import { ArrowLeft, Check, Send, Loader2 } from "lucide-react";

const GOOGLE_SCRIPT_URL =
  "https://script.google.com/macros/s/AKfycbz3TYrKJhE4tq8ldeGdcEq6Egkb83eOICPQt2rBOY9Qbe22Pl_gsbBmO3Qx7T_oqsl8QA/exec";

export default function RsvpPage() {
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setIsSubmitting(true);

    const formData = new FormData(event.currentTarget);
    const name = String(formData.get("name") ?? "").trim();
    const attendance = String(formData.get("attendance") ?? "");
    const isAttending = attendance === "attending";
    const guests = isAttending ? String(formData.get("guests") ?? "1") : "0";
    const phone = String(formData.get("phone") ?? "").trim();
    const message = String(formData.get("message") ?? "").trim();

    try {
      const payload = new FormData();
      payload.append("timestamp", new Date().toLocaleString("en-GB"));
      payload.append("name", name);
      payload.append(
        "attending",
        isAttending ? "တက်ရောက်ပါမည်" : "မတက်ရောက်နိုင်ပါ"
      );
      payload.append("guests", guests);
      payload.append("phone", phone);
      payload.append("message", message);

      await fetch(GOOGLE_SCRIPT_URL, {
        method: "POST",
        body: payload,
        mode: "no-cors",
      });

      setSubmitted(true);
      confetti({
        particleCount: 110,
        spread: 75,
        origin: { y: 0.72 },
        colors: ["#D4AF37", "#B91C1C", "#F5EFEB", "#FFFFFF"],
      });
    } catch (submitError) {
      console.error("Unable to save wedding RSVP.", submitError);
      setError("ပေးပို့ရာတွင် အခက်အခဲဖြစ်နေပါသည်။ ခဏအကြာမှ ပြန်စမ်းပေးပါ။");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <main className="min-h-screen bg-[#FAF7F2] px-5 py-10 sm:px-8 sm:py-16">
      <div className="mx-auto max-w-2xl">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-xs font-medium tracking-wide text-stone-600 transition hover:text-[#8B1E1E]"
        >
          <ArrowLeft size={15} />
          Back to Invitation
        </Link>

        <header className="mt-12 text-center sm:mt-16">
          <p className="section-kicker text-[11px] uppercase tracking-[0.26em] text-[#B8860B]">
            We saved you a seat
          </p>
          <h1 className="font-display mt-3 text-5xl font-light text-stone-900 sm:text-6xl">
            Kindly RSVP
          </h1>
          <p className="mt-3 text-sm text-stone-600">
            တက်ရောက်မှုကို အတည်ပြုပေးပါရန် မေတ္တာရပ်ခံအပ်ပါသည်
          </p>
          <div className="mx-auto mt-6 h-px w-12 bg-[#D4AF37]/80" />
        </header>

        {submitted ? (
          <section
            role="status"
            className="mt-10 rounded-2xl border border-[#D4AF37]/40 bg-white/85 px-6 py-10 text-center shadow-sm sm:px-12"
          >
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200">
              <Check size={22} />
            </div>
            <h2 className="font-display mt-5 text-3xl text-stone-800">
              Thank you for your reply
            </h2>
            <p className="mt-3 text-sm leading-7 text-stone-600">
              သင့်တုံ့ပြန်မှုအတွက် ကျေးဇူးအထူးတင်ရှိပါသည်။ မင်္ဂလာပွဲတွင်
              တွေ့ဆုံဖို့ မျှော်လင့်နေပါတယ်။
            </p>
            <Link
              href="/"
              className="mt-7 inline-flex items-center justify-center rounded-full bg-[#8B1E1E] px-6 py-3 text-[10px] font-semibold uppercase tracking-[0.16em] text-white transition hover:bg-[#6E1717]"
            >
              Back to Invitation
            </Link>
          </section>
        ) : (
          <form
            onSubmit={handleSubmit}
            className="mt-10 space-y-6 rounded-2xl border border-[#D4AF37]/40 bg-white/85 p-6 shadow-sm sm:p-10"
          >
            <label className="block text-sm text-stone-700">
              Full Name <span className="text-stone-500">(အမည်) *</span>
              <input
                required
                name="name"
                autoComplete="name"
                maxLength={100}
                className="mt-2 w-full rounded-lg border border-stone-200 bg-[#FAF7F2] px-4 py-3 text-base text-stone-800 outline-none transition focus:border-[#8B1E1E] focus:ring-2 focus:ring-[#8B1E1E]/15"
                placeholder="Your name"
              />
            </label>

            <fieldset>
              <legend className="mb-3 text-sm text-stone-700">
                Attendance <span className="text-stone-500">(တက်ရောက်မှု) *</span>
              </legend>
              <div className="grid gap-3 sm:grid-cols-2">
                {[
                  { value: "attending", label: "တက်ရောက်မည်" },
                  { value: "unable-to-attend", label: "မတက်ရောက်နိုင်ပါ" },
                ].map((option) => (
                  <label
                    key={option.value}
                    className="flex min-h-12 cursor-pointer items-center gap-3 rounded-lg border border-stone-200 bg-[#FAF7F2] px-4 py-3 text-sm text-stone-700 transition has-[:checked]:border-[#8B1E1E] has-[:checked]:bg-[#8B1E1E]/5"
                  >
                    <input
                      required
                      type="radio"
                      name="attendance"
                      value={option.value}
                      className="accent-[#8B1E1E]"
                    />
                    {option.label}
                  </label>
                ))}
              </div>
            </fieldset>

            <label className="block text-sm text-stone-700">
              Number of guests{" "}
              <span className="text-stone-500">(ဧည့်သည်ဦးရေ)</span>
              <select
                name="guests"
                defaultValue="1"
                className="mt-2 w-full rounded-lg border border-stone-200 bg-[#FAF7F2] px-4 py-3 text-base text-stone-800 outline-none focus:border-[#8B1E1E] focus:ring-2 focus:ring-[#8B1E1E]/15"
              >
                {[1, 2, 3, 4, 5, 6].map((number) => (
                  <option key={number} value={number}>
                    {number}
                  </option>
                ))}
              </select>
            </label>

            <label className="block text-sm text-stone-700">
              Phone number{" "}
              <span className="text-stone-500">(ဖုန်းနံပါတ် - optional)</span>
              <input
                name="phone"
                type="tel"
                autoComplete="tel"
                maxLength={30}
                className="mt-2 w-full rounded-lg border border-stone-200 bg-[#FAF7F2] px-4 py-3 text-base text-stone-800 outline-none focus:border-[#8B1E1E] focus:ring-2 focus:ring-[#8B1E1E]/15"
                placeholder="Your phone number"
              />
            </label>

            <label className="block text-sm text-stone-700">
              Wedding wish / message{" "}
              <span className="text-stone-500">(ဆုတောင်းစကား - optional)</span>
              <textarea
                name="message"
                rows={4}
                maxLength={500}
                className="mt-2 w-full resize-y rounded-lg border border-stone-200 bg-[#FAF7F2] px-4 py-3 text-base text-stone-800 outline-none focus:border-[#8B1E1E] focus:ring-2 focus:ring-[#8B1E1E]/15"
                placeholder="Share a little love with the couple..."
              />
            </label>

            {error && (
              <p role="alert" className="text-sm text-red-700">
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={isSubmitting}
              className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-[#8B1E1E] px-6 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-white transition hover:bg-[#6E1717] disabled:opacity-60 sm:w-auto"
            >
              {isSubmitting ? (
                <>
                  <Loader2 size={14} className="animate-spin" />
                  Sending...
                </>
              ) : (
                <>
                  Send your reply <Send size={14} />
                </>
              )}
            </button>
          </form>
        )}
      </div>
    </main>
  );
}
