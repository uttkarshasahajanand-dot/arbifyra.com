// Service pages. The content follows the original Admontra website's service pages, with the brand name changed.
const u = (id, w = 900) => `https://images.unsplash.com/${id}?w=${w}&q=70&auto=format&fit=crop`

export const images = {
  hero: u('photo-1501504905252-473c47e087f8', 1000),
  studio: u('photo-1522071820081-009f0129c71c', 900),
  desk: u('photo-1498050108023-c5249f4df085', 900),
  analytics: u('photo-1551288049-bebda4e38f71', 900),
  plan: u('photo-1519389950473-47ba0277781c', 900),
  search: u('photo-1551650975-87deedd944c3', 900),
  social: u('photo-1611224923853-80b023f02d71', 900),
  money: u('photo-1554224155-6726b3ff858f', 900),
  growth: u('photo-1460925895917-afdab827c52f', 900),
  meeting: u('photo-1556761175-5973dc0f32e7', 900),
}

const monetisationStack = {
  heading: 'Monetisation Solutions',
  cards: [
    { title: 'Ad Mediation & Demand Aggregation', desc: 'Connect to multiple ad networks and maximize yield.', bullets: ['Optimize fill rates, eCPMs and revenues.', 'Waterfall and in‑app header bidding.'] },
    { title: 'Programmatic Ad Serving', desc: 'Deliver ads via RTB, PMPs and SSPs.', bullets: ['Support banners, video, rewarded formats.', 'Automate placements for better ROI.'] },
    { title: 'High‑Impact Ad Formats', desc: 'Engaging formats that boost revenue.', bullets: ['Rewarded video ads for apps.', 'Interactive and immersive ads.', 'High CPM experiences.'] },
    { title: 'Yield Optimization & Analytics', desc: 'Real‑time tracking and optimization.', bullets: ['ML for floor pricing.', 'Prioritize high‑paying partners.'] },
    { title: 'Affiliate & Subscription Models', desc: 'Diversified monetisation for web and apps.', bullets: ['Affiliate links and partnerships.', 'Premium subscriptions.', 'Hybrid models.'] },
  ],
}

