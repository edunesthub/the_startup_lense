import { Builder, Startup, TimelineEntry, FounderDrop, ArticleStory, NotificationItem, Comment, EcosystemTrend, EcosystemReport } from '@/types';

export const MOCK_BUILDERS: Builder[] = [
  {
    id: 'b1',
    username: 'kofi_ansah',
    name: 'Kofi Ansah',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&q=80',
    headline: 'Building AI-driven logistics for West Africa',
    bio: 'Former Senior Engineer at Andela. Passionate about solving intracity freight friction in Accra & Lagos. Building FreightPulse.',
    location: { city: 'Accra', country: 'Ghana', countryCode: 'GH' },
    skills: ['System Architecture', 'Go', 'React Native', 'Supply Chain Tech', 'Logistics'],
    currentStartupId: 's1',
    currentStartupName: 'FreightPulse',
    currentStartupRole: 'Founder & CEO',
    stage: 'MVP',
    lensScore: 94,
    followersCount: 1420,
    followingCount: 230,
    endorsementsCount: 88,
    isVerified: true,
    socials: {
      twitter: 'https://twitter.com/kofi_ansah',
      linkedin: 'https://linkedin.com/in/kofiansah',
      github: 'https://github.com/kofiansah'
    },
    joinedDate: 'Nov 2024',
    featured: true,
    buildInPublicActive: true,
    velocityScore: 98
  },
  {
    id: 'b2',
    username: 'aminat_adebayo',
    name: 'Aminat Adebayo',
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=600&q=80',
    headline: 'Democratizing healthcare access with offline-first telemedicine',
    bio: 'Software builder turned healthtech founder. Creating MediReach to connect rural clinics with urban specialists via USSD + light web apps.',
    location: { city: 'Lagos', country: 'Nigeria', countryCode: 'NG' },
    skills: ['TypeScript', 'USSD Protocol', 'Product Strategy', 'HealthTech', 'Python'],
    currentStartupId: 's2',
    currentStartupName: 'MediReach Africa',
    currentStartupRole: 'Co-founder & CTO',
    stage: 'Launched',
    lensScore: 97,
    followersCount: 2890,
    followingCount: 310,
    endorsementsCount: 154,
    isVerified: true,
    socials: {
      twitter: 'https://twitter.com/aminat_tech',
      linkedin: 'https://linkedin.com/in/aminatadebayo'
    },
    joinedDate: 'Aug 2024',
    featured: true,
    buildInPublicActive: true,
    velocityScore: 99
  },
  {
    id: 'b3',
    username: 'david_omondi',
    name: 'David Omondi',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=600&q=80',
    headline: 'Solar-powered IoT cold storage for East African smallholders',
    bio: 'Hardware & Embedded Systems engineer building SolarFrost. Reducing post-harvest losses for avocado and dairy farmers in Kenya.',
    location: { city: 'Nairobi', country: 'Kenya', countryCode: 'KE' },
    skills: ['IoT', 'Embedded C', 'Solar Tech', 'Hardware Prototyping', 'Agritech'],
    currentStartupId: 's3',
    currentStartupName: 'SolarFrost',
    currentStartupRole: 'Founder & Hardware Lead',
    stage: 'MVP',
    lensScore: 91,
    followersCount: 980,
    followingCount: 145,
    endorsementsCount: 62,
    isVerified: true,
    socials: {
      twitter: 'https://twitter.com/david_solar',
      github: 'https://github.com/domondi'
    },
    joinedDate: 'Jan 2025',
    featured: true,
    buildInPublicActive: false,
    velocityScore: 92
  },
  {
    id: 'b4',
    username: 'thabo_molefe',
    name: 'Thabo Molefe',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=600&q=80',
    headline: 'Building cross-border payments infrastructure for township SMEs',
    bio: 'Fintech veteran. Formerly payment infrastructure lead at Stitch. Now building PayVeda for informal merchants across Southern Africa.',
    location: { city: 'Johannesburg', country: 'South Africa', countryCode: 'ZA' },
    skills: ['Fintech Architecture', 'Rust', 'Payment Gateways', 'Compliance', 'APIs'],
    currentStartupId: 's4',
    currentStartupName: 'PayVeda',
    currentStartupRole: 'Founder',
    stage: 'Launched',
    lensScore: 96,
    followersCount: 3120,
    followingCount: 420,
    endorsementsCount: 198,
    isVerified: true,
    socials: {
      twitter: 'https://twitter.com/thabo_m',
      linkedin: 'https://linkedin.com/in/thabomolefe'
    },
    joinedDate: 'Jun 2024',
    featured: false,
    buildInPublicActive: true,
    velocityScore: 97
  },
  {
    id: 'b5',
    username: 'grace_umutoni',
    name: 'Grace Umutoni',
    avatar: 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?auto=format&fit=crop&w=600&q=80',
    headline: 'Building autonomous medical drone delivery mesh in East Africa',
    bio: 'Aerospace & Robotics Lead. Building KigaliGrid to transport plasma and critical vaccines across mountain terrain.',
    location: { city: 'Kigali', country: 'Rwanda', countryCode: 'RW' },
    skills: ['Robotics', 'Computer Vision', 'C++', 'Drone Tech', 'GovTech'],
    currentStartupId: 's5',
    currentStartupName: 'KigaliGrid',
    currentStartupRole: 'Founder & Chief Robotics Officer',
    stage: 'Launched',
    lensScore: 95,
    followersCount: 1840,
    followingCount: 190,
    endorsementsCount: 112,
    isVerified: true,
    socials: {
      twitter: 'https://twitter.com/grace_u',
      github: 'https://github.com/graceumutoni'
    },
    joinedDate: 'Sep 2024',
    featured: true,
    buildInPublicActive: true,
    velocityScore: 96
  },
  {
    id: 'b6',
    username: 'zainab_elsayed',
    name: 'Zainab El-Sayed',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=600&q=80',
    headline: 'Digitizing Mediterranean-Nile B2B maritime freight routes',
    bio: 'Logistics architect & former Maersk operations manager. Building NileCargo to streamline cross-border customs clearing.',
    location: { city: 'Cairo', country: 'Egypt', countryCode: 'EG' },
    skills: ['Logistics Ops', 'Python', 'Supply Chain', 'Trade Tech', 'GraphQL'],
    currentStartupId: 's6',
    currentStartupName: 'NileCargo',
    currentStartupRole: 'Co-founder & CEO',
    stage: 'MVP',
    lensScore: 93,
    followersCount: 1250,
    followingCount: 160,
    endorsementsCount: 79,
    isVerified: true,
    socials: {
      twitter: 'https://twitter.com/zainab_cairo',
      linkedin: 'https://linkedin.com/in/zainabelsayed'
    },
    joinedDate: 'Oct 2024',
    featured: false,
    buildInPublicActive: true,
    velocityScore: 94
  },
  {
    id: 'b7',
    username: 'chidi_nnamdi',
    name: 'Chidi Nnamdi',
    avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=600&q=80',
    headline: 'Building instant liquidity rails for African exporters',
    bio: 'Distributed systems engineer. Ex-Paystack. Building NairaFlow liquidity pools for intra-Africa cross-border traders.',
    location: { city: 'Lagos', country: 'Nigeria', countryCode: 'NG' },
    skills: ['Rust', 'Distributed Systems', 'DeFi Protocol', 'APIs', 'Fintech'],
    currentStartupId: 's7',
    currentStartupName: 'NairaFlow',
    currentStartupRole: 'Head of Core Engine',
    stage: 'Launched',
    lensScore: 98,
    followersCount: 3450,
    followingCount: 280,
    endorsementsCount: 210,
    isVerified: true,
    socials: {
      twitter: 'https://twitter.com/chidi_code',
      github: 'https://github.com/chidinnamdi'
    },
    joinedDate: 'May 2024',
    featured: true,
    buildInPublicActive: true,
    velocityScore: 99
  },
  {
    id: 'b8',
    username: 'sarkodie_osei',
    name: 'Sarkodie Osei',
    avatar: 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=crop&w=600&q=80',
    headline: 'Traceability software for cocoa & cashew farmers in Ashanti',
    bio: 'Agronomist & full-stack web developer. Building EcoHarvest to connect smallholder cocoa co-ops to EU exporters.',
    location: { city: 'Kumasi', country: 'Ghana', countryCode: 'GH' },
    skills: ['Vue.js', 'Node.js', 'Blockchain Traceability', 'AgriTech', 'PostgreSQL'],
    currentStartupId: 's8',
    currentStartupName: 'EcoHarvest',
    currentStartupRole: 'Founder',
    stage: 'Idea',
    lensScore: 90,
    followersCount: 760,
    followingCount: 110,
    endorsementsCount: 45,
    isVerified: false,
    socials: {
      twitter: 'https://twitter.com/sarkodie_agri',
      linkedin: 'https://linkedin.com/in/sarkodieosei'
    },
    joinedDate: 'Feb 2025',
    featured: false,
    buildInPublicActive: true,
    velocityScore: 91
  }
];

