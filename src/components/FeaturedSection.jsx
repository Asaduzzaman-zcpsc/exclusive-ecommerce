import Image from "next/image";
import Link from "next/link";
import SectionHeading from "./ui/SectionHeading";

const items = [
  {
    title: "PlayStation 5",
    text: "Black and White version of the PS5 coming out on sale.",
    image: "/images/featured-ps5.png",
    card: "bg-black sm:col-span-2 lg:row-span-2 min-h-[400px]",
    img: "object-contain object-top",
    pad: "p-8",
  },
  {
    title: "Women’s Collections",
    text: "Featured woman collections that give you another vibe.",
    image: "/images/featured-women.png",
    card: "bg-[#0D0D0D] sm:col-span-2 min-h-[284px]",
    img: "object-contain object-right",
    pad: "p-8 sm:max-w-[60%]",
  },
  {
    title: "Speakers",
    text: "Amazon wireless speakers",
    image: "/images/featured-speakers.png",
    card: "bg-[#0D0D0D] min-h-[284px]",
    img: "object-contain object-top p-4",
    pad: "p-6",
  },
  {
    title: "Perfume",
    text: "GUCCI INTENSE OUD EDP",
    image: "/images/featured-perfume.png",
    card: "bg-[#0D0D0D] min-h-[284px]",
    img: "object-contain object-top p-4",
    pad: "p-6",
  },
];

export default function FeaturedSection() {
  return (
    <section className="container max-w-[1170px] px-4 pt-20">
      <SectionHeading label="Featured" title="New Arrival" />

      <div className="grid gap-[30px] sm:grid-cols-2 lg:h-[600px] lg:grid-cols-4 lg:grid-rows-2">
        {items.map(({ title, text, image, card, img, pad }) => (
          <article key={title} className={`relative overflow-hidden rounded text-white ${card}`}>
            <Image src={image} alt="" fill sizes="(min-width:1024px) 570px, 100vw" className={img} />
            <div className={`absolute inset-x-0 bottom-0 flex flex-col gap-4 ${pad} ${title === "Women’s Collections" ? "top-0 justify-center" : ""}`}>
              <h3 className="font-inter text-[22px] font-semibold tracking-[0.06em] font-inter">{title}</h3>
              <p className="max-w-[242px] text-sm font-poppins">{text}</p>
              <Link href="/shop" className="w-fit border-b border-white pb-1 text-base font-medium font-poppins">Shop Now</Link>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
