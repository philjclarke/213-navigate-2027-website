import type { Metadata } from "next";
import type { ReactNode } from "react";
import { NavigateLogo } from "@/components/NavigateLogo";
import { Photo } from "@/components/Photo";
import { textLink } from "@/components/styles";
import Link from "next/link";
import { ArrowMark } from "@/components/ArrowMark";

/*
 * Brand reference for the 2027 site. Lives in code, not Prismic, and is
 * kept out of search engines. Colours here mirror app/globals.css; the
 * logo files live in public/brand/logo.
 */

export const metadata: Metadata = {
	title: "Brand | Navigate",
	description: "Navigate’s logo, colour, type, layout and voice for the 2027 website.",
	robots: { index: false, follow: false },
};

const sections = [
	["logo", "Logo"],
	["colour", "Colour"],
	["type", "Type"],
	["layout", "Layout"],
	["components", "Components"],
	["imagery", "Imagery and motion"],
	["voice", "Voice"],
] as const;

export default function BrandPage() {
	return (
		<div className="mx-auto max-w-7xl px-5 pb-8 md:px-6">
			<header className="py-14 md:py-20">
				<p className="font-semibold text-colleges">Brand reference</p>
				<h1 className="mt-3 max-w-4xl text-[2.75rem] leading-[1.05] font-bold tracking-tight text-balance md:text-7xl">
					How Navigate looks and sounds
				</h1>
				<p className="mt-6 max-w-[65ch] text-ink/80">
					The working reference for the 2027 website: logo, colour, type, layout,
					components, imagery and voice. Most of it comes from the brief.
				</p>
				<nav aria-label="On this page" className="mt-8">
					<ul className="flex flex-wrap gap-x-5 gap-y-2 text-base">
						{sections.map(([id, label]) => (
							<li key={id}>
								<a
									href={`#${id}`}
									className="rounded-sm underline decoration-1 underline-offset-4 hover:decoration-2 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink"
								>
									{label}
								</a>
							</li>
						))}
					</ul>
				</nav>
			</header>

			<Section
				id="logo"
				title="Logo"
				intro="A lowercase wordmark whose i is dotted with a teal arrow pointing forward, and an N icon whose right stem rises to the same point. The SVG files are the masters."
			>
				<div className="grid gap-4 md:grid-cols-2">
					<Panel label="Wordmark, black, for light backgrounds">
						<NavigateLogo className="h-14 w-auto md:h-18" />
					</Panel>
					<Panel label="Wordmark, white, for ink and photography" dark>
						<NavigateLogo tone="reverse" className="h-14 w-auto md:h-18" />
					</Panel>
				</div>

				<h3 className="mt-12 text-2xl font-semibold tracking-tight">Icon</h3>
				<p className="mt-2 max-w-[65ch] text-ink/80">
					For the favicon, app icon and social avatar, where the full name won’t fit.
				</p>
				<ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
					{icons.map((icon) => (
						<li key={icon.file}>
							<Panel label={icon.label} dark={icon.dark}>
								{/* eslint-disable-next-line @next/next/no-img-element */}
								<img src={`/brand/logo/${icon.file}.svg`} alt="" className="mx-auto h-20 w-auto" />
							</Panel>
						</li>
					))}
				</ul>

				<div className="mt-4 grid gap-4 md:grid-cols-2">
					<Panel label="Favicon, 32 and 16px">
						<div className="flex items-end gap-4">
							{/* eslint-disable-next-line @next/next/no-img-element */}
							<img src="/brand/logo/navigate-icon-teal.svg" alt="" width={32} height={32} />
							{/* eslint-disable-next-line @next/next/no-img-element */}
							<img src="/brand/logo/navigate-icon-teal.svg" alt="" width={16} height={16} />
						</div>
					</Panel>
					<Panel label="Wordmark at header size, 28px">
						<NavigateLogo className="h-8 w-auto" />
					</Panel>
				</div>

				<div className="mt-12">
					<h3 className="text-2xl font-semibold tracking-tight">Files</h3>
					<p className="mt-2 max-w-[65ch] text-ink/80">
						Use the SVG wherever you can. The PNGs are small, for slides and documents.
					</p>
					<ul className="mt-4 grid gap-x-6 gap-y-2 text-base sm:grid-cols-2 lg:grid-cols-3">
						{logoFiles.map(([file, label]) => (
							<li key={file}>
								{label}:{" "}
								{(["svg", "png"] as const).map((ext, i) => (
									<span key={ext}>
										{i > 0 && " · "}
										<a
											href={`/brand/logo/${file}.${ext}`}
											download
											className="rounded-sm underline decoration-1 underline-offset-4 hover:decoration-2 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink"
										>
											{ext.toUpperCase()}
										</a>
									</span>
								))}
							</li>
						))}
					</ul>
				</div>
			</Section>

			<Section
				id="colour"
				title="Colour"
				intro="Mostly ink on paper, with white product panels. Buttons are always ink; each audience’s accent marks its rules, arrows and links, sparingly. Contrast is worked out against paper, the page background."
			>
				<Swatches title="Core" colours={core} />
				<Swatches title="Audiences" colours={audiences} />
				<Swatches title="Statuses: labelled states only, never decoration" colours={statuses} />
				<ul className="mt-8 max-w-[65ch] list-disc space-y-2 pl-6 text-ink/80">
					<li>Each audience’s colour marks its actions and route: buttons, the audience bar, the current link. The home page uses ink.</li>
					<li>Brand teal is for the logo, illustrations and large display only. For text and buttons, use the darker colleges teal.</li>
					<li>Red, amber and green always come with a word. Colour never carries a meaning on its own.</li>
				</ul>
			</Section>

			<Section
				id="type"
				title="Type"
				intro="Lexend, the typeface of the wordmark, for headings. Figtree, as in the Navigate product, for everything else, with tabular figures so numbers line up. Both are served from this site."
			>
				<div className="divide-y divide-ink/10 border-y border-ink/10">
					<TypeRow spec="H1 · Lexend · 44–84px · bold · 1.05">
						<p className="font-display text-[2.75rem] leading-[1.05] font-bold tracking-tight md:text-[5.25rem]">
							Who still needs a place to start?
						</p>
					</TypeRow>
					<TypeRow spec="H2 · Lexend · 36–54px · semibold">
						<p className="font-display text-4xl font-semibold tracking-tight md:text-[3.375rem] md:leading-[1.1]">
							Start with the exceptions
						</p>
					</TypeRow>
					<TypeRow spec="H3 · Lexend · 24px · semibold">
						<p className="font-display text-2xl font-semibold tracking-tight">Make the experience count twice</p>
					</TypeRow>
					<TypeRow spec="Body · Figtree · 18/28 · regular · 65 characters a line">
						<p className="max-w-[65ch]">
							A timetable tells you what you planned. When a principal asks what
							happened, your team needs a clear answer for each learner.
						</p>
					</TypeRow>
					<TypeRow spec="Caption · Figtree · 14/21">
						<p className="text-sm leading-[1.3125rem] text-ink/70">Concept · Illustrative data</p>
					</TypeRow>
					<TypeRow spec="Tabular figures · Figtree">
						<p className="text-2xl font-semibold">
							<span className="block">1,111 hours</span>
							<span className="block">8,040 hours</span>
						</p>
					</TypeRow>
				</div>
			</Section>

			<Section id="layout" title="Layout" intro="An 8px spacing scale. Twelve columns within 1280px with 24px gutters; four columns with 20px margins below 768px.">
				<div className="flex flex-wrap items-end gap-5">
					{[8, 16, 24, 32, 48, 64, 96].map((n) => (
						<div key={n} className="text-center">
							<div className="bg-colleges/80" style={{ width: n, height: n }} />
							<p className="mt-2 text-sm text-ink/70">{n}</p>
						</div>
					))}
				</div>
				<div className="mt-8 grid grid-cols-4 gap-5 md:grid-cols-12 md:gap-6" aria-hidden>
					{Array.from({ length: 12 }, (_, i) => (
						<div key={i} className={`h-16 bg-colleges/10 ${i >= 4 ? "hidden md:block" : ""}`} />
					))}
				</div>
				<p className="mt-3 text-sm text-ink/70">The grid at this screen width.</p>
			</Section>

			<Section id="components" title="Components" intro="Actions take the current audience’s colour. Focus is always visible.">
				<p className="-mt-4 mb-8 max-w-[65ch] text-ink/80">
					Pages are built from slices in Prismic. See{" "}
					<Link href="/brand/slices" className={textLink}>
						every slice with published content
					</Link>
					.
				</p>
				<div className="grid gap-4 md:grid-cols-2">
					<Panel label="Primary action: ink everywhere">
						<div className="flex flex-wrap gap-3">
							<Button>Book a demo</Button>
						</div>
					</Panel>
					<Panel label="Audience accent: rules, arrows and links">
						<ul className="space-y-3">
							{(["colleges", "schools", "councils"] as const).map((audience) => (
								<li key={audience} data-audience={audience} className="flex items-center gap-4">
									<span aria-hidden className="block h-1 w-10 bg-accent" />
									<span className="text-accent">
										<ArrowMark className="h-3.5!" />
									</span>
									<a href="#components" className={textLink}>
										{audience === "colleges" ? "FE colleges" : audience === "schools" ? "Schools" : "Local authorities"}
									</a>
								</li>
							))}
						</ul>
					</Panel>
					<Panel label="Links and focus">
						<p>
							Read the{" "}
							<a href="#components" className="underline decoration-1 underline-offset-4 hover:decoration-2">
								compliance guide
							</a>
							, or tab to the button.
						</p>
						<span className="mt-4 inline-block rounded-md bg-ink px-5 py-2.5 font-semibold text-white outline-3 outline-offset-2 outline-ink">
							Focused button
						</span>
					</Panel>
					<Panel label="Status labels">
						<ul className="space-y-2">
							{[
								["bg-status-red", "Overdue"],
								["bg-status-amber", "Needs review"],
								["bg-status-green", "Reviewed"],
								["bg-status-grey", "Unknown"],
							].map(([dot, label]) => (
								<li key={label} className="flex items-center gap-2 text-sm font-medium">
									<span aria-hidden className={`size-2.5 rounded-full ${dot}`} />
									{label}
								</li>
							))}
						</ul>
					</Panel>
					<Panel label="Labels on demonstrations">
						<p className="text-sm text-ink/70">Concept · Illustrative data</p>
						<p className="mt-3 text-sm font-semibold text-ink/70">In development</p>
						<p className="mt-3 text-ink/80">Every demo carries “Illustrative data”. Planned features carry “In development”.</p>
					</Panel>
				</div>
			</Section>

			<Section id="imagery" title="Imagery and motion">
				<div className="grid gap-10 lg:grid-cols-2">
					<ul className="max-w-[65ch] list-disc space-y-2 pl-6 text-ink/80">
						<li>Real, consented UK settings: a learner checking a drawing with a supervisor, a careers lead talking to a pupil, a tutor offering private help.</li>
						<li>No identifiable paperwork, posed handshakes or visual stereotypes of hardship.</li>
						<li>Landscape and portrait crops, meaningful alt text, rights expiry, captions and transcripts.</li>
						<li>Balance the page: about 35% restrained layout, 30% product detail, 20% student photography, 15% institutional assurance.</li>
					</ul>
					<ul className="max-w-[65ch] list-disc space-y-2 pl-6 text-ink/80">
						<li>Subtle 160–240ms transitions, only when someone does something.</li>
						<li>One exception: the logo’s triangle draws itself once above the home page headline.</li>
						<li>With reduced motion, show the final state.</li>
						<li>No auto-rotating banners and no scroll capture.</li>
						<li>A single fine route line can run through the stages of a journey.</li>
					</ul>
				</div>

				<h3 className="mt-12 text-2xl font-semibold tracking-tight">Image shapes</h3>
				<p className="mt-2 max-w-[65ch] text-ink/80">
					Three shapes only, so pages keep a steady rhythm and photographers know
					what to supply. Until an image is added, a placeholder holds its space
					and shows the brief for the shot.
				</p>
				<div className="mt-6 grid gap-6 md:grid-cols-12">
					<div className="md:col-span-5">
						<Photo ratio="landscape" brief="A learner checking a drawing with a supervisor" />
						<p className="mt-3 text-sm leading-[1.3125rem] text-ink/70">Landscape 3:2 · photography in pages and articles</p>
					</div>
					<div className="md:col-span-3">
						<Photo ratio="portrait" brief="A careers lead talking to a pupil" />
						<p className="mt-3 text-sm leading-[1.3125rem] text-ink/70">Portrait 4:5 · people, and photos on small screens</p>
					</div>
					<div className="md:col-span-4">
						<Photo ratio="interface" brief="The compliance dashboard, with illustrative data" />
						<p className="mt-3 text-sm leading-[1.3125rem] text-ink/70">Interface 16:10 · product screens</p>
					</div>
				</div>
			</Section>

			<Section id="voice" title="Voice" intro="Drawn from the brief’s copy.">
				<div className="grid gap-4 md:grid-cols-2">
					{voice.map(([title, body]) => (
						<div key={title} className="rounded-lg border border-ink/10 bg-white p-5">
							<h3 className="font-semibold">{title}</h3>
							<p className="mt-2 text-ink/80">{body}</p>
						</div>
					))}
				</div>
			</Section>
		</div>
	);
}

