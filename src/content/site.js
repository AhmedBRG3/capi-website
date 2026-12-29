// All page text for the CAPI Group site, taken from "CAPI Group website content.pdf".
// SEO titles and descriptions live in routes.json (also read by scripts/seo.js).

export const EMAIL = "info@capi-global.com";
export const TAGLINE = "Different expertise. One shared vision.";

export const nav = [
  { label: "Who We Are", to: "/who-we-are/" },
  { label: "What We Do", to: "/what-we-do/" },
  { label: "Our Thinking", to: "/our-thinking/" },
  { label: "Contact", to: "/contact/" },
];

export const whatWeDo = {
  eyebrow: "What We Do",
  title: "Three specialist brands, one for each stage of your business",
  intro:
    "CAPI Group brings together three specialist brands: Founders for business setup, Nexus for business solutions, and Nova for marketing & advertising.",
};

export const stages = [
  {
    key: "starting",
    stage: "Start",
    title: "I’m starting",
    text: "You need the right legal structure, tax registration, and accounts.",
    link: { label: "Go to Founders", to: "/what-we-do/founders/" },
  },
  {
    key: "running",
    stage: "Run",
    title: "I’m running, and things need to work better",
    text: "You need stronger people, processes, systems, or financial control.",
    link: { label: "Go to Nexus", to: "/what-we-do/nexus/" },
  },
  {
    key: "growing",
    stage: "Grow",
    title: "I’m ready to reach more customers",
    text: "You need an event, activation, or campaign.",
    link: { label: "Go to Nova", to: "/what-we-do/nova/" },
  },
];

export const home = {
  hero: {
    title: "Start, run, and grow your business in Egypt, Saudi Arabia, and the UAE.",
    intro:
      "CAPI Group brings together three specialist brands: Founders for business setup, Nexus for business solutions, and Nova for marketing & advertising.",
    button: { label: "Tell Us Your Stage", to: "/contact/" },
    link: { label: "Not sure what your business needs?", to: "/contact/?stage=not-sure" },
  },
  stagesTitle: "Where is your business today?",
  brandsTitle: "Our specialist brands",
  brandsIntro: "Each brand covers one stage in the life of a business.",
  brands: [
    {
      key: "founders",
      stage: "Start",
      // On the home page only, this card's buttons go to the Founders website.
      url: "https://founders-website-psi.vercel.app/",
      linkText: "talk to Founders",
      paragraphs: [
        "The decisions you make before registering a company can be the hardest to change. The wrong legal structure, ownership arrangement, or licensed activity can cost you time and money.",
        "Founders helps you make those decisions early, then supports your business with tax, accounting, and payroll services to help you stay in order. Whether you’re planning a new business or taking an existing company into a new market, talk to Founders before you sign.",
      ],
    },
    {
      key: "nexus",
      stage: "Run",
      // On the home page only, this card's links go to the Nexus website.
      url: "https://nexus-website-nine-delta.vercel.app/",
      linkText: "Tell Nexus",
      paragraphs: [
        "A business can be selling well and still be difficult to run. Approvals may depend on one person, information may be scattered across chats and spreadsheets, and new hires may learn the job in different ways.",
        "Nexus works on what sits behind the sales: operations, digital systems, people, financial planning, and preparation for expansion. It also helps maintain improvements over time. Tell Nexus what is slowing your business down, and start there.",
      ],
    },
    {
      key: "nova",
      stage: "Grow",
      // On the home page only, this card's links go to the Nova website.
      url: "https://novaadv.com",
      linkText: "Share your brief",
      paragraphs: [
        "An event has one date, and customers will judge your brand by what they experience that day. Nova designs and builds booths, stands, and branded structures in-house, giving the team more control over quality and deadlines.",
        "From exhibitions and product launches to roadshows and digital campaigns, one team takes your idea from the brief to the crowd. Nova has worked in Egypt, Saudi Arabia, and the UAE. Share your brief and event date, and let’s plan it.",
      ],
    },
  ],
  why: {
    title: "Why three brands?",
    text:
      "The person who files your taxes should not be the person designing your exhibition booth. Each CAPI brand focuses on its own field. The group connects them, so when you need another service, you don’t have to explain your business from the beginning.",
  },
  get: {
    title: "What you get as a CAPI client",
    items: [
      "A specialist team for the stage your business is in",
      "One group that already knows your business when you need another service",
      "Scope, timeline, and fees agreed before work starts",
    ],
  },
  work: {
    title: "Our work",
    soon: "Three Nova projects, each with a photo, the client and the result, will appear here soon.",
    button: { label: "See Our Work", to: "/what-we-do/nova/#selected-work" },
  },
  people: {
    title: "The people behind CAPI",
    soon: "Photos and introductions of the people who lead CAPI Group will appear here soon.",
    button: { label: "Meet the Team", to: "/who-we-are/#leadership" },
  },
  cta: {
    title: "Not sure which brand you need?",
    text: "Describe your situation in a few lines. We’ll point you to the right team.",
    button: { label: "Tell Us Your Stage", to: "/contact/?stage=not-sure" },
  },
};

