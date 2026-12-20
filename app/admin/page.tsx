"use client";

import { useEffect, useState } from "react";
import { Users, UserCheck, UserX, RefreshCw, Lock, ArrowLeft } from "lucide-react";
import Link from "next/link";

const GOOGLE_SCRIPT_URL =
  "https://script.google.com/macros/s/AKfycbz3TYrKJhE4tq8ldeGdcEq6Egkb83eOICPQt2rBOY9Qbe22Pl_gsbBmO3Qx7T_oqsl8QA/exec";

// Admin ဝင်ကြည့်ဖို့ passcode (ကြိုက်ရာ ပြောင်းထားလို့ရပါတယ်)
const ADMIN_PASSCODE = "2027";

interface RsvpItem {
  timestamp: string;
  name: string;
  attending: string;
  guests: string;
  phone?: string;
  message?: string;
}

export default function AdminPage() {
  const [authorized, setAuthorized] = useState(false);
  const [passcode, setPasscode] = useState("");
  const [errorMsg, setErrorMsg] = useState("");
  const [rsvps, setRsvps] = useState<RsvpItem[]>([]);
  const [loading, setLoading] = useState(false);

  const fetchRsvps = async () => {
    setLoading(true);
    try {
      const res = await fetch(GOOGLE_SCRIPT_URL);
      const json = await res.json();
      if (json.status === "success" && Array.isArray(json.data)) {
        setRsvps(json.data);
      }
    } catch (err) {
      console.error("Failed to fetch RSVP:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (authorized) {
      fetchRsvps();
    }
  }, [authorized]);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (passcode === ADMIN_PASSCODE) {
      setAuthorized(true);
      setErrorMsg("");
    } else {
      setErrorMsg("Password မှားနေပါသည်");
    }
  };

  const attendingList = rsvps.filter((r) => r.attending.includes("တက်ရောက်ပါမည်"));
  const notAttendingList = rsvps.filter((r) => !r.attending.includes("တက်ရောက်ပါမည်"));
  const totalGuests = attendingList.reduce((sum, r) => sum + (parseInt(r.guests, 10) || 0), 0);

  if (!authorized) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#FAF7F2] px-5">
        <form
          onSubmit={handleLogin}
          className="w-full max-w-sm rounded-2xl border border-[#D4AF37]/40 bg-white p-8 text-center shadow-sm"
        >
          <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-[#8B1E1E]/10 text-[#8B1E1E]">
            <Lock className="h-5 w-5" />
          </div>
          <h1 className="font-serif text-2xl text-stone-800">Admin Panel</h1>
          <p className="mt-1 text-xs text-stone-500">
            Kyaw Thiha &amp; Thiri Mon RSVP
          </p>

          <input
            type="password"
            value={passcode}
            onChange={(e) => setPasscode(e.target.value)}
            placeholder="Password ရိုက်ထည့်ပါ (2027)"
            className="mt-6 w-full rounded-xl border border-stone-200 bg-[#FAF7F2] px-4 py-2.5 text-center text-sm outline-none focus:border-[#8B1E1E]"
          />
          {errorMsg && <p className="mt-2 text-xs text-red-600">{errorMsg}</p>}

          <button
            type="submit"
            className="mt-4 w-full rounded-full bg-[#8B1E1E] py-2.5 text-xs font-semibold tracking-wider text-white transition hover:bg-[#6E1717]"
          >
            ဝင်မည်
          </button>
        </form>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#FAF7F2] px-4 py-10 text-stone-800 sm:px-8">
      <div className="mx-auto max-w-5xl">
        {/* Header */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <Link
              href="/"
              className="mb-2 inline-flex items-center gap-1 text-xs text-stone-500 hover:text-[#8B1E1E]"
            >
              <ArrowLeft className="h-3.5 w-3.5" /> ဖိတ်စာစာမျက်နှာသို့ ပြန်သွားမည်
            </Link>
            <h1 className="font-serif text-3xl text-stone-800">RSVP စာရင်းချုပ်</h1>
            <p className="text-xs text-stone-500">Kyaw Thiha &amp; Thiri Mon (Feb 8, 2027)</p>
          </div>
          <button
            onClick={fetchRsvps}
            disabled={loading}
            className="inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/60 bg-white px-4 py-2 text-xs font-medium text-stone-700 shadow-xs transition hover:bg-[#8B1E1E] hover:text-white disabled:opacity-60"
          >
            <RefreshCw className={`h-3.5 w-3.5 ${loading ? "animate-spin" : ""}`} />
            Refresh
          </button>
        </div>

        {/* Summary Cards */}
        <div className="mb-8 grid grid-cols-3 gap-3 sm:gap-5">
          <div className="rounded-2xl border border-[#D4AF37]/30 bg-white p-4 text-center shadow-xs sm:p-5">
            <Users className="mx-auto mb-1.5 h-5 w-5 text-[#B8860B]" />
            <p className="text-2xl font-semibold text-stone-800 sm:text-3xl">{totalGuests}</p>
            <p className="mt-0.5 text-[11px] text-stone-500">စုစုပေါင်း လူဦးရေ</p>
          </div>
          <div className="rounded-2xl border border-emerald-200/70 bg-white p-4 text-center shadow-xs sm:p-5">
            <UserCheck className="mx-auto mb-1.5 h-5 w-5 text-emerald-600" />
            <p className="text-2xl font-semibold text-emerald-700 sm:text-3xl">
              {attendingList.length}
            </p>
            <p className="mt-0.5 text-[11px] text-stone-500">တက်ရောက်မည်</p>
          </div>
          <div className="rounded-2xl border border-stone-200 bg-white p-4 text-center shadow-xs sm:p-5">
            <UserX className="mx-auto mb-1.5 h-5 w-5 text-stone-500" />
            <p className="text-2xl font-semibold text-stone-600 sm:text-3xl">
              {notAttendingList.length}
            </p>
            <p className="mt-0.5 text-[11px] text-stone-500">မတက်ရောက်နိုင်</p>
          </div>
        </div>

        {/* Table */}
        <div className="overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-xs">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-stone-200 bg-[#FAF7F2] text-xs uppercase tracking-wider text-stone-500">
                <tr>
                  <th className="px-4 py-3 font-medium">အမည်</th>
                  <th className="px-4 py-3 font-medium">အခြေအနေ</th>
                  <th className="px-4 py-3 text-center font-medium">လူဦးရေ</th>
                  <th className="px-4 py-3 font-medium">ဖုန်းနံပါတ်</th>
                  <th className="px-4 py-3 font-medium">ဆုတောင်းစကား</th>
                  <th className="px-4 py-3 font-medium">အချိန်</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-100">
                {loading && rsvps.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="px-4 py-10 text-center text-xs text-stone-400">
                      စာရင်းများ ဆွဲယူနေပါသည်...
                    </td>
                  </tr>
                ) : rsvps.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="px-4 py-10 text-center text-xs text-stone-400">
                      RSVP ဖြည့်ထားသူ မရှိသေးပါ
                    </td>
                  </tr>
                ) : (
                  rsvps.map((item, idx) => {
                    const isYes = item.attending.includes("တက်ရောက်ပါမည်");
                    return (
                      <tr key={idx} className="hover:bg-stone-50/70">
                        <td className="px-4 py-3 font-medium text-stone-800">{item.name}</td>
                        <td className="px-4 py-3">
                          <span
                            className={`inline-block rounded-full px-2.5 py-0.5 text-[11px] font-medium ${
                              isYes
                                ? "bg-emerald-50 text-emerald-700"
                                : "bg-stone-100 text-stone-600"
                            }`}
                          >
                            {item.attending}
                          </span>
                        </td>
                        <td className="px-4 py-3 text-center text-stone-700">
                          {isYes ? item.guests : "-"}
                        </td>
                        <td className="whitespace-nowrap px-4 py-3 text-xs text-stone-600">
                          {item.phone || "-"}
                        </td>
                        <td className="max-w-xs px-4 py-3 text-xs text-stone-600">
                          {item.message || "-"}
                        </td>
                        <td className="whitespace-nowrap px-4 py-3 text-xs text-stone-400">
                          {item.timestamp}
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </main>
  );
}
