import type { Metadata } from "next";
import { BusinessCase } from "@/components/BusinessCase";

/*
 * /business-case, with the brief's heading and introduction. The
 * calculator runs in the browser (components/BusinessCase.tsx,
 * lib/business-case.ts): figures are never sent, stored or logged.
 */

export const metadata: Metadata = {
	title: "Business case | Navigate",
	description: "Choose a process and enter your own estimates. We’ll show the working so colleagues can challenge it.",
	alternates: { canonical: "/business-case" },
};

export default function BusinessCasePage() {
	return (
		<div className="mx-auto max-w-7xl px-5 pt-16 pb-20 md:px-6 md:pt-24 print:pt-0">
			<header className="print:hidden">
				<h1 className="max-w-4xl text-[2.75rem] leading-[1.05] font-bold tracking-tight text-balance md:text-7xl">
					What could your team do with the time?
				</h1>
				<p className="mt-6 max-w-[65ch] text-ink/80">
					Choose a process and enter your own estimates. We’ll show the working so colleagues can challenge it.
				</p>
			</header>
			<div className="mt-12 print:mt-0">
				<BusinessCase />
			</div>
		</div>
	);
}
