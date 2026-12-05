"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Eye, Heart, Star } from "lucide-react";

const CATEGORIES = [
  "Woman’s Fashion",
  "Men’s Fashion",
  "Electronics",
  "Home & Lifestyle",
  "Medicine",
  "Sports & Outdoor",
  "Baby’s & Toys",
  "Groceries & Pets",
  "Health & Beauty",
];

const SHOW_OPTIONS = [6, 9, 12];

// Replace with your real data (or move to "@/data/products" as `shopProducts`).
const BASE_PRODUCTS = [
  {
    name: "AK-900 Wired Keyboard",
    image: "/images/keyboard.png",
    price: 960,
    oldPrice: 1160,
    discount: 35,
    rating: 4,
    reviews: 75,
  },
  {
    name: "IPS LCD Gaming Monitor",
    image: "/images/monitor.png",
    price: 370,
    oldPrice: 400,
    discount: 30,
    rating: 5,
    reviews: 99,
  },
  {
    name: "RGB liquid CPU Cooler",
    image: "/images/cooler.png",
    price: 160,
    oldPrice: 170,
    rating: 4.5,
    reviews: 65,
  },
];

const PRODUCTS = Array.from({ length: 18 }, (_, i) => ({
  ...BASE_PRODUCTS[i % 3],
  id: i + 1,
  category: "Electronics",
}));

/* ---------- small pieces ---------- */

function Stars({ rating }) {
  return (
    <div className="flex items-center gap-0.5" aria-label={`${rating} out of 5 stars`}>
      {[1, 2, 3, 4, 5].map((n) => {
        const fill = Math.max(0, Math.min(1, rating - (n - 1))); // 0, 0.5 or 1
        return (
          <span key={n} className="relative inline-block h-5 w-5">
            <Star className="absolute inset-0 h-5 w-5 fill-[#BFBFBF] text-[#BFBFBF]" />
            <span
              className="absolute inset-0 overflow-hidden"
              style={{ width: `${fill * 100}%` }}
            >
              <Star className="h-5 w-5 fill-[#FFAD33] text-[#FFAD33]" />
            </span>
          </span>
        );
      })}
    </div>
  );
}

function IconButton({ label, children }) {
  return (
    <button
      type="button"
      aria-label={label}
      className="flex h-[34px] w-[34px] items-center justify-center rounded-full bg-white text-black transition-colors hover:bg-[#DB4444] hover:text-white"
    >
      {children}
    </button>
  );
}

function ShopProductCard({ product, onAddToCart }) {
  return (
    <article className="w-full">
      <div className="relative aspect-[270/250] overflow-hidden rounded bg-[#F5F5F5]">
        {product.discount && (
          <span className="absolute left-3 top-3 z-10 rounded bg-[#DB4444] px-3 py-1 text-xs text-[#FAFAFA]">
            -{product.discount}%
          </span>
        )}

        <div className="absolute right-3 top-3 z-10 flex flex-col gap-2">
          <IconButton label="Add to wishlist">
            <Heart className="h-5 w-5" />
          </IconButton>
          <IconButton label="Quick view">
            <Eye className="h-5 w-5" />
          </IconButton>
        </div>

        <div className="absolute inset-0 flex items-center justify-center p-8 pb-14">
          <div className="relative h-full w-full">
            <Image
              src={product.image}
              alt={product.name}
              fill
              sizes="(min-width: 1024px) 270px, 45vw"
              className="object-contain"
            />
          </div>
        </div>

        <button
          type="button"
          onClick={() => onAddToCart?.(product)}
          className="absolute inset-x-0 bottom-0 h-10 bg-black text-base font-medium text-white transition-colors hover:bg-[#DB4444]"
        >
          Add To Cart
        </button>
      </div>

      <h3 className="mt-4 text-base font-medium text-black">{product.name}</h3>

      <div className="mt-2 flex items-center gap-3 text-base font-medium">
        <span className="text-[#DB4444]">${product.price}</span>
        {product.oldPrice && (
          <span className="text-black/50 line-through">${product.oldPrice}</span>
        )}
      </div>

      <div className="mt-2 flex items-center gap-2">
        <Stars rating={product.rating} />
        <span className="text-sm font-semibold text-black/50">({product.reviews})</span>
      </div>
    </article>
  );
}