export const MOCK_STARTUPS: Startup[] = [
  {
    id: 's1',
    slug: 'freightpulse',
    name: 'FreightPulse',
    logo: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=600&q=80',
    tagline: 'Real-time cargo tracking & dispatch for West African ports',
    description: 'FreightPulse eliminates port congestion delays in Tema & Lagos by connecting truck fleets with cargo vessel manifests via automated SMS & web API dispatch.',
    problem: 'Truck drivers wait 14+ hours at Tema and Apapa ports due to manual paper manifest processing and zero load visibility.',
    solution: 'Automated vessel manifest parsing with real-time GPS fleet routing and instant mobile driver dispatch.',
    stage: 'MVP',
    lensScore: 94,
    upvotesCount: 342,
    industry: ['Logistics', 'Supply Chain', 'Mobility'],
    location: { city: 'Accra', country: 'Ghana' },
    techStack: ['Go', 'React Native', 'PostgreSQL', 'GCP'],
    founderIds: ['b1'],
    website: 'https://freightpulse.africa',
    aiFeedbackSummary: 'Strong founder-market fit. High update velocity on API throughput and driver onboarding metrics.',
    updates: [
      {
        id: 'u1',
        startupId: 's1',
        title: 'Closed 45 cargo vessel pilot agreements in Tema Port',
        content: 'Reduced driver port wait time from 14 hours to 42 minutes across our first pilot fleet.',
        category: 'Milestone',
        publishedAt: '2 days ago',
        metricsDelta: { label: 'Wait Time Reduction', value: '-92%' }
      }
    ]
  },
  {
    id: 's2',
    slug: 'medireach-africa',
    name: 'MediReach Africa',
    logo: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=600&q=80',
    tagline: 'Offline-first telemedicine & USSD diagnostic routing',
    description: 'MediReach enables rural healthcare workers in remote Nigerian villages to consult urban doctors via low-bandwidth USSD sessions and offline web caches.',
    problem: 'Over 60 million Nigerians live in rural areas with zero broadband access and less than 1 doctor per 10,000 residents.',
    solution: 'Lightweight USSD diagnostic workflow and offline-first mobile app syncing case notes whenever a 2G signal is detected.',
    stage: 'Launched',
    lensScore: 97,
    upvotesCount: 512,
    industry: ['HealthTech', 'Telemedicine', 'Offline Protocol'],
    location: { city: 'Lagos', country: 'Nigeria' },
    techStack: ['TypeScript', 'USSD Gateway', 'SQLite', 'Node.js'],
    founderIds: ['b2'],
    website: 'https://medireach.africa',
    aiFeedbackSummary: 'Exceptional retention metrics across 120 rural clinics. USSD protocol integration is highly resilient.',
    updates: [
      {
        id: 'u2',
        startupId: 's2',
        title: 'Crossed 10,000 patient tele-consultations in Ogun State',
        content: 'Expanded coverage to 42 primary healthcare centers with 99.4% USSD session completion rate.',
        category: 'Metrics',
        publishedAt: '5 days ago',
        metricsDelta: { label: 'Tele-consultations', value: '10,400+' }
      }
    ]
  },
  {
    id: 's3',
    slug: 'solarfrost',
    name: 'SolarFrost',
    logo: 'https://images.unsplash.com/photo-1509391365360-2e959784a276?auto=format&fit=crop&w=600&q=80',
    tagline: 'Pay-as-you-store solar cold storage units for dairy & produce',
    description: 'SolarFrost builds solar-powered IoT micro-coolers deployed at rural collection points, protecting perishable produce from spoiling before reaching markets in Nairobi.',
    problem: '40% of fresh produce spoils in transit due to high heat and lack of refrigerated storage near smallholder farms.',
    solution: 'Pay-as-you-store modular solar cooling units managed via IoT telemetry and mobile money pay-as-you-go billing.',
    stage: 'MVP',
    lensScore: 91,
    upvotesCount: 280,
    industry: ['Agritech', 'Solar Tech', 'Hardware IoT'],
    location: { city: 'Nairobi', country: 'Kenya' },
    techStack: ['Embedded C', 'M-Pesa API', 'MQTT', 'Python'],
    founderIds: ['b3'],
    website: 'https://solarfrost.co.ke',
    aiFeedbackSummary: 'High hardware reliability score. Strong smallholder farmer adoption in Nakuru county.',
    updates: [
      {
        id: 'u3',
        startupId: 's3',
        title: 'Deployed 12 new solar cold units in Rift Valley',
        content: 'Prevented 14 tons of dairy and avocado spoilage for 180 smallholder farming households.',
        category: 'Launch',
        publishedAt: '1 week ago',
        metricsDelta: { label: 'Spoilage Prevented', value: '14 Tons' }
      }
    ]
  },
  {
    id: 's4',
    slug: 'payveda',
    name: 'PayVeda',
    logo: 'https://images.unsplash.com/photo-1559526324-4b87b5e36e44?auto=format&fit=crop&w=600&q=80',
    tagline: 'Cross-border payment rails for township merchants across SADC',
    description: 'PayVeda provides informal merchants in Johannesburg, Harare, and Maputo with unified payment settlement rails and multi-currency mobile wallets.',
    problem: 'Informal township merchants lose up to 12% in fx fees and remittance delays when trading across SADC borders.',
    solution: 'Unified payment API settling cross-border transactions in under 5 seconds with instant local currency conversion.',
    stage: 'Launched',
    lensScore: 96,
    upvotesCount: 420,
    industry: ['Fintech', 'Payments', 'B2B SaaS'],
    location: { city: 'Johannesburg', country: 'South Africa' },
    techStack: ['Rust', 'PostgreSQL', 'GraphQL', 'AWS'],
    founderIds: ['b4'],
    website: 'https://payveda.co.za',
    aiFeedbackSummary: 'Rapid transaction volume expansion (+180% MoM). Sub-second settlement latency verified.',
    updates: [
      {
        id: 'u4',
        startupId: 's4',
        title: 'Processed R15M in monthly cross-border township volume',
        content: 'Onboarded 1,200 informal traders across Gauteng and Limpopo provinces.',
        category: 'Milestone',
        publishedAt: '3 days ago',
        metricsDelta: { label: 'Monthly Volume', value: 'R15.4M' }
      }
    ]
  },
  {
    id: 's5',
    slug: 'kigaligrid',
    name: 'KigaliGrid',
    logo: 'https://images.unsplash.com/photo-1527977966376-1c8408f9f108?auto=format&fit=crop&w=600&q=80',
    tagline: 'Autonomous medical drone delivery mesh for mountainous terrain',
    description: 'KigaliGrid deploys autonomous electric drones carrying emergency blood supplies and vaccines to hard-to-reach rural hospitals in northern Rwanda.',
    problem: 'Emergency blood transport across Rwanda’s winding mountain roads can take over 4 hours, risking critical surgical patient lives.',
    solution: 'Autonomous fixed-wing drones delivering medical payloads within 25 minutes of emergency dispatch.',
    stage: 'Launched',
    lensScore: 95,
    upvotesCount: 390,
    industry: ['Drone Tech', 'GovTech', 'HealthTech'],
    location: { city: 'Kigali', country: 'Rwanda' },
    techStack: ['C++', 'PX4 Autopilot', 'Python', 'ROS2'],
    founderIds: ['b5'],
    website: 'https://kigaligrid.rw',
    aiFeedbackSummary: '100% flight safety record across 850+ medical delivery missions in Musanze district.',
    updates: [
      {
        id: 'u5',
        startupId: 's5',
        title: 'Completed 850th emergency medical flight',
        content: 'Average dispatch-to-delivery time slashed to 21 minutes across 18 regional hospitals.',
        category: 'Metrics',
        publishedAt: '4 days ago',
        metricsDelta: { label: 'Avg Flight Time', value: '21 Mins' }
      }
    ]
  },
  {
    id: 's6',
    slug: 'nilecargo',
    name: 'NileCargo',
    logo: 'https://images.unsplash.com/photo-1578575437130-527eed3abbec?auto=format&fit=crop&w=600&q=80',
    tagline: 'Digitizing Mediterranean-Nile B2B maritime customs clearing',
    description: 'NileCargo automates bill-of-lading verification and customs tariff computation for importers operating through Alexandria and Port Said.',
    problem: 'Customs paperwork clearance at Egyptian sea ports requires 7+ physical stamps, creating 10-day cargo hold delays.',
    solution: 'Digital bill-of-lading parser with automated tax clearance calculation and real-time customs status tracking.',
    stage: 'MVP',
    lensScore: 93,
    upvotesCount: 310,
    industry: ['Trade Tech', 'Logistics', 'Supply Chain'],
    location: { city: 'Cairo', country: 'Egypt' },
    techStack: ['Python', 'GraphQL', 'FastAPI', 'React'],
    founderIds: ['b6'],
    website: 'https://nilecargo.eg',
    aiFeedbackSummary: 'Strong clearance speedup. Signed pilot contracts with 14 major FMCG distributors in Cairo.',
    updates: [
      {
        id: 'u6',
        startupId: 's6',
        title: 'Slashed port customs hold times from 10 days to 36 hours',
        content: 'Processed 650 TEU container shipments through Alexandria Port via digital customs verification.',
        category: 'Milestone',
        publishedAt: '6 days ago',
        metricsDelta: { label: 'Hold Time Reduction', value: '-85%' }
      }
    ]
  },
  {
    id: 's7',
    slug: 'nairaflow',
    name: 'NairaFlow',
    logo: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&w=600&q=80',
    tagline: 'High-speed FX liquidity engine for African exporters',
    description: 'NairaFlow provides automated working capital liquidity pools and FX settlement rails for intra-Africa agricultural exporters.',
    problem: 'African exporters wait 30–60 days for foreign currency settlement, choking seasonal export working capital.',
    solution: 'Instant working capital advances backed by smart liquidity pools and automated trade invoice verification.',
    stage: 'Launched',
    lensScore: 98,
    upvotesCount: 640,
    industry: ['Fintech', 'DeFi', 'Trade Finance'],
    location: { city: 'Lagos', country: 'Nigeria' },
    techStack: ['Rust', 'PostgreSQL', 'Go', 'Docker'],
    founderIds: ['b7'],
    website: 'https://nairaflow.io',
    aiFeedbackSummary: 'Highest Lens score rating on platform. Exceptional capital throughput and zero default record.',
    updates: [
      {
        id: 'u7',
        startupId: 's7',
        title: 'Disbursed $4.2M in export liquidity advances',
        content: 'Supported 85 cashew and sesame exporters fulfilling orders to UAE and Europe.',
        category: 'Metrics',
        publishedAt: '1 day ago',
        metricsDelta: { label: 'Total Disbursed', value: '$4.2M' }
      }
    ]
  },
  {
    id: 's8',
    slug: 'ecoharvest',
    name: 'EcoHarvest',
    logo: 'https://images.unsplash.com/photo-1500937386664-56d1dfef3854?auto=format&fit=crop&w=600&q=80',
    tagline: 'EU-compliant cocoa traceability software for Ashanti co-ops',
    description: 'EcoHarvest provides mobile farm-mapping and supply chain origin verification for cocoa farming cooperatives meeting EU deforestation regulations.',
    problem: 'Smallholder cocoa farmers risk exclusion from EU markets due to mandatory EUDR deforestation origin compliance requirements.',
    solution: 'GPS polygon farm mapping and digital lot tracking connecting smallholder harvests directly to certified exporters.',
    stage: 'Idea',
    lensScore: 90,
    upvotesCount: 215,
    industry: ['AgriTech', 'Traceability', 'ESG'],
    location: { city: 'Kumasi', country: 'Ghana' },
    techStack: ['Vue.js', 'Node.js', 'PostgreSQL', 'Mapbox'],
    founderIds: ['b8'],
    website: 'https://ecoharvest.gh',
    aiFeedbackSummary: 'Strong regulatory alignment with EUDR compliance mandates. 40 cocoa co-ops pre-enrolled.',
    updates: [
      {
        id: 'u8',
        startupId: 's8',
        title: 'Mapped 1,400 smallholder cocoa farm polygons in Ashanti',
        content: 'Achieved 100% GPS boundary verification for co-op members ahead of EUDR compliance deadline.',
        category: 'Milestone',
        publishedAt: '1 week ago',
        metricsDelta: { label: 'Farms Mapped', value: '1,400' }
      }
    ]
  }
];

