// Site-wide content (navigation, home hero, process, FAQs, offer, privacy). Wording follows the original Admontra website, brand name changed to Arbifyra. Most page content is rendered from original.js.
import { Award, Clock, MessageCircle, Target } from 'lucide-react'
import { images } from './services'

/* ---------- navigation and footer (Admontra Header and Footer) ---------- */
export const nav = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Services', to: '/service', children: true },
  { label: 'Career', to: '/career/career-openings' },
  { label: 'Contact', to: '/contact' },
]

export const footerBlurb =
  'Digital marketing and monetisation studio helping brands acquire customers, increase conversions, and grow revenue with data-driven campaigns.'

export const footerServices = [
  { label: 'Digital Marketing Strategy', to: '/service/digitalmarketing' },
  { label: 'SEO & Content Marketing', to: '/service/digitalmarketing' },
  { label: 'Paid Ads (Google/Facebook)', to: '/service/digitalmarketing' },
  { label: 'Conversion Rate Optimization', to: '/service/digitalmarketing' },
  { label: 'Affiliate Monetisation', to: '/service/monetisation' },
  { label: 'Analytics & Tracking', to: '/service/digitalmarketing' },
]

export const footerGroups = [
  {
    title: 'Quick Links',
    links: [
      { label: 'Home', to: '/' },
      { label: 'About', to: '/about' },
      { label: 'Services', to: '/service' },
      { label: 'Career', to: '/career/career-openings' },
      { label: 'Contact', to: '/contact' },
      { label: 'Privacy Policy', to: '/privacy-policy' },
    ],
  },
]

export const topBarNote = 'Free Consultation Available'

/* ---------- home page ---------- */
export const home = {
  eyebrow: 'Digital Marketing & Revenue Growth Experts',
  headline: ['Scale', 'Revenue', 'With Performance Marketing'],
  description:
    'Search Arbitrage, Social Media, Digital Marketing and Monetisation — executed by experts, measured daily, and optimized for ROAS, CPA and LTV.',
  primaryCta: 'Get Free Growth Audit',
  secondaryCta: 'Explore Services',
}

// "Complete Growth Engine" services (Admontra home page)
export const growthEngine = {
  title: 'Complete Growth Engine',
  eyebrow: 'Our services',
  intro:
    'From traffic acquisition to revenue optimization - we build the complete digital marketing and monetization system that scales your business.',
  items: [
    {
      title: 'Search Arbitrage',
      description: 'Acquire undervalued clicks and route them to high‑RPM demand for profit.',
      features: ['High‑intent click acquisition', 'Premium demand partners', 'Compliance & scrub protection', 'Price‑map routing'],
      to: '/service/search-arbitrage',
      image: images.search,
    },
    {
      title: 'Social Media Marketing',
      description: 'Platform‑native ads and content that entertain, educate and convert.',
      features: ['Facebook/Instagram ads', 'TikTok & Snapchat creatives', 'LinkedIn B2B lead gen', 'Influencer & UGC'],
      to: '/service/social-media-marketing',
      image: images.social,
    },
    {
      title: 'Conversion Optimization',
      description: 'Data-driven CRO strategies that maximize your conversion rates',
      features: ['A/B Testing', 'UX Analysis', 'Funnel Optimization', 'Landing Pages'],
      to: '/service',
      image: images.growth,
    },
    {
      title: 'Monetisation Solutions',
      description: 'Grow ARPU with ads, affiliates and subscriptions — without hurting UX.',
      features: ['Ad stack & mediation', 'Affiliate programs', 'Subscriptions & paywalls', 'Yield analytics'],
      to: '/service/monetisation',
      image: images.money,
    },
    {
      title: 'Digital Marketing',
      description: 'Full‑funnel growth: Google Ads, App Installs, Lead Gen, Affiliate, E‑commerce.',
      features: ['Google Ads/PMax', 'App Install campaigns', 'Lead gen funnels', 'Affiliate & E‑com growth'],
      to: '/service/digitalmarketing',
      image: images.analytics,
    },
    {
      title: 'Growth Marketing',
      description: 'End-to-end growth strategies that scale your business sustainably',
      features: ['Growth Hacking', 'Retention Strategies', 'Viral Marketing', 'Scaling Systems'],
      to: '/service',
      image: images.plan,
    },
  ],
}

