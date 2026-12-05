import { StarIcon } from "./Icons";

/** Star rating with support for partial (e.g. 4.5) stars. */
export default function Rating({ value = 0, count, size = "w-5 h-5" }) {
  return (
    <div className="flex items-center gap-2">
      <div className="flex gap-0.5" aria-label={`${value} out of 5 stars`}>
        {[0, 1, 2, 3, 4].map((i) => {
          const fill = Math.max(0, Math.min(1, value - i)) * 100;
          return (
            <span key={i} className="relative inline-block">
              <StarIcon className={`${size} text-black/25`} />
              <span
                className="absolute inset-0 overflow-hidden"
                style={{ width: `${fill}%` }}
              >
                <StarIcon className={`${size} text-[#FFAD33]`} />
              </span>
            </span>
          );
        })}
      </div>
      {count !== undefined && (
        <span className="text-sm font-semibold text-black/50">({count})</span>
      )}
    </div>
  );
}
