import "server-only";
import type { Intent, Sector } from "./options";

/*
 * Where enquiries go. The brief assumes no CRM vendor and asks for sandbox
 * adapters until real providers are confirmed, so the only adapter is the
 * sandbox: it accepts the enquiry, sends nothing and logs no personal
 * details. A real adapter implements the same interface and is chosen by
 * ENQUIRY_ADAPTER once its credentials exist.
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

export type EnquiryAdapter = {
	name: string;
	sandbox: boolean;
	send(enquiry: Enquiry): Promise<void>;
};

const sandboxAdapter: EnquiryAdapter = {
	name: "sandbox",
	sandbox: true,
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

export function getAdapter(): EnquiryAdapter {
	const configured = process.env.ENQUIRY_ADAPTER;
	if (configured && configured !== "sandbox") {
		console.warn(`[enquiry] ENQUIRY_ADAPTER="${configured}" has no implementation yet; using the sandbox.`);
	}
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
