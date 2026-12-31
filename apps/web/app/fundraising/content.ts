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
  { name: "Equity Funding", text: "Raise from investors who back businesses like yours. We shortlist from a network of 900+ investors, make the introductions and set up the meetings. We then support you through due diligence, valuation and the term sheet." },
  { name: "Grant Funding", text: "Get funding without giving up equity. We find the government and private schemes that suit your business and check that you are eligible. Our team then prepares and files the application from start to finish." },
  { name: "Debt Funding", text: "Borrow for growth and keep your ownership. We help you choose between bank loans, overdrafts, venture debt and revenue-based finance. We prepare your papers and work with the lender alongside you." },
  { name: "Pitch Deck", text: "Tell your story in a way investors can follow. We build your deck from the numbers up, covering the problem, market, traction, financials and the ask. Already have a deck? We review it and send you clear feedback." },
  { name: "Business Plan", text: "Put your plan and your numbers in one place. We prepare your business plan, financial model and valuation, ready for investors and lenders to check. You also get a plan your own team can run on." },
  { name: "Startup Registrations & Certificates", text: "Get your startup officially recognised from the start. We help you get early certificates such as DPIIT Startup India recognition, MSME (Udyam) registration, GST registration and others your sector needs. We prepare the papers, file the applications and follow up until they are done." },
  { name: "Angel Funding", text: "Raise your first cheque from people who invest early. We connect you with angel investors, angel networks and family offices that back young companies. Founders from day zero to pre-seed can also start on Founderstreet, our platform for early-stage startups." },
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
