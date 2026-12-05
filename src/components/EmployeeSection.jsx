"use client";

import { useState } from "react";
import Image from "next/image";
import { InstagramIcon, LinkedinIcon, TwitterIcon } from "./Icons";

const team = [
  { id: 1, name: "Tom Cruise", role: "Founder & Chairman", image: "/images/team-1.png" },
  { id: 2, name: "Emma Watson", role: "Managing Director", image: "/images/team-2.png" },
  { id: 3, name: "Will Smith", role: "Product Designer", image: "/images/team-3.png" },
  { id: 4, name: "Team Member 4", role: "Developer", image: "/images/team-1.png" },
  { id: 5, name: "Team Member 5", role: "Marketing Lead", image: "/images/team-2.png" },
  { id: 6, name: "Team Member 6", role: "Support Lead", image: "/images/team-3.png" },
  { id: 7, name: "Team Member 7", role: "Sales Manager", image: "/images/team-1.png" },
];

const PER_PAGE = 3;

export default function EmployeeSection({ members = team }) {
  const pages = Math.max(1, members.length - PER_PAGE + 1); // one dot per slide position
  const [page, setPage] = useState(0);
  const visible = members.slice(page, page + PER_PAGE);

  return (
    <section className="mx-auto w-full max-w-[1170px] px-4 py-10">
      <div className="grid gap-[30px] md:grid-cols-3">
        {visible.map((m) => (
          <article key={m.id}>
            <div className="flex h-[430px] items-end justify-center overflow-hidden rounded bg-[#F5F5F5]">
              <Image src={m.image} alt={m.name} width={300} height={400} className="h-[400px] w-auto object-contain object-bottom" />
            </div>
            <h3 className="mt-8 text-[32px] font-medium tracking-wider">{m.name}</h3>
            <p className="mt-2 text-base">{m.role}</p>
            <div className="mt-4 flex gap-4">
              <a href="#" aria-label="Twitter" className="hover:text-[#DB4444]"><TwitterIcon /></a>
              <a href="#" aria-label="Instagram" className="hover:text-[#DB4444]"><InstagramIcon /></a>
              <a href="#" aria-label="LinkedIn" className="hover:text-[#DB4444]"><LinkedinIcon /></a>
            </div>
          </article>
        ))}
      </div>

      <div className="mt-14 flex justify-center gap-3">
        {Array.from({ length: pages }).map((_, i) => (
          <button
            key={i}
            aria-label={`Go to slide ${i + 1}`}
            onClick={() => setPage(i)}
            className={`h-3 w-3 rounded-full ${
              page === i ? "bg-[#DB4444] ring-2 ring-white outline outline-1 outline-black/25" : "bg-black/25"
            }`}
          />
        ))}
      </div>
    </section>
  );
}