export const MOCK_TIMELINE_ENTRIES: TimelineEntry[] = [
  {
    id: 't1',
    builderId: 'b1',
    startupId: 's1',
    startupName: 'FreightPulse',
    type: 'milestone',
    title: 'Closed 45 cargo vessel pilots in Tema Port',
    content: 'Slashed truck port wait times from 14 hours down to 42 minutes across our initial fleet.',
    timestamp: '2 days ago',
    likesCount: 84,
    commentsCount: 14,
    category: 'Logistics'
  },
  {
    id: 't2',
    builderId: 'b2',
    startupId: 's2',
    startupName: 'MediReach Africa',
    type: 'launch',
    title: 'Crossed 10,000 patient tele-consultations in Ogun State',
    content: 'USSD session completion rate reached 99.4% across 42 primary healthcare clinics.',
    timestamp: '5 days ago',
    likesCount: 124,
    commentsCount: 22,
    category: 'HealthTech'
  }
];

export const MOCK_NOTIFICATIONS: NotificationItem[] = [
  {
    id: 'n1',
    type: 'milestone',
    title: 'FreightPulse published a new venture milestone',
    message: 'Kofi Ansah recorded 45 cargo vessel pilot agreements in Tema Port.',
    timestamp: '2 hours ago',
    read: false,
    actorAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&q=80',
    actionUrl: '/startups/freightpulse'
  },
  {
    id: 'n2',
    type: 'follow',
    title: 'Aminat Adebayo started following your builder profile',
    message: 'Co-founder & CTO at MediReach Africa is now tracking your build-in-public progress.',
    timestamp: '5 hours ago',
    read: false,
    actorAvatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=600&q=80',
    actionUrl: '/builders/aminat_adebayo'
  },
  {
    id: 'n3',
    type: 'comment',
    title: 'New discussion comment on your story',
    message: 'Thabo Molefe left a comment: "Sub-second USSD routing is a game changer for township merchants."',
    timestamp: '1 day ago',
    read: false,
    actorAvatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=600&q=80',
    actionUrl: '/stories/democratizing-telemedicine-ussd'
  }
];

