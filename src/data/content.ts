/** All homepage copy and data. Swap this module for a CMS/API without touching UI. */

export const developers = [
  { name: "Palm Olympia", logo: "palm", width: 122, height: 60 },
  { name: "M3M", logo: "m3m", width: 96, height: 54 },
  { name: "Lodha", logo: "lodha", width: 130, height: 34 },
  { name: "DLF", logo: "dlf", width: 116, height: 45 },
  { name: "Sobha Realty", logo: "sobha", width: 128, height: 46 },
  { name: "Omaxe", logo: "omaxe", width: 142, height: 43 },
  { name: "Emaar India", logo: "emaar", width: 96, height: 38 },
] as const;

export type Project = {
  id: number;
  name: string;
  builder: string;
  location: string;
  price: string;
  config: string;
  possession: string;
  score: number;
  tag: "Luxury" | "New Launch" | "Premium" | "High ROI";
  status: "ready" | "under-construction";
  type: "residential" | "commercial";
};

export const projects: Project[] = [
  { id: 1, name: "Samsara Vilasa 2.0", builder: "Adani", location: "Sector 63, Gurgaon", price: "₹ 4.97 Cr*", config: "3,4 BHK", possession: "Dec 2027", score: 9.2, tag: "Luxury", status: "under-construction", type: "residential" },
  { id: 2, name: "Ace The Nest Noida", builder: "ACE", location: "Sector 22A, Greater Noida", price: "₹ 55 Lakhs*", config: "1 BHK residences", possession: "Dec 2026", score: 9.5, tag: "New Launch", status: "under-construction", type: "residential" },
  { id: 3, name: "M3M Capital Gurgaon", builder: "M3M", location: "Sector 113, Gurugram", price: "₹ 2.93 Cr*", config: "2,4 BHK residences", possession: "Dec 2026", score: 9.8, tag: "Premium", status: "under-construction", type: "residential" },
  { id: 4, name: "Emaar Urban Oasis", builder: "M3M", location: "Sector 71, Gurgaon", price: "₹ 4 Cr*", config: "3,4 BHK residences", possession: "Dec 2027", score: 9.5, tag: "High ROI", status: "under-construction", type: "residential" },
];

export const markets = [
  { city: "Gurgaon", price: "16,500" },
  { city: "Noida", price: "6,250" },
  { city: "Pune", price: "9,200" },
  { city: "Mumbai", price: "27,000" },
  { city: "Bangalore", price: "11,000" },
];

export type Article = {
  image: string;
  badge: string;
  title: string;
  text: string;
  source: string;
  sourceLogo?: string;
};

export const insights: Article[] = [
  { image: "news-1", badge: "Market Insights", title: "Regional Plan 2041: A New Era for NCR", text: "Featured by United News of India...", source: "UNI", sourceLogo: "source-1" },
  { image: "news-2", badge: "Market Insights", title: "What Really Determines Real Estate Returns Today", text: "Why infrastructure-led growth is becoming the biggest driver of long-term real estate wealth creation.", source: "Outlook", sourceLogo: "source-2" },
  { image: "news-3", badge: "Market Insights", title: "Jewar Airport Inaugurated | Property Prices Along Yamuna Expressway Surge Up To 500%", text: "Analyzing how the Jewar Airport corridor has transformed Yamuna Expressway into one of NCR's fastest-growing investment", source: "News18", sourceLogo: "source-3" },
  { image: "news-4", badge: "Market Insights", title: "North Chennai's New Momentum", text: "Exploring the transformation of North Chennai from an industrial hub to an emerging residential destination.", source: "Times Property", sourceLogo: "source-4" },
];

export const awards: Article[] = [
  { image: "award-1", badge: "Award", title: "Excellent Iconic Real Estate Consultancy", text: "Awarded at ET Now Business Conclave & Awards", source: "Economic Times" },
  { image: "award-2", badge: "Award", title: "Excellence in Real Estate Consultancy (2025)", text: "Awarded in ET Leadership Excellence Awards (North)", source: "Media Coverage" },
  { image: "award-3", badge: "Award", title: "Emerging Proptech Brand of the Year", text: "Awarded at ET Young Industry Leaders Awards 2025", source: "Economic Times" },
  { image: "award-4", badge: "Media Coverage", title: "Excellence in Real Estate Advisory Services (2024)", text: "Awarded in Times Realty & Infrastructure Conclave", source: "Times Realty" },
];

export const reasons = [
  { icon: "verified", title: "Verified Network", text: "We only partner with trusted, Grade A developers, so you can choose from reliable residential and commercial projects." },
  { icon: "advisory", title: "Strategic Advisory", text: "We give personalized guidance for your goals so that you can identify opportunities that align with your investment plans." },
  { icon: "research", title: "Research-Led Insights", text: "Our recommendations are backed by market research, data analysis, and local expertise to support smarter investment guidance" },
  { icon: "assist", title: "End-to-End Assistance", text: "From property selection to post-sales support, we stay with you throughout your investment journey." },
];

