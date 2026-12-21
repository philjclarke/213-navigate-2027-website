"use client";

import { Suspense, useEffect, useRef } from "react";
import { useSearchParams } from "next/navigation";
import { isAudience } from "@/lib/site-nav";

/**
 * On a page shared between audiences, gives the surrounding element the
 * visitor's audience from ?audience=, so its actions take that audience's
 * accent, as the header and breadcrumb already do. The page itself is
 * static, so the query is read in the browser (inside a Suspense boundary)
 * and set on the parent element; without one, the accent stays ink.
 */
export function AudienceAccent() {
	return (
		<Suspense fallback={null}>
			<FromQuery />
		</Suspense>
	);
}

function FromQuery() {
	const query = useSearchParams().get("audience");
	const ref = useRef<HTMLSpanElement>(null);

	useEffect(() => {
		const scope = ref.current?.parentElement;
		if (!scope) return;
		if (isAudience(query)) scope.dataset.audience = query;
		else delete scope.dataset.audience;
	}, [query]);

	return <span ref={ref} hidden />;
}
