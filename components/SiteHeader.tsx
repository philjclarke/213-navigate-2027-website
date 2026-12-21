"use client";

import { Suspense, useId, useState, type KeyboardEvent } from "react";
import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { NavigateLogo } from "@/components/NavigateLogo";
import {
	isAudience,
	type Audience,
	type AudienceNav,
	type SiteNav,
} from "@/lib/site-nav";

/*
 * Two tiers, per the brief (01-Start, Shared components):
 * - The global bar on every page: logo, the three audiences, main links,
 *   Log in and Book a demo.
 * - The audience bar, only inside an audience: its name and section links.
 *
 * The audience comes from the path (/colleges/...), or on a page shared
 * between audiences from ?audience= ("Preserve choice in URL"). Reading the
 * query needs a Suspense boundary; the fallback is the same header worked
 * out from the path alone, so the static HTML is right for every hub.
 */
export function SiteHeader({ nav }: { nav: SiteNav }) {
	return (
		<Suspense fallback={<Header nav={nav} queryAudience={null} />}>
			<HeaderWithQuery nav={nav} />
		</Suspense>
	);
}

function HeaderWithQuery({ nav }: { nav: SiteNav }) {
	const query = useSearchParams().get("audience");
	return <Header nav={nav} queryAudience={isAudience(query) ? query : null} />;
}

/** Underline colour for each audience's link in the global bar. */
const routeStyle: Record<Audience, string> = {
	colleges: "text-colleges shadow-[inset_0_-2px] shadow-colleges",
	schools: "text-schools shadow-[inset_0_-2px] shadow-schools",
	councils: "text-councils shadow-[inset_0_-2px] shadow-councils",
};

const focusRing =
	"focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink";

function Header({
	nav,
	queryAudience,
}: {
	nav: SiteNav;
	queryAudience: Audience | null;
}) {
	const pathname = usePathname();
	const current =
		nav.audiences.find((a) => isWithin(pathname, a.hubHref)) ??
		nav.audiences.find((a) => a.audience === queryAudience) ??
		null;

	const [menuOpen, setMenuOpen] = useState(false);
	const menuId = useId();
	const closeOnEscape = (event: KeyboardEvent) => {
		if (event.key === "Escape") setMenuOpen(false);
	};

	const demoHref = nav.demo && withAudience(nav.demo.href, current?.audience);

	return (
		<header data-audience={current?.audience} onKeyDown={closeOnEscape} className="text-ink">
			<div className="border-b border-ink/10 bg-white">
				<div className="mx-auto flex max-w-7xl items-center gap-4 lg:gap-6 px-5 py-3 md:px-6 lg:py-4">
					<Link href="/" className={`shrink-0 ${focusRing}`}>
						<NavigateLogo className="h-8 w-auto lg:h-9" title="Navigate home" />
					</Link>

					<nav aria-label="Main" className="hidden lg:block">
						<ul className="flex items-center gap-7 text-base">
							{nav.audiences.length > 0 && (
								<li>
									<ul
										aria-label="Who it’s for"
										className="flex gap-5 border-l border-ink/15 pl-6"
									>
										{nav.audiences.map((a) => (
											<li key={a.audience}>
												<Link
													href={a.hubHref}
													aria-current={ariaCurrent(pathname, a, current)}
													className={`block py-1 font-medium hover:text-ink/70 ${focusRing} ${
														a === current ? routeStyle[a.audience] : ""
													}`}
												>
													{a.label}
												</Link>
											</li>
										))}
									</ul>
								</li>
							)}
							{nav.main.map((link) => (
								<li key={link.href}>
									<Link
										href={link.href}
										aria-current={isWithin(pathname, link.href) ? "page" : undefined}
										className={`block py-1 hover:text-ink/70 ${focusRing}`}
									>
										{link.label}
									</Link>
								</li>
							))}
						</ul>
					</nav>

					<div className="ml-auto flex items-center gap-4 text-base">
						{nav.login && (
							<a
								href={nav.login.href}
								className={`hidden text-ink/75 hover:text-ink lg:block ${focusRing}`}
							>
								{nav.login.label}
							</a>
						)}
						{nav.demo && demoHref && (
							<Link
								href={demoHref}
								className="whitespace-nowrap rounded-md bg-accent px-3 py-2 max-[359px]:hidden text-[0.9375rem] font-semibold text-white focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-ink lg:px-4"
							>
								{nav.demo.label}
							</Link>
						)}
						<button
							type="button"
							aria-expanded={menuOpen}
							aria-controls={menuId}
							onClick={() => setMenuOpen((open) => !open)}
							className={`flex items-center gap-2 py-2 font-semibold lg:hidden ${focusRing}`}
						>
							<MenuIcon open={menuOpen} />
							Menu
						</button>
					</div>
				</div>

				{menuOpen && (
					<MobileMenu
						id={menuId}
						nav={nav}
						pathname={pathname}
						current={current}
						demoHref={demoHref || undefined}
						onNavigate={() => setMenuOpen(false)}
					/>
				)}
			</div>

			{current && current.sections.length > 0 && (
				<AudienceBar audience={current} pathname={pathname} />
			)}
		</header>
	);
}