/* ---------- Data ---------- */

const icons = [
	{ file: "navigate-icon-teal", label: "Teal" },
	{ file: "navigate-icon-black", label: "Black" },
	{ file: "navigate-icon-faded", label: "Faded" },
	{ file: "navigate-icon-faded-bordered", label: "Faded, bordered" },
	{ file: "navigate-icon-white", label: "White, on ink", dark: true },
];

const logoFiles: [string, string][] = [
	["navigate-logo-black", "Wordmark, black"],
	["navigate-logo-white", "Wordmark, white"],
	...icons.map((i): [string, string] => [i.file, `Icon, ${i.label.split(",")[0].toLowerCase()}${i.file.endsWith("bordered") ? ", bordered" : ""}`]),
];

type Colour = { name: string; hex: string; role: string; token?: string };

const core: Colour[] = [
	{ name: "Ink", hex: "#101C32", role: "Text, home page actions, footer", token: "ink" },
	{ name: "Paper", hex: "#FAFBF8", role: "Page background", token: "paper" },
	{ name: "White", hex: "#FFFFFF", role: "Product panels, header" },
	{ name: "Brand teal", hex: "#009CA3", role: "Logo, illustration, large display", token: "brand-teal" },
];

const audiences: Colour[] = [
	{ name: "Colleges", hex: "#007F85", role: "Brand teal, darkened for text and buttons", token: "colleges" },
	{ name: "Schools", hex: "#2146B7", role: "Cobalt", token: "schools" },
	{ name: "Councils", hex: "#643497", role: "Plum", token: "councils" },
];

