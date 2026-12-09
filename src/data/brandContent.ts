export interface HeroSlide {
  id: string;
  image: string;
  alt: string;
  caption: string;
  focusLabel: string;
}

export interface AdvisoryService {
  id: string;
  number: string;
  title: string;
  summary: string;
  overview: string;
  focusAreas: string[];
  inquiryValue: string;
  iconName: 'compass' | 'trending-up' | 'target' | 'briefcase' | 'layers' | 'line-chart' | 'users';
}

export interface TestimonialPlaceholder {
  id: string;
  quote: string;
  attributionName: string;
  attributionRole: string;
  contextLabel: string;
}

export const LOGO_ASSET_PATH = '/assets/aistudio/logo_transparent.png';

export const NAVIGATION_ITEMS = [
  { id: 'home', label: 'Home', href: '#home' },
  { id: 'about', label: 'About Us', href: '#about' },
  { id: 'services', label: 'Services', href: '#services' },
  { id: 'advisory', label: 'Advisory', href: '#advisory' },
  { id: 'speaking', label: 'Speaking', href: '#speaking' },
  { id: 'the-edit', label: 'The Edit', href: '#the-edit' },
] as const;

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'executive-strategy',
    image: '/src/assets/images/hero_executive_strategy_1796793768912.jpg',
    alt: 'Executive strategy discussion led by a female advisor in a sunlit glass boardroom',
    caption: 'Executive GTM Alignment & Boardroom Strategy',
    focusLabel: 'Go-To-Market & Commercial Architecture',
  },
  {
    id: 'keynote-leadership',
    image: '/src/assets/images/hero_keynote_leadership_1796793769774.jpg',
    alt: 'Female business leader delivering a keynote presentation on a modern conference stage',
    caption: 'Keynote Leadership & Revenue Conversations',
    focusLabel: 'Executive Speaking & Leadership Forums',
  },
  {
    id: 'boardroom-architecture',
    image: '/src/assets/images/hero_boardroom_architecture_1796793769123.jpg',
    alt: 'Refined modern executive advisory office overlooking the city skyline in golden hour light',
    caption: 'Strategic Counsel for Sustainable Commercial Growth',
    focusLabel: 'Revenue Strategy & Operational Clarity',
  },
];

export const ABOUT_CONTENT = {
  kicker: 'Fractional GTM & Revenue Advisor',
  headlineLead: "Hi, I'm",
  headlineName: 'Chrissy.',
  subheadlineLead: 'Revenue advisor. Speaker. Writer of',
  subheadlineAccent: 'The Edit.',
  description:
    'I help founders and SMB leaders build clear positioning, a sales process that converts, and the systems to grow without the chaos.',
  primaryCta: 'Work with me',
  secondaryCta: 'Speaking',
  portraitImage: '/src/assets/images/about_chrissy_portrait_1796793769000.jpg',
  bannerPortraitImage: '/assets/aistudio/about_chrissy_cutout_v3.png',
  portraitAlt:
    'Portrait of Chrissy Medina, GTM and Revenue Advisor, in a crimson floral gown',
  story: {
    image: '/assets/aistudio/chrissy_story_portrait_v2.jpg',
    imageAlt: 'Studio portrait of Chrissy Medina, Revenue Operator and Go-To-Market Strategist',
    kicker: 'My Story',
    headlineLead: 'Growth gets easier when strategy, people and execution',
    headlineAccent: 'move together.',
    paragraph1:
      "I'm a revenue operator and go-to-market strategist with 15+ years across technology services and consulting leadership. I've led high-performing teams and built the repeatable systems that turn strategy into measurable results.",
    paragraph2Lead:
      "Today I advise founders and SMB services firms on positioning, sales motion and operating cadence. I also speak on AI, growth and leadership, and I write The Edit to share what I'm learning along the way,",
    paragraph2Bold: 'without the chaos.',
    communityKicker: 'Community Leadership',
    communities: [
      'DFW Alliance of Technology & Women',
      'Tech Titans',
      'AI Women Leaders',
    ],
  },
  community: {
    image: '/assets/aistudio/image_0c2fc28f.png',
    imageAlt:
      'Chrissy Medina speaking at an AI Women Leaders community gathering in front of an engaged audience',
    kicker: 'Community',
    headlineLead: 'AI Women',
    headlineAccent: 'Leaders',
    description:
      'Community is part of my work. As a co-founder of AI Women Leaders, I bring people together for conversations about AI and leadership.',
    ctaLabel: 'Explore AI Women Leaders',
    pillars: [
      {
        id: 'connect',
        title: 'Connect',
        description: 'A community of AI-minded women leaders.',
      },
      {
        id: 'learn',
        title: 'Learn',
        description: 'Practical insights and real-world discussions.',
      },
      {
        id: 'grow',
        title: 'Grow',
        description: 'Leadership, skills, and opportunities in AI.',
      },
    ],
  },
};