// "Who We Are" (Admontra About page), used as the home page introduction
export const whoWeAre = {
  title: 'Who We Are',
  lead: "We're the digital marketing and revenue growth experts who turn traffic into profit.",
  paragraphs: [
    'Arbifyra is a performance-driven digital marketing agency specializing in revenue growth, conversion optimization, and scalable marketing systems.',
    'Our team of digital marketing experts, data analysts, and growth strategists work together to deliver measurable results that drive business growth and maximize ROI across all digital channels.',
  ],
}

// "Revenue Engine" (Admontra home page)
export const revenueEngine = {
  title: 'Revenue Engine',
  eyebrow: 'How we work',
  intro: 'Our end‑to‑end system turns traffic into profit using paid media, SEO, CRO, affiliates and accurate analytics.',
  items: [
    { title: 'Paid Media', text: 'ROAS‑driven campaigns on Google, Meta and LinkedIn with continuous creative testing.' },
    { title: 'SEO Growth', text: 'Technical fixes, topical maps and content velocity to capture high‑intent demand.' },
    { title: 'CRO & Experimentation', text: 'A/B tests, funnel analysis and UX improvements for higher conversion rates.' },
    { title: 'Affiliate Monetisation', text: 'Partner sourcing, payout optimization and tracking to add incremental revenue.' },
  ],
}

// "Proven Process" (Admontra home page, four steps)
export const process = [
  { numeral: '01', title: 'Audit & Analysis', text: 'Comprehensive analysis of your current digital presence, competitors, and growth opportunities.' },
  { numeral: '02', title: 'Strategy Development', text: 'Custom growth strategy tailored to your business goals, target audience, and market position.' },
  { numeral: '03', title: 'Implementation', text: 'Rapid deployment of campaigns across all channels with continuous optimization and testing.' },
  { numeral: '04', title: 'Scale & Optimize', text: 'Continuous monitoring, optimization, and scaling to maximize ROI and sustainable growth.' },
]
export const processHeading = { title: 'Proven Process', intro: 'A systematic approach to digital marketing success.' }

// "Why Choose" (Admontra home page; the unverifiable claims in the original wording are left out)
export const whyHeading = {
  title: 'Why Choose Arbifyra?',
  intro: 'We combine technical expertise with creative vision to deliver exceptional results that drive real business growth.',
}
export const whyChoose = [
  { icon: Award, title: 'Expert Team', text: 'Our digital marketing experts bring proven strategies to every project, ensuring maximum ROI.' },
  { icon: Clock, title: 'Fast Results', text: 'We understand the importance of speed in digital marketing. Our optimized processes deliver measurable results.' },
  { icon: MessageCircle, title: 'Dedicated Support', text: 'Our dedicated support team helps you optimize campaigns, troubleshoot issues, and maximize performance.' },
  { icon: Target, title: 'Proven Process', text: 'A systematic approach to digital marketing success.' },
]

export const closing = {
  title: 'Ready to Scale Your Revenue?',
  text: 'Get a free growth audit and discover how to improve your digital marketing ROI.',
  primary: { to: '/offer', label: 'Get Free Audit' },
  secondary: { to: '/service', label: 'View Services' },
}

// Pointers to the other Admontra pages, using each page's own introduction
export const explore = [
  { to: '/offer', t: 'Growth & Monetisation Blueprint', d: 'A step-by-step plan to acquire users, increase conversions, and maximize revenue across paid, organic, CRO, and affiliates.' },
  { to: '/career/career-openings', t: 'Join Our Growth & Monetisation Team', d: 'Help brands acquire users, increase conversions, and scale revenue through paid media, SEO, CRO, and partnerships.' },
  { to: '/quote', t: 'Request a Growth Quote', d: 'Tell us about your digital marketing and monetisation goals. We’ll send a tailored plan, timeline, and pricing.' },
]

