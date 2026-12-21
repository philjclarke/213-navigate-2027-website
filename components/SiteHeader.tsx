"use client";

import {
	Suspense,
	useEffect,
	useId,
	useRef,
	useState,
	type FocusEvent,
	type KeyboardEvent,
} from "react";
import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { NavigateLogo } from "@/components/NavigateLogo";
import { ArrowMark } from "@/components/ArrowMark";
import {
	isAudience,
	type Audience,
	type AudienceNav,
	type SiteNav,
} from "@/lib/site-nav";

/*
 * One bar on every page: logo, the three audiences, main links, Log in and
 * Book a demo. Each audience opens a menu of its sections (a disclosure:
 * click or Enter to open, Escape or a click elsewhere to close), so the
 * audience's pages are one step from anywhere and there's no second bar.
 * The current audience is underlined in its colour.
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
	const [openAudience, setOpenAudience] = useState<Audience | null>(null);
	const menuId = useId();
	const closeOnEscape = (event: KeyboardEvent) => {
		if (event.key === "Escape") setMenuOpen(false);
	};

	// A click anywhere outside the header closes an open audience menu.
	const headerRef = useRef<HTMLElement>(null);
	useEffect(() => {
		if (!openAudience) return;
		const close = (event: PointerEvent) => {
			if (!headerRef.current?.contains(event.target as Node)) setOpenAudience(null);
		};
		document.addEventListener("pointerdown", close);
		return () => document.removeEventListener("pointerdown", close);
	}, [openAudience]);

	const demoHref = nav.demo && withAudience(nav.demo.href, current?.audience);

	return (
		<header ref={headerRef} data-audience={current?.audience} onKeyDown={closeOnEscape} className="text-ink">
			<div className="relative border-b border-ink/10 bg-white">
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
											<AudienceMenu
												key={a.audience}
												audience={a}
												pathname={pathname}
												current={current}
												open={openAudience === a.audience}
												onToggle={(open) => setOpenAudience(open ? a.audience : null)}
											/>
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
		</header>
	);
}

/**
 * One audience in the bar: a button that opens a full-width menu with the
 * audience's name, its one-line description, a link to its hub and its
 * section pages. The menu follows its button in the page, so Tab moves
 * into it; tabbing out of it closes it.
 */
function AudienceMenu({
	audience,
	pathname,
	current,
	open,
	onToggle,
}: {
	audience: AudienceNav;
	pathname: string;
	current: AudienceNav | null;
	open: boolean;
	onToggle: (open: boolean) => void;
}) {
	const panelId = useId();
	const buttonRef = useRef<HTMLButtonElement>(null);
	const here = audience.sections.find((s) => isWithin(pathname, s.href));
	const onHub = isWithin(pathname, audience.hubHref, true);

	const onKeyDown = (event: KeyboardEvent) => {
		if (event.key === "Escape" && open) {
			event.stopPropagation();
			onToggle(false);
			buttonRef.current?.focus();
		}
	};
	const onBlur = (event: FocusEvent<HTMLLIElement>) => {
		if (open && !event.currentTarget.contains(event.relatedTarget as Node | null)) onToggle(false);
	};

	return (
		<li data-audience={audience.audience} onKeyDown={onKeyDown} onBlur={onBlur}>
			<button
				ref={buttonRef}
				type="button"
				aria-expanded={open}
				aria-controls={panelId}
				onClick={() => onToggle(!open)}
				className={`flex items-center gap-1 py-1 font-medium hover:text-ink/70 ${focusRing} ${
					audience === current || open ? routeStyle[audience.audience] : ""
				}`}
			>
				{audience.label}
				<Chevron open={open} />
			</button>
			{open && (
				<div
					id={panelId}
					className="animate-drop-in absolute inset-x-0 top-full z-40 border-t-[3px] border-b border-t-accent border-b-ink/10 bg-white shadow-[0_24px_48px_-24px_rgb(16_28_50/0.25)]"
				>
					<div className="mx-auto grid max-w-7xl grid-cols-12 gap-6 px-6 pt-10 pb-12">
						<div className="col-span-4 pr-6">
							<p className="font-display text-3xl font-medium tracking-tight">{audience.name}</p>
							{audience.description && (
								<p className="mt-3 max-w-[38ch] text-base leading-7 text-ink/75">
									{audience.description}
								</p>
							)}
							<Link
								href={audience.hubHref}
								aria-current={onHub ? "page" : undefined}
								onClick={() => onToggle(false)}
								className={`group mt-6 inline-flex items-center gap-2 font-semibold text-accent ${focusRing}`}
							>
								{audience.name} overview
								<ArrowMark />
							</Link>
						</div>
						{audience.sections.length > 0 && (
							<ul
								aria-label={`${audience.name} sections`}
								className="col-span-8 grid grid-cols-3 content-start gap-x-6 border-l border-ink/10 pl-10"
							>
								{audience.sections.map((section) => (
									<li key={section.href}>
										<Link
											href={withAudience(section.href, audience.audience, audience.hubHref)}
											aria-current={section === here ? "page" : undefined}
											onClick={() => onToggle(false)}
											className={`block py-2 text-base hover:text-accent ${focusRing} ${
												section === here ? "font-semibold text-accent" : ""
											}`}
										>
											{section.label}
										</Link>
									</li>
								))}
							</ul>
						)}
					</div>
				</div>
			)}
		</li>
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
								<MobileAudience
									key={a.audience}
									audience={a}
									pathname={pathname}
									current={current}
									onNavigate={onNavigate}
								/>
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

/** An audience in the mobile menu: its name opens its hub and section links. */
function MobileAudience({
	audience,
	pathname,
	current,
	onNavigate,
}: {
	audience: AudienceNav;
	pathname: string;
	current: AudienceNav | null;
	onNavigate: () => void;
}) {
	const [open, setOpen] = useState(audience === current);
	const listId = useId();
	const here = audience.sections.find((s) => isWithin(pathname, s.href));
	const link = `block py-2.5 ${focusRing}`;

	return (
		<li data-audience={audience.audience}>
			<button
				type="button"
				aria-expanded={open}
				aria-controls={listId}
				onClick={() => setOpen((o) => !o)}
				className={`flex w-full items-center justify-between py-3 text-left font-semibold ${focusRing} ${
					audience === current ? "text-accent" : ""
				}`}
			>
				{audience.name}
				<Chevron open={open} />
			</button>
			{open && (
				<ul id={listId} className="mb-3 border-l-[3px] border-accent pl-4">
					<li>
						<Link
							href={audience.hubHref}
							aria-current={ariaCurrent(pathname, audience, current) === "page" ? "page" : undefined}
							onClick={onNavigate}
							className={`group inline-flex items-center gap-2 font-semibold text-accent ${link}`}
						>
							{audience.name} overview
							<ArrowMark />
						</Link>
					</li>
					{audience.sections.map((section) => (
						<li key={section.href}>
							<Link
								href={withAudience(section.href, audience.audience, audience.hubHref)}
								aria-current={section === here ? "page" : undefined}
								onClick={onNavigate}
								className={`${link} ${section === here ? "font-semibold text-accent" : ""}`}
							>
								{section.label}
							</Link>
						</li>
					))}
				</ul>
			)}
		</li>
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