export const whoWeAre = {
  eyebrow: "Who We Are",
  title: "Built around the life of a business",
  paragraphs: [
    "Every business passes through stages: it starts, it needs to run well, and then it grows. Each stage calls for different expertise.",
    "CAPI Group works across Egypt, Saudi Arabia, and the UAE, and is organized around those stages. Founders handles business setup, Nexus handles business solutions, and Nova for marketing & advertising.",
  ],
  pillars: [
    {
      title: "Vision",
      text: "To be the group businesses across the region stay with, from their first registration to their next expansion.",
    },
    { title: "Mission", text: "To provide specialist expertise at every stage, under one shared standard." },
    { title: "Why work with us", text: "Separate specialists, one group behind them, and clear terms from the start." },
  ],
  leadership: {
    title: "Leadership",
    soon: "Names, photos and short biographies of our leadership team will appear here soon.",
  },
  button: { label: "Talk to Us", to: "/contact/" },
};

export const values = {
  eyebrow: "Values and Culture",
  title: "How we behave when it matters",
  intro:
    "Values are easy to put on a wall. Ours are written as actions, so clients and colleagues can see whether we live by them.",
  valuesTitle: "Our values",
  values: [
    {
      strong: "Say it early.",
      text: "If there’s a delay, risk, or mistake, the client hears it from us first, while there’s still time to act.",
    },
    {
      strong: "Know your field and its limits.",
      text: "We do the work we’re qualified to do. When a question belongs to another specialist, we say so.",
    },
    {
      strong: "Recommend what’s needed.",
      text: "If one service solves the problem, we recommend one service. A smaller project done honestly is better than a bigger one the client regrets.",
    },
    {
      strong: "Hand over properly.",
      text: "When work moves from one brand to another, the knowledge moves with it. The client shouldn’t have to repeat what we already know.",
    },
  ],
  cultureTitle: "Our culture",
  culture: [
    "Founders, Nexus, and Nova attract people with different kinds of expertise. An accountant, an operations specialist, and an event producer don’t think alike, and we don’t ask them to. We ask them to respect each other’s work and solve the client’s problem together.",
    "People here are expected to ask questions, disagree openly, and take responsibility for their decisions. Raising a problem early is part of the job.",
  ],
  commitmentsTitle: "Our commitments to clients",
  commitments: [
    { strong: "Clear terms:", text: "Scope, timeline, and fees are agreed in writing before work starts." },
    { strong: "Confidentiality:", text: "Your information is used for your work and shared only with your permission." },
    { strong: "Qualified people:", text: "Work that requires a licensed professional is done by one." },
    { strong: "Honest claims:", text: "We publish only results and projects we can verify." },
  ],
};

