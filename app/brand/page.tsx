import type { Metadata } from "next";
import type { ReactNode } from "react";
import { NavigateLogo } from "@/components/NavigateLogo";

/*
 * Brand reference for the 2027 site. Lives in code, not Prismic, and is
 * kept out of search engines. Colours here mirror app/globals.css; the
 * concept logo files come from scripts/build-concept-logo.py.
 */

export const metadata: Metadata = {
	title: "Brand | Navigate",
	description: "Navigate’s logo, colour, type, layout and voice for the 2027 website.",
	robots: { index: false, follow: false },
};

const sections = [
	["logo", "Logo"],
	["concept", "Logo concept"],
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
					components, imagery and voice. Most of it comes from the brief. The
					logo is still in progress, and the concept below is a proposal, not an
					approved mark.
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

			<Section id="logo" title="Logo" intro="The logo in use on the site now. It’s a work in progress, still being refined.">
				<div className="grid gap-4 md:grid-cols-2">
					<Panel label="Colour, on light backgrounds">
						<NavigateLogo className="h-14 w-auto" />
					</Panel>
					<Panel label="Reversed, on ink" dark>
						<NavigateLogo tone="reverse" className="h-14 w-auto" />
					</Panel>
				</div>
			</Section>

			<Section
				id="concept"
				title="Logo concept"
				intro="A proposal drawn from the brief: a bespoke lowercase wordmark and a standalone folded N. For discussion. Check originality before adopting it."
			>
				<Panel label="Lock-up">
					{/* eslint-disable-next-line @next/next/no-img-element */}
					<img src="/brand/concept/lockup.svg" alt="Navigate concept lock-up: folded N and lowercase navigate wordmark" className="h-20 w-auto md:h-28" />
				</Panel>

				<div className="mt-4 grid gap-4 md:grid-cols-3">
					<Panel label="Wordmark">
						{/* eslint-disable-next-line @next/next/no-img-element */}
						<img src="/brand/concept/wordmark.svg" alt="" className="h-12 w-auto" />
					</Panel>
					<Panel label="Folded N">
						{/* eslint-disable-next-line @next/next/no-img-element */}
						<img src="/brand/concept/mark.svg" alt="" className="h-16 w-auto" />
					</Panel>
					<Panel label="Favicon, 32 and 16px">
						<div className="flex items-end gap-4">
							{/* eslint-disable-next-line @next/next/no-img-element */}
							<img src="/brand/concept/favicon.svg" alt="" width={32} height={32} />
							{/* eslint-disable-next-line @next/next/no-img-element */}
							<img src="/brand/concept/favicon.svg" alt="" width={16} height={16} />
						</div>
					</Panel>
					<Panel label="One ink">
						{/* eslint-disable-next-line @next/next/no-img-element */}
						<img src="/brand/concept/lockup-one-ink.svg" alt="" className="h-10 w-auto" />
					</Panel>
					<Panel label="Reversed" dark>
						{/* eslint-disable-next-line @next/next/no-img-element */}
						<img src="/brand/concept/lockup-reverse.svg" alt="" className="h-10 w-auto" />
					</Panel>
					<Panel label="Small-size lock-up, under 24px high">
						<div className="flex items-end gap-4">
							{/* eslint-disable-next-line @next/next/no-img-element */}
							<img src="/brand/concept/lockup-small.svg" alt="" className="h-5 w-auto" />
							{/* eslint-disable-next-line @next/next/no-img-element */}
							<img src="/brand/concept/lockup-small.svg" alt="" className="h-4 w-auto" />
						</div>
					</Panel>
				</div>

				<div className="mt-10 grid gap-10 lg:grid-cols-2">
					<div>
						<h3 className="text-2xl font-semibold tracking-tight">How it’s built</h3>
						<ul className="mt-4 max-w-[65ch] list-disc space-y-3 pl-6 text-ink/80">
							<li>
								<strong className="font-semibold text-ink">Monoline lowercase.</strong>{" "}
								One stroke weight, a fifth of the x-height, so the name holds up at
								small sizes and matches Figtree’s geometry.
							</li>
							<li>
								<strong className="font-semibold text-ink">Open a.</strong> The bowl
								stops short of the stem at the top right, leaving an open aperture.
								It reads as a way through rather than a closed loop.
							</li>
							<li>
								<strong className="font-semibold text-ink">The t leads on.</strong>{" "}
								Its crossbar runs on into the top of the e, aligned with the
								x-height: one experience leading to the next.
							</li>
							<li>
								<strong className="font-semibold text-ink">Folded N.</strong> Two
								paths meeting at one point: the left stem folds into the diagonal,
								and lands where the right stem rises. Two teals show the fold. In one
								ink, a thin gap does the same job.
							</li>
						</ul>
					</div>
					<div>
						<h3 className="text-2xl font-semibold tracking-tight">Clear space and size</h3>
						<div className="mt-4 inline-block border border-dashed border-colleges/60 bg-white">
							{/* eslint-disable-next-line @next/next/no-img-element */}
							<img src="/brand/concept/lockup-clear-space.svg" alt="The lock-up with clear space equal to the wordmark’s x-height on every side" className="h-36 w-auto" />
						</div>
						<ul className="mt-4 max-w-[65ch] list-disc space-y-2 pl-6 text-ink/80">
							<li>Keep clear space equal to the x-height on every side.</li>
							<li>Use the lock-up from 24px high. Below that, use the small-size lock-up, which has a heavier stroke.</li>
							<li>Use the folded N alone for the favicon, app icon and social avatar.</li>
						</ul>
					</div>
				</div>

				<div className="mt-10">
					<h3 className="text-2xl font-semibold tracking-tight">Files</h3>
					<p className="mt-2 max-w-[65ch] text-ink/80">
						Editable SVG, generated from one set of measurements by{" "}
						<code className="rounded bg-ink/5 px-1.5 py-0.5 text-[0.9375rem]">scripts/build-concept-logo.py</code>.
					</p>
					<ul className="mt-4 grid gap-x-6 gap-y-2 text-base sm:grid-cols-2 lg:grid-cols-3">
						{[
							["lockup", "Lock-up"],
							["lockup-clear-space", "Lock-up with clear space"],
							["lockup-small", "Small-size lock-up"],
							["lockup-one-ink", "Lock-up, one ink"],
							["lockup-reverse", "Lock-up, reversed"],
							["wordmark", "Wordmark"],
							["mark", "Folded N"],
							["favicon", "Favicon"],
							["social-tile", "Social tile, 1200 × 630"],
						].map(([file, label]) => (
							<li key={file}>
								<a
									href={`/brand/concept/${file}.svg`}
									download
									className="rounded-sm underline decoration-1 underline-offset-4 hover:decoration-2 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink"
								>
									{label}
								</a>{" "}
								<span className="text-ink/60">SVG</span>
							</li>
						))}
					</ul>
				</div>

				<div className="mt-10">
					<h3 className="text-2xl font-semibold tracking-tight">Social tile</h3>
					{/* eslint-disable-next-line @next/next/no-img-element */}
					<img src="/brand/concept/social-tile.svg" alt="Social tile: the reversed concept lock-up on ink" className="mt-4 w-full max-w-xl rounded-lg" />
				</div>
			</Section>

			<Section
				id="colour"
				title="Colour"
				intro="Mostly ink on paper, with white product panels. Accents mark actions and pathways, sparingly. Contrast is worked out against paper, the page background."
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
				intro="Figtree, as in the Navigate product, served from this site. Tabular figures throughout, so numbers line up."
			>
				<div className="divide-y divide-ink/10 border-y border-ink/10">
					<TypeRow spec="H1 · 44–84px · bold · 1.05">
						<p className="text-[2.75rem] leading-[1.05] font-bold tracking-tight md:text-[5.25rem]">
							Who still needs a place to start?
						</p>
					</TypeRow>
					<TypeRow spec="H2 · 36–54px · semibold">
						<p className="text-4xl font-semibold tracking-tight md:text-[3.375rem] md:leading-[1.1]">
							Start with the exceptions
						</p>
					</TypeRow>
					<TypeRow spec="H3 · 24px · semibold">
						<p className="text-2xl font-semibold tracking-tight">Make the experience count twice</p>
					</TypeRow>
					<TypeRow spec="Body · 18/28 · regular · 65 characters a line">
						<p className="max-w-[65ch]">
							A timetable tells you what you planned. When a principal asks what
							happened, your team needs a clear answer for each learner.
						</p>
					</TypeRow>
					<TypeRow spec="Caption · 14/21">
						<p className="text-sm leading-[1.3125rem] text-ink/70">Concept · Illustrative data</p>
					</TypeRow>
					<TypeRow spec="Tabular figures">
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
				<div className="grid gap-4 md:grid-cols-2">
					<Panel label="Primary action, by audience">
						<div className="flex flex-wrap gap-3">
							<Button>Book a demo</Button>
							<Button audience="colleges">Explore placements</Button>
							<Button audience="schools">Plan a first placement</Button>
							<Button audience="councils">Design a pilot</Button>
						</div>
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
						<li>With reduced motion, show the final state.</li>
						<li>No auto-rotating banners and no scroll capture.</li>
						<li>A single fine route line can run through the stages of a journey.</li>
					</ul>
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
									<p className="text-sm text-ink/60">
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
			<p className="text-sm leading-[1.3125rem] text-ink/60 md:col-span-3 md:pt-2">{spec}</p>
			<div className="md:col-span-9">{children}</div>
		</div>
	);
}

function Button({ audience, children }: { audience?: "colleges" | "schools" | "councils"; children: ReactNode }) {
	return (
		<span data-audience={audience} className="inline-block">
			<a
				href="#components"
				className="inline-flex rounded-md bg-accent px-5 py-2.5 font-semibold text-white focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-ink"
			>
				{children}
			</a>
		</span>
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