export const SERVICES_SECTION_CONTENT = {
  kicker: 'Services',
  headline: 'Where I help',
  items: [
    {
      number: '01',
      title: 'Revenue Strategy',
      image: '/src/assets/images/service_revenue_strategy_1796799420037.jpg',
      alt: 'Deep emerald leather portfolio and brushed brass pen on an executive boardroom table',
      description:
        'Build predictable growth through clear GTM strategy, consultative sales execution, and a disciplined operating cadence, from pipeline creation to conversion. Backed by $150M+ in career revenue impact.',
    },
    {
      number: '02',
      title: 'Workforce Planning',
      image: '/src/assets/images/service_workforce_planning_1796799420634.jpg',
      alt: 'Executive leadership team collaborating on capacity and workforce planning around a travertine table',
      description:
        'Build a workforce plan that matches your growth goals. Role clarity, capacity modeling, and hiring prioritization, so you scale responsibly and protect delivery quality.',
    },
    {
      number: '03',
      title: 'GTM & Growth Advisory',
      image: '/src/assets/images/service_gtm_advisory_1796799420008.jpg',
      alt: 'Sunlit modern glass executive boardroom with emerald teal seating overlooking a city skyline',
      description:
        'Clear, operator-level guidance to sharpen your go-to-market and execution: clarifying priorities, pressure-testing your messaging and sales process, and building an action plan your team can run.',
    },
    {
      number: '04',
      title: 'AI & the Future of Work',
      image: '/src/assets/images/service_ai_future_work_1796799419803.jpg',
      alt: 'Precision glass geometry refracting warm golden light across dark emerald slate and brass lines',
      description:
        'Cut through the hype with practical, operator-tested AI adoption, focused on productivity, better decisions, and modern leadership as work gets reshaped by automation.',
    },
  ],
} as const;

