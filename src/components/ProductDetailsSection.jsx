"use client";

import { useState } from "react";
import Image from "next/image";
import Breadcrumb from "./Breadcrumb";
import Rating from "./Rating";
import { HeartIcon, MinusIcon, PlusIcon, ReturnIcon, TruckIcon } from "./Icons";

const images = [
  "/images/ps5-1.svg",
  "/images/ps5-2.svg",
  "/images/ps5-3.svg",
  "/images/ps5-4.svg",
];
const colors = [
  { name: "Blue", value: "#A0BCE0" },
  { name: "Red", value: "#E07575" },
];
const sizes = ["XS", "S", "M", "L", "XL"];

export default function ProductDetailsSection() {
  const [active, setActive] = useState(0);
  const [color, setColor] = useState(colors[0].name);
  const [size, setSize] = useState("M");
  const [qty, setQty] = useState(2);

  return (
    <section className="mx-auto w-full max-w-[1170px] px-4 pb-6 pt-20">
      <Breadcrumb
        items={[
          { label: "Account", href: "/account" },
          { label: "Gaming", href: "/gaming" },
          { label: "Havic HV G-92 Gamepad" },
        ]}
      />

      <div className="mt-20 grid gap-8 lg:grid-cols-[170px_500px_1fr] lg:gap-[30px]">
        {/* Thumbnails */}
        <div className="order-2 flex gap-4 lg:order-1 lg:flex-col">
          {images.map((src, i) => (
            <button
              key={src}
              onClick={() => setActive(i)}
              className={`flex h-[138px] w-full items-center justify-center rounded bg-[#F5F5F5] p-3 ${
                active === i ? "ring-2 ring-[#DB4444]" : ""
              }`}
            >
              <Image src={src} alt={`Preview ${i + 1}`} width={120} height={110} className="max-h-full object-contain" />
            </button>
          ))}
        </div>

        {/* Main image */}
        <div className="order-1 flex h-[400px] items-center justify-center rounded bg-[#F5F5F5] lg:order-2 lg:h-[600px]">
          <Image src={images[active]} alt="Havic HV G-92 Gamepad" width={446} height={315} className="h-auto w-[85%] object-contain" priority />
        </div>

        {/* Info */}
        <div className="order-3 lg:pl-[40px]">
          <h1 className="text-2xl font-semibold tracking-wider text-black">Havic HV G-92 Gamepad</h1>

          <div className="mt-4 flex items-center gap-4">
            <Rating value={4} count={undefined} size="w-5 h-5" />
            <span className="text-sm text-black/50">(150 Reviews)</span>
            <span className="h-4 w-px bg-black/50" />
            <span className="text-sm text-[#00FF66]">In Stock</span>
          </div>

          <p className="mt-4 text-2xl tracking-wider">$192.00</p>

          <p className="mt-6 border-b border-black/50 pb-6 text-sm leading-5">
            PlayStation 5 Controller Skin High quality vinyl with air channel adhesive for easy
            bubble free install &amp; mess free removal Pressure sensitive.
          </p>

          <div className="mt-6 flex items-center gap-6">
            <span className="text-xl tracking-wide">Colours:</span>
            <div className="flex gap-2">
              {colors.map((c) => (
                <button
                  key={c.name}
                  aria-label={c.name}
                  onClick={() => setColor(c.name)}
                  className={`grid h-5 w-5 place-items-center rounded-full ${
                    color === c.name ? "ring-2 ring-black ring-offset-2" : ""
                  }`}
                  style={{ backgroundColor: c.value }}
                />
              ))}
            </div>
          </div>

          <div className="mt-6 flex items-center gap-6">
            <span className="text-xl tracking-wide">Size:</span>
            <div className="flex gap-4">
              {sizes.map((s) => (
                <button
                  key={s}
                  onClick={() => setSize(s)}
                  className={`h-8 min-w-8 rounded border px-2 text-sm font-medium ${
                    size === s
                      ? "border-[#DB4444] bg-[#DB4444] text-white"
                      : "border-black/50 text-black hover:border-black"
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-6 flex items-center gap-4">
            <div className="flex h-11 items-stretch overflow-hidden rounded border border-black/50">
              <button aria-label="Decrease" onClick={() => setQty((q) => Math.max(1, q - 1))} className="grid w-10 place-items-center hover:bg-[#DB4444] hover:text-white">
                <MinusIcon />
              </button>
              <span className="grid w-20 place-items-center border-x border-black/50 text-xl font-medium">{qty}</span>
              <button aria-label="Increase" onClick={() => setQty((q) => q + 1)} className="grid w-10 place-items-center bg-[#DB4444] text-white">
                <PlusIcon />
              </button>
            </div>
            <button className="h-11 flex-1 rounded bg-[#DB4444] px-8 font-medium text-white hover:bg-[#c23a3a]">
              Buy Now
            </button>
            <button aria-label="Add to wishlist" className="grid h-10 w-10 place-items-center rounded border border-black/50 hover:border-[#DB4444] hover:text-[#DB4444]">
              <HeartIcon className="h-6 w-6" />
            </button>
          </div>

          <div className="mt-10 divide-y divide-black/50 rounded border border-black/50">
            <div className="flex items-center gap-4 p-6">
              <TruckIcon className="h-10 w-10" />
              <div>
                <p className="font-medium">Free Delivery</p>
                <a href="#" className="text-xs font-medium underline">Enter your postal code for Delivery Availability</a>
              </div>
            </div>
            <div className="flex items-center gap-4 p-6">
              <ReturnIcon className="h-10 w-10" />
              <div>
                <p className="font-medium">Return Delivery</p>
                <p className="text-xs font-medium">
                  Free 30 Days Delivery Returns. <a href="#" className="underline">Details</a>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
