import { FC } from "react";
import { Content, isFilled } from "@prismicio/client";
import { PrismicNextLink } from "@prismicio/next";
import { PrismicRichText, SliceComponentProps } from "@prismicio/react";
import { Photo } from "@/components/Photo";
import { buttonPrimary, section } from "@/components/styles";
import type { PersonDocument } from "@/prismicio-types";

export type NamedContactProps = SliceComponentProps<Content.NamedContactSlice>;

/**
 * A real person to talk to, from a Person document. Until one is chosen,
 * the portrait placeholder holds the space and no name is shown.
 */
const NamedContact: FC<NamedContactProps> = ({ slice }) => {
	const { heading, text, person, action } = slice.primary;
	const data = isFilled.contentRelationship(person)
		? (person as unknown as { data?: Partial<PersonDocument["data"]> }).data
		: undefined;

	return (
		<section data-slice-type={slice.slice_type} data-slice-variation={slice.variation} className={section}>
			<div className="grid items-center gap-8 rounded-lg border border-ink/10 bg-white p-6 md:grid-cols-12 md:gap-6 md:p-10">
				<div className="w-40 md:col-span-3 md:w-full md:max-w-56">
					<Photo field={data?.portrait} ratio="portrait" sizes="224px" brief={data?.name ? null : "The named contact for this audience"} />
				</div>
				<div className="md:col-span-8 md:col-start-5">
					<div className="prose-navigate">
						<PrismicRichText field={heading} />
					</div>
					{data?.name && (
						<p className="mt-4 font-semibold">
							{data.name}
							{data.role && <span className="block font-normal text-ink/70">{data.role}</span>}
						</p>
					)}
					{isFilled.richText(text) && (
						<div className="mt-4 max-w-[65ch] space-y-4 text-ink/80">
							<PrismicRichText field={text} />
						</div>
					)}
					{isFilled.link(action) && <PrismicNextLink field={action} className={`mt-8 ${buttonPrimary}`} />}
				</div>
			</div>
		</section>
	);
};

export default NamedContact;