const statuses: Colour[] = [
	{ name: "Red", hex: "#B42318", role: "Overdue, failed", token: "status-red" },
	{ name: "Amber", hex: "#A15C07", role: "Needs review", token: "status-amber" },
	{ name: "Green", hex: "#067647", role: "Reviewed, complete", token: "status-green" },
	{ name: "Grey", hex: "#475467", role: "Unknown", token: "status-grey" },
];

const voice: [string, string][] = [
	["Ask the reader’s question", "Headlines are the question a principal, careers lead or commissioner is already asking: “Who still needs a place to start?”"],
	["Plain, short and British", "Short sentences, everyday words and UK spelling. Say what someone does, not what the product “empowers”."],
	["Say what’s unknown", "If a partner hasn’t reported an outcome, the answer stays unknown. Never round a gap into a claim."],
	["People decide", "Staff decide what support is right. AI can’t sign off attendance, award funding or decide a young person’s future."],
	["Show before asking", "Show each journey before asking for contact details. One clear action per section."],
	["Only approved claims", "No public pricing, no named competitors, no invented endorsements, and figures only with dated sign-off."],
];

/* ---------- Pieces ---------- */

function Section({ id, title, intro, children }: { id: string; title: string; intro?: string; children: ReactNode }) {
	return (
		<section id={id} aria-labelledby={`${id}-title`} className="scroll-mt-8 border-t border-ink/10 py-14 md:py-20">
			<h2 id={`${id}-title`} className="text-4xl font-semibold tracking-tight md:text-5xl">
				{title}
			</h2>
			{intro && <p className="mt-4 mb-8 max-w-[65ch] text-ink/80">{intro}</p>}
			{!intro && <div className="mb-8" />}
			{children}
		</section>
	);
}