export const contact = {
  phone: "+91 98800 83870",
  phoneHref: "tel:+919880083870",
  email: "info@investoxpert.com",
  hours: "Mon - Fri: 9:30 AM - 6:30 PM",
};

export const offices = [
  { id: "noida", city: "Noida HQ", label: "Head Office", address: "3rd Floor, Riana Aurelia, Plot 93-94, Sector 136, Noida, Uttar Pradesh 201305" },
  { id: "gurgaon", city: "Gurgaon", label: "Experience Centre", address: "912-915, 9th Floor, JMD Megapolis, Sohna Road, Sector 48, Gurugram, Haryana 122018" },
  { id: "dubai", city: "Dubai", label: "Experience Centre", address: "2107, Conrad Business Towers, Next to World Trade Center Metro Station, Sheikh Zayed Road, Dubai, UAE" },
  { id: "mumbai", city: "Mumbai (Thane West)", label: "Experience Centre", address: "B-804, 8th Floor, B-Wing, Lodha Supremus, Kolshet Road, Thane (West), Mumbai, Maharashtra 400607" },
  { id: "pune", city: "Pune", label: "Head Office", address: "Floor 8, Office 810 & 811, Nyati Emporious, Baner, Pune, Maharashtra 411045" },
  { id: "bangalore", city: "Bangalore", label: "Head Office", address: "307, Joy Life, 1st & 2nd Floor, 3rd Block, HRBR Layout, Bengaluru, Karnataka 560043" },
  { id: "hyderabad", city: "Hyderabad", label: "Head Office", address: "Manjeera Trinity Corporate, #206, JNTU-HITECH City Road, KPHB 3rd Phase, Kukatpally, Telangana 500072" },
  { id: "kolkata", city: "Kolkata", label: "Head Office", address: "Mani Casadona, Unit No. 5WS2E, 5th Floor, Plot No. IIF/04, Action Area II-F, Newtown, Kolkata, West Bengal 700156" },
];

export const stories = [
  { image: "story-1", name: "Rahul & Nisha Malhotra", role: "Homebuyers, Noida", city: "Noida", quote: "Buying a home seemed difficult at first, but the InvestoXpert team made everything easy to understand. They guided us at every step and helped us make the right decision without any pressure." },
  { image: "story-2", name: "Vikram Mehta", role: "InvestoXpert client, Mumbai", city: "Mumbai" },
  { image: "story-3", name: "Rahul Sharma", role: "InvestoXpert client, Gurugram", city: "Gurugram" },
  { image: "story-4", name: "Rajeev Mehta", role: "InvestoXpert client, Pune", city: "Pune" },
];

export const events = [
  { image: "event-1", name: "MAPPIC 2025", city: "Delhi", attendees: "150+", width: 412 },
  { image: "event-2", name: "INVESTOXPERT PROPERTY EXPO", city: "Noida", attendees: "350+", width: 219 },
  { image: "event-3", name: "MAHA PROPERTY DAY 2024", city: "Noida", attendees: "500+", width: 219 },
  { image: "event-4", name: "MAHA PROPERTY DAY", city: "Noida", attendees: "500+", width: 220 },
];

export const steps = [
  { title: "Select Property", subtitle: "Find Your Perfect Match", text: "Browse verified properties and choose the one that fits your needs and budget." },
  { title: "Meet Our Expert", subtitle: "Guidance Every Step Of The Way", text: "Get expert advice to help you make the right decision with confidence." },
  { title: "Visit Property", subtitle: "See It For Yourself", text: "Schedule a visit and experience the property firsthand before making your choice." },
  { title: "Loan Assistance", subtitle: "Easy Financing Options", text: "We help you find the right home loan with guidance throughout the process." },
  { title: "Book Your Home", subtitle: "Make It Yours", text: "Complete the paperwork with our support and book your new home." },
  { title: "Customer Support", subtitle: "We’re Here for You", text: "Even after your purchase, we're here to help with any questions or assistance you need." },
];

export const values = [
  { icon: "integrity", title: "Integrity", text: "We believe every relationship begins with trust. That's why transparency guides every recommendation we make." },
  { icon: "accountability", title: "Accountability", text: "We take responsibility for outcomes, approaching every challenge with initiative, and a solutions-first mindset." },
  { icon: "commitment", title: "Client Commitment", text: "Our clients always come first. We listen carefully, understand their needs, and act with their best interests in mind." },
  { icon: "excellence", title: "Excellence", text: "We continuously raise our standards and strive for exceptional execution in everything we do." },
];

/** The design has no answer copy, so these are explicit placeholders. */
export const faqs = [
  "How does InvestoXpert help me choose the right property?",
  "Do you charge any fees for consultation?",
  "Can I get expert guidance for NRI investments?",
  "How do I schedule a site visit or consultation?",
  "What documents are required to book a property?",
];