/* ---------- services page (Admontra Services) ---------- */
export const servicesPage = {
  eyebrow: 'Complete Digital Marketing Solutions',
  title: 'Our Services',
  accent: 'Services',
  intro:
    'Comprehensive digital marketing and monetization services designed to accelerate your growth and maximize your revenue potential.',
  catalogueIntro:
    'From traffic acquisition to revenue optimization - we provide the complete digital marketing and monetization system that scales your business.',
  catalogue: [
    {
      title: 'Search Arbitrage',
      description: 'Profit-focused arbitrage strategies that buy traffic at scale and monetize through top-tier demand partners.',
      features: ['High-intent keyword acquisition', 'Auto-rotation of landers and funnels', 'Quality scoring, throttling and scrub protection', 'Real-time bid & budget automation', 'Supply–demand price mapping', 'LTV-driven optimizations'],
      to: '/service/search-arbitrage',
      image: images.search,
    },
    {
      title: 'Social Media Marketing',
      description: 'Engaging social campaigns that build communities and drive sales',
      features: ['Paid Social Campaigns', 'Content Creation & Strategy', 'Community Management', 'Influencer Partnerships', 'Social Commerce', 'Analytics & Reporting'],
      to: '/service/social-media-marketing',
      image: images.social,
    },
    {
      title: 'Conversion Optimization',
      description: 'Data-driven CRO strategies that maximize your conversion rates',
      features: ['A/B Testing & Experiments', 'UX Analysis & Optimization', 'Landing Page Optimization', 'Funnel Analysis', 'User Behavior Tracking', 'ROI Improvement'],
      to: '/service/digitalmarketing',
      image: images.growth,
    },
    {
      title: 'Revenue Monetization',
      description: 'Strategic monetization solutions to maximize your revenue streams',
      features: ['Affiliate Program Management', 'Ad Revenue Optimization', 'Subscription Model Setup', 'E-commerce Optimization', 'Revenue Analytics', 'Monetization Strategy'],
      to: '/service/monetisation',
      image: images.money,
    },
    {
      title: 'Analytics & Tracking',
      description: 'Comprehensive analytics setup for data-driven decision making',
      features: ['GA4 Implementation & Setup', 'Custom Tracking & Events', 'Reporting Dashboards', 'ROI Analysis & Attribution', 'Data Visualization', 'Performance Monitoring'],
      to: '/service/digitalmarketing',
      image: images.analytics,
    },
    {
      title: 'Growth Marketing',
      description: 'End-to-end growth strategies that scale your business sustainably',
      features: ['Growth Hacking Strategies', 'Retention & Loyalty Programs', 'Viral Marketing Campaigns', 'Scaling Systems', 'Market Expansion', 'Performance Optimization'],
      to: '/service/digitalmarketing',
      image: images.plan,
    },
  ],
  processTitle: 'Proven Process',
  processIntro: 'A systematic approach to digital marketing success.',
  process: [
    { numeral: '01', title: 'Audit & Analysis', text: 'Comprehensive analysis of your current digital presence and growth opportunities' },
    { numeral: '02', title: 'Strategy Development', text: 'Custom growth strategy tailored to your business goals and target audience' },
    { numeral: '03', title: 'Implementation', text: 'Rapid deployment of campaigns across all channels with continuous optimization' },
    { numeral: '04', title: 'Testing & Optimization', text: 'A/B testing and data-driven optimization to maximize performance' },
    { numeral: '05', title: 'Scale & Growth', text: 'Scaling successful campaigns and expanding to new growth channels' },
    { numeral: '06', title: 'Monitor & Report', text: 'Continuous monitoring, reporting, and strategic adjustments for sustained growth' },
  ],
  whyTitle: 'Why Choose Arbifyra?',
  whyIntro: 'Clear KPIs, transparent reporting, and growth experiments that compound your success.',
  cta: { title: 'Ready to Scale Your Revenue?', text: 'Get a free growth audit and discover how to improve your digital marketing ROI.', primary: { to: '/contact', label: 'Get Free Growth Audit' }, secondary: { to: '/quote', label: 'Get Custom Quote' } },
}

