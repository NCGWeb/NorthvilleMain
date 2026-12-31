/**
 * Draft wording for the fundraising page preview. Once approved, this moves into CMS blocks so it can be edited in the admin.
 * Anything in [square brackets] is a placeholder waiting for a real Northville fact.
 */
export const PHONE = "Number coming soon";

export const NAV = [
  { label: "Home", href: "/fundraising" },
  { label: "Investor Meetings", href: "/fundraising/investor-meetings" },
  { label: "About Us", href: "/fundraising/about-us" },
  { label: "FAQs", href: "/fundraising#faqs" },
  { label: "Contact Us", href: "/fundraising/contact-us" },
];

export const HERO = {
  heading: "Get direct one-to-one meetings with investors",
  intro: "Raise Equity, Debt & Grant Funding!",
  cta: "Get a Callback",
  media: "Meeting picture coming soon",
  caption: "[Investor name]",
};

export const STATS = [
  { value: "904", label: "Active investors" },
  { value: "₹30 Cr", label: "Value of term sheets signed" },
  { value: "56", label: "Pitch decks and business plans prepared or reviewed" },
  { value: "108", label: "Startups assisted for fundraising" },
  { value: "6", label: "Debt partners" },
  { value: "11", label: "MOUs signed" },
];

export type Logo = { name: string; src: string; width: number; height: number };

export const LOGO_ROWS: { heading: string; label: string; count: number; logos?: Logo[] }[] = [
  { heading: "Startup Portfolio", label: "Startup logo", count: 15 },
  { heading: "Equity Partners", label: "Partner logo", count: 20 },
  { heading: "Debt Partners", label: "Lender logo", count: 5, logos: [
      { name: "Partner logo", src: "/seed/fundraising/partner-mark.webp", width: 160, height: 160 },
      { name: "HDFC Bank", src: "/seed/fundraising/hdfc-bank.webp", width: 320, height: 77 },
      { name: "ICICI Bank", src: "/seed/fundraising/icici-bank.webp", width: 320, height: 77 },
      { name: "Recur", src: "/seed/fundraising/recur.webp", width: 320, height: 134 },
      { name: "Standard Chartered", src: "/seed/fundraising/standard-chartered.webp", width: 320, height: 145 },
    ] },
];

export const SERVICES = [
  { name: "Equity Funding", text: "We help you prepare your round, shortlist investors who fit your stage and sector, and manage the conversations through to term sheet." },
  { name: "Grant Funding", text: "We identify government and institutional grant schemes you are eligible for and help you put together a complete application." },
  { name: "Debt Funding", text: "We assess how much debt your business can carry, approach suitable banks and lenders, and help you compare the offers." },
  { name: "Pitch Deck", text: "A clear investor presentation covering the problem, market, traction, business model and the use of funds." },
  { name: "Business Plan", text: "A structured plan with financial projections and stated assumptions that investors and lenders can test." },
  { name: "Incubation Support", text: "Help with choosing incubator programmes, preparing applications and making good use of the support on offer." },
  { name: "Acceleration Support", text: "Preparation for accelerator programmes, from the application through to interviews and demo day." },
  { name: "Angel Funding", text: "Introductions to angel investors suited to early stage companies, with regular updates on where each conversation stands." },
];

export const TESTIMONIALS = [1, 2, 3];

export const MEETINGS = {
  heading: "Investor meetings",
  intro: "Meetings we arrange between founders and investors, in India and abroad, will be shown here.",
  logos: 20,
};

export const ABOUT = {
  heading: "About us",
  text: [
    "Northville Consulting Group is an integrated strategy, finance and transaction advisory firm working across India, the US, the UK and the UAE.",
    "We help founders get ready to raise money and support them through the process: the story, the numbers, the documents and the investor conversations.",
  ],
};

export const CONTACT = { heading: "Contact us", intro: "Leave your details and our team will contact you." };

export const FAQS = [
  { q: "Who is this service for?", a: "Founders and growing businesses preparing to raise equity, debt or grant funding." },
  { q: "Do you guarantee funding?", a: "No. Investors and lenders make their own decisions. Our work is to prepare you well and put you in front of suitable ones." },
  { q: "What should I have ready for the first call?", a: "A short description of your business, your current revenue or traction, how much you want to raise and what you will use it for." },
  { q: "What does it cost?", a: "Fees depend on the service and the size of the raise. We explain them in writing before any work starts." },
  { q: "How long does a raise take?", a: "It varies with your stage, sector and the type of funding. We give you an estimate after reviewing your business." },
];

export const POPUP = {
  heading: "Get A Call Back!",
  intro: "Fill out this form with your details and our team will call you to discuss your plans.",
  success: "Thank you. Our team will contact you.",
};
