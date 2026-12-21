import Link from "next/link";

export default function NotFound() {
  return (
    <section className="mx-auto max-w-7xl px-5 py-20 md:px-6 md:py-28">
      <h1 className="max-w-3xl text-[2.75rem] leading-[1.05] font-bold tracking-tight text-balance md:text-6xl">
        We can’t find that page
      </h1>
      <p className="mt-6 max-w-[65ch] text-ink/80">
        It may have moved, or the address may be mistyped. Start from one of
        these instead.
      </p>
      <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-3 font-medium">
        {[
          ["/", "Home"],
          ["/colleges", "FE colleges"],
          ["/schools", "Schools"],
          ["/councils", "Local authorities"],
        ].map(([href, label]) => (
          <li key={href}>
            <Link
              href={href}
              className="rounded-sm underline decoration-1 underline-offset-4 hover:decoration-2 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink"
            >
              {label}
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
