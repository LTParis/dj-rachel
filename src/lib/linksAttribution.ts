const campaignKeys = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term", "utm_id"] as const;
export type Campaign = Partial<Record<typeof campaignKeys[number], string>>;

/** Copy campaign fields only; never forward arbitrary query parameters or identifiers. */
export function readCampaign(search: string): Campaign {
	const params = new URLSearchParams(search);
	const campaign: Campaign = {};
	for (const key of campaignKeys) {
		const value = params.get(key)?.replace(/[\u0000-\u001f\u007f]/g, "").trim().slice(0, 180);
		if (value) campaign[key] = value;
	}
	return campaign;
}

/** Retain bio attribution on this page's internal destinations, preserving explicit destination values. */
export function withCampaign(href: string, origin: string, campaign: Campaign): string {
	if (!href || href.startsWith("#")) return href;
	try {
		const destination = new URL(href, origin);
		if (destination.origin !== origin || !["http:", "https:"].includes(destination.protocol)) return href;
		for (const key of campaignKeys) {
			const value = campaign[key];
			if (value && !destination.searchParams.has(key)) destination.searchParams.set(key, value);
		}
		return `${destination.pathname}${destination.search}${destination.hash}`;
	} catch {
		return href;
	}
}
