/*
 * The forward triangle from the logo (the i's dot), used as the site's
 * pointer on links that lead somewhere. It nudges forward when its link is
 * hovered or focused (the link needs the `group` class). Decorative: the
 * link's text says where it goes.
 */
export function ArrowMark({ className = "" }: { className?: string }) {
	return (
		<svg
			aria-hidden
			viewBox="0 0 17.074 19.715"
			className={`inline-block h-[0.7em] w-auto shrink-0 fill-current transition-transform duration-200 ease-out group-hover:translate-x-1 group-focus-visible:translate-x-1 motion-reduce:transition-none ${className}`}
		>
			<path d="M17.074 9.858 0 0v19.715z" />
		</svg>
	);
}