export const ADVISORY_OVERVIEW = {
  kicker: 'Advisory',
  headlineLead: 'Fractional GTM and revenue advisory,',
  headlineAccent: 'built to run.',
  description:
    'I partner with founders and SMB services firm leaders who are busy, but feel growth is messier than it should be. Together we build the positioning, sales motion and operating rhythm to grow without the chaos.',
  metrics: [
    {
      value: '15+',
      label: 'Years in technology services & consulting leadership',
    },
    {
      value: '$150M+',
      label: 'Career revenue impact',
    },
    {
      value: '7x',
      label: 'Top performer',
    },
    {
      value: '$8M+',
      label: 'Career net profit',
    },
  ],
  painPointsTitle: 'Sound familiar?',
  painPoints: [
    'Revenue swings month to month and the pipeline is hard to forecast.',
    "Positioning feels fuzzy, so prospects can't quickly see why you're different.",
    "The sales process lives in a few people's heads instead of a repeatable motion.",
    "You're hiring or planning to, without a clear view of capacity and roles.",
    'AI is on the agenda, but no one is sure where it will actually help.',
  ],
  outcomesTitle: 'What we work toward',
  outcomes: [
    'Sharper positioning your team can explain the same way',
    'A defined sales motion from first conversation to closed-won',
    'An operating cadence that keeps priorities and pipeline visible',
    'A people and capacity plan tied to your growth goals',
  ],
  howWeStartTitle: 'How we start',
  howWeStartSteps: [
    {
      number: '01',
      title: 'Discovery call',
      description:
        "A conversation about where you are, what's getting in the way, and whether working together makes sense.",
    },
    {
      number: '02',
      title: 'Scoping',
      description:
        "If it's a fit, we agree on priorities, the shape of the engagement, and how we'll measure progress.",
    },
    {
      number: '03',
      title: 'Work together',
      description:
        'Advisory and hands-on support, tailored to the scope we define together.',
    },
  ],
  faqKicker: 'Common Questions',
  faqTitle: 'Frequently asked questions',
  faqSubtitle: 'What to know about working with a fractional GTM advisor.',
  faqItems: [
    {
      question: 'What is a fractional GTM advisor?',
      answer:
        'A senior go-to-market and revenue leader who partners with your executive team on a focused, part-time basis—bringing strategic positioning, sales structure, and operating cadence without the overhead of a full-time executive hire.',
    },
    {
      question: 'Who do you typically work with?',
      answer:
        'I partner with founders and SMB services firm leaders—particularly across technology services and consulting—who are busy but feel commercial growth is messier than it should be.',
    },
    {
      question: "What's the difference between fractional and full-time advisory?",
      answer:
        'A full-time hire requires long-term fixed headcount and broad organizational management. Fractional advisory delivers senior commercial architecture, hands-on GTM guidance, and leadership cadence tailored specifically to your current priorities and stage.',
    },
    {
      question: 'How long does a typical engagement last?',
      answer:
        'Engagements are scoped around your priorities and goals—typically structured in quarterly or multi-month rhythms so there is time to sharpen positioning, establish the sales motion, and embed a repeatable operating cadence.',
    },
    {
      question: 'What results can I expect?',
      answer:
        'Together we work toward sharper positioning your team can explain consistently, a defined sales motion from first conversation to closed-won, an operating cadence that keeps priorities and pipeline visible, and a people and capacity plan tied to your growth goals.',
    },
    {
      question: 'What industries do you specialize in?',
      answer:
        'With 15+ years in technology services and consulting leadership, my advisory work centers on B2B services firms, consulting practices, and growth-stage commercial teams seeking repeatable revenue execution.',
    },
    {
      question: 'How do we get started?',
      answer:
        "We start with a discovery call to discuss where you are and what's getting in the way. If it's a fit, we move into scoping to align on priorities, engagement structure, and how progress will be measured before working together.",
    },
    {
      question: 'Do you work with startups or only established businesses?',
      answer:
        'I work with both founder-led growing teams and established SMB services firms—anywhere leadership needs clearer positioning, a repeatable sales process, and structured revenue accountability.',
    },
  ],
} as const;