/* ---------- about page (Admontra About) ---------- */
export const about = {
  eyebrow: 'About Our Mission',
  title: 'About Arbifyra',
  accent: 'Arbifyra',
  intro:
    "We're the digital marketing and revenue growth experts who turn traffic into profit. Our data-driven approach and innovative strategies help businesses scale faster than ever.",
  mission: {
    title: 'Our Mission',
    text: 'To empower businesses through data-driven digital marketing strategies that drive measurable growth, enhance conversion rates, and create sustainable revenue streams that scale with their success.',
  },
  vision: {
    title: 'Our Vision',
    text: 'To be the leading digital marketing and monetization partner, recognized globally for our innovative approach, exceptional ROI delivery, and commitment to transforming businesses into revenue-generating powerhouses.',
  },
  valuesTitle: 'Our Values',
  valuesIntro: 'These values guide everything we do and shape our company culture in the digital marketing space.',
  values: [
    { title: 'Performance-Driven', text: 'We focus on measurable results and ROI-driven strategies that deliver real business value' },
    { title: 'Data Intelligence', text: 'We leverage advanced analytics and AI to make informed decisions and optimize campaigns' },
    { title: 'Innovation First', text: 'We embrace cutting-edge technologies and creative solutions to stay ahead of the curve' },
    { title: 'Transparency', text: 'We maintain complete transparency in our processes, reporting, and client relationships' },
  ],
  teamTitle: 'Our Digital Marketing Team',
  teamIntro: 'Our diverse team of digital marketing experts brings together cutting-edge knowledge and passion for driving measurable results.',
  teams: [
    { numeral: 'I', title: 'Search Marketing', text: 'SEO specialists and Google Ads experts who drive qualified traffic and maximize conversion rates.' },
    { numeral: 'II', title: 'Analytics & CRO', text: 'Data analysts and conversion optimization experts who turn insights into revenue growth.' },
    { numeral: 'III', title: 'Growth Strategy', text: 'Strategic thinkers who develop scalable marketing systems and revenue optimization strategies.' },
  ],
  cta: { title: 'Ready to Scale Your Business?', text: 'Get a free growth audit and discover how to improve your digital marketing ROI.', primary: { to: '/offer', label: 'Get Free Audit' }, secondary: { to: '/service', label: 'View Services' } },
}

/* ---------- contact page (Admontra Contact) ---------- */
export const contactPage = {
  eyebrow: 'Contact',
  title: 'Contact Us',
  intro: "Ready to start your next project? We'd love to hear from you. Send us a message and we'll respond as soon as possible.",
  formTitle: 'Send Us a Message',
  emailNote: 'Send us an email anytime',
  addressNote: 'Visit our office',
  hoursNote: "We're here to help",
  quick: [
    { title: 'Quick Response', text: 'We typically respond to all inquiries within 24 hours. For urgent matters, please reach out to us directly.' },
    { title: 'Free Consultation', text: 'Schedule a free 30-minute consultation to discuss your project requirements and get expert advice.' },
  ],
  faqTitle: 'Frequently Asked Questions',
}

export const contactFaqs = [
  { q: 'How long does a typical project take?', a: 'Project timelines vary depending on complexity and scope. Simple websites typically take 2-4 weeks, while complex applications can take 3-6 months. We provide detailed timelines during the planning phase.' },
  { q: 'Do you provide ongoing support?', a: 'Yes, we offer comprehensive maintenance and support packages to keep your solution running smoothly and up-to-date with the latest technologies.' },
  { q: 'What technologies do you use?', a: 'We use modern, industry-standard technologies including React, Node.js, Python, AWS, and more. We choose the best technology stack for each specific project.' },
]

export const offerFaqs = [
  { q: 'How fast can we see results?', a: 'Quick wins typically appear within 2–4 weeks via CRO and creative testing, while SEO compounds over 8–12 weeks.' },
  { q: 'Do you work with existing teams?', a: 'Yes. We can act as your full growth squad or embed with your marketing and engineering teams.' },
  { q: 'How do you measure success?', a: 'We align on north-star KPIs (ROAS, CAC/LTV, revenue per visitor) and build dashboards for transparent reporting.' },
]

export const faqs = [...contactFaqs, ...offerFaqs]

