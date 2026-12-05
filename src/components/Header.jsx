"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { label: "Home", href: "/" },
  { label: "Contact", href: "/contact" },
  { label: "About", href: "/about" },
  { label: "Sign Up", href: "/signup" },
];

const iconProps = {
  className: "h-8 w-8",
  viewBox: "0 0 32 32",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": true,
};

export default function Header() {
  const pathname = usePathname();

  return (
    <header className="border-b border-black/30">
      <div className="container flex max-w-[1170px] items-center justify-between gap-6 px-4 py-4">
        <Link href="/" className="text-2xl font-bold tracking-[0.03em]">
          Exclusive
        </Link>

        <nav aria-label="Main" className="hidden md:block">
          <ul className="flex items-center gap-12">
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

        <div className="flex items-center gap-4">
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

          <Link href="/wishlist" aria-label="Wishlist" className="shrink-0 hover:opacity-70">
            <svg {...iconProps}>
              <path d="M16 27s-11-6.8-11-14.5A6.5 6.5 0 0 1 16 8a6.5 6.5 0 0 1 11 4.5C27 20.2 16 27 16 27Z" />
            </svg>
          </Link>

          <Link href="/cart" aria-label="Cart" className="shrink-0 hover:opacity-70">
            <svg {...iconProps}>
              <path d="M3 4h4l3 15h14l3-11H8.5" />
              <circle cx="12" cy="25.5" r="1.5" />
              <circle cx="22" cy="25.5" r="1.5" />
            </svg>
          </Link>
        </div>
      </div>
    </header>
  );
}
