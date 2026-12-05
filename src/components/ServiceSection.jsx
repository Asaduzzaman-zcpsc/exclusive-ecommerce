import { Headset, ShieldCheck, Truck } from "lucide-react";

const services = [
  { Icon: Truck, title: "FREE AND FAST DELIVERY", text: "Free delivery for all orders over $140" },
  { Icon: Headset, title: "24/7 CUSTOMER SERVICE", text: "Friendly 24/7 customer support" },
  { Icon: ShieldCheck, title: "MONEY BACK GUARANTEE", text: "We return money within 30 days" },
];

export default function ServiceSection() {
  return (
    <section className="container grid max-w-[943px] gap-12 px-4 py-20 sm:grid-cols-3 sm:gap-8">
      {services.map(({ Icon, title, text }) => (
        <div key={title} className="flex flex-col items-center text-center">
          <span className="flex h-20 w-20 items-center justify-center rounded-full bg-black/30">
            <span className="flex h-[58px] w-[58px] items-center justify-center rounded-full bg-black text-white">
              <Icon className="h-8 w-8" strokeWidth={1.5} />
            </span>
          </span>
          <h3 className="mt-6 text-xl font-semibold font-poppins">{title}</h3>
          <p className="mt-2 text-sm font-poppins">{text}</p>
        </div>
      ))}
    </section>
  );
}