export const ADVISORY_SERVICES: AdvisoryService[] = [
  {
    id: 'gtm-strategy',
    number: '01',
    title: 'Go-To-Market Strategy',
    summary:
      'Architecting cohesive market entry, positioning, and cross-functional launch plans that align product value with buyer demand.',
    overview:
      'A structured advisory engagement focused on defining target market priorities, sharpening value propositions, and synchronizing marketing, sales, and customer-facing initiatives into a unified go-to-market motion.',
    focusAreas: [
      'Ideal customer profile & market segmentation clarity',
      'Cross-functional GTM alignment across commercial teams',
      'Market expansion & launch readiness frameworks',
    ],
    inquiryValue: 'Go-To-Market Strategy',
    iconName: 'compass',
  },
  {
    id: 'revenue-growth',
    number: '02',
    title: 'Revenue Growth Strategy',
    summary:
      'Identifying high-leverage growth drivers and removing structural friction across the full commercial revenue lifecycle.',
    overview:
      'Executive partnership to diagnose pipeline constraints, prioritize durable expansion levers, and establish a disciplined roadmap for compounding commercial growth.',
    focusAreas: [
      'Pipeline architecture & conversion diagnostics',
      'Expansion, retention, and account growth alignment',
      'Strategic resource allocation for measurable ROI',
    ],
    inquiryValue: 'Revenue Growth Strategy',
    iconName: 'trending-up',
  },
  {
    id: 'sales-strategy',
    number: '03',
    title: 'Sales Strategy & Enablement',
    summary:
      'Elevating commercial execution through clear sales methodology, territory focus, and practical enablement systems.',
    overview:
      'Practical advisory designed to strengthen deal execution, sharpen buyer conversations, and equip revenue teams with structured playbooks and coaching frameworks.',
    focusAreas: [
      'Sales motion design & stage-gate discipline',
      'Messaging consistency & field enablement playbooks',
      'Pipeline governance & forecast cadence clarity',
    ],
    inquiryValue: 'Sales Strategy & Enablement',
    iconName: 'target',
  },
  {
    id: 'commercial-strategy',
    number: '04',
    title: 'Commercial Strategy',
    summary:
      'Aligning pricing, packaging, and commercial governance with long-term market positioning and unit economics.',
    overview:
      'Comprehensive evaluation of how value is packaged, priced, and captured across customer segments to support sustainable margins and competitive differentiation.',
    focusAreas: [
      'Offer architecture & commercial packaging logic',
      'Alignment between buyer value and pricing structure',
      'Executive commercial decision-making frameworks',
    ],
    inquiryValue: 'Commercial Strategy',
    iconName: 'briefcase',
  },
  {
    id: 'revenue-operations',
    number: '05',
    title: 'Revenue Operations',
    summary:
      'Building the operational backbone, metrics discipline, and workflow clarity required to scale commercial teams smoothly.',
    overview:
      'Operational advisory focused on unifying data definitions, handoffs, and reporting cadences across marketing, sales, and post-sale teams so leadership operates from one source of truth.',
    focusAreas: [
      'End-to-end funnel definitions & handoff governance',
      'Executive KPI architecture & reporting cadence',
      'Process simplification across commercial systems',
    ],
    inquiryValue: 'Revenue Operations',
    iconName: 'layers',
  },
  {
    id: 'business-growth',
    number: '06',
    title: 'Business Growth Advisory',
    summary:
      'Trusted boardroom perspective for founders and executives navigating pivotal growth phases and organizational complexity.',
    overview:
      'Ongoing strategic counsel helping leadership teams evaluate trade-offs, sequence strategic initiatives, and maintain operational discipline during periods of change.',
    focusAreas: [
      'Executive thought partnership & strategic planning',
      'Growth readiness & organizational focus',
      'Priority sequencing during inflection points',
    ],
    inquiryValue: 'Business Growth Advisory',
    iconName: 'line-chart',
  },
  {
    id: 'gtm-leadership',
    number: '07',
    title: 'GTM Leadership Support',
    summary:
      'Dedicated advisory support for commercial leaders stepping into expanded scope, team alignment, or strategic transformation.',
    overview:
      'Focused leadership counsel tailored to revenue executives and GTM leaders seeking an experienced sounding board for team design, cross-functional influence, and execution clarity.',
    focusAreas: [
      'Executive GTM leadership counsel & sounding board',
      'Commercial cadence & leadership team alignment',
      'Strategic communication with founders and boards',
    ],
    inquiryValue: 'GTM Leadership Support',
    iconName: 'users',
  },
];

export const SPEAKING_CONTENT = {
  kicker: 'Speaking',
  headlineLead: 'Conversations on',
  headlineAccent: 'what’s next at work',
  description:
    'I speak and moderate conversations for leaders who want practical, grounded takes, not hype. My lens comes from years in revenue leadership across technology services and consulting, and from community work with women in tech and AI.',
  stageImage: '/assets/aistudio/speaking_chrissy_stage.jpg',
  stageImageAlt:
    'Chrissy Medina speaking into a Women in Tech microphone during an executive panel conversation',
  proposedTopics: {
    kicker: 'Proposed Topics',
    headline: 'What we can talk about',
    subtitle: 'Starting points I tailor to your audience and event.',
    items: [
      {
        title: 'Practical AI adoption & executive judgment',
        description:
          "Where AI genuinely helps teams work better, where it doesn't, and why leaders' judgment matters more, not less, as tools get smarter.",
      },
      {
        title: 'Revenue & GTM growth',
        description:
          'What it takes to move from busy to predictable: clear positioning, a sales motion that converts, and an operating cadence teams can sustain.',
      },
      {
        title: 'Leadership & the future of work',
        description:
          'Building teams, careers and organizations that adapt well as automation reshapes roles, plus the human skills that keep people at the center.',
      },
    ],
  },
  formatsTitle: 'Formats',
  formats: [
    'Keynote or talk',
    'Moderated fireside chat',
    'Panel discussion or moderation',
    'Workshop or team session',
  ],
  selectedMoments: {
    title: 'Selected moments',
    subtitle: 'A few snapshots from recent sessions and panels.',
    sessionImage: '/assets/aistudio/image_0c2fc28f.png',
    sessionAlt:
      'Chrissy Medina leading an interactive AI Women Leaders community workshop session',
    sessionCaption: 'AI Women Leaders session',
    panelImage: '/assets/aistudio/speaking_panel_moment.jpg',
    panelAlt:
      'Chrissy Medina speaking as a panelist on stage during a leadership fireside chat',
    panelCaption: 'Panel discussion',
  },
} as const;

