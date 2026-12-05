import { ArrowLeft, ArrowRight } from "lucide-react";

export default function ArrowButtons({ onPrev, onNext, prevDisabled, nextDisabled }) {
  const cls =
    "flex h-[46px] w-[46px] items-center justify-center rounded-full bg-[#F5F5F5] transition-colors hover:bg-black/10 disabled:opacity-40";
  return (
    <div className="flex gap-2">
      <button type="button" aria-label="Previous" onClick={onPrev} disabled={prevDisabled} className={cls}>
        <ArrowLeft className="h-6 w-6" />
      </button>
      <button type="button" aria-label="Next" onClick={onNext} disabled={nextDisabled} className={cls}>
        <ArrowRight className="h-6 w-6" />
      </button>
    </div>
  );
}
