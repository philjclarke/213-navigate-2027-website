import { PolicyPage, policyMetadata } from "@/components/PolicyPage";

/* /privacy-policy: the brief keeps this legacy URL. Content is the "privacy-policy" policy document. */

export const generateMetadata = () => policyMetadata("privacy-policy");

export default function Page() {
	return <PolicyPage uid="privacy-policy" />;
}
