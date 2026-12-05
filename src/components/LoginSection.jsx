"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";

const inputCls =
  "w-full border-0 border-b border-black/40 bg-transparent py-2 text-base text-black placeholder:text-black/40 focus:border-[#DB4444] focus:outline-none focus:ring-0";

export default function LoginSection({ onSubmit }) {
  const [form, setForm] = useState({ identifier: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
    if (error) setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.identifier.trim() || !form.password) {
      setError("Enter your email or phone number and your password.");
      return;
    }

    try {
      setLoading(true);
      // Connect your real login here (API route, NextAuth, etc.)
      await onSubmit?.(form);
    } catch (err) {
      setError(err?.message || "Login failed. Check your details and try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="grid min-h-[780px] w-full grid-cols-1 items-center md:grid-cols-[1.6fr_1fr] mt-15 mb-[140px]">
      {/* Left: image */}
      <div className="relative hidden h-full min-h-[780px] overflow-hidden rounded-br rounded-tr bg-[#CBE4E8] md:block">
        <Image
          src="/images/login-side.png"
          alt="Shopping cart, smartphone and pink shopping bags"
          fill
          priority
          sizes="(min-width: 768px) 60vw, 0px"
          className="object-cover object-center"
        />
      </div>

      {/* Right: form */}
      <div className="flex justify-center px-6 py-16 md:px-10">
        <div className="w-full max-w-[370px]">
          <h1 className="font-heading text-3xl font-medium tracking-[0.04em] text-black md:text-4xl">
            Log in to Exclusive
          </h1>
          <p className="mt-6 text-base text-black">Enter your details below</p>

          <form onSubmit={handleSubmit} noValidate className="mt-10 flex flex-col gap-10">
            <div>
              <label htmlFor="identifier" className="sr-only">
                Email or Phone Number
              </label>
              <input
                id="identifier"
                name="identifier"
                type="text"
                autoComplete="username"
                placeholder="Email or Phone Number"
                value={form.identifier}
                onChange={handleChange}
                className={inputCls}
              />
            </div>

            <div>
              <label htmlFor="password" className="sr-only">
                Password
              </label>
              <input
                id="password"
                name="password"
                type="password"
                autoComplete="current-password"
                placeholder="Password"
                value={form.password}
                onChange={handleChange}
                className={inputCls}
              />
            </div>

            {error && (
              <p role="alert" className="-mt-4 text-sm text-[#DB4444]">
                {error}
              </p>
            )}

            <div className="flex items-center justify-between gap-4">
              <button
                type="submit"
                disabled={loading}
                className="h-14 rounded bg-[#DB4444] px-12 text-base font-medium text-[#FAFAFA] transition-colors hover:bg-[#c23a3a] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#DB4444] disabled:cursor-not-allowed disabled:opacity-60"
              >
                {loading ? "Logging in..." : "Log In"}
              </button>

              <Link
                href="/forgot-password"
                className="text-base text-[#DB4444] hover:underline"
              >
                Forget Password?
              </Link>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
