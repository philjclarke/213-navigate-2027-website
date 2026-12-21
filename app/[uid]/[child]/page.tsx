import { ContentPage, contentMetadata, contentPaths } from "@/components/ContentPage";
import { AUDIENCES } from "@/lib/site-nav";

/* A page under another page, e.g. /compliance/dashboard. Pages under a hub
   are served from app/{colleges,schools,councils}/[child]. */
export default async function ChildPage({ params }: PageProps<"/[uid]/[child]">) {
	const { uid, child } = await params;
	return <ContentPage path={[uid, child]} />;
}

export async function generateMetadata({ params }: PageProps<"/[uid]/[child]">) {
	return contentMetadata((await params).child);
}

export async function generateStaticParams() {
	const paths = (await contentPaths(2)).filter(([uid]) => !(AUDIENCES as readonly string[]).includes(uid));
	// Cache Components needs at least one entry; this one renders not-found.
	return paths.length ? paths.map(([uid, child]) => ({ uid, child })) : [{ uid: "none-yet", child: "none-yet" }];
}
