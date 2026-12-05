"use client";

import Image from "next/image";
import Link from "next/link";

const account = [
  { label: "My Account", href: "/account" },
  { label: "Login / Register", href: "/login" },
  { label: "Cart", href: "/cart" },
  { label: "Wishlist", href: "/wishlist" },
  { label: "Shop", href: "/shop" },
];

const quickLinks = [
  { label: "Privacy Policy", href: "/privacy" },
  { label: "Terms Of Use", href: "/terms" },
  { label: "FAQ", href: "/faq" },
  { label: "Contact", href: "/contact" },
];

const iconProps = {
  className: "h-6 w-6",
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.5,
  strokeLinecap: "round",
  strokeLinejoin: "round",
};

const socials = [
  {
    label: "Facebook",
    href: "#",
    icon: <svg {...iconProps}><path d="M14 8h2.5V4.5H14C11.8 4.5 10.5 6 10.5 8.2V10H8v3.5h2.5V20H14v-6.5h2.5l.5-3.5H14V8.5c0-.3.2-.5.5-.5Z" /></svg>,
  },
  {
    label: "Twitter",
    href: "#",
    icon: <svg {...iconProps}><path d="M21 6.5a7 7 0 0 1-2 .6 3.4 3.4 0 0 0 1.5-1.9 7 7 0 0 1-2.2.9 3.5 3.5 0 0 0-6 3.200A10 10 0 0 1 5 5.600a3.5 3.5 0 0 0 1.1 4.7 3.4 3.4 0 0 1-1.6-.4 3.5 3.5 0 0 0 2.8 3.5 3.5 3.5 0 0 1-1.6.1 3.5 3.5 0 0 0 3.3 2.400A7 7 0 0 1 4 17.3 10 10 0 0 0 9.4 19c6.5 0 10-5.4 10-10v-.5A7 7 0 0 0 21 6.500Z" /></svg>,
  },
  {
    label: "Instagram",
    href: "#",
    icon: <svg {...iconProps}><rect x="3.5" y="3.5" width="17" height="17" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17" cy="7" r=".6" fill="currentColor" /></svg>,
  },
  {
    label: "LinkedIn",
    href: "#",
    icon: <svg {...iconProps}><path d="M7 10v7M7 7v.01M11 17v-7M11 13c0-2 1-3 3-3s3 1 3 3v4" /></svg>,
  },
];

const colTitle = "mb-6 text-xl font-medium";
const linkClass = "text-base opacity-90 transition-opacity hover:opacity-100";

export default function Footer() {
  return (
    <footer className="bg-black text-white">
      <div className="container grid max-w-[1170px] grid-cols-1 gap-10 px-4 pb-16 pt-20 sm:grid-cols-2 lg:grid-cols-[1.3fr_1.3fr_1fr_1fr_1.2fr]">
        {/* Brand + subscribe */}
        <div>
          <h2 className="mb-6 text-2xl font-inter font-bold tracking-[0.03em]">Exclusive</h2>
          <h3 className="mb-6 text-xl font-poppins font-medium">Subscribe</h3>
          <p className="mb-4 font-poppins text-base">Get 10% off your first order</p>
          <form
            onSubmit={(e) => e.preventDefault()}
            className="flex w-full max-w-[217px] items-center rounded border-[1.5px] border-white/60 px-4 py-3"
          >
            <input
              type="email"
              placeholder="Enter your email"
              aria-label="Email address"
              className="w-full bg-transparent text-base placeholder:text-white/40 focus:outline-none"
            />
            <button type="submit" aria-label="Subscribe" className="ml-2 shrink-0">
              <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round">
                <path d="M3 4.5 21 12 3 19.500l2.5-7.500L3 4.500Z" />
                <path d="M5.5 12H21" />
              </svg>
            </button>
          </form>
        </div>

        {/* Support */}
        <div>
          <h3 className={colTitle}><span className="font-inter">Support</span></h3>
          <address className="space-y-4 not-italic">
            <p className="max-w-[190px] font-poppins text-base leading-6">
              111 Bijoy sarani, Dhaka, DH 1515, Bangladesh.
            </p>
            <p><a href="mailto:exclusive@gmail.com" className='{linkClass} font-poppins'>exclusive@gmail.com</a></p>
            <p><a href="tel:+8801588889999" className='{linkClass} font-poppins'>+88015-88888-9999</a></p>
          </address>
        </div>

        {/* Account */}
        <div>
          <h3 className={colTitle}><span className="font-inter">Account</span></h3>
          <ul className="space-y-4">
            {account.map((l) => (
              <li key={l.href}><Link href={l.href} className={linkClass}><span className="font-poppins">{l.label}</span></Link></li>
            ))}
          </ul>
        </div>

        {/* Quick links */}
        <div>
          <h3 className={colTitle}><span className="font-inter">Quick Link</span></h3>
          <ul className="space-y-4 ">
            {quickLinks.map((l) => (
              <li key={l.href}><Link href={l.href} className={linkClass}><span className="font-poppins">{l.label}</span></Link></li>
            ))}
          </ul>
        </div>

        {/* Download app */}
        <div>
          <h3 className="mb-4 text-xl font-medium font-inter">Download App</h3>
          <p className="mb-2 text-xs font-medium text-white/70 font-poppins">Save $3 with App New User Only</p>
          <div className="flex items-center gap-2">
            <Image src="/images/qr-code.png" alt="QR code to download the app" width={80} height={80} className="h-20 w-20" />
            <div className="flex flex-col gap-1">
              <Link href="#" aria-label="Get it on Google Play">
                <Image src="/images/google-play.png" alt="Google Play" width={110} height={40} />
              </Link>
              <Link href="#" aria-label="Download on the App Store">
                <Image src="/images/app-store.png" alt="App Store" width={110} height={40} />
              </Link>
            </div>
          </div>
          <ul className="mt-6 flex items-center gap-6">
            {socials.map((s) => (
              <li key={s.label}>
                <a href={s.href} aria-label={s.label} className="opacity-90 hover:opacity-100">{s.icon}</a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-white/20 py-4">
        <p className="flex items-center justify-center gap-2 text-base text-white/40 font-poppins">
          <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
            <circle cx="12" cy="12" r="9" />
            <path d="M14.5 9.500a3.5 3.5 0 1 0 0 5" strokeLinecap="round" />
          </svg>
          Copyright Rimel 2022. All right reserved
        </p>
      </div>
    </footer>
  );
}