/* ---------- main section ---------- */

export default function ProductsSection({ onAddToCart }) {
  const [category, setCategory] = useState("Electronics");
  const [perPage, setPerPage] = useState(6);
  const [page, setPage] = useState(1);

  const filtered = PRODUCTS.filter((p) => p.category === category);
  const totalPages = Math.max(1, Math.ceil(filtered.length / perPage));
  const visible = filtered.slice((page - 1) * perPage, page * perPage);

  const changeCategory = (c) => {
    setCategory(c);
    setPage(1);
  };

  const changePerPage = (e) => {
    setPerPage(Number(e.target.value));
    setPage(1);
  };

  return (
    <section className="mx-auto w-full max-w-[1170px] px-4 pb-20">
      {/* breadcrumb */}
      <nav aria-label="Breadcrumb" className="py-6 text-sm text-black/50">
        <Link href="/" className="hover:text-black">
          home
        </Link>
        <span className="mx-3">/</span>
        <span>shop</span>
      </nav>

      <div className="grid grid-cols-1 gap-10 lg:grid-cols-[230px_1fr]">
        {/* sidebar */}
        <aside>
          <h2 className="text-xl font-bold text-black">Shop by Category</h2>
          <ul className="mt-5 flex flex-wrap gap-x-6 gap-y-2 lg:flex-col lg:gap-y-0">
            {CATEGORIES.map((c) => (
              <li key={c}>
                <button
                  type="button"
                  onClick={() => changeCategory(c)}
                  aria-current={c === category ? "true" : undefined}
                  className={`py-2.5 text-left text-base transition-colors hover:text-[#DB4444] lg:w-full ${
                    c === category ? "font-semibold text-[#DB4444]" : "text-black"
                  }`}
                >
                  {c}
                </button>
              </li>
            ))}
          </ul>
        </aside>

        {/* products */}
        <div>
          <div className="mb-6 flex items-center justify-end gap-3 text-base">
            <label htmlFor="show-count" className="text-black">
              Show :
            </label>
            <select
              id="show-count"
              value={perPage}
              onChange={changePerPage}
              className="h-[30px] w-[97px] rounded border border-black/20 bg-white px-3 text-center text-base text-black focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#DB4444]"
            >
              {SHOW_OPTIONS.map((n) => (
                <option key={n} value={n}>
                  {n}
                </option>
              ))}
            </select>
          </div>

          {visible.length === 0 ? (
            <p className="py-20 text-center text-black/60">
              No products in this category yet.
            </p>
          ) : (
            <div className="grid grid-cols-1 gap-x-[30px] gap-y-[60px] min-[480px]:grid-cols-2 lg:grid-cols-3">
              {visible.map((p) => (
                <ShopProductCard key={p.id} product={p} onAddToCart={onAddToCart} />
              ))}
            </div>
          )}

          {/* pagination */}
          {totalPages > 1 && (
            <nav aria-label="Pagination" className="mt-14 flex flex-wrap gap-4">
              {Array.from({ length: totalPages }, (_, i) => i + 1).map((n) => (
                <button
                  key={n}
                  type="button"
                  onClick={() => setPage(n)}
                  aria-current={n === page ? "page" : undefined}
                  className={`h-10 w-14 border border-black text-base transition-colors ${
                    n === page
                      ? "bg-black text-white"
                      : "bg-white text-black hover:bg-black hover:text-white"
                  }`}
                >
                  {n}
                </button>
              ))}
            </nav>
          )}
        </div>
      </div>
    </section>
  );
}
