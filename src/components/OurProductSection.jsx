"use client";

import { useState } from "react";
import Link from "next/link";
import SectionHeading from "./ui/SectionHeading";
import ArrowButtons from "./ui/ArrowButtons";
import ProductCard from "./ui/ProductCard";
import { ourProducts } from "@/data/products";

const PER_PAGE = 8;

export default function OurProductSection() {
  const [page, setPage] = useState(0);
  const lastPage = Math.ceil(ourProducts.length / PER_PAGE) - 1;
  const items = ourProducts.slice(page * PER_PAGE, (page + 1) * PER_PAGE);

  return (
    <section className="container max-w-[1170px] px-4 pt-20">
      <SectionHeading label="Our Products" title="Explore Our Products">
        {{
          right: (
            <ArrowButtons
              onPrev={() => setPage((p) => p - 1)}
              onNext={() => setPage((p) => p + 1)}
              prevDisabled={page === 0}
              nextDisabled={page >= lastPage}
            />
          ),
        }}
      </SectionHeading>

      <div className="grid gap-x-[30px] gap-y-14 sm:grid-cols-2 lg:grid-cols-4">
        {items.map((product, i) => (
          <ProductCard key={`${product.name}-${i}`} product={product} addToCart />
        ))}
      </div>

      <div className="mt-14 flex justify-center">
        <Link href="/shop" className="rounded bg-[#DB4444] px-12 py-4 text-base font-medium text-white hover:bg-[#c23a3a]">
          View All Products
        </Link>
      </div>
    </section>
  );
}
