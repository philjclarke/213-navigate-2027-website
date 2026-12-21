import { PolicyPage, policyMetadata } from "@/components/PolicyPage";

/* /accessibility-statement: the brief keeps this legacy URL. Content is the "accessibility-statement" policy document. */

export const generateMetadata = () => policyMetadata("accessibility-statement");

export default function Page() {
	return <PolicyPage uid="accessibility-statement" />;
}