/* ---------- offer page (Admontra Offer) ---------- */
export const offer = {
  title: 'Growth & Monetisation Blueprint',
  intro:
    'A step-by-step plan to acquire users, increase conversions, and maximize revenue across paid, organic, CRO, and affiliates.',
  cta: 'Get Your Blueprint',
  includesTitle: 'What you get',
  includes: [
    'Audit of current acquisition and analytics (GA4/GTM)',
    'Paid media plan with creative angles and budgets',
    'SEO roadmap: technical fixes, topical map, content briefs',
    'CRO experiments prioritized by projected uplift',
    'Affiliate monetisation setup and partner sourcing',
    'Measurement framework with KPIs and reporting cadence',
  ],
  plansTitle: 'Plans',
  plans: [
    { name: 'Starter', items: ['Account setup', '3 experiments/mo', 'Monthly reporting'] },
    { name: 'Growth', items: ['Multi-channel ads', '6 experiments/mo', 'Weekly reporting'] },
    { name: 'Scale', items: ['7-figure budgets', 'Advanced attribution', 'Dedicated squad'] },
  ],
  faqTitle: 'FAQ',
  faqs: offerFaqs,
}

/* ---------- careers (Admontra Career and Career application) ---------- */
export const careers = {
  title: 'Join Our Growth & Monetisation Team',
  intro: 'Help brands acquire users, increase conversions, and scale revenue through paid media, SEO, CRO, and partnerships.',
  whyTitle: 'Why Work at Arbifyra?',
  whyText: 'Own outcomes, not tickets. We reward experiments that move the needle on revenue and customer lifetime value.',
  benefits: ['Performance Bonuses', 'Learning Budget', 'Remote-first Culture', 'High-growth Environment'],
  rolesTitle: 'Open Roles',
  rolesIntro: 'We hire builders who think in experiments, unit economics, and growth loops.',
  roles: [
    {
      title: 'Performance Marketing Manager (Paid Media)',
      department: 'Growth Marketing',
      location: 'Remote / Hybrid',
      type: 'Full-time',
      experience: '4-6 years',
      description: 'Own ROAS-driven campaigns across Google, Meta, and LinkedIn. You will manage budgets, build experiments, and scale winners to hit CAC/LTV targets.',
      requirements: ['Hands-on with Google Ads, Facebook Ads, and LinkedIn Ads', 'Deep understanding of attribution and pixel/server-side tracking', 'Strong command of A/B testing and creative iteration', 'Proven track record managing 6–7 figure monthly budgets'],
    },
    {
      title: 'SEO & Content Lead',
      department: 'Organic Growth',
      location: 'Remote',
      type: 'Full-time',
      experience: '4+ years',
      description: 'Lead our SEO strategy: technical audits, topical maps, briefs, and content velocity to capture high-intent traffic and monetize via funnels.',
      requirements: ['Technical SEO (Core Web Vitals, schema, internal linking)', 'Editorial strategy and content operations', 'Experience with Ahrefs/Semrush/Search Console', 'Results improving rankings and organic conversions'],
    },
    {
      title: 'CRO/Analytics Specialist',
      department: 'Conversion & Monetisation',
      location: 'Remote',
      type: 'Full-time',
      experience: '3-5 years',
      description: 'Increase revenue per visitor using experimentation. You will design hypotheses, implement tests, and quantify uplift end-to-end.',
      requirements: ['GA4, GTM, Looker/Data Studio proficiency', 'Experiment design with Optimizely/VWO/Google Optimize alternatives', 'SQL or spreadsheet modeling skills', 'Comfort collaborating with design and engineering'],
    },
    {
      title: 'Affiliate Partnerships Manager',
      department: 'Monetisation',
      location: 'Remote',
      type: 'Full-time',
      experience: '3+ years',
      description: 'Build and manage affiliate programs. Source partners, negotiate terms, and optimize EPC/CR with creative and landing page improvements.',
      requirements: ['Experience with affiliate networks and tracking platforms', 'Strong partner management and negotiation skills', 'Understanding of funnels and payout structures', 'Copy/creative feedback for higher CTR/CVR'],
    },
    {
      title: 'MarTech Engineer (Tracking/Automation)',
      department: 'Engineering',
      location: 'Remote',
      type: 'Full-time',
      experience: '3-5 years',
      description: 'Own analytics and automation: server-side tagging, ETL to warehouse, and marketing data pipelines to enable precise attribution.',
      requirements: ['GTM server-side/Segment/RudderStack experience', 'Event schemas and data modelling', 'APIs, webhooks, and automation tools (Zapier/Make)', 'Privacy compliance and data governance awareness'],
    },
  ],
  processTitle: 'Our Hiring Process',
  processIntro: 'Simple, transparent, and fast. Here’s how we collaborate from the first chat to joining.',
  process: [
    { numeral: '1', title: 'Application', text: 'Submit your resume and cover letter' },
    { numeral: '2', title: 'Initial Review', text: 'Our team reviews your application' },
    { numeral: '3', title: 'Interview', text: 'Technical and cultural fit interview' },
    { numeral: '4', title: 'Decision', text: 'We make our hiring decision' },
  ],
  closing: { title: 'Don’t see your role?', text: 'Send your resume and portfolio. We’ll reach out when there’s a fit.' },
  apply: {
    title: 'Apply for a Position',
    intro: 'Fill in all required fields and upload your resume.',
    privacyNote: 'We only use your data for recruitment and do not share it externally.',
    tip: 'Tip: Attach a portfolio or case studies with quantified results for faster review.',
  },
}
careers.positions = careers.roles.map((r) => r.title)

