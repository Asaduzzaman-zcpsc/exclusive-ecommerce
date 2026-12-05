import Image from "next/image";
import { EyeIcon, HeartIcon } from "./Icons";
import Rating from "./Rating";

const defaultItems = [
  { id: 1, name: "HAVIT HV-G92 Gamepad", image: "/images/gamepad.png", price: 120, oldPrice: 160, discount: 40, rating: 5, reviews: 88 },
  { id: 2, name: "AK-900 Wired Keyboard", image: "/images/keyboard.png", price: 960, oldPrice: 1160, discount: 35, rating: 4, reviews: 75 },
  { id: 3, name: "IPS LCD Gaming Monitor", image: "/images/monitor.png", price: 370, oldPrice: 400, discount: 30, rating: 5, reviews: 99 },
  { id: 4, name: "RGB liquid CPU Cooler", image: "/images/cooler.png", price: 160, oldPrice: 170, rating: 4.5, reviews: 65 },
];

export function ProductCard({ item }) {
  return (
    <div className="group w-full pb-[140px]">
      <div className="relative flex h-[250px] items-center justify-center overflow-hidden rounded bg-[#F5F5F5]">
        {item.discount && (
          <span className="absolute left-3 top-3 rounded bg-[#DB4444] px-3 py-1 text-xs text-white">
            -{item.discount}%
          </span>
        )}

        <div className="absolute right-3 top-3 flex flex-col gap-2">
          <button aria-label="Add to wishlist" className="grid h-[34px] w-[34px] place-items-center rounded-full bg-white hover:bg-[#DB4444] hover:text-white">
            <HeartIcon className="h-5 w-5" />
          </button>
          <button aria-label="Quick view" className="grid h-[34px] w-[34px] place-items-center rounded-full bg-white hover:bg-[#DB4444] hover:text-white">
            <EyeIcon className="h-5 w-5" />
          </button>
        </div>

        <Image
          src={item.image}
          alt={item.name}
          width={180}
          height={180}
          className="h-[180px] w-[180px] object-contain"
        />

        <button className="absolute inset-x-0 bottom-0 translate-y-full bg-black py-2.5 text-base font-medium text-white transition-transform duration-200 group-hover:translate-y-0">
          Add To Cart
        </button>
      </div>

      <h3 className="mt-4 text-base font-medium text-black">{item.name}</h3>
      <div className="mt-2 flex gap-3 text-base font-medium">
        <span className="text-[#DB4444]">${item.price}</span>
        <span className="text-black/50 line-through">${item.oldPrice}</span>
      </div>
      <div className="mt-2">
        <Rating value={item.rating} count={item.reviews} size="w-[18px] h-[18px]" />
      </div>
    </div>
  );
}

export default function RelatedItemSection({ items = defaultItems }) {
  return (
    <section className="mx-auto w-full max-w-[1170px] px-4 py-10">
      <div className="flex items-center gap-4">
        <span className="h-10 w-5 rounded bg-[#DB4444]" />
        <h2 className="font-semibold text-[#DB4444]">Related Item</h2>
      </div>

      <div className="mt-14 grid grid-cols-1 gap-[30px] sm:grid-cols-2 lg:grid-cols-4">
        {items.map((item) => (
          <ProductCard key={item.id} item={item} />
        ))}
      </div>
    </section>
  );
}
