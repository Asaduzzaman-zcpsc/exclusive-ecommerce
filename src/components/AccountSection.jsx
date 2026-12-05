"use client";

import { useState } from "react";
import Link from "next/link";
import Breadcrumb from "./Breadcrumb";

const inputClass =
  "w-full rounded bg-[#F5F5F5] px-4 py-3 text-base outline-none placeholder:text-black/50 focus:ring-2 focus:ring-[#DB4444]/40";

export default function AccountSection({ user = { firstName: "Md", lastName: "Rimel", email: "rimel1111@gmail.com", address: "Kingston, 5236, United State" } }) {
  const [form, setForm] = useState({ ...user, currentPassword: "", newPassword: "", confirmPassword: "" });
  const update = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (form.newPassword !== form.confirmPassword) return alert("Passwords do not match");
    // TODO: send `form` to your API route
    console.log(form);
  };

  return (
    <section className="container w-full max-w-[1170px] px-4 pt-20 pb-[140px]">
      <div className="flex items-center justify-between">
        <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "My Account" }]} />
        <p className="text-sm">
          Welcome! <span className="text-[#DB4444]">{user.firstName} {user.lastName}</span>
        </p>
      </div>

      <div className="mt-20 grid gap-8 lg:grid-cols-[250px_1fr]">
        {/* Sidebar */}
        <aside className="space-y-6 text-base">
          <div>
            <h3 className="font-medium">Manage My Account</h3>
            <ul className="mt-4 space-y-2 pl-9 text-black/50">
              <li className="text-[#DB4444]">My Profile</li>
              <li><Link href="/account/address" className="hover:text-black">Address Book</Link></li>
              <li><Link href="/account/payment" className="hover:text-black">My Payment Options</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="font-medium">My Orders</h3>
            <ul className="mt-4 space-y-2 pl-9 text-black/50">
              <li><Link href="/account/returns" className="hover:text-black">My Returns</Link></li>
              <li><Link href="/account/cancellations" className="hover:text-black">My Cancellations</Link></li>
            </ul>
          </div>
          <h3 className="font-medium"><Link href="/wishlist">My WishList</Link></h3>
        </aside>

        {/* Form */}
        <form onSubmit={handleSubmit} className="rounded bg-white px-8 py-10 shadow-[0_0_30px_rgba(0,0,0,0.05)] md:px-20">
          <h2 className="text-xl font-medium text-[#DB4444]">Edit Your Profile</h2>

          <div className="mt-4 grid gap-x-12 gap-y-6 md:grid-cols-2">
            {[
              ["firstName", "First Name", "text"],
              ["lastName", "Last Name", "text"],
              ["email", "Email", "email"],
              ["address", "Address", "text"],
            ].map(([name, label, type]) => (
              <label key={name} className="block">
                <span className="mb-2 block text-base">{label}</span>
                <input name={name} type={type} value={form[name]} onChange={update} className={`${inputClass} text-black/60`} />
              </label>
            ))}
          </div>

          <div className="mt-6">
            <span className="mb-2 block text-base">Password Changes</span>
            <div className="space-y-4">
              <input name="currentPassword" type="password" placeholder="Current Password" value={form.currentPassword} onChange={update} className={inputClass} />
              <input name="newPassword" type="password" placeholder="New Password" value={form.newPassword} onChange={update} className={inputClass} />
              <input name="confirmPassword" type="password" placeholder="Confirm New Password" value={form.confirmPassword} onChange={update} className={inputClass} />
            </div>
          </div>

          <div className="mt-6 flex items-center justify-end gap-8">
            <button type="button" onClick={() => setForm({ ...user, currentPassword: "", newPassword: "", confirmPassword: "" })} className="hover:text-[#DB4444]">
              Cancel
            </button>
            <button type="submit" className="rounded bg-[#DB4444] px-12 py-4 font-medium text-white hover:bg-[#c23a3a]">
              Save Changes
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}
