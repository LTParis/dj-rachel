import test from "node:test";
import assert from "node:assert/strict";
import { readCampaign, withCampaign } from "../src/lib/linksAttribution.ts";

test("Instagram bio attribution preserves only approved campaign fields", () => {
	assert.deepEqual(readCampaign("?utm_source=instagram&utm_medium=social&utm_campaign=bio&email=private@example.com&token=secret&fbclid=123"), { utm_source: "instagram", utm_medium: "social", utm_campaign: "bio" });
});

test("internal pages retain attribution, existing query parameters and fragments", () => {
	const campaign = readCampaign("?utm_source=instagram&utm_medium=social&utm_campaign=bio");
	assert.equal(withCampaign("/weddings/?view=details#planning", "https://djrachellynch.com", campaign), "/weddings/?view=details&utm_source=instagram&utm_medium=social&utm_campaign=bio#planning");
	assert.equal(withCampaign("/", "https://preview.example.com", campaign), "/?utm_source=instagram&utm_medium=social&utm_campaign=bio");
});

test("explicit destination campaign values win and external links receive no query data", () => {
	const campaign = readCampaign("?utm_source=instagram&utm_campaign=bio");
	assert.equal(withCampaign("/writing/?utm_campaign=article", "https://djrachellynch.com", campaign), "/writing/?utm_campaign=article&utm_source=instagram");
	for (const href of ["https://www.youtube.com/@DJRachelLynch", "https://www.honeybook.com/widget/form", "mailto:djrachel@me.com", "#links-content"]) assert.equal(withCampaign(href, "https://djrachellynch.com", campaign), href);
});

test("empty and oversized campaign values are bounded without storing attribution", () => {
	assert.deepEqual(readCampaign("?utm_source=%00%0A%20&utm_medium=social"), { utm_medium: "social" });
	assert.equal(readCampaign("?utm_source=" + "a".repeat(1000)).utm_source.length, 180);
	assert.equal(withCampaign("/weddings/", "https://djrachellynch.com", {}), "/weddings/");
});