export const MOCK_FOUNDER_DROPS: FounderDrop[] = [
  {
    id: 'd1',
    builderId: 'b1',
    builderName: 'Kofi Ansah',
    builderAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&q=80',
    startupName: 'FreightPulse',
    startupLogo: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=600&q=80',
    title: 'Why we scrapped our legacy SQL DB for a 4KB edge payload architecture',
    videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-software-developer-working-on-code-42898-large.mp4',
    duration: '1:45',
    likesCount: 142,
    commentsCount: 28,
    publishedAt: '3 hours ago',
    category: 'Architecture'
  },
  {
    id: 'd2',
    builderId: 'b2',
    builderName: 'Aminat Adebayo',
    builderAvatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=600&q=80',
    startupName: 'MediReach Africa',
    startupLogo: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=600&q=80',
    title: 'Debugging USSD packet loss in remote Ogun State primary health centers',
    videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-hands-holding-a-smartphone-with-a-green-screen-41534-large.mp4',
    duration: '2:10',
    likesCount: 210,
    commentsCount: 45,
    publishedAt: 'Yesterday',
    category: 'Field Testing'
  }
];

export const MOCK_STORIES: ArticleStory[] = [
  {
    id: 'st1',
    slug: 'democratizing-telemedicine-ussd',
    title: 'How MediReach Built an Offline Telemedicine Engine over USSD Protocols',
    subtitle: 'Connecting 60 million rural Nigerians to urban medical specialists without internet access.',
    tldr: [
      'Built a custom USSD packet compression protocol running on 2G telecom towers.',
      'Reduced consultation latency from 14 minutes to 8 seconds.',
      'Onboarded 42 rural clinics in Ogun State with 99.4% session reliability.'
    ],
    content: `When building healthcare technology for emerging markets, broadband internet access is a luxury—not a given. Over 60 million Nigerians reside in rural regions where 3G or 4G data coverage is virtually nonexistent.

At MediReach Africa, we recognized that trying to deploy heavy React or Flutter web apps to rural clinic tablets was doomed to fail. Instead, we turned to the most reliable communication rail on the continent: USSD (*384# code routing).

By engineering a lightweight USSD diagnostic workflow coupled with offline-first local SQLite caching on low-cost Android handsets, rural healthcare workers can fill patient symptoms in under 45 seconds. When the device passes a 2G tower, data automatically syncs with urban hospital specialist queues.

The result? Over 10,400 tele-consultations completed across 42 clinics with zero broadband requirements.`,
    category: 'Case Study',
    authorName: 'Aminat Adebayo',
    authorAvatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=600&q=80',
    authorRole: 'Co-founder & CTO @ MediReach',
    publishedAt: 'Feb 12, 2025',
    readTime: '6 min read',
    coverImage: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=1200&q=80',
    reactionsCount: 384,
    tags: ['HealthTech', 'USSD', 'Offline-First', 'Nigeria', 'Engineering'],
    audioUrl: 'https://example.com/audio1.mp3',
    audioDuration: '5:40',
    featured: true
  },
  {
    id: 'st2',
    slug: 'building-sub-second-payment-rails-sadc',
    title: 'Building Sub-Second FX Settlement Rails for Township Traders Across SADC',
    subtitle: 'How PayVeda eliminated 12% remittance fees for informal cross-border traders in Johannesburg and Harare.',
    tldr: [
      'Engineered multi-currency liquidity pools settling SADC trades in under 3 seconds.',
      'Slashed foreign exchange transaction friction from 12% down to 0.8%.',
      'Onboarded 1,200 informal merchants across Gauteng and Limpopo provinces.'
    ],
    content: `Informal trade drives over 60% of Southern Africa's retail economy. Yet merchants crossing borders between South Africa, Zimbabwe, and Mozambique face crippling fx exchange spreads and 3-day bank wire delays.

At PayVeda, we constructed unified liquidity pools powered by a high-throughput Rust engine. By matching regional liquidity pairs on-chain and settling locally through instant mobile money API hooks, township merchants accept multi-currency payments with immediate local settlement.

Over R15M in cross-border volume was settled last month alone with zero transaction delays.`,
    category: 'Founder Story',
    authorName: 'Thabo Molefe',
    authorAvatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=600&q=80',
    authorRole: 'Founder @ PayVeda',
    publishedAt: 'Feb 14, 2025',
    readTime: '8 min read',
    coverImage: 'https://images.unsplash.com/photo-1559526324-4b87b5e36e44?auto=format&fit=crop&w=1200&q=80',
    reactionsCount: 512,
    tags: ['Fintech', 'Payments', 'SADC', 'South Africa', 'Rust'],
    audioUrl: 'https://example.com/audio2.mp3',
    audioDuration: '6:15',
    featured: true
  },
  {
    id: 'st3',
    slug: 'autonomous-blood-delivery-rwanda-mountains',
    title: 'Deploying Fixed-Wing Autonomous Drones Across Rwanda’s Misty Peaks',
    subtitle: 'How KigaliGrid slashed emergency plasma transport times from 4 hours to 21 minutes across 18 regional hospitals.',
    tldr: [
      'Designed autonomous electric drones built to navigate mountain crosswinds in Musanze.',
      'Achieved 100% flight safety record across 850+ medical emergency missions.',
      'Reduced rural hospital blood delivery dispatch time from 4 hours to 21 minutes.'
    ],
    content: `When a surgical emergency occurs at a remote hospital in northern Rwanda, every second counts. Navigating winding, unpaved mountain roads during rainy season often means blood products arrive too late.

At KigaliGrid, we designed autonomous fixed-wing electric drones equipped with real-time PX4 computer vision flight control. Operating from our central hub in Kigali, medical logistics teams launch climate-controlled payload pods directly to regional hospital drop zones.

To date, KigaliGrid has flown 850+ emergency flights with a 100% safety record, saving hundreds of lives across East Africa.`,
    category: 'Ecosystem Deep Dive',
    authorName: 'Grace Umutoni',
    authorAvatar: 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?auto=format&fit=crop&w=600&q=80',
    authorRole: 'Chief Robotics Officer @ KigaliGrid',
    publishedAt: 'Feb 16, 2025',
    readTime: '10 min read',
    coverImage: 'https://images.unsplash.com/photo-1527977966376-1c8408f9f108?auto=format&fit=crop&w=1200&q=80',
    reactionsCount: 430,
    tags: ['Drone Tech', 'Robotics', 'HealthTech', 'Rwanda', 'GovTech'],
    audioUrl: 'https://example.com/audio3.mp3',
    audioDuration: '7:30',
    featured: true
  }
];

