import Link from "next/link";
import SectionHeading from "./ui/SectionHeading";
import ProductCard from "./ui/ProductCard";
import { bestSelling } from "@/data/products";

export default function BestSellingSection() {
  return (
    <section className="container max-w-[1170px] px-4 pt-20">
      <SectionHeading label="This Month" title="Best Selling Products">
        {{
          right: (
            <Link href="/shop" className="rounded bg-[#DB4444] px-12 py-4 text-base font-medium text-white hover:bg-[#c23a3a]">
              View All
            </Link>
          ),
        }}
      </SectionHeading>

      <div className="grid gap-[30px] sm:grid-cols-2 lg:grid-cols-4">
        {bestSelling.map((product) => (
          <ProductCard key={product.name} product={product} stacked />
        ))}
      </div>
    </section>
  );
}
