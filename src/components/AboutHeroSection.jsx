import Image from "next/image";
import Breadcrumb from "./Breadcrumb";

export default function AboutHeroSection() {
  return (
    <section className="container w-full max-w-[1305px] px-4 pt-20 pb-6">
      <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "About" }]} />

      <div className="mt-10 grid items-center gap-10 lg:grid-cols-2">
        <div className="max-w-[525px]">
          <h1 className="text-4xl font-semibold tracking-[0.12em] sm:text-5xl">Our Story</h1>
          <div className="mt-10 space-y-6 text-base leading-[26px]">
            <p>
              Launced in 2015, Exclusive is South Asia&apos;s premier online shopping marketplace
              with an active presence in Bangladesh. Supported by wide range of tailored
              marketing, data and service solutions, Exclusive has 10,500 sallers and 300 brands
              and serves 3 millioons customers across the region.
            </p>
            <p>
              Exclusive has more than 1 Million products to offer, growing at a very fast. Exclusive
              offers a diverse assotment in categories ranging from consumer.
            </p>
          </div>
        </div>

        <div className="relative h-[400px] overflow-hidden rounded-l lg:h-[609px]">
          <Image
            src="/images/about-hero.png"
            alt="Two women shopping with bags"
            fill
            sizes="(min-width: 1024px) 705px, 100vw"
            className="object-cover"
            priority
          />
        </div>
      </div>
    </section>
  );
}
