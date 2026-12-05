import Link from "next/link";


export default function NotFoundSection() {
  return (
    <section className="mx-auto w-full max-w-[1170px] px-4 py-20">
      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="flex items-center gap-3 text-sm">
        <Link href="/" className="text-black/50 hover:text-black">
          Home
        </Link>
        <span className="text-black/50">/</span>
        <span className="text-black">404 Error</span>
      </nav>

      {/* Content */}
      <div className="flex flex-col items-center py-24 text-center sm:py-32">
        <h1 className="text-5xl font-medium tracking-[0.03em] text-red-700 sm:text-7xl md:text-[110px] md:leading-[115px]">
          404 Not Found
        </h1>

        <p className="mt-10 text-base text-black">
          Your visited page not found. You may go home page.
        </p>

        <Link
          href="/"
          className="mt-20 rounded bg-[#DB4444] px-12 py-4 font-medium text-white transition-colors hover:bg-[#c23a3a]"
        >
          Back to home page
        </Link>
      </div>
    </section>
  );
}
