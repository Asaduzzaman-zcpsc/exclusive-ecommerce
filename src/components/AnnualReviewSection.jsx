import { DollarIcon, GiftBagIcon, MoneyBagIcon, StoreIcon } from "./Icons";

const stats = [
  { id: 1, icon: StoreIcon, value: "10.5k", label: "Sallers active our site" },
  { id: 2, icon: DollarIcon, value: "33k", label: "Monthly Product Sale", highlight: true },
  { id: 3, icon: GiftBagIcon, value: "45.5k", label: "Customer active in our site" },
  { id: 4, icon: MoneyBagIcon, value: "25k", label: "Annual gross sale in our site" },
];

export default function AnnualReviewSection({ items = stats }) {
  return (
    <section className="mx-auto w-full max-w-[1170px] px-4 py-10">
      <div className="grid gap-[30px] sm:grid-cols-2 lg:grid-cols-4">
        {items.map(({ id, icon: Icon, value, label, highlight }) => (
          <div
            key={id}
            className={`flex h-[230px] flex-col items-center justify-center rounded border transition-all duration-200 ${
              highlight
                ? "border-[#DB4444] bg-[#DB4444] text-white shadow-[0_8px_20px_rgba(219,68,68,0.3)]"
                : "border-black/30 bg-white text-black hover:border-[#DB4444] hover:bg-[#DB4444] hover:text-white"
            } group`}
          >
            <span
              className={`grid h-20 w-20 place-items-center rounded-full ${
                highlight ? "bg-white/40" : "bg-black/25 group-hover:bg-white/40"
              }`}
            >
              <span
                className={`grid h-[58px] w-[58px] place-items-center rounded-full ${
                  highlight ? "bg-white text-black" : "bg-black text-white group-hover:bg-white group-hover:text-black"
                }`}
              >
                <Icon className="h-8 w-8" />
              </span>
            </span>
            <p className="mt-6 text-[32px] font-bold leading-8 tracking-wider">{value}</p>
            <p className="mt-3 text-base">{label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
