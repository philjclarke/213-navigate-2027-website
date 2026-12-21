import { notFound } from "next/navigation";
import { SliceZone } from "@prismicio/react";
import { getPreviewRef } from "@prismicio/next";
import { getPage } from "@/lib/get-page";
import { components } from "@/slices";
import type { SliceContext } from "@/lib/slice-context";

export default async function Home() {
	const ref = await getPreviewRef();
	const page = await getPage("home", ref);
	if (!page) notFound();

	return <SliceZone slices={page.data.slices} components={components} context={{ preview: Boolean(ref) } satisfies SliceContext} />;
}
