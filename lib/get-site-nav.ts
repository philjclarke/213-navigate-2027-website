import { cacheLife, cacheTag } from "next/cache";
import {
	asLink,
	isFilled,
	type LinkField,
} from "@prismicio/client";
import { createClient, PRISMIC_CACHE_TAG } from "@/prismicio";
import { isMissing } from "@/lib/get-page";
import type { HubDocument, SiteSettingsDocument } from "@/prismicio-types";
import {
	isAudience,
	type Audience,
	type AudienceNav,
	type NavLink,
	type SiteNav,
} from "@/lib/site-nav";

/**
 * Everything the header and footer need, from the site settings singleton
 * and the three hubs (whose section menus fill the audience menus). Plain
 * hrefs and labels, so it can be passed to a Client Component. Works with
 * either missing: without settings the audiences come from the hubs alone.
 */
export async function getSiteNav(ref?: string): Promise<SiteNav> {
	"use cache";
	cacheLife("max");
	cacheTag(PRISMIC_CACHE_TAG);

	const client = createClient();
	const [settings, hubs] = await Promise.all([
		client
			.getSingle("site_settings", { ref })
			.catch((error): SiteSettingsDocument | null => {
				if (isMissing(error)) return null;
				throw error;
			}),
		client.getAllByType("hub", { ref }).catch((error): HubDocument[] => {
			if (isMissing(error)) return [];
			throw error;
		}),
	]);

	const hubFor = (audience: Audience) =>
		hubs.find((hub) => hub.data.audience === audience);

	const routes = settings?.data.audience_routes.length
		? settings.data.audience_routes.map((route) => ({
				audience: route.audience,
				link: toNavLink(route.link),
			}))
		: hubs.map((hub) => ({
				audience: hub.data.audience,
				link: hub.url
					? { href: hub.url, label: hub.data.audience_name ?? hub.uid }
					: null,
			}));

	const audiences = routes.flatMap(({ audience, link }): AudienceNav[] => {
		if (!isAudience(audience) || !link) return [];
		const hub = hubFor(audience);
		return [
			{
				audience,
				label: link.label,
				name: hub?.data.audience_name || link.label,
				description: hub?.data.meta_description || null,
				hubHref: link.href,
				sections: (hub?.data.local_menu ?? []).flatMap((item) =>
					toNavLinks(item.link),
				),
			},
		];
	});

	return {
		audiences,
		main: (settings?.data.main_links ?? []).flatMap((item) =>
			toNavLinks(item.link),
		),
		login: settings ? toNavLink(settings.data.login_link) : null,
		demo: settings ? toNavLink(settings.data.demo_link) : null,
		footer: (settings?.data.footer_links ?? []).flatMap((item) =>
			toNavLinks(item.link),
		),
		company: settings?.data.company_details ?? [],
	};
}

function toNavLink(field: LinkField): NavLink | null {
	if (!isFilled.link(field)) return null;
	const href = asLink(field);
	if (!href) return null;
	return { href, label: field.text || href };
}

function toNavLinks(field: LinkField): NavLink[] {
	const link = toNavLink(field);
	return link ? [link] : [];
}
