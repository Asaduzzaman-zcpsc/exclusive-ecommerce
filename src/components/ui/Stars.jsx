import { Star } from "lucide-react";

export default function Stars({ rating = 0, reviews }) {
  return (
    <div className="flex items-center gap-1" aria-label={`${rating} out of 5 stars`}>
      {[0, 1, 2, 3, 4].map((i) => {
        const fill = Math.max(0, Math.min(1, rating - i)) * 100;
        return (
          <span key={i} className="relative h-5 w-5">
            <Star className="absolute inset-0 h-5 w-5 fill-black/25 text-transparent" />
            <span className="absolute inset-0 overflow-hidden" style={{ width: `${fill}%` }}>
              <Star className="h-5 w-5 fill-[#FFAD33] text-transparent" />
            </span>
          </span>
        );
      })}
      {reviews != null && <span className="ml-2 text-sm font-semibold text-black/50">({reviews})</span>}
    </div>
  );
}
