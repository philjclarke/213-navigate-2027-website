import type { Metadata } from "next";
import Link from "next/link";
import { buttonPrimary, buttonSecondary } from "@/components/styles";
import { getSiteNav } from "@/lib/get-site-nav";

/*
 * /contact, with the brief's copy. Sales conversations go to the /book
 * form with the intent chosen; support for existing customers goes to the
 * separate /support page, and sign-in stays outside the sales forms, as
 * the brief asks. The Sign in address is the login link editors set in
 * Site settings; without one, the button is left out.
 */

export const metadata: Metadata = {
	title: "Contact | Navigate",
	description:
		"Pick one task you’d like to improve. We’ll use it to shape a discussion with the right person.",
	alternates: { canonical: "/contact" },
};

export default async function ContactPage() {
	const { login } = await getSiteNav();
	return (
		<div className="mx-auto max-w-7xl px-5 pt-16 pb-20 md:px-6 md:pt-28">
			<h1 className="max-w-4xl text-[2.75rem] leading-[1.05] font-bold tracking-tight text-balance md:text-7xl">
				What would you like to see?
			</h1>
			<p className="mt-6 max-w-[65ch] text-ink/80">
				Pick one task you’d like to improve. We’ll use it to shape a discussion with the right person. Please leave
				out student names and personal circumstances.
			</p>
			<div className="mt-8 flex flex-wrap gap-3">
				<Link href="/book?intent=demonstration" className={buttonPrimary}>
					Book a demonstration
				</Link>
				<Link href="/book?intent=pilot" className={buttonSecondary}>
					Discuss a pilot
				</Link>
				<Link href="/support" className={buttonSecondary}>
					Request support
				</Link>
			</div>

			<div className="mt-16 max-w-[65ch] border-t border-ink/10 pt-10">
				<p className="text-ink/80">
					Already using Navigate? Sign in with your institution’s Microsoft or Google account, or use the Navigate
					app on iOS or Android.
				</p>
				{login && (
					<a href={login.href} className={`${buttonSecondary} mt-6`}>
						Sign in
					</a>
				)}
			</div>
		</div>
	);
}