export const services = [
  {
    slug: 'search-arbitrage',
    numeral: 'I',
    title: 'Search Arbitrage',
    image: images.search,
    caption: 'Search Arbitrage',
    quotePath: '/searcharbitragesquote',
    quoteLabel: 'Get a Search Arbitrage quote',
    tagline: 'Acquire undervalued clicks and convert them with premium demand partners.',
    intro: [
      'We buy undervalued clicks from multiple sources and monetize them through premium demand partners.',
      'Our system auto‑routes traffic to Afd, Rsoc, Afs, Yahoo and Bing based on yield, compliance and user intent.',
      'Everything is measured server‑side with real‑time throttling, scrub protection and price‑mapping.',
    ],
    sections: [
      {
        heading: 'Arbitrage Stack',
        cards: [
          {
            title: 'Afd (Google AdSense for Domains)',
            desc: "Transform parked domains into high-converting revenue streams with Google's premium demand ecosystem and AI-powered optimization.",
            bullets: [
              'AI-driven feed integration with real-time quality scoring and RPM optimization.',
              'Advanced page-level A/B testing for maximum revenue per visitor.',
              'Enterprise-grade throttling, fraud protection, and compliance monitoring.',
              '2025-ready: Machine learning algorithms for predictive yield optimization.',
              'Global scale: Multi-region deployment with localized ad experiences.',
            ],
          },
          {
            title: 'Rsoc',
            desc: 'Revolutionary search arbitrage platform connecting premium publishers with high-intent buyers through advanced programmatic infrastructure.',
            bullets: [
              'Next-gen multi-feed demand orchestration with real-time bid optimization.',
              'AI-powered compliance filtering and brand safety protection.',
              'Dynamic bid shading and floor optimization for maximum yield.',
              '2025 innovation: Predictive analytics for traffic quality scoring.',
              'Enterprise integration: Seamless API connectivity and custom reporting.',
            ],
          },
          {
            title: 'Afs (AdSense for Search)',
            desc: "Monetize internal search traffic with Google's cutting-edge search monetization technology and privacy-first approach.",
            bullets: [
              'Advanced custom search UX with personalized ad placements and user experience optimization.',
              'AI-driven query-level blocking and brand safety with real-time content analysis.',
              'Server-side metrics, callbacks, and comprehensive analytics dashboard.',
              '2025 features: Privacy-compliant tracking and cookieless attribution.',
              'Global reach: Multi-language support with localized search experiences.',
            ],
          },
          {
            title: 'Yahoo Search Partners',
            desc: "Leverage Yahoo's premium search ecosystem with advanced monetization tools and global reach capabilities.",
            bullets: [
              'Direct Yahoo feed integration with real-time performance optimization.',
              'Advanced marketplace routing with intelligent traffic distribution.',
              'Enterprise-grade fallback rules and latency control.',
              "2025 advantage: Yahoo's privacy-focused advertising platform.",
              'Global monetization: Multi-region support with localized ad experiences.',
            ],
          },
          {
            title: 'Microsoft Bing Ads',
            desc: "Maximize revenue through Microsoft's sophisticated search advertising platform with AI-powered optimization.",
            bullets: [
              'Direct Microsoft feed integration with advanced bid management.',
              'AI-driven marketplace performance routing and yield optimization.',
              'Enterprise fallback rules with intelligent traffic allocation.',
              "2025 innovation: Microsoft's privacy-first advertising solutions.",
              'Global scale: Worldwide reach with localized targeting and optimization.',
            ],
          },
        ],
      },
      monetisationStack,
      {
        heading: 'Engagement & Strategy',
        cards: [
          { title: 'User Engagement Strategies', desc: 'Retain users with incentive‑driven experiences.', bullets: ['Push notifications for re‑engagement.', 'In‑app gamification (rewards, badges).', 'Loyalty programs.'] },
          { title: 'Audience Targeting & Data Strategy', desc: 'Make data‑driven decisions.', bullets: ['Collect & analyze user behavior.', 'Segment by location/interests/actions.', 'Use AI to predict intent.'] },
          { title: 'Ad Quality & Fraud Protection', desc: 'Protect budgets and brand safety.', bullets: ['Block IVT and fake clicks.', 'Ensure brand‑safe advertising.', 'Industry‑standard detection.'] },
          { title: 'Monetisation Strategy Consulting', desc: 'Tailored consulting for publishers & advertisers.', bullets: ['Roadmap for short‑ and long‑term growth.', 'Dedicated expert advice.'] },
        ],
      },
    ],
    extras: [
      {
        heading: 'Arbitrage Partners',
        intro: 'Afd, Rsoc, Afs, Yahoo & Bing — the core partners we integrate with and optimize across. We integrate with premium search demand and optimize in real time for RPM and compliance.',
        cards: [
          { title: 'Afd (AdSense for Domains)', bullets: ['Quality scoring', 'RPM experiments', 'Scrub protection'] },
          { title: 'Rsoc', bullets: ['Multi‑feed orchestration', 'Compliance filtering', 'Bid shading'] },
          { title: 'Afs (AdSense for Search)', bullets: ['Custom search UI', 'Brand safety', 'Server‑side metrics'] },
          { title: 'Yahoo + Bing', bullets: ['Direct feed testing', 'Marketplace routing', 'Latency control'] },
        ],
      },
      {
        heading: 'Acquire, Route, Monetize',
        cards: [
          { title: 'Acquire', desc: 'Buy undervalued clicks from multiple sources with smart budgets and rules.' },
          { title: 'Route', desc: 'Match queries to the best-paying partner in real time using our price map.' },
          { title: 'Monetize', desc: 'Serve compliant results and high‑RPM formats; measure, learn, and iterate.' },
        ],
      },
    ],
    cta: {
      title: 'Get Your Custom Search Arbitrage Plan',
      text: 'Get a tailored strategy for Afd, Rsoc, Afs, Yahoo, and Bing integration.',
      label: 'Get Your Custom Quote',
    },
  },
  {
    slug: 'social-media-marketing',
    numeral: 'II',
    title: 'Social Media Marketing',
    image: images.social,
    caption: 'Social Media Marketing',
    quotePath: '/socialmediamarketingquote',
    quoteLabel: 'Get a Social Media quote',
    tagline: 'Grow brand awareness and community with performance creatives.',
    lead: {
      title: 'Own Every Social Channel',
      text: 'We build platform‑native campaigns and creatives that entertain, educate and convert across Facebook, TikTok, Snapchat, LinkedIn and Twitter (X).',
    },
    intro: [
      'We plan, produce and optimize social campaigns that drive measurable outcomes across Meta, LinkedIn, TikTok and more.',
      'Our creative and media teams iterate fast using data to improve CPAs and ROAS.',
      'From audience strategy and content production to attribution and CRM, we cover the full social growth stack.',
    ],
    sections: [
      {
        heading: 'Digital Marketing',
        cards: [
          { title: 'Paid Social Campaigns', desc: 'Full‑funnel paid campaigns across Meta, LinkedIn and TikTok.', bullets: ['Creative testing framework.', 'Audience & look‑alike targeting.', 'Event tracking and attribution.'] },
          { title: 'Community & Content', desc: 'Organic and paid content to engage audiences.', bullets: ['Short‑form video and carousels.', 'UGC and influencer collabs.', 'Editorial calendars and scheduling.'] },
          { title: 'Analytics & Reporting', desc: 'Outcome‑driven dashboards and insights.', bullets: ['Channel‑wise ROAS/CPA.', 'Creative performance tracking.', 'Clear next actions.'] },
        ],
      },
      {
        heading: 'Monetisation Solutions',
        cards: [
          { title: 'Affiliate & Partnerships', desc: 'Build revenue with affiliate programs and partner campaigns.', bullets: ['Offer selection and tracking.', 'Creator/partner onboarding.', 'Payout and compliance.'] },
          { title: 'Lead Gen & Funnels', desc: 'High‑converting landing pages and CRM automations.', bullets: ['Lead magnets and forms.', 'Email sequences & retargeting.', 'Optimized user journeys.'] },
        ],
      },
      {
        heading: 'Engagement & Strategy',
        cards: [
          { title: 'Audience Strategy', desc: 'Segmentation by interest, intent and lifecycle.', bullets: ['First‑party data usage.', 'Behavior cohorts.', 'Predictive audiences.'] },
          { title: 'Brand Safety & Quality', desc: 'Protect brand integrity and budgets.', bullets: ['Placement controls.', 'Invalid engagement monitoring.', 'Policy‑compliant creatives.'] },
        ],
      },
      {
        heading: 'Creative Production',
        cards: [
          { title: 'Video & Reels', desc: 'High‑impact short‑form videos designed for thumb‑stopping attention.', bullets: ['Hook‑first scripts.', 'Motion graphics & captions.', 'Platform‑native formats.'] },
          { title: 'Product Photography', desc: 'On‑brand stills and carousel imagery that convert.', bullets: ['Lighting & composition.', 'Lifestyle and studio sets.', 'Fast delivery workflows.'] },
          { title: 'Design Systems', desc: 'Reusable brand components for speed at scale.', bullets: ['Templates for posts/ads.', 'Variant generation at scale.', 'Brand consistency.'] },
        ],
      },
    ],
    extras: [
      {
        heading: 'Channel Playbooks',
        intro: 'High‑impact creative formats, audience strategies and optimization frameworks for each platform.',
        cards: [
          { title: 'Facebook', bullets: ['Meta Advantage+ campaigns with AI-powered optimization', 'Facebook Shops + Instagram Checkout integration', 'Creator monetization through Reels Play bonus program', 'Live shopping events with instant checkout', 'Branded content partnerships and sponsored posts', 'Advanced audience targeting with custom and lookalike audiences', 'CAPI integration for enhanced conversion tracking', 'Facebook Gaming monetization for content creators'] },
          { title: 'TikTok', bullets: ['TikTok Shop integration with live commerce features', 'Creator Fund and TikTok Creator Rewards program', 'Branded hashtag challenges with viral potential', 'Spark Ads on trending UGC content', 'TikTok for Business advertising suite', 'Influencer partnerships and creator collaborations', 'TikTok LIVE gifts and virtual coins monetization', 'Product showcase videos with direct purchase links'] },
          { title: 'Snapchat', bullets: ['AR Lens sponsorships and branded filters', 'Snapchat Spotlight creator fund rewards', 'Snap Ads with full-screen immersive experiences', 'Snapchat Discover publisher partnerships', 'Snapchat Public Profiles for business monetization', 'Snapchat Shopping with AR try-on features', 'Snapchat Games advertising integration', 'Snap Map location-based advertising'] },
          { title: 'LinkedIn', bullets: ['LinkedIn Premium subscriptions and newsletter monetization', 'LinkedIn Learning course creation and sales', 'B2B lead generation with high-value prospects', 'LinkedIn Events monetization and ticket sales', 'LinkedIn Live streaming with sponsor integration', 'LinkedIn Sales Navigator for enterprise clients', 'LinkedIn Creator Accelerator Program', 'LinkedIn Marketing Solutions for B2B growth'] },
          { title: 'Twitter (X)', bullets: ['Twitter Blue subscription revenue sharing', 'Twitter Spaces monetization with ticketed events', 'Twitter Creator Fund and Super Follows', 'Promoted Tweets and Twitter Ads campaigns', 'Twitter Shopping with product catalogs', 'Twitter API monetization for developers', 'Twitter Moments sponsorship opportunities', 'Twitter Live streaming with monetization features'] },
        ],
      },
      {
        heading: 'What You Get',
        intro: 'Everything you need for profitable social growth.',
        cards: [
          { title: 'Creative System', desc: 'Hooks, concepts and storyboards turned into platform‑native variations each week.' },
          { title: 'Audience Playbooks', desc: 'Warm & cold audiences, look‑alikes and exclusions with budget guardrails.' },
          { title: 'Measurement', desc: 'CAPI/Pixel, UTMs and channel dashboards with weekly learnings.' },
          { title: 'Optimization', desc: 'Creative rotation, bidding and placement testing to hit CPA/KPI goals.' },
        ],
      },
    ],
    cta: {
      title: 'Let’s Launch Your Best Social Yet',
      text: 'Get a channel‑wise plan with creatives, targeting, budgets and KPI projections.',
      label: 'Get Started',
    },
  },
  {
    slug: 'monetisation',
    numeral: 'III',
    title: 'Monetisation Solutions',
    image: images.money,
    caption: 'Monetisation Solutions',
    quotePath: '/monetisationquote',
    quoteLabel: 'Get a Monetisation quote',
    tagline: 'Turn traffic into predictable revenue.',
    intro: [
      'We design monetisation systems for apps and websites using ads, affiliates and subscriptions.',
      'Our focus is sustainable ARPU growth with excellent user experience.',
    ],
    sections: [
      {
        heading: 'Ad Stack & Demand',
        cards: [
          { title: 'Ad Mediation & Demand Aggregation', desc: 'Connect to multiple ad networks and maximize yield.', bullets: ['Optimize fill rates, eCPMs and revenues.', 'Waterfall and in‑app header bidding.'] },
          { title: 'Programmatic Ad Serving', desc: 'Deliver ads via RTB, PMPs and SSPs.', bullets: ['Banners, interstitial, native & rewarded.', 'Automated placements for better ROI.'] },
          { title: 'High‑Impact Ad Formats', desc: 'Engaging formats that boost revenue.', bullets: ['Rewarded video for apps.', 'Interactive experiences.', 'High CPM formats.'] },
        ],
      },
      {
        heading: 'Optimization & Analytics',
        cards: [
          { title: 'Yield Optimization & Analytics', desc: 'Track and optimize performance in real time.', bullets: ['ML floor pricing.', 'Demand prioritization.', 'Partner performance analysis.'] },
          { title: 'A/B Testing for Ad Strategy', desc: 'Controlled experiments for formats and pricing.', bullets: ['Discover highest‑performing combinations.', 'Improve revenue and retention.'] },
        ],
      },
      {
        heading: 'Models & Strategy',
        cards: [
          { title: 'Affiliate & Subscription Models', desc: 'Diversify revenue for web and apps.', bullets: ['Affiliate links & partnerships.', 'Premium subscriptions.', 'Hybrid models.'] },
          { title: 'Monetisation Strategy Consulting', desc: 'Tailored consulting for publishers & advertisers.', bullets: ['Short‑ & long‑term roadmap.', 'Dedicated expert advice.'] },
        ],
      },
    ],
    extras: [
      {
        heading: 'App Monetization',
        intro: 'Turn your mobile app into a revenue engine with smarter ad strategy, mediation and premium demand.',
        cards: [
          { title: 'Mediation & Waterfall', bullets: ['Set up AdMob, MAX, IronSource', 'Floor price testing by geo', 'Hybrid bidding + waterfall'] },
          { title: 'Ad Placements', bullets: ['Rewarded ads for key actions', 'Interstitial pacing controls', 'Native and banner balance'] },
          { title: 'Demand Partners', bullets: ['Direct deals and PMPs', 'Brand‑safe SDK networks', 'Video + Playables mix'] },
          { title: 'Measurement', bullets: ['Revenue per user/segment', 'Consent + privacy compliance', 'Server‑to‑server postbacks'] },
          { title: 'LTV Optimization', bullets: ['Cohort analysis & pacing', 'A/B tests for formats', 'Churn‑aware ad frequency'] },
          { title: 'Store Growth', bullets: ['ASA & UAC support', 'Creative testing for store', 'SKAN v4+ mapping'] },
        ],
      },
      {
        heading: 'Web Monetization',
        intro: 'Unlock new revenue with better layouts, header bidding and affiliate flows for your site.',
        cards: [
          { title: 'Header Bidding', bullets: ['Prebid set‑up & analytics', 'Price floors by device/geo', 'Server‑side bidding tests'] },
          { title: 'Ad Layouts', bullets: ['CLS‑safe placements', 'Sticky units & adhesion', 'Video outstream opportunities'] },
          { title: 'Demand & PMP', bullets: ['SSP mix & direct deals', 'Contextual + semantic targeting', 'Brand safety + IVT control'] },
          { title: 'Affiliate & Commerce', bullets: ['Topical hubs & comparators', 'Link tracking and ROAS', 'Hybrid ad + affiliate model'] },
          { title: 'Performance', bullets: ['Core Web Vitals protection', 'Lazy loading & defer', 'CDN + image optimization'] },
          { title: 'Analytics', bullets: ['Revenue by page/template', 'RPM heatmaps', 'A/B testing toolkit'] },
        ],
      },
      {
        heading: 'Game Monetization',
        intro: 'Grow LTV with the right balance of ads and in‑app purchases across genres.',
        cards: [
          { title: 'Ad Mix', bullets: ['Rewarded videos around high‑value events', 'Playable + video for UA and monetization', 'Interstitial pacing without churn'] },
          { title: 'Economy & IAP', bullets: ['Bundles and limited‑time offers', 'Price testing by cohort', 'Reward loops that retain'] },
          { title: 'A/B & LiveOps', bullets: ['Event‑based promos', 'Remote config for tests', 'Weekly content cadence'] },
          { title: 'Mediation & SDKs', bullets: ['MAX/AdMob/ironSource setup', 'Network prioritization', 'Crash‑safe updates'] },
          { title: 'Measurement', bullets: ['Revenue by cohort & geo', 'Ad‑engagement vs churn', 'Consent + privacy compliance'] },
          { title: 'Brand Deals', bullets: ['In‑game sponsorships', 'Playable brand integrations', 'Creator campaigns for launches'] },
        ],
      },
    ],
    cta: {
      title: 'Build Your Monetization Plan',
      text: 'Get an App/Web/Game strategy with projected RPM, ARPDAU and LTV improvements.',
      label: 'Get Monetisation',
    },
  },
  {
    slug: 'digitalmarketing',
    numeral: 'IV',
    title: 'Digital Marketing',
    image: images.growth,
    caption: 'Digital Marketing',
    quotePath: '/quote',
    quoteLabel: 'Get a Digital Marketing plan',
    tagline: 'Google Ads, App Installs, Lead Generation, Affiliate and E‑commerce growth.',
    lead: {
      title: 'Scale What Works',
      text: 'Google Ads, App Installs, Lead Gen, Affiliate and E‑commerce — executed with measurement and speed.',
    },
    intro: [
      'We design ROI‑positive marketing programs across search and social with rigorous testing.',
      'From high‑intent search to full‑funnel e‑commerce, our playbooks scale profitably.',
    ],
    sections: [
      {
        heading: 'Google Ads',
        cards: [
          { title: 'Search & Performance Max', desc: 'Capture high‑intent demand across keywords and inventory.', bullets: ['Granular SKAG/intent clusters', 'Ad rank and QS improvements', 'PMax with feed & creative'] },
          { title: 'Tracking & Bidding', desc: 'Measure correctly; bid for business goals.', bullets: ['CAPI/GA4 + conversions', 'TROAS/TCPA frameworks', 'Attribution sanity checks'] },
          { title: 'Creatives & Extensions', desc: 'Compelling copy and assets that win auctions.', bullets: ['Responsive search ads', 'Sitelinks/callouts/price', 'Ad customizers'] },
        ],
      },
      {
        heading: 'App Install Campaigns',
        cards: [
          { title: 'UAC & ASA', desc: 'Scale installs with downstream event optimization.', bullets: ['Event mapping for ROAS', 'Creative iteration weekly', 'Store listings A/B tests'] },
          { title: 'Measurement', desc: 'Privacy‑safe installs and cohorts.', bullets: ['SKAN v4+ schema', 'MMP integrations', 'Cohort LTV tracking'] },
          { title: 'Retention & Monetization', desc: 'Turn installs into revenue.', bullets: ['Onboarding funnels', 'Push/CRM playbooks', 'Ads/IAP mix guidance'] },
        ],
      },
      {
        heading: 'Lead Generation',
        cards: [
          { title: 'Funnels & Offers', desc: 'High‑intent landers with clear value props.', bullets: ['Form simplification', 'Trust & proof blocks', 'Speed & mobile first'] },
          { title: 'Audiences & Nurture', desc: 'Warm + cold mixes with automation.', bullets: ['Look‑alikes & exclusions', 'Email/SMS sequences', 'CRM + webhook piping'] },
          { title: 'Compliance & QA', desc: 'Verified leads only.', bullets: ['Validation & dedupe', 'Geo/time routing', 'Spam prevention'] },
        ],
      },
      {
        heading: 'Affiliate Marketing',
        cards: [
          { title: 'Program Setup', desc: 'Attract, approve and activate partners.', bullets: ['Offer structure & payouts', 'Tracking links & pixels', 'Comms & enablement'] },
          { title: 'Recruit & Manage', desc: 'Grow top‑performing partners.', bullets: ['Creator/influencer sourcing', 'Promo calendars', 'Fraud & compliance rules'] },
          { title: 'Reporting', desc: 'Transparent performance.', bullets: ['Partner leaderboards', 'SKU/offer ROAS', 'Weekly insights'] },
        ],
      },
      {
        heading: 'E‑Commerce Growth',
        cards: [
          { title: 'Feed & Catalogs', desc: 'Perfect product data across channels.', bullets: ['Titles/attributes optimization', 'Merchant Center hygiene', 'Back‑in‑stock flows'] },
          { title: 'Conversion & AOV', desc: 'Raise CR and order value.', bullets: ['Upsells/cross‑sells', 'Reviews & UGC', 'Checkout speedups'] },
          { title: 'Retention', desc: 'Repeat revenue engine.', bullets: ['Email/SMS segmentation', 'Loyalty & subscriptions', 'Win‑back automations'] },
        ],
      },
    ],
    extras: [],
    cta: {
      title: 'Get Your Digital Marketing Plan',
      text: 'Channel mix, budgets and KPI projections for Google Ads, App, Lead Gen, Affiliate and E‑commerce.',
      label: 'Get Plan',
    },
  },
]

export const getService = (slug) => services.find((s) => s.slug === slug)
