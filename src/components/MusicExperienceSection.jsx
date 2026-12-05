"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";

const pad = (n) => String(n).padStart(2, "0");

// Sale length: 5 days, 23h, 59m, 35s from the first visit.
// Replace with a fixed end date, e.g. new Date("2026-12-31T23:59:59").getTime()
const DURATION_MS =
  (5 * 24 * 60 * 60 + 23 * 60 * 60 + 59 * 60 + 35) * 1000;

function getTimeLeft(endTime) {
  const diff = Math.max(0, endTime - Date.now());
  const totalSeconds = Math.floor(diff / 1000);
  return {
    days: Math.floor(totalSeconds / 86400),
    hours: Math.floor((totalSeconds % 86400) / 3600),
    minutes: Math.floor((totalSeconds % 3600) / 60),
    seconds: totalSeconds % 60,
  };
}

function TimeCircle({ value, label }) {
  return (
    <div className="container flex h-[62px] w-[62px] flex-col items-center justify-center rounded-full bg-white text-black">
      <span className="text-base font-semibold leading-none">{value}</span>
      <span className="mt-1 text-[11px] font-normal leading-none">{label}</span>
    </div>
  );
}

export default function MusicExperienceSection() {
  // null until mounted, so server and client render the same HTML (no hydration error)
  const [time, setTime] = useState(null);

  useEffect(() => {
    const endTime = Date.now() + DURATION_MS;
    setTime(getTimeLeft(endTime));
    const id = setInterval(() => setTime(getTimeLeft(endTime)), 1000);
    return () => clearInterval(id);
  }, []);

  const units = [
    { label: "Days", value: time ? pad(time.days) : "00" },
    { label: "Hours", value: time ? pad(time.hours) : "00" },
    { label: "Minutes", value: time ? pad(time.minutes) : "00" },
    { label: "Seconds", value: time ? pad(time.seconds) : "00" },
  ];

  return (
    <section className="mx-auto my-16 w-full max-w-[1170px] px-4">
      <div className="relative overflow-hidden bg-black">
        {/* soft light behind the speaker */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_70%_50%,rgba(255,255,255,0.18)_0%,rgba(255,255,255,0.05)_35%,transparent_65%)]"
        />

        <div className="relative grid min-h-[500px] grid-cols-1 items-center gap-8 px-6 py-12 md:grid-cols-2 md:px-14 md:py-0">
          {/* Left: text + countdown + button */}
          <div className="flex flex-col items-start">
            <span className="text-base font-semibold text-[#00FF66]">
              Categories
            </span>

            <h2 className="mt-8 max-w-[443px] text-4xl font-semibold leading-[1.25] tracking-[0.04em] text-[#FAFAFA] md:text-[48px]">
              Enhance Your Music Experience
            </h2>

            <div
              className="mt-8 flex flex-wrap gap-4 md:gap-6"
              role="timer"
              aria-label="Time left on this offer"
            >
              {units.map((u) => (
                <TimeCircle key={u.label} value={u.value} label={u.label} />
              ))}
            </div>

            <Link
              href="/products"
              className="mt-10 inline-flex h-[56px] items-center justify-center rounded bg-[#00FF66] px-12 text-base font-medium text-[#FAFAFA] transition-colors hover:bg-[#00e65c] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00FF66]"
            >
              Buy Now!
            </Link>
          </div>

          {/* Right: product image */}
          <div className="relative mx-auto aspect-[600/420] w-full max-w-[600px] md:max-w-none">
            <Image
              src="/images/jbl-speaker.png"
              alt="Black JBL Boombox portable speaker"
              fill
              sizes="(min-width: 768px) 50vw, 100vw"
              className="object-contain"
              priority={false}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
