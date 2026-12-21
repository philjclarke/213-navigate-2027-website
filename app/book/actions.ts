"use server";

import { headers } from "next/headers";
import { getAdapter, sendWithRetry, type Enquiry } from "@/lib/enquiry/adapter";
import { INTENTS, SECTORS, SUBSCRIBE_WORDING, TIMES, type EnquiryState } from "@/lib/enquiry/options";

/*
 * Receives the enquiry form. Validates on the server whatever the browser
 * checked, ignores bots that fill the hidden field, limits how often one
 * address can submit, and treats a repeated idempotency key as the same
 * request, so a double click or a retry doesn't make two enquiries.
 *
 * The rate limit and the idempotency record live in this server's memory:
 * enough for the sandbox, to be replaced by a shared store with the real
 * adapter.
 */

const seen = new Map<string, EnquiryState>();
const recent = new Map<string, number[]>();
const LIMIT = 5;
const WINDOW_MS = 10 * 60 * 1000;

const text = (formData: FormData, name: string, max = 200) => String(formData.get(name) ?? "").trim().slice(0, max);
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export async function submitEnquiry(_previous: EnquiryState, formData: FormData): Promise<EnquiryState> {
	// A field people can't see: anything in it came from a bot. Pretend it worked.
	if (text(formData, "website")) return { status: "sent", sandbox: getAdapter().sandbox };

	const key = text(formData, "idempotency_key", 64);
	const earlier = key ? seen.get(key) : undefined;
	if (earlier) return earlier;

	const values = {
		name: text(formData, "name", 120),
		email: text(formData, "email", 254),
		organisation: text(formData, "organisation", 160),
		sector: text(formData, "sector", 40),
		intent: text(formData, "intent", 40),
		role: text(formData, "role", 120),
		phone: text(formData, "phone", 40),
		preferred_time: text(formData, "preferred_time", 20),
		question: text(formData, "question", 2000),
	};

	const errors: Record<string, string> = {};
	if (!values.name) errors.name = "Enter your name.";
	if (!EMAIL.test(values.email)) errors.email = "Enter a work email so we can reply.";
	if (!values.organisation) errors.organisation = "Enter your organisation.";
	const sector = SECTORS.find((s) => s.value === values.sector);
	if (!sector) errors.sector = "Choose your setting.";
	const intent = INTENTS.find((i) => i.value === values.intent);
	if (!intent) errors.intent = "Choose what you’d like.";
	if (Object.keys(errors).length || !sector || !intent) return { status: "invalid", errors, values };

	const ip = (await headers()).get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";
	const now = Date.now();
	const times = (recent.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
	if (times.length >= LIMIT) return { status: "failed" };
	recent.set(ip, [...times, now]);

	const subscribed = formData.get("subscribe") === "yes";
	const receivedAt = new Date(now).toISOString();
	const enquiry: Enquiry = {
		idempotencyKey: key || crypto.randomUUID(),
		intent: intent.value,
		sector: sector.value,
		queue: sector.queue,
		contact: {
			name: values.name,
			email: values.email,
			organisation: values.organisation,
			role: values.role || undefined,
			phone: values.phone || undefined,
		},
		preferredTime: TIMES.find((t) => t === values.preferred_time),
		timeZone: text(formData, "time_zone", 60) || undefined,
		question: values.question || undefined,
		accessibilityFollowUp: formData.get("accessibility") === "yes",
		consent: { subscribed, wordingVersion: SUBSCRIBE_WORDING.version, at: receivedAt },
		campaign: text(formData, "campaign", 80) || undefined,
		landingRoute: text(formData, "landing_route", 300) || undefined,
		source: text(formData, "source", 300) || undefined,
		receivedAt,
	};

	const adapter = getAdapter();
	let result: EnquiryState;
	try {
		await sendWithRetry(adapter, enquiry);
		result = { status: "sent", sandbox: adapter.sandbox };
	} catch {
		result = { status: "failed" };
	}
	if (key && result.status === "sent") seen.set(key, result);
	return result;
}
