"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { label: "Home", href: "/" },
  { label: "Contact", href: "/contact" },
  { label: "About", href: "/about" },
  { label: "Sign Up", href: "/signup" },
];

export default function NavLinks() {
  const pathname = usePathname();

  return (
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
  );
}