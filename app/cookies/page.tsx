import { PolicyPage, policyMetadata } from "@/components/PolicyPage";
import { CookiePreferences } from "@/components/CookiePreferences";

/* /cookies: the "cookies" policy document, with the preference controls under it. */

export const generateMetadata = () => policyMetadata("cookies");

export default function Page() {
	return (
		<PolicyPage uid="cookies">
			<CookiePreferences />
		</PolicyPage>
	);
}
