import Link from "next/link";

/**
 * items: [{ label: "Home", href: "/" }, { label: "Cart" }]
 * The last item is the current page (black), the rest are muted links.
 */
export default function Breadcrumb({ items = [] }) {
  return (
    <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-3 text-sm">
      {items.map((item, i) => {
        const last = i === items.length - 1;
        return (
          <span key={item.label} className="flex items-center gap-3">
            {last || !item.href ? (
              <span className={last ? "text-black" : "text-black/50"}>{item.label}</span>
            ) : (
              <Link href={item.href} className="text-black/50 hover:text-black">
                {item.label}
              </Link>
            )}
            {!last && <span className="text-black/50">/</span>}
          </span>
        );
      })}
    </nav>
  );
}
