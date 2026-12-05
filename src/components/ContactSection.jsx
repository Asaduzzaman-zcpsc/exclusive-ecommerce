"use client";

import { useState } from "react";
import Breadcrumb from "./Breadcrumb";
import { MailIcon, PhoneIcon } from "./Icons";

const inputClass =
  "w-full rounded bg-[#F5F5F5] px-4 py-3 text-base outline-none placeholder:text-black/50 focus:ring-2 focus:ring-[#DB4444]/40";

const Required = () => <span className="text-[#DB4444]/60"> *</span>;

export default function ContactSection() {
  const [form, setForm] = useState({ name: "", email: "", phone: "", message: "" });
  const update = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    // TODO: send `form` to your API route
    console.log(form);
  };

  return (
    <section className="mx-auto w-full max-w-[1170px] px-4 pt-20 pb-[140px]">
      <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "Contact" }]} />

      <div className="mt-20 grid gap-8 lg:grid-cols-[340px_1fr]">
        {/* Contact info card (left side of the layout) */}
        <div className="space-y-8 rounded bg-white p-8 shadow-[0_0_30px_rgba(0,0,0,0.05)]">
          <div>
            <div className="flex items-center gap-4">
              <span className="grid h-10 w-10 place-items-center rounded-full bg-[#DB4444] text-white"><PhoneIcon /></span>
              <h3 className="font-medium">Call To Us</h3>
            </div>
            <p className="mt-6 text-sm">We are available 24/7, 7 days a week.</p>
            <p className="mt-4 text-sm">Phone: +8801611112222</p>
          </div>
          <hr className="border-black/30" />
          <div>
            <div className="flex items-center gap-4">
              <span className="grid h-10 w-10 place-items-center rounded-full bg-[#DB4444] text-white"><MailIcon /></span>
              <h3 className="font-medium">Write To Us</h3>
            </div>
            <p className="mt-6 text-sm">Fill out our form and we will contact you within 24 hours.</p>
            <p className="mt-4 text-sm">Emails: customer@exclusive.com</p>
            <p className="mt-4 text-sm">Emails: support@exclusive.com</p>
          </div>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="rounded bg-white p-8 shadow-[0_0_30px_rgba(0,0,0,0.05)]">
          <div className="grid gap-4 md:grid-cols-3">
            {[
              ["name", "Your Name", "text"],
              ["email", "Your Email", "email"],
              ["phone", "Your Phone", "tel"],
            ].map(([name, label, type]) => (
              <label key={name} className="relative block">
                <input
                  required
                  name={name}
                  type={type}
                  value={form[name]}
                  onChange={update}
                  placeholder=" "
                  className={`${inputClass} peer`}
                />
                <span className="pointer-events-none absolute left-4 top-3 text-base text-black/50 peer-[:not(:placeholder-shown)]:hidden peer-focus:hidden">
                  {label}
                  <Required />
                </span>
              </label>
            ))}
          </div>

          <textarea
            name="message"
            value={form.message}
            onChange={update}
            placeholder="Your Message"
            rows={8}
            className={`${inputClass} mt-8 resize-none`}
          />

          <div className="mt-8 flex justify-end">
            <button type="submit" className="rounded bg-[#DB4444] px-12 py-4 font-medium text-white hover:bg-[#c23a3a]">
              Send Message
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}
