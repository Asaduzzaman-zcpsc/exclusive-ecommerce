"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

const inputClass =
  "w-full border-0 border-b border-black/40 bg-transparent py-2 text-base placeholder:text-black/40 focus:border-black focus:outline-none focus:ring-0";

export default function SignupSection() {
  const [form, setForm] = useState({ name: "", identifier: "", password: "" });

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const onSubmit = (e) => {
    e.preventDefault();
    // TODO: call your signup API here
    console.log("signup", form);
  };

  return (
    <section className="grid items-center gap-10 py-10 lg:grid-cols-2 lg:gap-0 lg:py-0 mt-15 mb-[140px]">
      {/* Image side */}
      <div className="container relative hidden aspect-[805/781] w-full overflow-hidden rounded-r bg-[#CBE4E8] lg:block ">
        <Image
          src="/images/signup-side.png"
          alt="Shopping cart with a smartphone and pink shopping bags"
          fill
          priority
          sizes="50vw"
          className="object-cover"
        />
      </div>

      {/* Form side */}
      <div className="mx-auto w-full max-w-[371px] px-4 lg:px-0">
        <h1 className="mb-6 text-4xl font-medium tracking-[0.04em]">Create an account</h1>
        <p className="mb-12 text-base">Enter your details below</p>

        <form onSubmit={onSubmit} className="space-y-10">
          <input name="name" type="text" placeholder="Name" aria-label="Name" required
            value={form.name} onChange={onChange} className={inputClass} />
          <input name="identifier" type="text" placeholder="Email or Phone Number" aria-label="Email or Phone Number" required
            value={form.identifier} onChange={onChange} className={inputClass} />
          <input name="password" type="password" placeholder="Password" aria-label="Password" required
            value={form.password} onChange={onChange} className={inputClass} />

          <div className="space-y-4 pt-1">
            <button type="submit"
              className="w-full rounded bg-[#DB4444] py-4 text-base font-medium text-white transition-colors hover:bg-[#c23a3a]">
              Create Account
            </button>

            <button type="button"
              className="flex w-full items-center justify-center gap-4 rounded border border-black/40 py-4 text-base transition-colors hover:bg-black/5">
              <svg className="h-6 w-6" viewBox="0 0 48 48" aria-hidden="true">
                <path fill="#FFC107" d="M43.6 20.100H42V20H24v8h11.300A12 12 0 0 1 12 24a12 12 0 0 1 12-12c3.1 0 5.8 1.2 7.9 3l5.7-5.700A20 20 0 0 0 24 4a20 20 0 1 0 19.6 16.100Z" />
                <path fill="#FF3D00" d="m6.3 14.7 6.6 4.800A12 12 0 0 1 24 12c3.1 0 5.8 1.2 7.9 3l5.7-5.700A20 20 0 0 0 6.3 14.700Z" />
                <path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.200l-6.2-5.200A12 12 0 0 1 12.7 28l-6.5 5A20 20 0 0 0 24 44Z" />
                <path fill="#1976D2" d="M43.6 20.100H42V20H24v8h11.300a12 12 0 0 1-4.1 5.600l6.2 5.200C37 39.2 44 34 44 24c0-1.3-.1-2.6-.4-3.900Z" />
              </svg>
              Sign up with Google
            </button>
          </div>
        </form>

        <p className="mt-8 flex items-center justify-center gap-4 text-base text-black/70">
          Already have account?
          <Link href="/login" className="border-b border-black/50 pb-1 text-black">Log in</Link>
        </p>
      </div>
    </section>
  );
}
