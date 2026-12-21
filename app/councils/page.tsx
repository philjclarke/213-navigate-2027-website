import { HubPage, hubMetadata } from "@/components/HubPage";

export default function Page() {
	return <HubPage uid="councils" />;
}

export function generateMetadata() {
	return hubMetadata("councils");
}
