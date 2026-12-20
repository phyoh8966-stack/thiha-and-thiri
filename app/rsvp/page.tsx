"use client";

import { FormEvent, useState } from "react";
import Link from "next/link";
import confetti from "canvas-confetti";
import { ArrowLeft, Check, Send } from "lucide-react";

const RSVP_KEY = "phyo-eaint-wedding-rsvps";

type RsvpResponse = {
  name: string;
  attendance: string;
  guests: string;
  phone: string;
  message: string;
  submittedAt: string;
};

export default function RsvpPage() {
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");

    const formData = new FormData(event.currentTarget);
    const response: RsvpResponse = {
      name: String(formData.get("name") ?? "").trim(),
      attendance: String(formData.get("attendance") ?? ""),
      guests: String(formData.get("guests") ?? "1"),
      phone: String(formData.get("phone") ?? "").trim(),
      message: String(formData.get("message") ?? "").trim(),
      submittedAt: new Date().toISOString(),
    };

    try {
      const savedResponses = JSON.parse(
        window.localStorage.getItem(RSVP_KEY) ?? "[]",
      ) as RsvpResponse[];
      savedResponses.push(response);
      window.localStorage.setItem(RSVP_KEY, JSON.stringify(savedResponses));
      setSubmitted(true);
      confetti({
        particleCount: 110,
        spread: 75,
        origin: { y: 0.72 },
        colors: ["#B08C4A", "#F1EAE3", "#D8B8A0"],
      });
    } catch (storageError) {
      console.error("Unable to save wedding RSVP.", storageError);
      setError("We couldn't save your response on this device. Please try again.");
    }
  }

  return (
    <main className="min-h-screen bg-[#FAF7F2] px-5 py-10 sm:px-8 sm:py-16">
      <div className="mx-auto max-w-2xl">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-xs font-medium tracking-wide text-stone-600 transition hover:text-[#80652F]"
        >
          <ArrowLeft size={15} />
          Back to Invitation
        </Link>

        <header className="mt-12 text-center sm:mt-16">
          <p className="section-kicker">We saved you a seat</p>
          <h1 className="font-display mt-3 text-5xl font-light text-stone-900 sm:text-6xl">
            Kindly RSVP
          </h1>
          <p className="mt-3 text-sm text-stone-600">
            တက်ရောက်မှုကို အတည်ပြုပေးပါရန် မေတ္တာရပ်ခံအပ်ပါသည်
          </p>
          <div className="mx-auto mt-6 h-px w-12 bg-[#B08C4A]/70" />
        </header>

        {submitted ? (
          <section
            role="status"
            className="mt-10 rounded-2xl border border-[#E3D9CD] bg-white/70 px-6 py-10 text-center shadow-sm sm:px-12"
          >
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#F1EAE3] text-[#80652F]">
              <Check size={22} />
            </div>
            <h2 className="font-display mt-5 text-3xl text-stone-800">
              Thank you for your reply
            </h2>
            <p className="mt-3 text-sm leading-7 text-stone-600">
              သင့်တုံ့ပြန်မှုအတွက် ကျေးဇူးအထူးတင်ရှိပါသည်။ မင်္ဂလာပွဲတွင်
              တွေ့ဆုံဖို့ မျှော်လင့်နေပါတယ်။
            </p>
            <p className="mt-2 text-sm text-stone-500">
              Your response has been saved on this device. We can’t wait to
              celebrate with you.
            </p>
            <Link
              href="/"
              className="mt-7 inline-flex items-center justify-center rounded-full bg-stone-800 px-6 py-3 text-[10px] font-semibold uppercase tracking-[0.16em] text-white transition hover:bg-[#80652F]"
            >
              Back to Invitation
            </Link>
          </section>
        ) : (
          <form
            onSubmit={handleSubmit}
            className="mt-10 space-y-6 rounded-2xl border border-[#E3D9CD] bg-white/70 p-6 shadow-sm sm:p-10"
          >
            <label className="block text-sm text-stone-700">
              Full Name <span className="text-stone-500">(အမည်) *</span>
              <input
                required
                name="name"
                autoComplete="name"
                maxLength={100}
                className="mt-2 w-full rounded-lg border border-stone-200 bg-[#FAF7F2] px-4 py-3 text-base text-stone-800 outline-none transition focus:border-[#B08C4A] focus:ring-2 focus:ring-[#B08C4A]/15"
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
                    className="flex min-h-12 cursor-pointer items-center gap-3 rounded-lg border border-stone-200 bg-[#FAF7F2] px-4 py-3 text-sm text-stone-700 transition has-[:checked]:border-[#B08C4A] has-[:checked]:bg-[#F1EAE3]"
                  >
                    <input
                      required
                      type="radio"
                      name="attendance"
                      value={option.value}
                      className="accent-[#B08C4A]"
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
                className="mt-2 w-full rounded-lg border border-stone-200 bg-[#FAF7F2] px-4 py-3 text-base text-stone-800 outline-none focus:border-[#B08C4A] focus:ring-2 focus:ring-[#B08C4A]/15"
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
                className="mt-2 w-full rounded-lg border border-stone-200 bg-[#FAF7F2] px-4 py-3 text-base text-stone-800 outline-none focus:border-[#B08C4A] focus:ring-2 focus:ring-[#B08C4A]/15"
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
                className="mt-2 w-full resize-y rounded-lg border border-stone-200 bg-[#FAF7F2] px-4 py-3 text-base text-stone-800 outline-none focus:border-[#B08C4A] focus:ring-2 focus:ring-[#B08C4A]/15"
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
              className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-stone-800 px-6 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-white transition hover:bg-[#80652F] sm:w-auto"
            >
              Send your reply <Send size={14} />
            </button>
            <p className="text-xs leading-5 text-stone-500">
              Your response is saved only in this browser on this device.
            </p>
          </form>
        )}
      </div>
    </main>
  );
}