/** The audience's name and section links; a disclosure below lg. */
function AudienceBar({
	audience,
	pathname,
}: {
	audience: AudienceNav;
	pathname: string;
}) {
	const [open, setOpen] = useState(false);
	const listId = useId();
	const here = audience.sections.find((s) => isWithin(pathname, s.href));
	const onHub = isWithin(pathname, audience.hubHref, true);

	const sectionLinks = audience.sections.map((section) => (
		<li key={section.href}>
			<Link
				href={withAudience(section.href, audience.audience, audience.hubHref)}
				aria-current={section === here ? "page" : undefined}
				onClick={() => setOpen(false)}
				className={`block py-2 hover:text-ink lg:py-1 ${focusRing} ${
					section === here
						? "font-semibold text-ink shadow-[inset_0_-2px] shadow-ink"
						: "text-ink/75"
				}`}
			>
				{section.label}
			</Link>
		</li>
	));

	return (
		<nav
			aria-label={audience.name}
			onKeyDown={(event) => {
				if (event.key === "Escape") setOpen(false);
			}}
			className="border-t-[3px] border-b border-t-accent border-b-ink/10 bg-white"
		>
			<div className="mx-auto max-w-7xl px-5 md:px-6">
				<div className="flex items-center gap-8 py-2.5 lg:py-3">
					<Link
						href={audience.hubHref}
						aria-current={onHub ? "page" : undefined}
						className={`shrink-0 font-bold text-accent ${focusRing}`}
					>
						{audience.name}
					</Link>
					{here && (
						<span className="truncate text-ink/70 lg:hidden">· {here.label}</span>
					)}
					<ul className="hidden flex-wrap gap-x-5 gap-y-1 text-[0.9375rem] lg:flex">
						{sectionLinks}
					</ul>
					<button
						type="button"
						aria-expanded={open}
						aria-controls={listId}
						onClick={() => setOpen((o) => !o)}
						className={`ml-auto flex shrink-0 items-center gap-1 py-1 text-[0.9375rem] font-semibold lg:hidden ${focusRing}`}
					>
						Sections
						<Chevron open={open} />
					</button>
				</div>
				{open && (
					<ul id={listId} className="border-t border-ink/10 py-2 lg:hidden">
						{sectionLinks}
					</ul>
				)}
			</div>
		</nav>
	);
}

function MobileMenu({
	id,
	nav,
	pathname,
	current,
	demoHref,
	onNavigate,
}: {
	id: string;
	nav: SiteNav;
	pathname: string;
	current: AudienceNav | null;
	/** Also shown in the menu, for screens under 360px where the header hides it. */
	demoHref?: string;
	onNavigate: () => void;
}) {
	const item = `block py-3 ${focusRing}`;
	return (
		<nav id={id} aria-label="Main" className="border-t border-ink/10 lg:hidden">
			<div className="mx-auto max-w-7xl px-5 pb-4 md:px-6">
				{nav.audiences.length > 0 && (
					<>
						<p className="pt-4 text-sm font-semibold text-ink/70">Who it’s for</p>
						<ul className="divide-y divide-ink/10">
							{nav.audiences.map((a) => (
								<li key={a.audience}>
									<Link
										href={a.hubHref}
										aria-current={ariaCurrent(pathname, a, current)}
										onClick={onNavigate}
										className={`${item} font-semibold ${
											a === current ? routeStyle[a.audience].split(" ")[0] : ""
										}`}
									>
										{a.name}
									</Link>
								</li>
							))}
						</ul>
					</>
				)}
				<ul className="mt-2 divide-y divide-ink/10 border-t border-ink/10">
					{nav.main.map((link) => (
						<li key={link.href}>
							<Link href={link.href} onClick={onNavigate} className={item}>
								{link.label}
							</Link>
						</li>
					))}
					{nav.login && (
						<li>
							<a href={nav.login.href} className={item}>
								{nav.login.label}
							</a>
						</li>
					)}
				</ul>
				{nav.demo && demoHref && (
					<Link
						href={demoHref}
						onClick={onNavigate}
						className="mt-4 hidden w-full justify-center rounded-md bg-accent px-4 py-3 font-semibold text-white focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-ink max-[359px]:flex"
					>
						{nav.demo.label}
					</Link>
				)}
			</div>
		</nav>
	);
}

function ariaCurrent(
	pathname: string,
	audience: AudienceNav,
	current: AudienceNav | null,
) {
	if (isWithin(pathname, audience.hubHref, true)) return "page" as const;
	return audience === current ? ("true" as const) : undefined;
}

/** True if pathname is href's path or (unless exact) below it. */
function isWithin(pathname: string, href: string, exact = false) {
	if (!href.startsWith("/")) return false;
	const path = href.split(/[?#]/)[0].replace(/\/$/, "") || "/";
	if (pathname === path) return true;
	return !exact && path !== "/" && pathname.startsWith(`${path}/`);
}

/**
 * Adds ?audience= to an internal link outside the audience's own section,
 * so a shared page (e.g. /placements) keeps the visitor's audience.
 */
function withAudience(href: string, audience?: Audience, hubHref?: string) {
	if (!audience || !href.startsWith("/")) return href;
	if (hubHref && isWithin(href.split(/[?#]/)[0], hubHref)) return href;
	if (/[?&]audience=/.test(href)) return href;
	const [beforeHash, hash] = href.split("#");
	const joiner = beforeHash.includes("?") ? "&" : "?";
	return `${beforeHash}${joiner}audience=${audience}${hash ? `#${hash}` : ""}`;
}

function MenuIcon({ open }: { open: boolean }) {
	return (
		<svg aria-hidden width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round">
			{open ? (
				<path d="M5 5l10 10M15 5L5 15" />
			) : (
				<path d="M3 6h14M3 10h14M3 14h14" />
			)}
		</svg>
	);
}

function Chevron({ open }: { open: boolean }) {
	return (
		<svg
			aria-hidden
			width="16"
			height="16"
			viewBox="0 0 16 16"
			fill="none"
			stroke="currentColor"
			strokeWidth="1.75"
			strokeLinecap="round"
			strokeLinejoin="round"
			className={`transition-transform duration-200 motion-reduce:transition-none ${open ? "rotate-180" : ""}`}
		>
			<path d="M4 6l4 4 4-4" />
		</svg>
	);
}

