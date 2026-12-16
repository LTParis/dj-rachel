export type LinkIcon = "calendar" | "heart" | "events" | "website" | "youtube" | "mixcloud" | "article" | "community" | "education" | "equipment" | "instagram" | "facebook" | "tiktok" | "email" | "arrow" | "external" | "chevron";

export interface ProfileLink {
	id: string;
	label: string;
	href: string;
	icon: LinkIcon;
}

// Approved destinations reused from the website. Additional sources are recorded in LINKS-PAGE.md.
export const bookingLink: ProfileLink = {
	id: "booking",
	label: "Check Availability & Book Me",
	href: "https://www.honeybook.com/widget/dj_rachel_entertainment_272653/cf_id/65dfb2edcac387001f35d407",
	icon: "calendar",
};

export const weddingLink: ProfileLink = { id: "weddings", label: "Wedding Entertainment", href: "/weddings/", icon: "heart" };
export const eventLinks: ProfileLink[] = [
	{ id: "corporate", label: "Corporate Events", href: "/corporate/", icon: "events" },
	{ id: "private-events", label: "Private Parties", href: "/private-events/", icon: "heart" },
];
export const websiteLink: ProfileLink = { id: "website", label: "Visit My Full Website", href: "/", icon: "website" };

export const musicLinks: ProfileLink[] = [
	{ id: "youtube-gig-logs", label: "Watch My YouTube Gig Logs", href: "https://www.youtube.com/@DJRachelLynch/videos", icon: "youtube" },
	{ id: "mixes", label: "Listen to My DJ Mixes", href: "https://www.mixcloud.com/djrachellynch/", icon: "mixcloud" },
	{ id: "articles", label: "Read My Latest Articles", href: "/writing/", icon: "article" },
];

export const industryLinks: ProfileLink[] = [
	{ id: "dj-help-desk", label: "The DJ Help Desk Community", href: "https://www.facebook.com/groups/1638189070299025/", icon: "community" },
	{ id: "dj-education", label: "DJ Education & Resources", href: "https://www.youtube.com/@DJRachelLynch/videos", icon: "education" },
	{ id: "equipment", label: "My Equipment & Brand Partners", href: "https://www.djgearhead.com/gearpro/DJ-Rachel-czozOiIxODciOw", icon: "equipment" },
];

export const socialLinks: ProfileLink[] = [
	{ id: "social-instagram", label: "Instagram: @DJRachelLynch", href: "https://www.instagram.com/djrachellynch/", icon: "instagram" },
	{ id: "social-facebook", label: "Facebook", href: "https://www.facebook.com/DJRachelRLynch", icon: "facebook" },
	{ id: "social-youtube", label: "YouTube", href: "https://www.youtube.com/@DJRachelLynch", icon: "youtube" },
	{ id: "social-tiktok", label: "TikTok", href: "https://tiktok.com/@djrachellynch", icon: "tiktok" },
	{ id: "email", label: "Email DJ Rachel", href: "mailto:djrachel@me.com", icon: "email" },
];
