import { cacheLife } from "next/cache";

export type CampaignState = "scheduled" | "live" | "expired";

/**
 * Whether a campaign is before its launch date, live, or past its expiry
 * date, judged by today's date in the UK. Cached for an hour, so a campaign
 * goes live or expires within an hour of midnight without a publish.
 * Dates are Prismic's YYYY-MM-DD strings, which compare as text.
 */
export async function campaignState(launch: string | null, expiry: string | null): Promise<CampaignState> {
	"use cache";
	cacheLife("hours");

	const today = new Intl.DateTimeFormat("en-CA", { timeZone: "Europe/London" }).format(new Date());
	if (launch && today < launch) return "scheduled";
	if (expiry && today >= expiry) return "expired";
	return "live";
}

/** Whether a YYYY-MM-DD date is before today in the UK. Cached for an hour, like campaignState. */
export async function dateHasPassed(date: string | null): Promise<boolean> {
	"use cache";
	cacheLife("hours");

	if (!date) return false;
	const today = new Intl.DateTimeFormat("en-CA", { timeZone: "Europe/London" }).format(new Date());
	return date < today;
}