export const THE_EDIT_CONTENT = {
  titleLead: 'The',
  titleAccent: 'Edit',
  description:
    'Thoughtful, practical perspectives on leadership, growth, AI and human judgment.',
  primaryLinkLabel: 'Subscribe on LinkedIn',
  secondaryLinkLabel: 'Browse issues',
  byline: 'By Chrissy Medina · Free by email on Substack',
  contactPrompt: 'Questions about The Edit? Email',
  contactEmail: 'theedit@chrissymedina.com',
  card: {
    avatarImage: '/assets/aistudio/chrissy_story_portrait.jpg',
    avatarAlt: 'Chrissy Medina portrait for The Edit newsletter',
    title: 'The Edit by Chris Medina',
    subtitle: 'The Edit by Chris Medina: AI + Work + What’s Next. Stay Ahead.',
    author: 'By Chrissy Medina',
    placeholder: 'Type your email...',
    ctaLabel: 'Subscribe',
    legalLead: 'By subscribing you agree to',
    legalLinks: [
      "Substack's Terms of Use",
      'our Privacy Policy',
      'our Information collection notice',
    ],
  },
  archive: {
    title: 'Archive',
    searchPlaceholder: 'Search editions',
    issues: [
      {
        id: 'everyone-wants-better-judgment',
        date: 'October 9, 2026',
        title: "Everyone Wants Better Judgment. Who's Actually Building It?",
        image: '/assets/aistudio/image_9d0956d0.png',
        alt: 'The Edit newsletter cover — Everyone Wants Better Judgment. Whos Actually Building It?',
      },
      {
        id: 'roads-to-the-next-job',
        date: 'October 2, 2026',
        title: 'The Roads to the Next Job',
        image: '/assets/aistudio/image_8ab10181.png',
        alt: 'The Edit newsletter cover — The Roads to the Next Job',
      },
      {
        id: 'signed-isnt-sold',
        date: 'September 25, 2026',
        title: "Signed Isn't Sold",
        image: '/assets/aistudio/image_e5f39d1d.png',
        alt: 'The Edit newsletter cover — Signed Isnt Sold',
      },
      {
        id: 'hiring-isnt-broken',
        date: 'September 18, 2026',
        title: "Hiring Isn't Broken. The Front Door Is.",
        image: '/assets/aistudio/image_e7790c03.png',
        alt: 'The Edit newsletter cover — Hiring Isnt Broken. The Front Door Is.',
      },
      {
        id: 'more-code-more-software',
        date: 'September 11, 2026',
        title: '180% More Code. 30% More Software.',
        image: '/assets/aistudio/image_ceb571e5.png',
        alt: 'The Edit newsletter cover — 180% More Code. 30% More Software.',
      },
      {
        id: 'rebuild-the-ladder',
        date: 'September 4, 2026',
        title: 'If We Automate the Bottom Rung, We Have to Rebuild the Ladder',
        image: '/assets/aistudio/image_9cf7f5a4.png',
        alt: 'The Edit newsletter cover — If We Automate the Bottom Rung, We Have to Rebuild the Ladder',
      },
      {
        id: 'selective-hiring-not-a-freeze',
        date: 'August 21, 2025',
        title: '📉 Selective-Hiring, Not a Freeze',
        image: '/assets/aistudio/edit_selective_hiring.jpg',
        alt: 'The Edit newsletter cover — Selective-Hiring, Not a Freeze',
      },
      {
        id: 'rto-vs-offshore-vs-ai-agents',
        date: 'July 16, 2025',
        title: 'RTO vs. Offshore vs. AI Agents',
        image: '/assets/aistudio/edit_rto_offshore_ai.jpg',
        alt: 'The Edit newsletter cover — RTO vs. Offshore vs. AI Agents',
      },
      {
        id: 'reputation-over-resume',
        date: 'June 24, 2025',
        title: 'Reputation > Résumé',
        image: '/assets/aistudio/edit_reputation_resume.jpg',
        alt: 'The Edit newsletter cover — Reputation > Résumé',
      },
      {
        id: 'great-skills-mismatch',
        date: 'June 11, 2025',
        title: 'The Great Skills Mismatch And What GenAI Is Really Doing to Career Paths',
        image: '/assets/aistudio/edit_skills_mismatch.png',
        alt: 'The Edit newsletter cover — The Great Skills Mismatch And What GenAI Is Really Doing to Career Paths',
      },
      {
        id: 'rise-of-ai-native-roles',
        date: 'May 27, 2025',
        title: 'The Rise of AI-Native Roles',
        image: '/assets/aistudio/edit_ai_native_roles.jpg',
        alt: 'The Edit newsletter cover — The Rise of AI-Native Roles',
      },
      {
        id: 'im-back-new-rules',
        date: 'May 14, 2025',
        title: "I'm Back, But It's Not the Same: Work, AI, and the New Rules of Staying Relevant",
        image: '/assets/aistudio/edit_im_back_new_rules.png',
        alt: "The Edit newsletter cover — I'm Back, But It's Not the Same: Work, AI, and the New Rules of Staying Relevant",
      },
    ],
    substackArchiveLabel: 'Full archive on Substack',
    linkedinArchiveLabel: 'Original editions on LinkedIn',
  },
} as const;

