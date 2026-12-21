import { permanentRedirect } from "next/navigation";
import { ContentPage, contentMetadata, contentPaths } from "@/components/ContentPage";

/* A top-level page, e.g. /compliance. Pages with a parent live one level down. */
export default async function Page({ params }: PageProps<"/[uid]">) {
	const { uid } = await params;
	// The home page lives at "/", so don't serve a duplicate at "/home".
	if (uid === "home") permanentRedirect("/");
	return <ContentPage path={[uid]} />;
}

export async function generateMetadata({ params }: PageProps<"/[uid]">) {
	return contentMetadata((await params).uid);
}

export async function generateStaticParams() {
	// Cache Components needs at least one entry; "home" redirects to "/".
	const paths = await contentPaths(1);
	return paths.length ? paths.map(([uid]) => ({ uid })) : [{ uid: "home" }];
}
