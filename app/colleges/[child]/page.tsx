import { ContentPage, contentMetadata, contentPaths } from "@/components/ContentPage";

/* A page under the colleges hub, e.g. one of its sections. See components/ContentPage.tsx. */
export default async function CollegesSectionPage({ params }: PageProps<"/colleges/[child]">) {
	return <ContentPage path={["colleges", (await params).child]} />;
}

export async function generateMetadata({ params }: PageProps<"/colleges/[child]">) {
	return contentMetadata((await params).child);
}

export async function generateStaticParams() {
	const paths = await contentPaths(2, "/colleges/");
	// Cache Components needs at least one entry; this one renders not-found.
	return paths.length ? paths.map(([, child]) => ({ child })) : [{ child: "none-yet" }];
}