export const TESTIMONIAL_PLACEHOLDERS: TestimonialPlaceholder[] = [
  {
    id: 'testimonial-1',
    quote:
      '“Editable client endorsement placeholder: Reserve this space for a verified executive quote highlighting how Chrissy’s GTM and revenue advisory brought clarity, cross-functional alignment, and measurable commercial focus.”',
    attributionName: 'Executive Name (Placeholder)',
    attributionRole: 'Chief Executive Officer · Organization Name',
    contextLabel: 'Client Endorsement Placeholder · Go-To-Market Advisory',
  },
  {
    id: 'testimonial-2',
    quote:
      '“Editable leadership recommendation placeholder: Showcase verified feedback from a commercial leader or founder describing the strategic impact of working with Chrissy on sales strategy and revenue operations.”',
    attributionName: 'Leadership Partner (Placeholder)',
    attributionRole: 'Chief Revenue Officer · Organization Name',
    contextLabel: 'Professional Recommendation Placeholder · Revenue Strategy',
  },
  {
    id: 'testimonial-3',
    quote:
      '“Editable speaking testimonial placeholder: Highlight verified organizer or audience feedback from a keynote address, leadership conversation, or executive GTM strategy session.”',
    attributionName: 'Event Organizer (Placeholder)',
    attributionRole: 'Program Chair · Conference / Forum Name',
    contextLabel: 'Speaking Feedback Placeholder · Executive Event',
  },
];

export const CONTACT_DETAILS = {
  headline: "Let's Build What's Next.",
  subheadline:
    'Start a conversation on go-to-market strategy, revenue leadership, or executive speaking programs.',
  emailPlaceholder: 'advisory@chrissymedina.com',
  emailNote: 'Placeholder email address — update with verified business contact',
  locationNote: 'International Executive Advisory · Remote & On-Site Engagements',
  linkedinUrl: '#contact',
  linkedinLabel: 'LinkedIn Profile (Placeholder Link)',
  inquiryTypes: [
    'Go-To-Market Strategy',
    'Revenue Growth Strategy',
    'Sales Strategy & Enablement',
    'Commercial Strategy',
    'Revenue Operations',
    'Business Growth Advisory',
    'GTM Leadership Support',
    'Speaking & Keynote Inquiry',
    'AI Women Leaders & Community',
    'General Executive Inquiry',
  ],
};
