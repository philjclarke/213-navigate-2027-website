import { HubPage, hubMetadata } from "@/components/HubPage";

export default function Page() {
	return <HubPage uid="schools" />;
}

export function generateMetadata() {
	return hubMetadata("schools");
}
