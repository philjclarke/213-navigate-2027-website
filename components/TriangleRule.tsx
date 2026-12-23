/*
 * The logo's forward triangle (the i's dot), drawn once as an outline when
 * the page opens. Same proportions as the logo and the same weight as the
 * short rules on the panels. Decorative. With reduced motion it's simply
 * there, already drawn.
 *
 * The stroke runs along the triangle's edge at double width and the clip
 * hides the outer half, so the outside keeps the logo's sharp corners and
 * lines up with the text below it.
 */
export function TriangleRule({ className = "" }: { className?: string }) {
	return (
		<svg
			aria-hidden
			viewBox="0 0 17.074 19.715"
			className={`w-auto shrink-0 [clip-path:polygon(0_0,100%_50%,0_100%)] ${className}`}
		>
			<path
				d="M0 0 17.074 9.858 0 19.715Z"
				pathLength={1}
				className="animate-draw fill-none stroke-brand-teal"
			/>
		</svg>
	);
}
