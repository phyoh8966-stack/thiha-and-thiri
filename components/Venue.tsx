"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, MapPin } from "lucide-react";

const venueName = "충남 천안시 동남구 대흥로 227";
const venueAddress =
  "227, Daeheung-ro, Dongnam-gu, Cheonan-si, Chungcheongnam-do, South Korea (31144)";
const directionsUrl = "https://kko.to/kWif6YEPO5";
const mapQuery = encodeURIComponent(venueName);
const embedUrl = `https://maps.google.com/maps?q=${mapQuery}&t=&z=16&ie=UTF8&iwloc=&output=embed`;

export default function Venue() {
  return (
    <section id="venue" className="bg-[#FAF7F2] px-5 py-20 sm:px-8 sm:py-28">
      <div className="mx-auto grid max-w-6xl items-center gap-10 md:grid-cols-[0.8fr_1.2fr] md:gap-16">
        <motion.div
          initial={{ opacity: 0, x: -18 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <p className="text-[11px] font-semibold uppercase tracking-[0.25em] text-[#9E8A78]">
            Find your way
          </p>
          <h2 className="font-display mt-3 text-4xl font-light leading-tight text-[#2E2722] sm:text-5xl md:text-6xl">
            Wedding
            <br />
            Venue
          </h2>
          <div className="mt-7 flex items-start gap-3 text-[#4A3F35]">
            <MapPin size={18} className="mt-1 shrink-0 text-[#8C7A6B]" />
            <div>
              <p className="font-medium text-[#2E2722]">{venueName}</p>
              <p className="mt-1 text-sm text-[#6E6054]">{venueAddress}</p>
            </div>
          </div>
          <p className="mt-5 max-w-sm text-sm leading-relaxed text-[#6E6054]">
            We look forward to welcoming you. Please allow a little extra time
            for your journey and arrive 15 minutes before the ceremony.
          </p>
          <a
            href={directionsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-7 inline-flex items-center gap-2 rounded-full bg-[#8C7A6B] px-6 py-3 text-[11px] font-semibold uppercase tracking-[0.16em] text-white shadow-sm transition hover:bg-[#736255]"
          >
            Open in KakaoMap <ArrowUpRight size={14} />
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="h-[320px] overflow-hidden rounded-2xl border border-[#E5DACB] bg-white shadow-sm sm:h-[400px]"
        >
          <iframe
            title="Map showing the wedding venue"
            src={embedUrl}
            width="100%"
            height="100%"
            style={{ border: 0, filter: "grayscale(0.1) contrast(1.02)" }}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </motion.div>
      </div>
    </section>
  );
}
