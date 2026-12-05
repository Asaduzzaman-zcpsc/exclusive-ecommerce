"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronDown, ChevronUp, X } from "lucide-react";

// Replace with your real cart data (context, Zustand, API, etc.).
const INITIAL_ITEMS = [
  { id: 1, name: "LCD Monitor", image: "/images/monitor.png", price: 650, quantity: 1 },
  { id: 2, name: "H1 Gamepad", image: "/images/gamepad.png", price: 550, quantity: 2 },
];

const money = (n) => `$${n}`;
const pad = (n) => String(n).padStart(2, "0");

const cardCls = "rounded bg-white shadow-[0_1px_13px_rgba(0,0,0,0.05)]";
const gridCls = "grid grid-cols-2 items-center gap-y-4 md:grid-cols-4";

function QuantityStepper({ value, onChange, name }) {
  return (
    <div className="inline-flex h-11 w-[72px] items-center justify-between rounded border border-black/40 pl-3 pr-2">
      <span className="text-base text-black" aria-live="polite">
        {pad(value)}
      </span>
      <div className="flex flex-col">
        <button
          type="button"
          aria-label={`Increase quantity of ${name}`}
          onClick={() => onChange(value + 1)}
          className="flex h-4 w-4 items-center justify-center text-black hover:text-[#DB4444]"
        >
          <ChevronUp className="h-4 w-4" />
        </button>
        <button
          type="button"
          aria-label={`Decrease quantity of ${name}`}
          onClick={() => onChange(Math.max(1, value - 1))}
          disabled={value <= 1}
          className="flex h-4 w-4 items-center justify-center text-black hover:text-[#DB4444] disabled:opacity-30 disabled:hover:text-black"
        >
          <ChevronDown className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}

function OutlineLink({ href, children }) {
  return (
    <Link
      href={href}
      className="inline-flex h-14 items-center justify-center rounded border border-black/50 px-12 text-base font-medium text-black transition-colors hover:bg-black hover:text-white"
    >
      {children}
    </Link>
  );
}

export default function CartSection({
  onUpdateCart,
  onApplyCoupon,
  onCheckout,
  shipping = 0,
}) {
  const [items, setItems] = useState(INITIAL_ITEMS);
  const [coupon, setCoupon] = useState("");
  const [couponMessage, setCouponMessage] = useState("");

  const setQuantity = (id, quantity) =>
    setItems((list) => list.map((i) => (i.id === id ? { ...i, quantity } : i)));

  const removeItem = (id) => setItems((list) => list.filter((i) => i.id !== id));

  const subtotal = items.reduce((sum, i) => sum + i.price * i.quantity, 0);
  const total = subtotal + shipping;

  const handleCoupon = async () => {
    if (!coupon.trim()) {
      setCouponMessage("Enter a coupon code first.");
      return;
    }
    try {
      await onApplyCoupon?.(coupon.trim());
      setCouponMessage(onApplyCoupon ? "Coupon applied." : "");
    } catch (err) {
      setCouponMessage(err?.message || "This coupon code is not valid.");
    }
  };

  return (
    <section className="container w-full max-w-[1170px] px-4 pt-20 pb-[140px]">
      {/* breadcrumb */}
      <nav aria-label="Breadcrumb" className="py-6 text-sm">
        <Link href="/" className="text-black/50 hover:text-black">
          Home
        </Link>
        <span className="mx-3 text-black/50">/</span>
        <span className="text-black">Cart</span>
      </nav>

      {/* table header (desktop only) */}
      <div className={`${cardCls} mt-10 hidden px-10 py-6 md:block`}>
        <div className={gridCls}>
          <span className="text-base text-black">Product</span>
          <span className="text-base text-black">Price</span>
          <span className="text-base text-black">Quantity</span>
          <span className="text-right text-base text-black">Subtotal</span>
        </div>
      </div>

      {/* rows */}
      {items.length === 0 ? (
        <div className="py-20 text-center">
          <p className="text-black/60">Your cart is empty.</p>
          <div className="mt-6">
            <OutlineLink href="/shop">Return To Shop</OutlineLink>
          </div>
        </div>
      ) : (
        <>
          <ul className="mt-10 flex flex-col gap-10">
            {items.map((item) => (
              <li key={item.id} className={`${cardCls} px-6 py-6 md:px-10`}>
                <div className={gridCls}>
                  {/* product */}
                  <div className="col-span-2 flex items-center gap-5 md:col-span-1">
                    <div className="relative h-[54px] w-[54px] shrink-0">
                      <button
                        type="button"
                        aria-label={`Remove ${item.name} from cart`}
                        onClick={() => removeItem(item.id)}
                        className="absolute -left-2 -top-2 z-10 flex h-[18px] w-[18px] items-center justify-center rounded-full bg-[#DB4444] text-white hover:bg-[#b93636]"
                      >
                        <X className="h-3 w-3" strokeWidth={3} />
                      </button>
                      <Image
                        src={item.image}
                        alt={item.name}
                        fill
                        sizes="54px"
                        className="object-contain"
                      />
                    </div>
                    <span className="text-base text-black">{item.name}</span>
                  </div>

                  {/* price */}
                  <div className="text-base text-black">
                    <span className="mr-2 text-black/50 md:hidden">Price:</span>
                    {money(item.price)}
                  </div>

                  {/* quantity */}
                  <div>
                    <QuantityStepper
                      value={item.quantity}
                      name={item.name}
                      onChange={(q) => setQuantity(item.id, q)}
                    />
                  </div>

                  {/* subtotal */}
                  <div className="text-base text-black md:text-right">
                    <span className="mr-2 text-black/50 md:hidden">Subtotal:</span>
                    {money(item.price * item.quantity)}
                  </div>
                </div>
              </li>
            ))}
          </ul>

          {/* actions */}
          <div className="mt-6 flex flex-wrap justify-between gap-4">
            <OutlineLink href="/shop">Return To Shop</OutlineLink>
            <button
              type="button"
              onClick={() => onUpdateCart?.(items)}
              className="h-14 rounded border border-black/50 px-12 text-base font-medium text-black transition-colors hover:bg-black hover:text-white"
            >
              Update Cart
            </button>
          </div>

          {/* coupon + total */}
          <div className="mt-20 flex flex-col items-start justify-between gap-12 lg:flex-row">
            <div className="w-full lg:w-auto">
              <div className="flex flex-col gap-4 sm:flex-row">
                <label htmlFor="coupon" className="sr-only">
                  Coupon Code
                </label>
                <input
                  id="coupon"
                  type="text"
                  value={coupon}
                  onChange={(e) => {
                    setCoupon(e.target.value);
                    if (couponMessage) setCouponMessage("");
                  }}
                  placeholder="Coupon Code"
                  className="h-14 w-full rounded border border-black px-6 text-base text-black placeholder:text-black/50 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#DB4444] sm:w-[300px]"
                />
                <button
                  type="button"
                  onClick={handleCoupon}
                  className="h-14 rounded bg-[#DB4444] px-12 text-base font-medium text-[#FAFAFA] transition-colors hover:bg-[#c23a3a]"
                >
                  Apply Coupon
                </button>
              </div>
              {couponMessage && (
                <p role="status" className="mt-3 text-sm text-black/70">
                  {couponMessage}
                </p>
              )}
            </div>

            <div className="w-full rounded border-[1.5px] border-black px-6 py-8 lg:w-[470px]">
              <h2 className="text-xl font-medium text-black">Cart Total</h2>

              <dl className="mt-6 text-base text-black">
                <div className="flex justify-between border-b border-black/40 pb-4">
                  <dt>Subtotal:</dt>
                  <dd>{money(subtotal)}</dd>
                </div>
                <div className="flex justify-between border-b border-black/40 py-4">
                  <dt>Shipping:</dt>
                  <dd>{shipping === 0 ? "Free" : money(shipping)}</dd>
                </div>
                <div className="flex justify-between pt-4">
                  <dt>Total:</dt>
                  <dd>{money(total)}</dd>
                </div>
              </dl>

              <div className="mt-4 flex justify-center">
                <button
                  type="button"
                  onClick={() => onCheckout?.({ items, subtotal, shipping, total })}
                  className="h-14 rounded bg-[#DB4444] px-12 text-base font-medium text-[#FAFAFA] transition-colors hover:bg-[#c23a3a]"
                >
                  Proceed to checkout
                </button>
              </div>
            </div>
          </div>
        </>
      )}
    </section>
  );
}
