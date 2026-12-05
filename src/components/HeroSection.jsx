import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ChevronRight } from "lucide-react";

const categories = [
  { label: "Woman’s Fashion", sub: true },
  { label: "Men’s Fashion", sub: true },
  { label: "Electronics" },
  { label: "Home & Lifestyle" },
  { label: "Medicine" },
  { label: "Sports & Outdoor" },
  { label: "Baby’s & Toys" },
  { label: "Groceries & Pets" },
  { label: "Health & Beauty" },
];

export default function HeroSection() {
  return (
    <section className="container grid max-w-[1170px] gap-8 px-4 lg:grid-cols-[233px_1fr] lg:gap-0">
      <nav aria-label="Categories" className="hidden border-r border-black/30 pt-10 lg:block">
        <ul className="space-y-4">
          {categories.map(({ label, sub }) => (
            <li key={label}>
              <Link href="/shop" className="flex w-full items-center justify-between pr-4 text-base hover:text-[#DB4444]">
                {label}
                {sub && <ChevronRight className="h-5 w-5" />}
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      <div className="relative mt-0 min-h-[344px] overflow-hidden bg-black text-white lg:mt-10 lg:ml-11">
        <div className="relative z-10 flex h-full flex-col justify-center gap-5 px-8 py-10 sm:px-16">
          <div className="flex items-center gap-6">
            <Image src="/images/apple-logo.png" alt="Apple" width={46} height={52} />
            <span className="text-base">iPhone 14 Series</span>
          </div>
          <h1 className="max-w-[294px] font-inter text-4xl font-semibold leading-[1.25] tracking-[0.06em] sm:text-5xl">
            Up to 10% off Voucher
          </h1>
          <Link href="/shop" className="flex w-fit items-center gap-2 text-base">
            <span className="border-b border-white pb-1">Shop Now</span>
            <ArrowRight className="h-6 w-6" />
          </Link>
        </div>
        <Image
          src="/images/hero-iphone.jpg"
          alt="iPhone 14 Pro"
          width={500}
          height={265}
          priority
          className="absolute bottom-0 right-4 hidden h-auto w-[300px] sm:block lg:w-[335px] xl:right-12"
        />
      </div>
    </section>
  );
}
