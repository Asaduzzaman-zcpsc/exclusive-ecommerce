"use client";

import Link from "next/link";

export default function TopHeader() {
  return (
    <div className="bg-black text-white">
      <div className="flex max-w-[1440px] items-center justify-between px-4 py-3.75 text-sm">
        {/* spacer keeps the promo text centered */}
        <span className="hidden w-24 md:block" aria-hidden="true" />

        <p className="mx-auto text-center font-poppins text-sm leading-6 sm:text-sm md:mx-0">
          Summer Sale For All Swim Suits And Free Express Delivery - OFF 50%!{" "}
          <Link href="/shop" className="ml-2 font-semibold underline underline-offset-2">
            ShopNow
          </Link>
        </p>

        <label className="relative hidden w-24 md:block">
          <span className="sr-only">Language</span>
          <select
            defaultValue="en"
            className="w-full cursor-pointer appearance-none bg-transparent pr-6 text-sm focus:outline-none"
          >
            <option value="en" className="text-black">English</option>
            <option value="bn" className="text-black">বাংলা</option>
          </select>
          <svg
            className="pointer-events-none absolute right-0 top-1/2 h-4 w-4 -translate-y-1/2"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="m6 9 6 6 6-6" />
          </svg>
        </label>
      </div>
    </div>
  );
}
