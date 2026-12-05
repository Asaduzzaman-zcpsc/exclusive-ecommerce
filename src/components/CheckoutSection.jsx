"use client";

import { useState } from "react";
import Image from "next/image";
import Breadcrumb from "./Breadcrumb";
import { CheckIcon } from "./Icons";

const inputClass =
  "mt-2 h-[50px] w-full rounded bg-[#F5F5F5] px-4 outline-none focus:ring-2 focus:ring-[#DB4444]/40";

const fields = [
  { name: "firstName", label: "First Name", required: true },
  { name: "company", label: "Company Name" },
  { name: "street", label: "Street Address", required: true },
  { name: "apartment", label: "Apartment, floor, etc. (optional)" },
  { name: "city", label: "Town/City", required: true },
  { name: "phone", label: "Phone Number", required: true, type: "tel" },
  { name: "email", label: "Email Address", required: true, type: "email" },
];

const defaultCart = [
  { id: 1, name: "LCD Monitor", price: 650, image: "/images/gamepad.png" },
  { id: 2, name: "H1 Gamepad", price: 1100, image: "/images/monitor.png" },
];

const paymentLogos = [
  { src: "/images/bkash.png", alt: "bKash" },
  { src: "/images/visa.png", alt: "Visa" },
  { src: "/images/mastercard.png", alt: "Mastercard" },
  { src: "/images/nagad.png", alt: "Nagad" },
];

export default function CheckoutSection({ cart = defaultCart }) {
  const [values, setValues] = useState({});
  const [save, setSave] = useState(true);
  const [payment, setPayment] = useState("cod");
  const [coupon, setCoupon] = useState("");

  const subtotal = cart.reduce((sum, i) => sum + i.price, 0);
  const total = subtotal; // free shipping

  const onChange = (e) => setValues({ ...values, [e.target.name]: e.target.value });
  const placeOrder = (e) => {
    e.preventDefault();
    // TODO: submit { values, payment, coupon, save } to your API
    console.log({ values, payment, coupon, save });
  };

  return (
    <section className="container w-full max-w-[1170px] px-4 pt-20 pb-[140px]">
      <Breadcrumb
        items={[
          { label: "Account", href: "/account" },
          { label: "My Account", href: "/account" },
          { label: "Product", href: "/products" },
          { label: "View Cart", href: "/cart" },
          { label: "CheckOut" },
        ]}
      />

      <form onSubmit={placeOrder} className="mt-20 grid gap-12 lg:grid-cols-[470px_1fr] lg:gap-[170px]">
        {/* Billing */}
        <div>
          <h1 className="text-4xl font-medium tracking-wider">Billing Details</h1>
          <div className="mt-12 space-y-6">
            {fields.map((f) => (
              <label key={f.name} className="block text-base text-black/50">
                {f.label}
                {f.required && <span className="text-[#DB4444]/60">*</span>}
                <input
                  name={f.name}
                  type={f.type || "text"}
                  required={f.required}
                  value={values[f.name] || ""}
                  onChange={onChange}
                  className={inputClass}
                />
              </label>
            ))}
          </div>

          <label className="mt-6 flex cursor-pointer items-center gap-4">
            <input type="checkbox" checked={save} onChange={(e) => setSave(e.target.checked)} className="peer sr-only" />
            <span className="grid h-6 w-6 place-items-center rounded border border-black/50 text-white peer-checked:border-[#DB4444] peer-checked:bg-[#DB4444] [&>svg]:opacity-0 peer-checked:[&>svg]:opacity-100">
              <CheckIcon />
            </span>
            <span>Save this information for faster check-out next time</span>
          </label>
        </div>

        {/* Summary */}
        <div className="lg:pt-12">
          <ul className="space-y-8">
            {cart.map((item) => (
              <li key={item.id} className="flex items-center justify-between">
                <div className="flex items-center gap-5">
                  <Image src={item.image} alt={item.name} width={54} height={54} className="h-[54px] w-[54px] object-contain" />
                  <span>{item.name}</span>
                </div>
                <span>${item.price}</span>
              </li>
            ))}
          </ul>

          <dl className="mt-8">
            {[
              ["Subtotal:", `$${subtotal}`],
              ["Shipping:", "Free"],
              ["Total:", `$${total}`],
            ].map(([k, v], i, arr) => (
              <div key={k} className={`flex justify-between py-4 ${i < arr.length - 1 ? "border-b border-black/50" : ""}`}>
                <dt>{k}</dt>
                <dd>{v}</dd>
              </div>
            ))}
          </dl>

          <div className="mt-6 space-y-8">
            {[
              { id: "bank", label: "Bank" },
              { id: "cod", label: "Cash on delivery" },
            ].map((opt) => (
              <label key={opt.id} className="flex cursor-pointer items-center justify-between">
                <span className="flex items-center gap-4">
                  <input
                    type="radio"
                    name="payment"
                    value={opt.id}
                    checked={payment === opt.id}
                    onChange={() => setPayment(opt.id)}
                    className="peer sr-only"
                  />
                  <span className="grid h-6 w-6 place-items-center rounded-full border-2 border-black after:h-3 after:w-3 after:rounded-full after:bg-black after:opacity-0 peer-checked:after:opacity-100" />
                  <span>{opt.label}</span>
                </span>
                {opt.id === "bank" && (
                  <span className="flex items-center gap-2">
                    {paymentLogos.map((l) => (
                      <Image key={l.alt} src={l.src} alt={l.alt} width={40} height={20} className="h-5 w-auto object-contain" />
                    ))}
                  </span>
                )}
              </label>
            ))}
          </div>

          <div className="mt-8 flex flex-col gap-4 sm:flex-row">
            <input
              value={coupon}
              onChange={(e) => setCoupon(e.target.value)}
              placeholder="Coupon Code"
              className="h-14 flex-1 rounded border border-black px-6 outline-none placeholder:text-black/50"
            />
            <button type="button" className="h-14 rounded bg-[#DB4444] px-12 font-medium text-white hover:bg-[#c23a3a]">
              Apply Coupon
            </button>
          </div>

          <button type="submit" className="mt-8 h-14 rounded bg-[#DB4444] px-12 font-medium text-white hover:bg-[#c23a3a]">
            Place Order
          </button>
        </div>
      </form>
    </section>
  );
}
