import { HubPage, hubMetadata } from "@/components/HubPage";

export default function Page() {
	return <HubPage uid="colleges" />;
}

export function generateMetadata() {
	return hubMetadata("colleges");
}
