import Link from "next/link";
import { isFilled } from "@prismicio/client";
import { PrismicRichText } from "@prismicio/react";
import { NavigateLogo } from "@/components/NavigateLogo";
import { ArrowMark } from "@/components/ArrowMark";
import type { SiteNav } from "@/lib/site-nav";

/*
 * Footer, per the brief: Trust, Privacy, Cookies, Accessibility, Contact,
 * company details and all three routes. The region selector the brief also
 * lists waits for the regional content model.
 */
export function SiteFooter({ nav }: { nav: SiteNav }) {
	const link =
		"rounded-sm text-white/85 decoration-1 underline-offset-4 hover:text-white hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white";
	const heading = "text-sm leading-[1.3125rem] font-semibold text-white/60";

	return (
		<footer className="bg-ink text-white">
			<div className="mx-auto grid max-w-7xl grid-cols-2 gap-x-6 gap-y-12 px-5 py-16 md:grid-cols-12 md:px-6 md:py-20">
				<div className="col-span-2 flex flex-col items-start gap-8 md:col-span-4">
					<Link href="/" className="inline-block rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white">
						<NavigateLogo tone="reverse" className="h-10 w-auto" title="Navigate home" />
					</Link>
					{nav.demo && (
						<Link
							href={nav.demo.href}
							className="inline-flex items-center gap-2 rounded-md border border-white/40 px-5 py-2.5 font-semibold transition-colors duration-200 hover:border-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white motion-reduce:transition-none"
						>
							{nav.demo.label}
							<ArrowMark />
						</Link>
					)}
				</div>

				{nav.audiences.length > 0 && (
					<nav aria-label="Who it’s for" className="col-span-2 md:col-span-3">
						<h2 className={heading}>Who it’s for</h2>
						<ul className="mt-4 space-y-2.5">
							{nav.audiences.map((a) => (
								<li key={a.audience}>
									<Link href={a.hubHref} className={link}>
										{a.name}
									</Link>
								</li>
							))}
						</ul>
					</nav>
				)}

				{(nav.main.length > 0 || nav.login) && (
					<nav aria-label="Navigate" className="md:col-span-2">
						<h2 className={heading}>Navigate</h2>
						<ul className="mt-4 space-y-2.5">
							{nav.main.map((item) => (
								<li key={item.href}>
									<Link href={item.href} className={link}>
										{item.label}
									</Link>
								</li>
							))}
							{nav.login && (
								<li>
									<a href={nav.login.href} className={link}>
										{nav.login.label}
									</a>
								</li>
							)}
						</ul>
					</nav>
				)}

				{nav.footer.length > 0 && (
					<nav aria-label="Policies and contact" className="md:col-span-3">
						<h2 className={heading}>Trust and contact</h2>
						<ul className="mt-4 space-y-2.5">
							{nav.footer.map((item) => (
								<li key={item.href}>
									<Link href={item.href} className={link}>
										{item.label}
									</Link>
								</li>
							))}
						</ul>
					</nav>
				)}
			</div>

			{isFilled.richText(nav.company) && (
				<div className="border-t border-white/15">
					<div className="mx-auto max-w-7xl space-y-2 px-5 py-8 text-sm leading-[1.3125rem] text-white/70 md:px-6 [&_a]:underline [&_a]:underline-offset-4">
						<PrismicRichText field={nav.company} />
					</div>
				</div>
			)}
		</footer>
	);
}
