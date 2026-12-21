/**
 * Shared action styles. Buttons are ink on every page; the audience accent
 * (nearest data-audience) colours only text links, rules and arrows.
 */
export const buttonPrimary =
	"inline-flex items-center rounded-md bg-ink px-6 py-3 font-semibold text-white focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-ink";

export const buttonSecondary =
	"inline-flex items-center rounded-md border border-ink px-6 py-3 font-semibold focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-ink";

export const textLink =
	"font-medium text-accent underline decoration-1 underline-offset-4 hover:decoration-2 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink";

/**
 * A card in a list: a white panel that reads on paper or on the mist band.
 * The whole card is one link, made by stretching the title link over it
 * (cardLink), so its heading still names it.
 */
export const card =
	"group relative flex h-full flex-col rounded-lg border border-ink/10 bg-white p-6 transition-colors duration-200 hover:border-ink/30 motion-reduce:transition-none md:p-7";

export const cardTitle = "font-display text-xl leading-snug font-semibold tracking-tight text-balance";

export const cardLink =
	"decoration-1 underline-offset-4 group-hover:underline after:absolute after:inset-0 after:rounded-lg focus-visible:outline-none focus-visible:after:outline-3 focus-visible:after:outline-offset-2 focus-visible:after:outline-ink";

/** Section wrapper: the 1280px grid with the brief's margins. */
export const section = "mx-auto max-w-7xl px-5 py-12 md:px-6 md:py-20";
