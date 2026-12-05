export function SectionLabel({ children }) {
  return (
    <div className="mb-5 flex items-center gap-4">
      <span className="h-10 w-5 rounded bg-[#DB4444]" />
      <span className="text-base font-semibold text-[#DB4444]">{children}</span>
    </div>
  );
}

export default function SectionHeading({ label, title, children }) {
  return (
    <div className="mb-10 sm:mb-14">
      <SectionLabel>{label}</SectionLabel>
      <div className="flex flex-wrap items-end justify-between gap-6">
        <div className="flex flex-wrap items-end gap-8 sm:gap-20">
          <h2 className="font-inter text-3xl font-semibold tracking-[0.06em] sm:text-4xl">{title}</h2>
          {children?.left}
        </div>
        {children?.right}
      </div>
    </div>
  );
}