export const brands = {
  founders: {
    name: "Founders",
    stage: "Start",
    title: "Set up your company the right way from the start",
    lead: "Setup advice, tax, accounting, and payroll for new and foreign-owned businesses in Egypt, Saudi Arabia, and the UAE.",
    paragraphs: [
      "Registering is one step. Choosing the right legal structure, ownership arrangement, and business activity comes first. Ongoing compliance comes after. Founders supports you through all three.",
    ],
    services: [
      { strong: "Setup advisory:", text: "Choose a structure that fits your plans." },
      { strong: "Tax registration and compliance:", text: "Monthly and annual filings." },
      { strong: "Accounting:", text: "Bookkeeping and financial statements." },
      { strong: "Payroll:", text: "Salaries and social insurance." },
    ],
    extra: { title: "Already registered?", text: "Founders can take over your accounting, tax, and payroll." },
    button: { label: "Explore More", to: "https://founders-website-psi.vercel.app/" },
  },
  nexus: {
    name: "Nexus",
    stage: "Run",
    title: "Build a business that runs well every day",
    lead: "Operations, digital systems, expansion, financial solutions, and human capital.",
    paragraphs: [
      "Is work stuck in WhatsApp chats and separate spreadsheets? Does every decision wait for one person? Nexus helps put the structure in place so the business can run, then helps you maintain it.",
    ],
    services: [
      { strong: "Business operations:", text: "Offices, workflows, and procedures." },
      { strong: "Digital transformation:", text: "CRM, automation, and reports." },
      { strong: "Business expansion:", text: "Preparation for new branches, services, or markets." },
      { strong: "Financial solutions:", text: "Budgets, cash-flow plans, and management reports." },
      { strong: "Human capital:", text: "Hiring, organization design, and HR policies." },
    ],
    extra: {
      title: "Founders or Nexus for finance?",
      text: "Founders maintains your official books and handles tax and payroll. Nexus helps you use the numbers to plan and make decisions.",
    },
    button: { label: "Explore More", to: "https://nexus-website-nine-delta.vercel.app/" },
  },
  nova: {
    name: "Nova",
    stage: "Grow",
    title: "Events and brand experiences, designed and built in-house",
    lead: "Exhibitions, launches, activations, and digital campaigns, with experience in Egypt, Saudi Arabia, and the UAE.",
    paragraphs: [
      "An event has one date and no second chance. Because Nova produces its own booths and structures, it relies less on outside suppliers when time is short.",
    ],
    services: [
      { text: "Events, conferences, exhibitions, and product launches" },
      { text: "Brand activations and roadshows" },
      { text: "Booths, stands, and branded structures" },
      { text: "Retail and outdoor experiences" },
      { text: "Social media and paid campaigns" },
    ],
    work: {
      title: "Selected work",
      soon: "Six to ten Nova projects, with photos, the brief, what Nova built and the result, will appear here soon.",
    },
    button: { label: "Explore More", to: "https://novaadv.com" },
  },
};

