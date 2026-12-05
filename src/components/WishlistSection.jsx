"use client";

import { useState } from "react";
import Image from "next/image";
import { Eye, ShoppingCart, Star, Trash2 } from "lucide-react";

// Replace with your real data (e.g. from "@/data/products" or your API).
const INITIAL_WISHLIST = [
  { id: 1, name: "Gucci duffle bag", image: "/images/bag.png", price: 960, oldPrice: 1160, discount: 35 },
  { id: 2, name: "RGB liquid CPU Cooler", image: "/images/cooler.png", price: 1960 },
  { id: 3, name: "GP11 Shooter USB Gamepad", image: "/images/gamepad2.png", price: 550 },
  { id: 4, name: "Quilted Satin Jacket", image: "/images/jacket.png", price: 750 },
];

const JUST_FOR_YOU = [
  { id: 11, name: "ASUS FHD Gaming Laptop", image: "/images/laptop.png", price: 960, oldPrice: 1160, discount: 35, rating: 5, reviews: 65 },
  { id: 12, name: "IPS LCD Gaming Monitor", image: "/images/monitor.png", price: 1160, rating: 5, reviews: 65 },
  { id: 13, name: "HAVIT HV-G92 Gamepad", image: "/images/gamepad.png", price: 560, isNew: true, rating: 5, reviews: 65 },
  { id: 14, name: "AK-900 Wired Keyboard", image: "/images/keyboard.png", price: 200, rating: 5, reviews: 65 },
];

/* ---------- small pieces ---------- */

function Stars({ rating }) {
  return (
    <div className="flex items-center gap-0.5" aria-label={`${rating} out of 5 stars`}>
      {[1, 2, 3, 4, 5].map((n) => (
        <Star
          key={n}
          className={`h-5 w-5 ${
            n <= Math.round(rating)
              ? "fill-[#FFAD33] text-[#FFAD33]"
              : "fill-[#BFBFBF] text-[#BFBFBF]"
          }`}
        />
      ))}
    </div>
  );
}

function Badge({ product }) {
  if (product.discount) {
    return (
      <span className="absolute left-3 top-3 z-10 rounded bg-[#DB4444] px-3 py-1 text-xs text-[#FAFAFA]">
        -{product.discount}%
      </span>
    );
  }
  if (product.isNew) {
    return (
      <span className="absolute left-3 top-3 z-10 rounded bg-[#00FF66] px-3 py-1 text-xs text-[#FAFAFA]">
        NEW
      </span>
    );
  }
  return null;
}

function CornerButton({ label, onClick, children }) {
  return (
    <button
      type="button"
      aria-label={label}
      onClick={onClick}
      className="absolute right-3 top-3 z-10 flex h-[34px] w-[34px] items-center justify-center rounded-full bg-white text-black transition-colors hover:bg-[#DB4444] hover:text-white"
    >
      {children}
    </button>
  );
}

function ProductCard({ product, cornerIcon, cornerLabel, onCorner, onAddToCart }) {
  return (
    <article className="w-full">
      <div className="relative aspect-[270/250] overflow-hidden rounded bg-[#F5F5F5]">
        <Badge product={product} />

        <CornerButton label={cornerLabel} onClick={() => onCorner?.(product)}>
          {cornerIcon}
        </CornerButton>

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
          className="absolute inset-x-0 bottom-0 flex h-10 items-center justify-center gap-2 rounded-b bg-black text-sm font-medium text-white transition-colors hover:bg-[#DB4444]"
        >
          <ShoppingCart className="h-6 w-6" />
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

      {product.rating != null && (
        <div className="mt-2 flex items-center gap-2">
          <Stars rating={product.rating} />
          <span className="text-sm font-semibold text-black/50">({product.reviews})</span>
        </div>
      )}
    </article>
  );
}

function OutlineButton({ children, onClick, disabled }) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      className="h-14 rounded border border-black/50 px-12 text-base font-medium text-black transition-colors hover:bg-black hover:text-white disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:bg-transparent disabled:hover:text-black"
    >
      {children}
    </button>
  );
}

/* ---------- main section ---------- */

export default function WishlistSection({ onAddToCart }) {
  const [wishlist, setWishlist] = useState(INITIAL_WISHLIST);

  const removeFromWishlist = (product) =>
    setWishlist((list) => list.filter((p) => p.id !== product.id));

  const moveAllToBag = () => {
    wishlist.forEach((p) => onAddToCart?.(p));
    setWishlist([]);
  };

  return (
    <section className="container w-full max-w-[1170px] px-4 pt-20 pb-[140px]">
      {/* Wishlist */}
      <div className="flex items-center justify-between gap-4">
        <h2 className="text-xl text-black">Wishlist ({wishlist.length})</h2>
        <OutlineButton onClick={moveAllToBag} disabled={wishlist.length === 0}>
          Move All To Bag
        </OutlineButton>
      </div>

      {wishlist.length === 0 ? (
        <p className="py-16 text-center text-black/60">
          Your wishlist is empty. Tap the heart on any product to save it here.
        </p>
      ) : (
        <div className="mt-14 grid grid-cols-1 gap-[30px] min-[480px]:grid-cols-2 lg:grid-cols-4">
          {wishlist.map((p) => (
            <ProductCard
              key={p.id}
              product={p}
              cornerIcon={<Trash2 className="h-5 w-5" />}
              cornerLabel={`Remove ${p.name} from wishlist`}
              onCorner={removeFromWishlist}
              onAddToCart={(product) => {
                onAddToCart?.(product);
                removeFromWishlist(product);
              }}
            />
          ))}
        </div>
      )}

      {/* Just For You */}
      <div className="mt-20 flex items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <span aria-hidden="true" className="h-10 w-5 rounded bg-[#DB4444]" />
          <h2 className="text-xl text-black">Just For You</h2>
        </div>
        <OutlineButton>See All</OutlineButton>
      </div>

      <div className="mt-14 grid grid-cols-1 gap-[30px] min-[480px]:grid-cols-2 lg:grid-cols-4">
        {JUST_FOR_YOU.map((p) => (
          <ProductCard
            key={p.id}
            product={p}
            cornerIcon={<Eye className="h-5 w-5" />}
            cornerLabel={`Quick view ${p.name}`}
            onAddToCart={onAddToCart}
          />
        ))}
      </div>
    </section>
  );
}
