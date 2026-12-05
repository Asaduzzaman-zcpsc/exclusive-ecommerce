"use client";

import { useRef, useState } from "react";
import { Camera, Gamepad2, Headphones, Monitor, Smartphone, Watch } from "lucide-react";
import SectionHeading from "./ui/SectionHeading";
import ArrowButtons from "./ui/ArrowButtons";

const categories = [
  { name: "Phones", Icon: Smartphone },
  { name: "Computers", Icon: Monitor },
  { name: "SmartWatch", Icon: Watch },
  { name: "Camera", Icon: Camera },
  { name: "HeadPhones", Icon: Headphones },
  { name: "Gaming", Icon: Gamepad2 },
];

export default function CategorySection() {
  const [active, setActive] = useState("Camera");
  const ref = useRef(null);
  const scroll = (dir) => ref.current?.scrollBy({ left: dir * 200, behavior: "smooth" });

  return (
    <section className="container max-w-[1170px] px-3.75 pt-20">
      <SectionHeading label="Categories" title="Browse By Category">
        {{ right: <ArrowButtons onPrev={() => scroll(-1)} onNext={() => scroll(1)} /> }}
      </SectionHeading>

      <div ref={ref} className="flex gap-[24px] overflow-x-auto pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {categories.map(({ name, Icon }) => {
          const selected = active === name;
          return (
            <button
              key={name}
              type="button"
              onClick={() => setActive(name)}
              aria-pressed={selected}
              className={`flex h-[145px] w-[170px] shrink-0 flex-col items-center justify-center gap-3.75 rounded border transition-colors ${
                selected
                  ? "border-[#DB4444] bg-[#DB4444] text-white"
                  : "border-black/30 hover:border-[#DB4444] hover:bg-[#DB4444] hover:text-white"
              }`}
            >
              <Icon className="h-14 w-14" strokeWidth={1.25} />
              <span className="text-base">{name}</span>
            </button>
          );
        })}
      </div>
      <hr className="mt-16 border-black/30" />
    </section>
  );
}
