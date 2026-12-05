"use client";

import Image from "next/image";
import { Eye, Heart } from "lucide-react";
import Stars from "./Stars";

export default function ProductCard({ product, addToCart = false, stacked = false }) {
  const { name, price, oldPrice, discount, rating, reviews, image } = product;
  const round = "flex h-[34px] w-[34px] items-center justify-center rounded-full bg-white hover:bg-black/5";

  return (
    <article className="group w-full min-w-[220px] shrink-0 sm:min-w-0">
      <div className="relative h-[250px] overflow-hidden rounded bg-[#F5F5F5]">
        {discount && (
          <span className="absolute left-3 top-3 z-10 rounded bg-[#DB4444] px-3 py-1 text-xs text-white">
            -{discount}%
          </span>
        )}
        <div className="absolute right-3 top-3 z-10 flex flex-col gap-2">
          <button type="button" aria-label="Add to wishlist" className={round}><Heart className="h-5 w-5" /></button>
          <button type="button" aria-label="Quick view" className={round}><Eye className="h-5 w-5" /></button>
        </div>
        <Image src={image} alt={name} fill sizes="270px" className="object-contain p-6" />
        {addToCart && (
          <button
            type="button"
            className="absolute inset-x-0 bottom-0 bg-black py-2.5 text-base text-white opacity-0 transition-opacity group-hover:opacity-100 focus-visible:opacity-100"
          >
            Add To Cart
          </button>
        )}
      </div>

      <h3 className="mt-4 text-base font-medium">{name}</h3>
      <div className={`mt-2 flex ${stacked ? "flex-col gap-2" : "flex-wrap items-center gap-x-3 gap-y-1"}`}>
        <p className="flex gap-3 font-medium">
          <span className="text-[#DB4444]">${price}</span>
          {oldPrice && <span className="text-black/50 line-through">${oldPrice}</span>}
        </p>
        <Stars rating={rating} reviews={reviews} />
      </div>
    </article>
  );
}