/* ---------- privacy policy (Admontra Privacy Policy) ---------- */
export const privacy = {
  sections: [
    {
      h: '1. Information We Collect',
      p: [
        'At Arbifyra, we collect information you provide directly to us (for example when you request a quote, subscribe, or contact support). This can include your name, company, email, phone, website URL, budget range and project details you share.',
        'We also collect certain data automatically such as device information, IP address, pages visited and interactions with our site.',
      ],
    },
    {
      h: '2. How We Use Your Information',
      p: ['We use the information we collect to:'],
      list: [
        'Provide, maintain, and improve our services',
        'Process transactions and send related information',
        'Send technical notices, updates, and support messages',
        'Respond to your comments and questions',
        'Monitor and analyze trends and usage',
        'Run digital marketing campaigns (paid media, email) with your consent',
        'Measure conversions and attribute revenue to campaigns',
      ],
    },
    {
      h: '3. Information Sharing',
      p: ['We do not sell, trade, or otherwise transfer your personal information to third parties without your consent, except as described in this policy. We may share your information in certain limited circumstances, such as with service providers who assist us in operating our website or conducting our business.'],
    },
    {
      h: '4. Cookies, Pixels and Analytics',
      p: ['We use cookies and similar technologies (including pixels and tags) to operate the site, remember preferences and understand performance. We also use analytics tools (e.g., Google Analytics 4) to measure usage, and advertising platforms (e.g., Google/Meta/LinkedIn) to run campaigns and measure conversions.'],
      list: ['You can control cookies via your browser settings.', 'We may use server-side tagging or third‑party platforms for more accurate attribution.', 'Data is aggregated and not used to identify you personally unless you submit forms.'],
    },
    {
      h: '5. Affiliate Links and Monetisation',
      p: ['Some pages may contain affiliate links or promotional offers. If you click an affiliate link and make a purchase, we may receive a commission at no additional cost to you. We only recommend tools or services we believe can provide value.'],
    },
    {
      h: '6. Data Security',
      p: ['We implement appropriate security measures to protect your personal information against unauthorized access, alteration, disclosure, or destruction. However, no method of transmission over the internet or electronic storage is 100% secure, so we cannot guarantee absolute security.'],
    },
    {
      h: '7. Your Choices',
      p: ['You can opt‑out of marketing communications at any time and request access, correction or deletion of your data, subject to applicable law.'],
    },
    {
      h: '8. Legal Basis',
      p: ['We process personal data based on consent, contract performance, legitimate interests and/or legal obligations, depending on the context.'],
    },
    {
      h: '9. Changes to This Policy',
      p: ['We may update this privacy policy from time to time. We will notify you of any changes by posting the new privacy policy on this page and updating the "Last updated" date.'],
    },
  ],
}
