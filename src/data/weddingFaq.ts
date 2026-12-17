export interface WeddingFaqItem {
	question: string;
	// Trusted, Rachel-approved HTML; links include their new-tab accessibility labels.
	answer: string[];
}

export interface WeddingFaqCategory {
	id: string;
	title: string;
	items: WeddingFaqItem[];
}

export const weddingFaqCategories: WeddingFaqCategory[] = [
	{
		id: "faq-booking-pricing-availability",
		title: "Booking, pricing & availability",
		items: [
			{
				question: "Do you personally DJ every wedding you book?",
				answer: [
					"You get me. No substitutions, no mystery DJ, no meeting someone new on your wedding day. From our first conversation to the last song of the night, I'm your person.",
				],
			},
			{
				question: "How much does a wedding DJ cost in Connecticut?",
				answer: [
					"You'll find DJs at just about every price point. The bigger question is what you're getting for your investment. Most of my couples invest between $3,500 and $4,500 in their wedding entertainment. I build your proposal around what your celebration actually needs, not what a predetermined package tells you to buy.",
				],
			},
			{
				question: "How far in advance should we book?",
				answer: [
					"If you've found a DJ you love, don't wait! I recommend reaching out 12–18 months in advance, especially for popular wedding dates. There's only one of me, and unfortunately, I haven't figured out how to be in two places at once. 😉",
				],
			},
			{
				question: "Do you travel outside Connecticut?",
				answer: [
					"Connecticut is home, but I regularly perform throughout the Northeast. Any necessary travel expenses are accounted for upfront in your proposal.",
				],
			},
			{
				question: "Do you offer wedding DJ packages?",
				answer: [
					"Nope. Your wedding isn't a meal combo. You shouldn't have to buy things you don't need to get the things you actually want. Let's talk about your vision, figure out what makes sense, and build your entertainment experience from there.",
				],
			},
			{
				question: "Can we meet before booking?",
				answer: [
					"Yes, we will! You should genuinely like the person you're trusting with your wedding. Let's talk music, your vision, your expectations, and everything in between. If we're a great fit, awesome. If we're not, that's okay too. No awkward sales pitches or pressure tactics here.",
					"Once you've booked, we'll have an in-person venue visit and finalize all the important details well before your wedding day.",
				],
			},
		],
	},
	{
		id: "faq-music-entertainment",
		title: "Music & entertainment",
		items: [
			{
				question: "What kind of music do you play?",
				answer: [
					"A little bit of everything, and a lot of whatever gets your people moving. I'm an open-format DJ, which means I'm comfortable jumping between decades, genres, and musical styles. The soundtrack should reflect who's in the room and how YOU want your celebration to feel.",
				],
			},
			{
				question: "Do you mix music live?",
				answer: [
					"That's the fun part! My roots are in nightlife, and I bring that creativity to weddings. Expect live mashups, creative transitions, and unexpected combinations that make you say, “Wait, how did she just do that?”",
					"I'm not just playing your favorite songs. I'm performing them.",
				],
			},
			{
				question: "Can we customize our wedding playlist?",
				answer: [
					"Of course! It's your wedding. My planning app lets you import playlists, add must-plays, identify songs you never want to hear again, and tell me exactly which version of a song you love. I'll take your musical personality and bring it to life.",
				],
			},
			{
				question: "Can our guests submit song requests?",
				answer: [
					"Absolutely! You can even invite your guests to submit requests through my planning app before the wedding. I'll consider requests throughout the night, too, as long as they make sense for the moment and don't conflict with your preferences.",
					"Your uncle's questionable song request isn't overriding your do-not-play list.",
				],
			},
			{
				question: "Do you play line dances?",
				answer: [
					"Do you want line dances? That's really the only question that matters. I'm not here to impose my musical preferences or wedding traditions on you. Love them? Let's go. Hate them? Consider them gone.",
				],
			},
			{
				question: "What if our guests have very different musical tastes?",
				answer: [
					"Welcome to weddings! You've got your college friends, your grandparents, your coworkers, and probably a few people you haven't seen since middle school. Finding the musical connections between all those people is part of the art of DJing. That's where experience and creativity really shine.",
				],
			},
			{
				question: "Do we need to choose every song?",
				answer: [
					"Goodness, no. You've hired a DJ, not given yourself another homework assignment. Tell me what you love, what you hate, and how you want the night to feel. I'll take it from there.",
				],
			},
			{
				question: "Can we hear examples of your wedding mixes?",
				answer: [
					"Yes! And not just a perfectly curated promotional mix recorded in a studio. Head over to my <a href=\"https://www.mixcloud.com/djrachellynch/\" target=\"_blank\" rel=\"noopener noreferrer\" aria-label=\"Mixcloud (opens in a new tab)\">Mixcloud</a> to hear actual live wedding reception mixes, or check out my <a href=\"https://www.youtube.com/@DJRachelLynch\" target=\"_blank\" rel=\"noopener noreferrer\" aria-label=\"YouTube channel (opens in a new tab)\">YouTube channel</a> to see what happens behind the booth.",
				],
			},
		],
	},
	{
		id: "faq-planning-coordination",
		title: "Planning & coordination",
		items: [
			{
				question: "How does your wedding planning process work?",
				answer: [
					"No spreadsheets. No endless email chains. No trying to remember what you told me six months ago.",
					"You'll have access to a personalized planning app where your music, timeline, announcements, and important details live in one place. We'll bring everything together during our final planning meeting so you can spend your wedding day actually enjoying it.",
				],
			},
			{
				question: "Do you also serve as our MC?",
				answer: [
					"Yes! I'm your event host, too. I'll make the announcements, guide your guests, and keep the celebration moving. What I won't do is turn your wedding into my personal variety show.",
					"I'm comfortable on the microphone, but I also know when to put it down.",
				],
			},
			{
				question: "Do you coordinate with our other wedding vendors?",
				answer: [
					"You bet. Weddings are a team sport. Your photographer, videographer, caterer, planner, venue, and DJ should all be working from the same playbook. I'll help coordinate the important moments so nobody misses something because they weren't in the loop.",
				],
			},
			{
				question: "What if we don't want traditional wedding formalities?",
				answer: [
					"Let's throw the imaginary wedding rulebook out the window.",
					"You don't need a bouquet toss, grand entrance, cake cutting, or any other tradition simply because someone told you weddings are supposed to have one. Keep what matters to you. Ditch what doesn't.",
				],
			},
			{
				question: "What happens if our timeline changes unexpectedly?",
				answer: [
					"We pivot. It's that simple.",
					"Weddings are live events involving actual humans, and humans don't always operate on a perfectly timed schedule. My job is to anticipate, communicate, and adapt so you're not spending your wedding day worrying about what's happening behind the scenes.",
				],
			},
		],
	},
	{
		id: "faq-sound-lighting-production",
		title: "Sound, lighting & production",
		items: [
			{
				question: "Do you provide wedding ceremony audio?",
				answer: [
					"Yes! Those vows you've spent months writing? Your guests deserve to hear them. I provide professional ceremony audio, microphones, and thoughtfully timed music for the moments that matter most.",
				],
			},
			{
				question: "Do you provide music for cocktail hour?",
				answer: [
					"Yes! Cocktail hour isn't just musical filler before the reception. It's an opportunity to establish the personality of your celebration. The music should create an atmosphere, encourage conversation, and get people excited for what's coming next.",
				],
			},
			{
				question: "Do you provide uplighting?",
				answer: [
					"Yes! Lighting can completely transform a room. Whether you're going for warm and romantic, bold and colorful, or something in between, we'll figure out what complements your space and your vision.",
					"No cheesy lighting effects here. Just premium uplighting that washes your space in beautiful, rich color and adds warmth, depth, and elegance to your celebration.",
				],
			},
			{
				question: "Can you accommodate venues with multiple event spaces?",
				answer: [
					"Absolutely. Ceremony outside? Cocktail hour on the patio? Reception in the ballroom? No problem. I'll work through the logistics and create an audio plan that keeps the experience cohesive throughout your celebration.",
				],
			},
			{
				question: "Can you DJ outdoor weddings?",
				answer: [
					"It's my specialty! I love outdoor celebrations. Mother Nature, however, isn't always the most cooperative vendor. We'll discuss weather protection, power, accessibility, and contingency plans ahead of time so we're prepared for whatever she decides to do.",
				],
			},
			{
				question: "Will your DJ setup complement our wedding décor?",
				answer: [
					"Yes. You didn't spend months designing a beautiful wedding just to have a mountain of equipment become the focal point of the room. I take pride in clean, professional setups that complement the space while delivering exceptional sound.",
				],
			},
			{
				question: "What if our venue has sound restrictions?",
				answer: [
					"Louder doesn't automatically mean better. I believe in great sound, not just more sound. I'll work within your venue's requirements while keeping the music clear, balanced, and appropriate for the moment.",
				],
			},
		],
	},
	{
		id: "faq-professionalism-peace-of-mind",
		title: "Professionalism & peace of mind",
		items: [
			{
				question: "Do you carry liability insurance?",
				answer: [
					"Absolutely. Professional entertainment comes with professional responsibilities. I'm fully insured and happy to provide a certificate of insurance to your venue.",
				],
			},
			{
				question: "What happens if your equipment fails?",
				answer: [
					"Technology is wonderful until it isn't. That's why I believe in backups, redundancies, and knowing my equipment inside and out. Experienced DJs don't just prepare for everything going right. We prepare for things going wrong, too.",
				],
			},
			{
				question: "What happens if you have a personal emergency?",
				answer: [
					"Life happens, even with the best planning. After nearly two decades in this industry, I've built an incredible network of trusted entertainment professionals I can call upon in a genuine emergency. Contingency planning is something I take very seriously.",
					"You'll be happy to know that I've never missed an event! Knocks on wood.",
				],
			},
			{
				question: "Have you worked at our wedding venue before?",
				answer: [
					"Maybe! I've performed everywhere from historic mansions and waterfront estates to barns, ballrooms, and backyards throughout Connecticut and the Northeast.",
					"If your venue is new to me, I'll do my homework. I visit EVERY wedding venue beforehand so I know exactly what's needed and how to prepare. Every space presents different opportunities and challenges, but I always have a game plan before performing.",
				],
			},
			{
				question: "Do you DJ LGBTQ+ and multicultural weddings?",
				answer: [
					"Absolutely! Different cultures, traditions, backgrounds, identities, and love stories are what make weddings so special. I'm here to celebrate you, exactly as you are.",
				],
			},
			{
				question: "What makes you different from other wedding DJs?",
				answer: [
					"I'm a DJ who happens to specialize in weddings, not someone who simply plays music at weddings.",
					"There's a difference.",
					"I bring nearly two decades of experience, a nightlife background, creative live mixing, thoughtful planning, and an understanding that a great wedding requires far more than a good playlist.",
					"I've been inducted into the DJ industry Hall of Fame, spoken on national stages, and helped educate thousands of DJs. But none of that matters if I can't deliver an incredible experience for you and your guests.",
					"No egos. No cheesy gimmicks. No cookie-cutter celebrations.",
					"Just really good music, genuine connection, and one hell of a party.",
					"Your vibe. Your way.",
				],
			},
		],
	},
];