export const thinking = {
  eyebrow: "Our Thinking",
  title: "One stage ahead",
  intro: "The best time to prepare for the next stage of a business is before you reach it.",
  purpose: {
    title: "Our purpose",
    paragraphs: [
      "To help businesses across the region prepare for what comes next.",
      "Behind every company is someone who took a risk to build it. They deserve good advice early, while there is still time to act on it.",
    ],
  },
  strategy: {
    title: "Our strategy",
    paragraphs: [
      "Problems at one stage often begin in the stage before. A license that leaves out an activity can block a new service. A successful launch can bring in more orders than a team can handle.",
      "So we look ahead. We help set up a company with its operations in mind, and build its operations with its growth in mind. That’s what we mean by “one stage ahead.”",
      "For companies entering a new market, it means putting the legal setup, first team, and market launch into one plan.",
      "For businesses already established, it means fixing what slows you down today without creating a problem for tomorrow.",
    ],
  },
  work: {
    title: "How we put it to work",
    items: [
      {
        stage: "Start",
        brand: "Founders",
        text: "Company setup, tax, accounting, and payroll.",
        link: { label: "Explore Founders", to: "/what-we-do/founders/" },
      },
      {
        stage: "Run",
        brand: "Nexus",
        text: "Operations, digital systems, expansion, financial solutions, and people.",
        link: { label: "Explore Nexus", to: "/what-we-do/nexus/" },
      },
      {
        stage: "Grow",
        brand: "Nova",
        text: "Events, activations, in-house production, and digital marketing.",
        link: { label: "Explore Nova", to: "/what-we-do/nova/" },
      },
    ],
  },
  decisions: {
    title: "How we make decisions",
    text: "The group sets the strategy. Each brand manages its own work. We all take responsibility for the result.",
  },
  stageCta: {
    title: "Which stage are you in?",
    text: "Tell us where your business is today, and we’ll help you prepare for what comes next.",
    button: { label: "Tell Us Your Stage", to: "/contact/" },
  },
  answers: {
    title: "Answers before you need them",
    paragraphs: [
      "Some business questions cost little to answer early and a lot to answer late. Which license do you need? When should you hire? What should an event brief include?",
      "Here, the people who do this work at Founders, Nexus, and Nova share what they would want you to know first. Everything is short, practical, and written for Egypt, Saudi Arabia, and the UAE.",
    ],
  },
  guide: {
    title: "Start with the guide",
    slug: "before-you-sign",
    button: "Read the Guide",
  },
  byStageTitle: "Read by stage",
  byStage: [
    { stage: "Starting", slugs: ["which-legal-structure", "first-year-compliance"] },
    { stage: "Running", slugs: ["when-every-decision-waits", "before-you-buy-a-crm"] },
    { stage: "Growing", slugs: ["how-to-brief-an-exhibition-stand", "the-week-after-the-event"] },
  ],
  allArticles: { label: "See All Articles", to: "/our-thinking/#articles" },
  ask: {
    title: "What should we answer next?",
    text: "Send us the question your business is stuck on. The useful ones become articles, without your name or company details.",
    button: { label: "Send Your Question", to: "/contact/?stage=question" },
  },
};

export const faq = {
  eyebrow: "FAQ",
  title: "Questions people ask",
  items: [
    { q: "Do I have to use all three brands?", a: "No. You can work with one brand only." },
    {
      q: "Can CAPI help a foreign company enter Egypt, Saudi Arabia, or the UAE?",
      a: "Yes. The process can start with Founders for setup, then move to Nexus for operations and Nova for the launch.",
    },
    {
      q: "What’s the difference between Founders and Nexus?",
      a: "Founders handles setup, accounting, tax, and payroll. Nexus handles operations, systems, expansion, financial planning, and people.",
    },
  ],
};

export const contact = {
  eyebrow: "Contact",
  title: "Tell us where your business is today",
  intro: "Choose the closest answer and add a few lines. We’ll direct your message to the right team.",
  countries: ["Egypt", "Saudi Arabia", "UAE", "Other"],
  stages: [
    { value: "starting", label: "Starting" },
    { value: "running", label: "Running" },
    { value: "growing", label: "Growing" },
    { value: "not-sure", label: "Not sure" },
  ],
  button: "Send My Message",
  detailsTitle: "Contact details",
  // tel is the number in international form, used for the click-to-call link.
  phones: [
    { country: "UAE", number: "+971 58 586 2261", tel: "+971585862261" },
    { country: "KSA", number: "+966 56 527 2866", tel: "+96656527266" },
    { country: "Egypt", number: "0129 991 1032", tel: "+201299911032" },
  ],
  soon: ["Addresses in Egypt, Saudi Arabia and the UAE", "Our reply time"],
};
