import { isFilled } from "@prismicio/client";
import { PrismicNextLink } from "@prismicio/next";
import type { PersonDocument } from "@/prismicio-types";
import { Photo } from "@/components/Photo";
import { textLink } from "@/components/styles";

/** A person: portrait (4:5), name, role and an optional contact link. */
export function PersonCard({ person, headingLevel = "h3" }: { person: PersonDocument; headingLevel?: "h2" | "h3" }) {
	const { name, role, portrait, contact } = person.data;
	const Heading = headingLevel;

	return (
		<article>
			<Photo field={portrait} ratio="portrait" sizes="(min-width: 1024px) 296px, (min-width: 640px) 45vw, 90vw" brief={isFilled.image(portrait) ? null : `Portrait of ${name}`} />
			<Heading className="mt-4 text-xl leading-7 font-semibold">{name}</Heading>
			{role && <p className="mt-1 text-ink/80">{role}</p>}
			{isFilled.link(contact) && (
				<p className="mt-3">
					<PrismicNextLink field={contact} className={textLink} />
				</p>
			)}
		</article>
	);
}
