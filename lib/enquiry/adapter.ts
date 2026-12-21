import "server-only";
import { INTENTS, SECTORS, type Intent, type Sector } from "./options";

/*
 * Where enquiries go. The brief assumes no CRM vendor, and until providers
 * are confirmed nothing goes to visitors. Two adapters:
 *
 * - sandbox: accepts the enquiry, sends nothing and logs routing details,
 *   never names, emails or questions. The default, and always the choice
 *   on production.
 * - resend: emails each enquiry, as plain text, to the team addresses in
 *   ENQUIRY_TO, through Resend. Nothing goes to the visitor. Chosen with
 *   ENQUIRY_ADAPTER=resend on local and preview deployments.
 *
 * Settings (never commit them; the repository is public):
 *   ENQUIRY_ADAPTER   sandbox | resend
 *   RESEND_API_KEY    the Resend key
 *   ENQUIRY_TO        comma-separated team addresses
 *   ENQUIRY_FROM      optional; defaults to Resend's test sender, which
 *                     only delivers to the Resend account's own address
 */

export type Enquiry = {
	idempotencyKey: string;
	intent: Intent;
	sector: Sector;
	queue: string;
	contact: { name: string; email: string; organisation: string; role?: string; phone?: string };
	preferredTime?: string;
	timeZone?: string;
	question?: string;
	/** True when the visitor asked to discuss access needs privately; no details are collected here. */
	accessibilityFollowUp: boolean;
	consent: { subscribed: boolean; wordingVersion: string; at: string };
	campaign?: string;
	landingRoute?: string;
	source?: string;
	receivedAt: string;
};

/** sandbox: nothing is sent. internal: the team is emailed, the visitor isn't. */
export type AdapterMode = "sandbox" | "internal";

export type EnquiryAdapter = {
	name: string;
	mode: AdapterMode;
	send(enquiry: Enquiry): Promise<void>;
};

const sandboxAdapter: EnquiryAdapter = {
	name: "sandbox",
	mode: "sandbox",
	async send(enquiry) {
		// Routing details only: never names, emails or questions.
		console.info("[enquiry:sandbox] accepted, not sent", {
			key: enquiry.idempotencyKey,
			intent: enquiry.intent,
			queue: enquiry.queue,
			campaign: enquiry.campaign ?? null,
			subscribed: enquiry.consent.subscribed,
		});
	},
};

const RESEND_TEST_SENDER = "Navigate website <onboarding@resend.dev>";
const oneLine = (value: string) => value.replace(/[\r\n]+/g, " ").trim();

/** The enquiry as a plain-text email for the team. */
export function enquiryEmail(enquiry: Enquiry) {
	const { contact } = enquiry;
	const intent = INTENTS.find((i) => i.value === enquiry.intent)?.label ?? enquiry.intent;
	const sector = SECTORS.find((s) => s.value === enquiry.sector)?.label ?? enquiry.sector;
	const lines: [string, string | undefined][] = [
		["Wants", intent],
		["Setting", sector],
		["Queue", enquiry.queue],
		["Name", contact.name],
		["Work email", contact.email],
		["Organisation", oneLine(contact.organisation)],
		["Role", contact.role],
		["Phone (callback)", contact.phone],
		["Preferred time", enquiry.preferredTime],
		["Time zone", enquiry.timeZone],
		["Access needs", enquiry.accessibilityFollowUp ? "Wants to discuss access needs privately: contact separately" : undefined],
		["Subscribed", enquiry.consent.subscribed ? `Yes (wording ${enquiry.consent.wordingVersion}, ${enquiry.consent.at})` : "No"],
		["Campaign", enquiry.campaign],
		["Landing page", enquiry.landingRoute],
		["Came from", enquiry.source],
		["Received", enquiry.receivedAt],
		["Reference", enquiry.idempotencyKey],
	];
	const text = [
		"A new enquiry from the Navigate website (development: not yet routed to a CRM).",
		"",
		...lines.filter(([, value]) => value).map(([label, value]) => `${label}: ${value}`),
		...(enquiry.question ? ["", "Question:", enquiry.question] : []),
	].join("\n");

	return {
		subject: oneLine(`Website enquiry: ${intent} from ${contact.organisation}`).slice(0, 200),
		text,
		replyTo: contact.email,
	};
}

function resendAdapter(apiKey: string, to: string[], from: string): EnquiryAdapter {
	return {
		name: "resend",
		mode: "internal",
		async send(enquiry) {
			const email = enquiryEmail(enquiry);
			// One email per address, so one refused recipient (Resend's test
			// sender only delivers to the account owner) doesn't stop the rest.
			const results = await Promise.all(
				to.map(async (address, index) => {
					const response = await fetch("https://api.resend.com/emails", {
						method: "POST",
						headers: {
							Authorization: `Bearer ${apiKey}`,
							"Content-Type": "application/json",
							"Idempotency-Key": `${enquiry.idempotencyKey}-${index}`,
						},
						body: JSON.stringify({ from, to: [address], subject: email.subject, text: email.text, reply_to: email.replyTo }),
					});
					return { recipient: index + 1, ok: response.ok, status: response.status };
				}),
			);
			const sent = results.filter((result) => result.ok).length;
			// Statuses and recipient numbers only, never addresses or content.
			console.info("[enquiry:resend]", { key: enquiry.idempotencyKey, sent, of: to.length, results });
			if (sent === 0) throw new Error(`Resend refused every recipient (${results.map((r) => r.status).join(", ")})`);
		},
	};
}

export function getAdapter(): EnquiryAdapter {
	const configured = process.env.ENQUIRY_ADAPTER ?? "sandbox";
	if (configured === "sandbox") return sandboxAdapter;

	if (configured === "resend") {
		// Production stays in test mode until providers are confirmed.
		if (process.env.VERCEL_ENV === "production") return sandboxAdapter;
		const apiKey = process.env.RESEND_API_KEY;
		const to = (process.env.ENQUIRY_TO ?? "").split(",").map((a) => a.trim()).filter(Boolean);
		if (apiKey && to.length) return resendAdapter(apiKey, to, process.env.ENQUIRY_FROM || RESEND_TEST_SENDER);
		console.warn("[enquiry] ENQUIRY_ADAPTER=resend needs RESEND_API_KEY and ENQUIRY_TO; using the sandbox.");
		return sandboxAdapter;
	}

	console.warn(`[enquiry] ENQUIRY_ADAPTER="${configured}" has no implementation; using the sandbox.`);
	return sandboxAdapter;
}

/** Sends with up to three attempts, backing off between them. Throws after the last. */
export async function sendWithRetry(adapter: EnquiryAdapter, enquiry: Enquiry) {
	for (let attempt = 1; ; attempt++) {
		try {
			return await adapter.send(enquiry);
		} catch (error) {
			if (attempt >= 3) {
				// The alert hook for permanent failures goes here once monitoring is chosen.
				console.error("[enquiry] permanent failure", { key: enquiry.idempotencyKey, adapter: adapter.name });
				throw error;
			}
			await new Promise((resolve) => setTimeout(resolve, 250 * 2 ** attempt));
		}
	}
}
