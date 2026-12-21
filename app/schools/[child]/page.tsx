import { ContentPage, contentMetadata, contentPaths } from "@/components/ContentPage";

/* A page under the schools hub, e.g. one of its sections. See components/ContentPage.tsx. */
export default async function SchoolsSectionPage({ params }: PageProps<"/schools/[child]">) {
	return <ContentPage path={["schools", (await params).child]} />;
}

export async function generateMetadata({ params }: PageProps<"/schools/[child]">) {
	return contentMetadata((await params).child);
}

export async function generateStaticParams() {
	const paths = await contentPaths(2, "/schools/");
	// Cache Components needs at least one entry; this one renders not-found.
	return paths.length ? paths.map(([, child]) => ({ child })) : [{ child: "none-yet" }];
}
