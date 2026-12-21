import Link from "next/link";
import { isFilled } from "@prismicio/client";
import { PrismicRichText } from "@prismicio/react";
import { NavigateLogo } from "@/components/NavigateLogo";
import type { SiteNav } from "@/lib/site-nav";

/*
 * Footer, per the brief: Trust, Privacy, Cookies, Accessibility, Contact,
 * company details and all three routes. The region selector the brief also
 * lists waits for the regional content model.
 */
export function SiteFooter({ nav }: { nav: SiteNav }) {
	const link =
		"rounded-sm hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white";

	return (
		<footer className="mt-16 bg-ink text-white">
			<div className="mx-auto grid max-w-7xl gap-10 px-5 py-14 md:grid-cols-12 md:px-6">
				<div className="md:col-span-4">
					<Link href="/" className={`inline-block ${link}`}>
						<NavigateLogo tone="reverse" className="h-8 w-auto" title="Navigate home" />
					</Link>
				</div>

				{nav.audiences.length > 0 && (
					<nav aria-label="Who it’s for" className="md:col-span-3">
						<h2 className="text-sm font-semibold text-white/60">Who it’s for</h2>
						<ul className="mt-3 space-y-2">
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
						<h2 className="text-sm font-semibold text-white/60">Navigate</h2>
						<ul className="mt-3 space-y-2">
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
						<h2 className="text-sm font-semibold text-white/60">Trust and contact</h2>
						<ul className="mt-3 space-y-2">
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
					<div className="mx-auto max-w-7xl space-y-2 px-5 py-6 text-sm leading-[1.3125rem] text-white/70 md:px-6 [&_a]:underline">
						<PrismicRichText field={nav.company} />
					</div>
				</div>
			)}
		</footer>
	);
}
