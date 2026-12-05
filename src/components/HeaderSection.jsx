"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "Contact", href: "/contact" },
  { label: "About", href: "/about" },
  { label: "Sign Up", href: "/signup" },
];

const menuItems = [
  { label: "Manage My Account", href: "/account", icon: "user" },
  { label: "My Order", href: "/orders", icon: "bag" },
  { label: "My Cancellations", href: "/cancellations", icon: "cancel" },
  { label: "My Reviews", href: "/reviews", icon: "star" },
  { label: "Logout", href: "/logout", icon: "logout" },
];

/* ---------- Icons (inline, no dependency) ---------- */
const svgProps = {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.6,
  strokeLinecap: "round",
  strokeLinejoin: "round",
};

const icons = {
  user: (
    <svg {...svgProps} className="h-6 w-6">
      <circle cx="12" cy="8" r="4" />
      <path d="M4 21c0-4 3.5-7 8-7s8 3 8 7" />
    </svg>
  ),
  bag: (
    <svg {...svgProps} className="h-6 w-6">
      <path d="M5 7h14l-1 13H6zM9 7a3 3 0 0 1 6 0" />
      <path d="M9.5 12.5c.5 1 1.3 1.5 2.5 1.5s2-.5 2.5-1.5" />
    </svg>
  ),
  cancel: (
    <svg {...svgProps} className="h-6 w-6">
      <circle cx="12" cy="12" r="9.5" />
      <path d="M9 9l6 6M15 9l-6 6" />
    </svg>
  ),
  star: (
    <svg {...svgProps} className="h-6 w-6">
      <path d="M12 3l2.7 5.8 6.3.8-4.6 4.4 1.2 6.3L12 17.2 6.4 20.3l1.2-6.3L3 9.6l6.3-.8z" />
    </svg>
  ),
  logout: (
    <svg {...svgProps} className="h-6 w-6">
      <path d="M10 4H5v16h5M9 12h11M16 8l4 4-4 4" />
    </svg>
  ),
};

const SearchIcon = () => (
  <svg {...svgProps} strokeWidth={1.8} className="h-6 w-6">
    <circle cx="11" cy="11" r="7" />
    <path d="M20 20l-4-4" />
  </svg>
);

const HeartIcon = () => (
  <svg {...svgProps} strokeWidth={1.8} className="h-7 w-7">
    <path d="M12 20s-7-4.5-9-9.2C1.8 7.5 3.8 4.5 7 4.5c2 0 3.5 1.1 5 3 1.5-1.9 3-3 5-3 3.2 0 5.2 3 4 6.3-2 4.7-9 9.2-9 9.2z" />
  </svg>
);

const CartIcon = () => (
  <svg {...svgProps} strokeWidth={1.8} className="h-7 w-7">
    <circle cx="9" cy="20" r="1.2" />
    <circle cx="18" cy="20" r="1.2" />
    <path d="M2 3h3l2.5 12.5h11L21 7H6" />
  </svg>
);

/* ---------- Component ---------- */
export default function HeaderSection({ cartCount = 2, wishlistCount = 0 }) {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [query, setQuery] = useState("");
  const menuRef = useRef(null);

  // close dropdown on outside click / Escape
  useEffect(() => {
    const onClick = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) setMenuOpen(false);
    };
    const onKey = (e) => e.key === "Escape" && setMenuOpen(false);
    document.addEventListener("mousedown", onClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onClick);
      document.removeEventListener("keydown", onKey);
    };
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    // TODO: router.push(`/search?q=${query}`)
    console.log("search:", query);
  };

  return (
    <header className="w-full bg-white border-b border-black/30">
      <div className="mx-auto flex h-[60px] w-full max-w-[1170px] items-center justify-between gap-6 px-4">
        {/* Logo */}
        <Link href="/" className="text-2xl font-bold tracking-wide text-black">
          Exclusive
        </Link>

        {/* Desktop nav */}
        <nav className="hidden items-center gap-12 md:flex">
          {navLinks.map((link) => {
            const active = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`border-b pb-1 text-base ${
                  active ? "border-black/50" : "border-transparent hover:border-black/30"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* Right side */}
        <div className="flex items-center gap-4 sm:gap-6">
          <form
            onSubmit={handleSearch}
            className="hidden h-[38px] w-[243px] items-center rounded bg-[#F5F5F5] pl-5 pr-3 lg:flex"
          >
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="What are you looking for?"
              className="w-full bg-transparent text-xs outline-none placeholder:text-black/50"
            />
            <button type="submit" aria-label="Search">
              <SearchIcon />
            </button>
          </form>

          <Link href="/wishlist" aria-label="Wishlist" className="relative">
            <HeartIcon />
            {wishlistCount > 0 && (
              <span className="absolute -right-1 -top-1 grid h-4 w-4 place-items-center rounded-full bg-[#DB4444] text-[10px] text-white">
                {wishlistCount}
              </span>
            )}
          </Link>

          <Link href="/cart" aria-label="Cart" className="relative">
            <CartIcon />
            {cartCount > 0 && (
              <span className="absolute -right-2 -top-2 grid h-4 w-4 place-items-center rounded-full bg-[#DB4444] text-[10px] text-white">
                {cartCount}
              </span>
            )}
          </Link>

          {/* Account dropdown */}
          <div className="relative" ref={menuRef}>
            <button
              onClick={() => setMenuOpen((o) => !o)}
              aria-label="Account menu"
              aria-expanded={menuOpen}
              className="grid h-8 w-8 place-items-center rounded-full bg-[#DB4444] text-white"
            >
              <svg {...svgProps} className="h-5 w-5">
                <circle cx="12" cy="8" r="3.5" />
                <path d="M5 20c0-3.5 3-6 7-6s7 2.5 7 6" />
              </svg>
            </button>

            {menuOpen && (
              <div className="absolute right-0 top-[calc(100%+8px)] z-50 w-[225px] rounded bg-[linear-gradient(45deg,#6f4a80_0%,#2a2230_45%,#000_100%)] px-3 py-4 text-white shadow-lg">
                <ul className="space-y-3.5">
                  {menuItems.map((item) => (
                    <li key={item.label}>
                      <Link
                        href={item.href}
                        onClick={() => setMenuOpen(false)}
                        className="flex items-center gap-4 text-sm hover:opacity-80"
                      >
                        <span className="grid h-6 w-6 place-items-center [&>svg]:h-6 [&>svg]:w-6">
                          {icons[item.icon]}
                        </span>
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          {/* Mobile menu button */}
          <button
            className="md:hidden"
            aria-label="Toggle navigation"
            onClick={() => setMobileOpen((o) => !o)}
          >
            <svg {...svgProps} className="h-7 w-7">
              <path d={mobileOpen ? "M6 6l12 12M18 6L6 18" : "M4 7h16M4 12h16M4 17h16"} />
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile nav */}
      {mobileOpen && (
        <nav className="flex flex-col gap-4 border-t border-black/10 px-4 py-4 md:hidden">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className={pathname === link.href ? "font-medium" : "text-black/70"}
            >
              {link.label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}
