"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import SectionHeading from "./ui/SectionHeading";
import ArrowButtons from "./ui/ArrowButtons";
import ProductCard from "./ui/ProductCard";
import { flashSales } from "@/data/products";

const pad = (n) => String(n).padStart(2, "0");
// sale ends 3 days, 23h, 19m, 56s after first visit — replace with your real end date
const DEFAULT_MS = ((3 * 24 + 23) * 60 + 19) * 60 * 1000 + 56 * 1000;

function Countdown() {
  const [end, setEnd] = useState(null);
  const [left, setLeft] = useState(0);

  useEffect(() => setEnd(Date.now() + DEFAULT_MS), []);
  useEffect(() => {
    if (!end) return;
    const tick = () => setLeft(Math.max(0, end - Date.now()));
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, [end]);

  const s = Math.floor(left / 1000);
  const parts = [
    ["Days", Math.floor(s / 86400)],
    ["Hours", Math.floor((s % 86400) / 3600)],
    ["Minutes", Math.floor((s % 3600) / 60)],
    ["Seconds", s % 60],
  ];

  return (
    <div className="flex items-end gap-4" role="timer">
      {parts.map(([label, value], i) => (
        <div key={label} className="flex items-end gap-4">
          <div>
            <p className="text-xs font-medium">{label}</p>
            <p className="font-inter text-3xl font-bold tracking-[0.06em] sm:text-[32px]">{pad(value)}</p>
          </div>
          {i < 3 && <span className="mb-2 text-2xl font-bold text-[#DB4444]/60">:</span>}
        </div>
      ))}
    </div>
  );
}

export default function FlashSalesSection() {
  const ref = useRef(null);
  const scroll = (dir) => ref.current?.scrollBy({ left: dir * 300, behavior: "smooth" });

  return (
    <section className="container max-w-[1170px] px-4 pt-20">
      <SectionHeading label="Today’s" title="Flash Sales">
        {{
          left: <Countdown />,
          right: <ArrowButtons onPrev={() => scroll(-1)} onNext={() => scroll(1)} />,
        }}
      </SectionHeading>

      <div ref={ref} className="flex gap-[18px] overflow-x-auto scroll-smooth pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {flashSales.map((product, i) => (
          <div key={i} className="w-[270px] shrink-0"><ProductCard product={product} addToCart /></div>
        ))}
      </div>

      <div className="mt-10 flex justify-center">
        <Link href="/shop" className="rounded bg-[#DB4444] px-12 py-4 text-base font-medium text-white hover:bg-[#c23a3a]">
          View All Products
        </Link>
      </div>
      <hr className="mt-16 border-black/30" />
    </section>
  );
}
