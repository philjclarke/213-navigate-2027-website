import { ContentPage, contentMetadata, contentPaths } from "@/components/ContentPage";

/* A page under the councils hub, e.g. one of its sections. See components/ContentPage.tsx. */
export default async function CouncilsSectionPage({ params }: PageProps<"/councils/[child]">) {
	return <ContentPage path={["councils", (await params).child]} />;
}

export async function generateMetadata({ params }: PageProps<"/councils/[child]">) {
	return contentMetadata((await params).child);
}

export async function generateStaticParams() {
	const paths = await contentPaths(2, "/councils/");
	// Cache Components needs at least one entry; this one renders not-found.
	return paths.length ? paths.map(([, child]) => ({ child })) : [{ child: "none-yet" }];
}
