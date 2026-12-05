"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { label: "Home", href: "/" },
  { label: "Contact", href: "/contact" },
  { label: "About", href: "/about" },
  { label: "Sign Up", href: "/signup" },
];

export default function AuthHeader() {
  const pathname = usePathname();

  return (
    <header className="border-b border-black/30">
      <div className="flex container max-w-[1440px] items-center justify-between gap-6 px-4 py-5">
        <Link href="/" className="text-2xl font-inter font-bold leading-6 tracking-[0.03em]">
          Exclusive
        </Link>

        <nav aria-label="Main" className="hidden md:block">
          <ul className="flex font-poppins text-base  leading-6 items-center  gap-12">
            {links.map(({ label, href }) => {
              const active = pathname === href;
              return (
                <li key={href}>
                  <Link
                    href={href}
                    aria-current={active ? "page" : undefined}
                    className={`border-b pb-1 text-base transition-colors ${
                      active ? "border-black" : "border-transparent hover:border-black/50"
                    }`}
                  >
                    {label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <form
          role="search"
          onSubmit={(e) => e.preventDefault()}
          className="flex w-full max-w-[243px] items-center rounded bg-[#F5F5F5] px-5 py-[7px]"
        >
          <input
            type="search"
            placeholder="What are you looking for?"
            aria-label="Search"
            className="w-full bg-transparent text-xs placeholder:text-black/50 focus:outline-none"
          />
          <button type="submit" aria-label="Search" className="ml-2 shrink-0">
            <svg
              className="h-6 w-6"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <circle cx="11" cy="11" r="7" />
              <path d="m20 20-3.5-3.5" />
            </svg>
          </button>
        </form>
      </div>
    </header>
  );
}