export const MOCK_COMMENTS: Comment[] = [
  {
    id: 'c1',
    targetId: 'st1',
    authorId: 'b4',
    authorName: 'Thabo Molefe',
    authorAvatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=600&q=80',
    authorRole: 'Founder @ PayVeda',
    content: 'Sub-second USSD packet compression is brilliant! We faced similar packet drops when building merchant USSD rails in Limpopo. Would love to swap notes on session timeouts.',
    timestamp: '1 day ago',
    likesCount: 18,
    replies: [
      {
        id: 'c2',
        targetId: 'st1',
        authorId: 'b2',
        authorName: 'Aminat Adebayo',
        authorAvatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=600&q=80',
        authorRole: 'Author',
        content: 'Thanks Thabo! The key trick was bit-packing the symptom codes into 140-byte SMS payloads before standard USSD handshake timeout. Sent you a DM!',
        timestamp: '18 hours ago',
        likesCount: 12
      }
    ]
  }
];

export const MOCK_ECOSYSTEM_REPORTS: EcosystemReport[] = [
  {
    id: 'r1',
    title: 'Q1 2025 African Early-Stage Builder Density & Capital Report',
    slug: 'q1-2025-african-builder-density-report',
    summary: 'Comprehensive empirical analysis of 1,420+ early-stage tech builders across Lagos, Nairobi, Accra, Kigali, and Cairo.',
    subtitle: 'Data signals on USSD fintech, B2B freight logistics, and solar IoT cold storage velocity across 82 regional tech hubs.',
    quarter: 'Q1 2025',
    publishedAt: 'Feb 1, 2025',
    coverImage: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=80',
    category: 'Ecosystem Intelligence',
    readTime: '12 min',
    downloadsCount: 3420,
    keyTakeaways: [
      'USSD-native fintech & healthtech ventures saw 3.4x higher user retention than native mobile app downloads in Tier-2 cities.',
      'Logistics & Supply Chain startups recorded the highest update velocity score (average 94.2/100).',
      'Accra & Kigali hubs posted +48% YoY growth in technical co-founder registrations.'
    ],
    dataPoints: [
      { label: 'Active Builders', value: '1,420+', growth: '+42% QoQ' },
      { label: 'Tracked Startups', value: '310', growth: '+38% QoQ' },
      { label: 'Signal Capital', value: '$1.24B', growth: '+28% YoY' },
      { label: 'Update Consistency', value: '94.8%', growth: 'Verified' }
    ],
    featured: true
  }
];