function Panel({ label, dark = false, children }: { label: string; dark?: boolean; children: ReactNode }) {
	return (
		<figure className="overflow-hidden rounded-lg border border-ink/10 bg-white">
			<div className={`flex min-h-36 items-center px-6 py-8 ${dark ? "bg-ink text-white" : ""}`}>
				<div className="w-full">{children}</div>
			</div>
			<figcaption className="border-t border-ink/10 px-6 py-3 text-sm leading-[1.3125rem] text-ink/70">{label}</figcaption>
		</figure>
	);
}

function Swatches({ title, colours }: { title: string; colours: Colour[] }) {
	return (
		<div className="mt-8 first:mt-0">
			<h3 className="text-lg font-semibold">{title}</h3>
			<ul className="mt-3 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
				{colours.map((c) => {
					const onPaper = contrast(c.hex, "#FAFBF8");
					const withWhite = contrast(c.hex, "#FFFFFF");
					return (
						<li key={c.hex} className="overflow-hidden rounded-lg border border-ink/10 bg-white">
							<div className="h-24 border-b border-ink/10" style={{ background: c.hex }} />
							<div className="space-y-1 p-4 text-[0.9375rem] leading-6">
								<p className="font-semibold">{c.name}</p>
								<p className="tabular-nums">{c.hex}</p>
								<p className="text-ink/70">{c.role}</p>
								<p className="text-sm text-ink/70">
									{withWhite < 1.5
										? `Ink text ${contrast(c.hex, "#101C32").toFixed(1)}:1 · AA`
										: `On paper ${onPaper.toFixed(1)}:1 · White text ${withWhite.toFixed(1)}:1${
												withWhite >= 4.5 ? " · AA" : withWhite >= 3 ? " · large text only" : ""
											}`}
								</p>
								{c.token && (
									<p className="text-sm text-ink/70">
										<code>--color-{c.token}</code>
									</p>
								)}
							</div>
						</li>
					);
				})}
			</ul>
		</div>
	);
}

function TypeRow({ spec, children }: { spec: string; children: ReactNode }) {
	return (
		<div className="grid gap-3 py-6 md:grid-cols-12 md:gap-6">
			<p className="text-sm leading-[1.3125rem] text-ink/70 md:col-span-3 md:pt-2">{spec}</p>
			<div className="md:col-span-9">{children}</div>
		</div>
	);
}

function Button({ children }: { children: ReactNode }) {
	return (
		<a
			href="#components"
			className="inline-flex rounded-md bg-ink px-5 py-2.5 font-semibold text-white focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-ink"
		>
			{children}
		</a>
	);
}

/** WCAG contrast ratio between two hex colours. */
function contrast(a: string, b: string) {
	const lum = (hex: string) => {
		const [r, g, bl] = [1, 3, 5].map((i) => {
			const c = parseInt(hex.slice(i, i + 2), 16) / 255;
			return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
		});
		return 0.2126 * r + 0.7152 * g + 0.0722 * bl;
	};
	const [hi, lo] = [lum(a), lum(b)].sort((x, y) => y - x);
	return (hi + 0.05) / (lo + 0.05);
}
