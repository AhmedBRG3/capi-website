// The guide and articles from "CAPI Group website content.pdf".
// Block types: p, h2, list ({ strong?, text }), quote.
// Sources are shown as names only: the PDF's link addresses were not in the file.

const DISCLAIMER =
  "This is general information, not legal or tax advice. Rules and fees change, so confirm them for your case before you act.";

const SETUP = { label: "Explore More", to: "https://founders-website-psi.vercel.app/" };
const OPS = { label: "Explore More", to: "https://nexus-website-nine-delta.vercel.app/" };
const BRIEF = { label: "Explore More", to: "https://novaadv.com" };

export const articles = [
  {
    slug: "before-you-sign",
    title: "Before You Sign",
    kicker: "The guide",
    summaryStrong: "The questions to answer before opening a company in Egypt, Saudi Arabia, or the UAE.",
    summary:
      "Legal structure, ownership, licensed activity, first hires, and launch, in one document you can take to your first meeting.",
    team: "Founders",
    lastChecked: "December 24, 2026",
    blocks: [
      {
        type: "p",
        text: "Most of the decisions that shape a new company are made before it exists. Work through these questions first, then take your answers to your first meeting with a lawyer, an accountant, or our team.",
      },
      { type: "h2", text: "1. What will the company actually do?" },
      {
        type: "list",
        items: [
          {
            strong: "List every activity.",
            text: "Include what you plan to add in the next two years. The activity on your license decides what you may legally sell.",
          },
          { strong: "Check for special approvals.", text: "Some sectors need permission from another authority as well." },
          {
            strong: "Decide where your customers are.",
            text: "Selling to the local market, to the government, or abroad can lead to different setups.",
          },
        ],
      },
      { type: "h2", text: "2. Who will own it?" },
      {
        type: "list",
        items: [
          {
            strong: "Name every owner.",
            text: "Ownership by a person and ownership by a company need different documents.",
          },
          {
            strong: "Check foreign ownership.",
            text: "Full foreign ownership is possible for many activities in all three countries, but not for every activity.",
          },
          {
            strong: "Agree how partners will separate.",
            text: "Write down what happens if someone wants to leave, sell, or stop paying in.",
          },
        ],
      },
      { type: "h2", text: "3. Which structure fits?" },
      {
        type: "list",
        items: [
          {
            strong: "A company or a branch?",
            text: "A branch is part of the parent company, so the parent carries its obligations.",
          },
          {
            strong: "How many owners now, and later?",
            text: "Some structures suit one owner. Others are built for bringing in investors.",
          },
        ],
      },
      { type: "read", slug: "which-legal-structure" },
      { type: "h2", text: "4. What will the first year cost?" },
      {
        type: "list",
        items: [
          { strong: "Setup:", text: "License, registration, legal documents, translation, and attestation." },
          { strong: "Running:", text: "Office, accounting, tax filings, visas, and social insurance." },
          { strong: "Waiting:", text: "Salaries and rent you will pay before the first customer pays you." },
        ],
      },
      { type: "h2", text: "5. Who will you hire first?" },
      {
        type: "list",
        items: [
          { strong: "Which roles are needed on day one?", text: "Separate them from the roles that can wait." },
          { strong: "Who can sign?", text: "Decide who may sign contracts, approve payments, and deal with the bank." },
          {
            strong: "What local employment rules apply?",
            text: "Contracts, insurance, visas, and hiring quotas differ in each country.",
          },
        ],
      },
      { type: "h2", text: "6. How will customers hear about you?" },
      {
        type: "list",
        items: [
          {
            strong: "Is the name free to use?",
            text: "Check the trade name, trademark, domain, and social media accounts before you print anything.",
          },
          {
            strong: "What must be ready before launch?",
            text: "A launch works only when someone can answer the phone, deliver, and invoice.",
          },
        ],
      },
      { type: "h2", text: "Before the signature" },
      {
        type: "p",
        text: "You are ready to sign when you can explain in one page what the company does, who owns it, why you chose its structure, what the first year costs, and who is responsible for each filing.",
      },
    ],
    disclaimer: DISCLAIMER,
    next: {
      text: "Bring us your answers, even the incomplete ones. We’ll show you what is missing.",
      button: SETUP,
      readNext: "first-year-compliance",
    },
  },
  {
    slug: "which-legal-structure",
    title: "Which legal structure fits your plan?",
    summary: "What changes between the main options, and which choices are hard to reverse.",
    stage: "Starting",
    team: "Founders",
    lastChecked: "December 24, 2026",
    blocks: [
      {
        type: "p",
        text: "The right structure depends on three things: who owns the business, who its customers are, and whether you plan to bring in investors. Start there, before you compare fees.",
      },
      { type: "h2", text: "Egypt" },
      {
        type: "list",
        items: [
          {
            strong: "Limited liability company (LLC):",
            text: "Two to fifty partners, with no general minimum capital. A common choice for private businesses.",
          },
          { strong: "One-person company:", text: "A single owner, with a minimum capital of EGP 50,000." },
          {
            strong: "Joint stock company:",
            text: "At least three shareholders and EGP 250,000 in issued capital. Better suited to larger businesses and to raising investment.",
          },
          {
            strong: "Branch of a foreign company:",
            text: "An extension of the parent company, not a separate company.",
          },
        ],
      },
      { type: "h2", text: "Saudi Arabia" },
      {
        type: "list",
        items: [
          {
            strong: "Limited liability company (LLC):",
            text: "Can have a single owner. The law sets no general minimum capital, although the authorities may expect a certain level for some activities.",
          },
          {
            strong: "Simplified joint stock company:",
            text: "One or more shareholders, no minimum capital, and more flexible management. Designed with startups and investors in mind.",
          },
          { strong: "Joint stock company:", text: "A minimum capital of SAR 500,000 and stricter governance." },
        ],
      },
      {
        type: "p",
        text: "Foreign investors now register with the Ministry of Investment under the new Investment Law, which replaced the old foreign investment license. Some activities still need separate approval.",
      },
      { type: "h2", text: "United Arab Emirates" },
      {
        type: "list",
        items: [
          {
            strong: "Mainland company:",
            text: "Licensed by the emirate where you set up. Full foreign ownership is available for many activities.",
          },
          {
            strong: "Free zone company:",
            text: "Full foreign ownership, under the rules of that free zone. It suits businesses that trade abroad or need a specialized zone.",
          },
          {
            strong: "Branch of a foreign company:",
            text: "Not a separate legal entity, so the parent company is liable for it.",
          },
        ],
      },
      {
        type: "p",
        text: "Free zone companies can now open branches on the mainland, subject to licensing approval. A company can also move its registration between a free zone and the mainland without closing. That makes the first choice less final than it used to be, but moving still takes time and approvals.",
      },
      { type: "h2", text: "What is costly to change later" },
      {
        type: "list",
        items: [
          { strong: "Your owners.", text: "Changing them usually means new documents and approvals." },
          { strong: "Your activity.", text: "A new service may need a new or amended license." },
          {
            strong: "Your type of company.",
            text: "Converting is often possible, but contracts, bank accounts, and tax records have to follow.",
          },
        ],
      },
      { type: "h2", text: "A quick way to narrow it down" },
      {
        type: "list",
        items: [
          {
            strong: "One owner, private business:",
            text: "Look first at a one-person company in Egypt, or an LLC in Saudi Arabia or the UAE.",
          },
          { strong: "Planning to raise investment:", text: "Compare the joint stock options early." },
          {
            strong: "Testing a market for a parent company:",
            text: "Compare a branch with a subsidiary, and ask how much risk the parent wants to carry.",
          },
        ],
      },
    ],
    sources: [
      "Egypt: company types and capital, Chambers",
      "Egypt: LLC and joint stock compared, Mondaq",
      "Saudi Arabia: Investment Law, Chambers",
      "Saudi Arabia: Companies Law, Ministry of Commerce",
      "UAE: legal forms, Ministry of Economy",
      "UAE: free zone changes, Gulf News",
    ],
    disclaimer: DISCLAIMER,
    next: {
      text: "Tell us who owns the business, what it sells, and where. We’ll help you compare the options that fit.",
      button: SETUP,
      readNext: "before-you-sign",
    },
  },
  {
    slug: "first-year-compliance",
    title: "Your first year of compliance",
    summary: "The main filings and deadlines to plan for in each country.",
    stage: "Starting",
    team: "Founders",
    lastChecked: "December 24, 2026",
    blocks: [
      {
        type: "p",
        text: "A new company has filing duties before it has profit. In some cases you must file even when you sold nothing. These are the main dates to put in your calendar from the first week.",
      },
      { type: "h2", text: "Egypt" },
      {
        type: "list",
        items: [
          {
            strong: "VAT:",
            text: "Registered businesses file every month, by the end of the following month, including months with no sales.",
          },
          {
            strong: "Salary tax:",
            text: "Paid within the first 15 days of the following month, with quarterly payroll returns in January, April, July, and October.",
          },
          {
            strong: "Corporate tax:",
            text: "The annual return is due within four months of the end of your financial year. For a calendar year, that is April 30.",
          },
          { strong: "E-invoicing:", text: "Mandatory for sales between businesses." },
          {
            strong: "New in 2026:",
            text: "A business can get a temporary tax card for eight months while it finishes its licensing, but cannot issue e-invoices with it.",
          },
        ],
      },
      { type: "h2", text: "Saudi Arabia" },
      {
        type: "list",
        items: [
          {
            strong: "Zakat and corporate income tax:",
            text: "The return is due within 120 days of the end of your financial year.",
          },
          {
            strong: "VAT:",
            text: "Registration is required above SAR 375,000 in yearly taxable sales. Returns are quarterly, or monthly above SAR 40 million, and are due by the end of the following month.",
          },
          {
            strong: "Withholding tax:",
            text: "On certain payments to suppliers abroad, due in the first ten days of the following month.",
          },
          {
            strong: "E-invoicing:",
            text: "VAT-registered businesses must issue electronic invoices. Connection to the Fatoora platform is being introduced in stages, and businesses with more than SAR 187,500 in taxable revenue in any year from 2022 to 2025 must connect by February 1, 2027.",
          },
        ],
      },
      { type: "p", text: "Social insurance contributions (GOSI) are also due every month." },
      { type: "h2", text: "United Arab Emirates" },
      {
        type: "list",
        items: [
          {
            strong: "Corporate tax registration:",
            text: "New companies generally have three months from incorporation, even if they expect to pay no tax. The penalty for missing it is AED 10,000.",
          },
          {
            strong: "Corporate tax return:",
            text: "File and pay within nine months of the end of your financial year.",
          },
          {
            strong: "VAT:",
            text: "Registration is required above AED 375,000 in yearly taxable sales. Returns are due within 28 days of the end of each tax period.",
          },
          {
            strong: "Wages:",
            text: "Since June 1, 2026, private sector employers must pay the previous month’s wages by the first day of the month, through the Wage Protection System or another approved system.",
          },
        ],
      },
      { type: "h2", text: "Three habits that prevent most surprises" },
      {
        type: "list",
        items: [
          { strong: "Give every filing an owner.", text: "Write one name beside each deadline, not a department." },
          { strong: "Set the reminder early.", text: "Two weeks before the date leaves time to find a missing invoice." },
          { strong: "Close the books monthly.", text: "A yearly return is much easier when twelve months are already done." },
        ],
      },
    ],
    sources: [
      "Egypt: 2026 tax calendar, Andersen",
      "Egypt: 2026 tax changes, PwC",
      "Saudi Arabia: returns calendar, ZATCA",
      "Saudi Arabia: e-invoicing, KPMG",
      "UAE: corporate tax, Gulf News",
      "UAE: wages, EY",
    ],
    disclaimer: DISCLAIMER,
    next: {
      text: "Founders can prepare your filing calendar and handle the monthly work behind it.",
      button: SETUP,
      readNext: "when-every-decision-waits",
    },
  },
  {
    slug: "when-every-decision-waits",
    title: "When every decision waits for you",
    summary: "How to hand over approvals without losing control.",
    stage: "Running",
    team: "Nexus",
    blocks: [
      {
        type: "p",
        text: "A supplier needs an answer, a customer wants a discount, and a new hire needs a laptop. All three are waiting for the same person. If that person is you, the problem is not your team’s speed. It is that nobody knows what they are allowed to decide.",
      },
      { type: "h2", text: "Start by writing down what reaches you" },
      {
        type: "p",
        text: "For one week, note every question and approval that comes to you. Beside each one, write the amount involved and what would happen if someone else decided it badly. Most lists show the same thing: a few decisions that truly need you, and many that do not.",
      },
      { type: "h2", text: "Sort them into three groups" },
      {
        type: "list",
        items: [
          {
            strong: "Decide:",
            text: "The team decides and does not need to tell you. Example: a routine purchase within budget.",
          },
          {
            strong: "Decide and report:",
            text: "The team decides, then tells you. Example: a customer discount up to an agreed limit.",
          },
          {
            strong: "Ask first:",
            text: "You decide. Example: a new contract, a new hire, or anything outside the budget.",
          },
        ],
      },
      { type: "h2", text: "Set limits people can use" },
      {
        type: "p",
        text: "“Use your judgment” is not a limit. “Up to 5% discount for an existing customer” is. Give each limit a number, a name, and a backup person for when that name is on leave. Choose numbers that fit the size of your business.",
      },
      { type: "h2", text: "Keep control through reports, not approvals" },
      {
        type: "p",
        text: "Ask for one short weekly summary: what was approved, by whom, for how much, and what went wrong. You will see patterns that single approvals hide.",
      },
      { type: "h2", text: "Expect some mistakes" },
      {
        type: "p",
        text: "Someone will make a decision you would not have made. If it was inside the limit, fix the limit, not the person. Taking the decision back teaches the team to wait for you again.",
      },
    ],
    next: {
      text: "Bring your one-week list. Nexus can help you turn it into clear limits and a simple approval process.",
      button: OPS,
      readNext: "before-you-buy-a-crm",
    },
  },
  {
    slug: "before-you-buy-a-crm",
    title: "Before you buy a CRM",
    summary: "The process questions to settle before you pay for software.",
    stage: "Running",
    team: "Nexus",
    blocks: [
      {
        type: "p",
        text: "A CRM records how you sell. If the way you sell is unclear, the software will record the confusion. Answer these seven questions first, then compare products.",
      },
      { type: "h2", text: "Seven questions" },
      {
        type: "list",
        ordered: true,
        items: [
          {
            strong: "What problem are you solving?",
            text: "Lost leads, slow follow-up, and weak reporting are different problems. Choose the main one.",
          },
          {
            strong: "What are your sales steps?",
            text: "Write them from first contact to payment. If two salespeople describe them differently, agree on one version first.",
          },
          {
            strong: "When does a customer move to the next step?",
            text: "“Interested” is an opinion. “Asked for a quotation” is a fact.",
          },
          {
            strong: "What must be recorded?",
            text: "Every extra field is one more reason not to use the system. Keep only what someone will act on.",
          },
          {
            strong: "Who will use it every day?",
            text: "Ask them to test it before you pay, on the phone or computer they really use.",
          },
          {
            strong: "Where is your data now?",
            text: "Phones, chats, and spreadsheets need cleaning before you move them. Plan time for it.",
          },
          {
            strong: "Who owns it after launch?",
            text: "Someone has to train new people, correct errors, and remove old records.",
          },
        ],
      },
      { type: "h2", text: "Check before you sign" },
      {
        type: "list",
        items: [
          { strong: "Language:", text: "Does it work properly in Arabic and English, including on mobile?" },
          {
            strong: "Connections:",
            text: "Does it link to the email, WhatsApp, website forms, and accounting software you use?",
          },
          {
            strong: "Total cost:",
            text: "Ask about setup, extra users, message charges, and support, not only the monthly price.",
          },
          { strong: "Leaving:", text: "Can you export all your data if you change systems?" },
          {
            strong: "Privacy:",
            text: "Where is customer data stored, and does that meet the rules in each country where you work?",
          },
        ],
      },
      { type: "h2", text: "Try it small" },
      {
        type: "p",
        text: "Start with one team and real customers for a month. If people still keep a private spreadsheet at the end, find out why before you buy more licenses.",
      },
    ],
    next: {
      text: "Nexus can map your sales steps with you before you choose any software.",
      button: OPS,
      readNext: "the-week-after-the-event",
    },
  },
  {
    slug: "how-to-brief-an-exhibition-stand",
    title: "How to brief an exhibition stand",
    summary: "What the production team needs from you, and when.",
    stage: "Growing",
    team: "Nova",
    blocks: [
      {
        type: "p",
        text: "A producer can only price what you describe. A vague brief brings quotations you cannot compare, and changes you pay for later. A good one fits on two pages.",
      },
      { type: "h2", text: "What to include" },
      {
        type: "list",
        items: [
          {
            strong: "The goal:",
            text: "Choose one: collect leads, launch a product, meet existing clients, or build awareness. It decides the layout.",
          },
          { strong: "The event:", text: "Name, city, venue, dates, and the organizer’s exhibitor manual." },
          {
            strong: "The space:",
            text: "Stand number, size, height limit, and how many sides are open. Attach the floor plan.",
          },
          { strong: "The visitor:", text: "Who should stop, and what they should do in the first minute." },
          {
            strong: "What goes on the stand:",
            text: "Products with sizes and weights, screens, meeting area, storage, and hospitality.",
          },
          {
            strong: "The brand:",
            text: "Logo files, colors, fonts, and photos of past stands you liked or disliked.",
          },
          {
            strong: "The budget:",
            text: "Give a range. It saves everyone from designing a stand you will not buy.",
          },
          {
            strong: "What happens afterward:",
            text: "Say if you want to reuse the stand, because that changes how it is built.",
          },
        ],
      },
      { type: "h2", text: "Details that are often forgotten" },
      {
        type: "list",
        items: [
          {
            strong: "Power and internet:",
            text: "List every device. These are usually ordered from the organizer, with their own deadline.",
          },
          {
            strong: "Venue rules:",
            text: "Height, rigging, fire safety, and working hours can change the design.",
          },
          {
            strong: "Approvals:",
            text: "Name the one person who approves the design. Three approvers can use up your production time.",
          },
          { strong: "Languages:", text: "Have the Arabic and English text checked before printing." },
        ],
      },
      { type: "h2", text: "Work backward from the opening" },
      {
        type: "p",
        text: "Put the build days in the calendar first. Then place delivery, production, printing, design approval, and organizer deadlines before them. The later the design is approved, the fewer options you have left.",
      },
      { type: "h2", text: "Questions to ask your producer" },
      {
        type: "list",
        items: [
          { strong: "What do you build yourselves,", text: "and what do you give to suppliers?" },
          { strong: "Who will be on site", text: "during the build and when the doors open?" },
          { strong: "What is not included", text: "in this price?" },
        ],
      },
    ],
    next: {
      text: "Send Nova your brief and your date, even if some answers are missing.",
      button: BRIEF,
      readNext: "the-week-after-the-event",
    },
  },
  {
    slug: "the-week-after-the-event",
    title: "The week after the event",
    summary: "What to do with the contacts you collected while they still remember you.",
    stage: "Growing",
    team: "Nova",
    blocks: [
      {
        type: "p",
        text: "The stand is packed and the team is tired. This is when the value of an event is won or lost, because visitors met many other companies too. Plan this week before the event starts.",
      },
      { type: "h2", text: "Day 1: Collect everything in one place" },
      {
        type: "p",
        text: "Bring business cards, scans, forms, and phone notes into one list. For each contact, add what you talked about while the team still remembers.",
      },
      { type: "h2", text: "Day 2: Sort into three groups" },
      {
        type: "list",
        items: [
          { strong: "Ready to talk:", text: "Asked for a price, a meeting, or a date." },
          { strong: "Interested:", text: "Had a real question, but no immediate need." },
          { strong: "Just visiting:", text: "Took a brochure or joined an activity." },
        ],
      },
      { type: "h2", text: "Days 2 and 3: Contact the first group" },
      {
        type: "p",
        text: "Call or write personally. Mention the conversation, answer the question they asked, and suggest one next step. Here is a message you can adapt:",
      },
      {
        type: "quote",
        text: "“Hello [name], it was good to meet you at [event]. You asked about [topic], and here is the answer: [one or two sentences]. Would [day] suit you for a short call?”",
      },
      { type: "h2", text: "Days 4 and 5: Help the second group" },
      {
        type: "p",
        text: "Send something useful, such as a guide, a price range, or an example of similar work. Contact only people who agreed to hear from you, and make it easy for them to stop.",
      },
      { type: "h2", text: "Day 6: Hand over properly" },
      {
        type: "p",
        text: "Give every open lead one owner and one next date. A lead that belongs to “the sales team” belongs to nobody.",
      },
      { type: "h2", text: "Day 7: Review the event" },
      {
        type: "list",
        items: [
          { strong: "Results:", text: "How many real conversations, meetings, and quotations came from it?" },
          { strong: "Cost:", text: "What did each serious lead cost, including travel and staff time?" },
          { strong: "Next time:", text: "What would you repeat, change, or drop?" },
        ],
      },
      {
        type: "p",
        text: "Look at the numbers again after three months. Some of the best leads take that long to become customers.",
      },
    ],
    next: {
      text: "Planning an event? Ask Nova to include the follow-up in the plan from the start.",
      button: BRIEF,
      readNext: "how-to-brief-an-exhibition-stand",
    },
  },
];

export const getArticle = (slug) => articles.find((a) => a.slug === slug);
