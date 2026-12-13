import { SHOP_FROM, OFFICE_BUDGET, PHONE_DISPLAY } from "./seo";

export type SeoPage = {
  slug: string; navLabel: string; h1: string; title: string; description: string;
  keywords: string[]; intro: string[]; image: string; imageAlt: string;
  gallery: { src: string; alt: string }[]; highlights: string[];
  faqs: { q: string; a: string }[]; related: string[]; offer: string;
};

const IMG = "/images/";
const g = (f: string, alt: string) => ({ src: IMG + f, alt });
const call = `Call or WhatsApp ${PHONE_DISPLAY}`;

export const pages: SeoPage[] = [
  {
    slug: "shop-on-rent-in-agra",
    navLabel: "Shop on Rent in Agra",
    h1: "Shop on Rent in Agra — Raja Mandi Main Market",
    title: `Shop on Rent in Agra from ${SHOP_FROM} | Call ${PHONE_DISPLAY}`,
    description: `Shop on rent in Agra from ${SHOP_FROM}/month at Raja Mandi Market. Ground-floor shutter shops, 100–300 sq ft, direct owner, no broker. Call ${PHONE_DISPLAY}.`,
    keywords: ["shop on rent in agra", "shop for rent in agra", "shop for rent agra", "rental shops in agra", "agra shop rent", "shop rent agra"],
    intro: [
      `Looking for a shop on rent in Agra? Trikon Complex at Raja Mandi Main Market offers ground-floor retail shops from ${SHOP_FROM} per month, rented directly by the owner with no brokerage.`,
      "Each shop has a lockable shutter front, tile flooring, LED lighting and its own electricity meter. Sizes range from 100 to 300 sq ft, so you can start small and move up as your business grows.",
      "Raja Mandi is one of Agra's oldest and busiest markets, a short walk from Raja Ki Mandi railway station, so you get steady daily footfall from the first week.",
    ],
    image: "Big_Shop_image.png", imageAlt: "Ground floor shop on rent in Agra at Raja Mandi Market with shutter front",
    gallery: [g("Front_complex_image.jpg", "Front of Trikon Complex shops for rent in Raja Mandi Agra"), g("Middle_shop_image.png", "Medium sized shop for rent in Agra interior"), g("Busy_market_place_image.png", "Busy Raja Mandi market street near shops for rent")],
    highlights: [`Rent from ${SHOP_FROM}/month`, "100–300 sq ft shops", "Shutter front, lockable", "Individual electricity meter", "Ready to move in today", "Direct owner, zero brokerage"],
    faqs: [
      { q: "What is the rent of a shop in Agra at Raja Mandi?", a: `Shops at Trikon Complex start from ${SHOP_FROM} per month. Exact rent depends on size and floor. ${call} for the current rate.` },
      { q: "Is there any brokerage?", a: "No. The owner rents directly, so there is no broker fee or commission." },
      { q: "Which businesses suit these shops?", a: "Clothing, mobile, pharmacy, salon, stationery, grocery, electronics and small cafes all do well here." },
    ],
    related: ["shop-in-raja-mandi-market-agra", "shop-on-rent-under-5000-in-agra", "shop-for-rent-near-me-agra"],
    offer: "Retail shop on rent in Agra",
  },
  {
    slug: "office-on-rent-in-agra",
    navLabel: "Office on Rent in Agra",
    h1: "Office Space on Rent in Agra — Raja Mandi",
    title: `Office on Rent in Agra, Raja Mandi | Call ${PHONE_DISPLAY}`,
    description: `Office space on rent in Agra at Raja Mandi. Furnished first-floor cabins for CA, advocate, coaching and startups. Direct owner, no broker. Call ${PHONE_DISPLAY}.`,
    keywords: ["office on rent in agra", "office for rent in agra", "office space for rent in agra", "office rent agra", "small office space for rent near me", "office space in agra"],
    intro: [
      "Need an office on rent in Agra? Our first-floor offices at Trikon Complex, Raja Mandi are finished and ready: wallpapered walls, false ceiling, premium flooring and sliding balconies with natural light.",
      "Units suit teams of 2 to 8 people: chartered accountants, advocates, doctors, coaching centres, digital agencies, consultants and startups.",
      "You are about 400 m from Raja Ki Mandi railway station and within 2 km of Sanjay Place and MG Road, so clients can reach you easily.",
    ],
    image: "Middle_shop_image1.png", imageAlt: "Furnished first floor office space on rent in Agra Raja Mandi",
    gallery: [g("Small_office_image.png", "Small office for rent in Agra for 2 to 3 person team"), g("before-after/real_05_furnished_unit.jpg", "Furnished office unit on rent in Agra"), g("before-after/concept_04_reception_office.jpg", "Reception office layout idea for Agra office space")],
    highlights: ["Designer interiors done", "Natural light, sliding balcony", "Fits 2–8 person teams", "Shared washroom and staircase", "24x7 access", "Direct owner, no broker"],
    faqs: [
      { q: "What is the rent of an office in Agra?", a: `Budget offices start at about ${OFFICE_BUDGET}/month depending on unit size. ${call} for the current list.` },
      { q: "Can I use it for a coaching centre or CA office?", a: "Yes. The first floor is well suited to coaching, CA, advocate, consultant and startup offices." },
    ],
    related: ["office-space-under-3000-in-agra", "commercial-property-for-rent-in-agra", "shop-on-rent-in-agra"],
    offer: "Office space on rent in Agra",
  },
  {
    slug: "small-godown-on-rent-in-raja-mandi-agra",
    navLabel: "Small Godown in Raja Mandi",
    h1: "Small Godown Space on Rent in Raja Mandi, Agra",
    title: `Small Godown on Rent in Raja Mandi Agra | ${PHONE_DISPLAY}`,
    description: `Small godown space on rent in Raja Mandi, Agra. Dry basement storage with racking and easy loading. Direct owner, no broker. Call ${PHONE_DISPLAY}.`,
    keywords: ["small godown space in raja mandi", "godown for rent in agra", "godown on rent in agra", "godown near me", "godown rent near me", "godam for rent near me", "warehouse for rent in agra"],
    intro: [
      "Need a small godown on rent in Raja Mandi, Agra? Our basement storage is dry, covered and dust-sealed, with shelving and racking already installed.",
      "It works well for wholesalers, e-commerce sellers, distributors and shop owners who need extra stock space close to the market, without paying for a big warehouse.",
      "A wide doorway makes loading and unloading simple, the area is lockable, and you are in the middle of Raja Mandi, so deliveries and pickups are quick.",
    ],
    image: "Small_godown_space.png", imageAlt: "Small godown space on rent in Raja Mandi Agra with racking",
    gallery: [g("Backside_shop_image.png", "Back access to godown and shops in Raja Mandi Agra"), g("Busy_market_place_image.png", "Raja Mandi market location of godown for rent"), g("Front_Image_complex_1.png", "Trikon Complex building with godown for rent in Agra")],
    highlights: ["Dry, covered, dust-sealed", "Racking already in place", "Wide loading access", "Secure, lockable", "Right inside Raja Mandi market", "Direct owner, no broker"],
    faqs: [
      { q: "Is the godown suitable for small stock?", a: "Yes, it is sized for small and medium stock: e-commerce inventory, wholesale cartons and shop backup stock." },
      { q: "Where is the godown located?", a: "In the basement of Trikon Complex, Raja Mandi Main Market, Agra 282002, near Raja Ki Mandi railway station." },
    ],
    related: ["commercial-property-for-rent-in-agra", "shop-in-raja-mandi-market-agra", "shop-on-rent-in-agra"],
    offer: "Small godown space on rent in Raja Mandi Agra",
  },
  {
    slug: "shop-in-raja-mandi-market-agra",
    navLabel: "Shop in Raja Mandi Market",
    h1: "Shop for Rent in Raja Mandi Market, Agra",
    title: `Shop in Raja Mandi Market Agra on Rent | ${PHONE_DISPLAY}`,
    description: `Shop for rent in Raja Mandi Market, Agra. Main-market facing, high footfall, from ${SHOP_FROM}/month. Direct owner, no broker. Call ${PHONE_DISPLAY}.`,
    keywords: ["shop in raja mandi market", "shop for rent in raja mandi agra", "raja ki mandi shop", "rajamandi station shop", "shop for rent in busy market agra", "high footfall shop agra"],
    intro: [
      "Raja Mandi is one of the oldest and most active markets in Agra. Groceries, clothing, sweets, electronics and household goods sell here every day, and shoppers come from across the city.",
      `Trikon Complex puts you on the main market, with shop units from ${SHOP_FROM} per month. Raja Ki Mandi railway station is about a 5-minute walk, and the Taj Mahal tourist circuit is close by.`,
      "Fixed-footfall markets reward retail businesses with steady walk-in customers, so you spend less on advertising.",
    ],
    image: "Busy_market_place_image.png", imageAlt: "Busy Raja Mandi Market Agra where shops are available for rent",
    gallery: [g("Front_complex_image.jpg", "Shops for rent in Raja Mandi Market Agra street view"), g("Chai_and_beverages_shop_image.jpg", "Chai and beverage shop idea in Raja Mandi market"), g("Collage_shop_images.png", "Collage of shops available in Raja Mandi Agra")],
    highlights: ["Main-market facing", "High daily footfall", "5 min from Raja Ki Mandi station", "Near Taj Mahal tourist circuit", "Shutter shops, ready now", "Direct owner, no broker"],
    faqs: [
      { q: "Is Raja Mandi a good market for a shop?", a: "Yes. It is one of Agra's oldest, busiest commercial markets with steady daily footfall." },
      { q: "How far is the railway station?", a: "Raja Ki Mandi station is around 400 metres, roughly a 5-minute walk." },
    ],
    related: ["shop-near-raja-ki-mandi-railway-station", "shop-on-rent-in-agra", "shop-for-rent-near-me-agra"],
    offer: "Shop for rent in Raja Mandi Market Agra",
  },
  {
    slug: "office-space-under-3000-in-agra",
    navLabel: "Office Under ₹3000",
    h1: `Office Space Under ${OFFICE_BUDGET} in Agra`,
    title: `Office Space Under ₹3000 in Agra | Call ${PHONE_DISPLAY}`,
    description: `Budget office space in Agra around ${OFFICE_BUDGET}/month at Raja Mandi. Small cabins for freelancers and startups. Direct owner. Call ${PHONE_DISPLAY}.`,
    keywords: ["office under 3000 in agra", "office space under 3000", "cheap office space agra", "low rent office agra", "small office space for rent near me", "cheap office for rent in agra"],
    intro: [
      `Starting a business on a tight budget? We have compact, budget-friendly office space in Agra around ${OFFICE_BUDGET} per month at Raja Mandi, with no broker fee.`,
      "These small units suit freelancers, tax and legal consultants, tutors, insurance and finance agents, online sellers and early-stage startups.",
      "Availability changes, so call for the cheapest unit available today. Tell us your budget and team size and we will suggest the right fit.",
    ],
    image: "Small_office_image.png", imageAlt: "Small budget office space under 3000 rupees in Agra",
    gallery: [g("before-after/real_02_bare_unit.jpg", "Bare unit available as low rent office space in Agra"), g("before-after/concept_05_creative_office.jpg", "Creative small office idea for Agra startups"), g("Front_Image_complex_1.png", "Trikon Complex Raja Mandi building")],
    highlights: [`Budget around ${OFFICE_BUDGET}/month`, "Small cabins for 1–3 people", "Central Raja Mandi location", "Electricity and water available", "No brokerage", "Flexible lock-in"],
    faqs: [
      { q: "Is there office space under ₹3000 in Agra?", a: `Yes, budget units are available at around ${OFFICE_BUDGET} per month depending on the day's availability. ${call} to confirm.` },
      { q: "Who is this budget office for?", a: "Freelancers, consultants, tutors, agents and early-stage startups needing a professional address." },
    ],
    related: ["office-on-rent-in-agra", "shop-on-rent-under-5000-in-agra", "commercial-property-for-rent-in-agra"],
    offer: "Budget office space in Agra",
  },
  {
    slug: "shop-on-rent-under-5000-in-agra",
    navLabel: "Shop Under ₹5000",
    h1: "Shop on Rent Under ₹5000 in Agra",
    title: `Shop on Rent Under ₹5000 in Agra | Call ${PHONE_DISPLAY}`,
    description: `Shop on rent under ₹5000 in Agra, from ${SHOP_FROM}/month at Raja Mandi Market. Small shutter shops, direct owner, no broker. Call ${PHONE_DISPLAY}.`,
    keywords: ["shop for rent in agra under 5000", "shop for rent near me under 5000", "shop on rent near me under 5000", "cheap shop for rent agra", "small shop for rent near me under 5000", "low rent shop agra"],
    intro: [
      `You can start a shop in Agra for under ₹5,000 a month. Small shutter shops at Raja Mandi start from ${SHOP_FROM} per month.`,
      "Each has a lockable front, tile floor, light fittings and its own electricity meter, so you only need to bring stock and shelving.",
      "Small shops are a good fit for mobile accessories, readymade garments, stationery, gift items, tailoring, repair and photocopy counters.",
    ],
    image: "Middle_shop_image.png", imageAlt: "Small shop on rent under 5000 in Agra Raja Mandi",
    gallery: [g("before-after/concept_01_boutique.jpg", "Boutique shop idea in a small rented shop in Agra"), g("before-after/real_01_existing_garment_shop.jpg", "Existing garment shop at Raja Mandi Agra"), g("Chai_and_beverages_shop_image.jpg", "Low investment chai shop idea in Agra")],
    highlights: [`From ${SHOP_FROM}/month`, "Under ₹5,000 options", "Own electricity meter", "No brokerage", "Move in immediately", "Busy market location"],
    faqs: [
      { q: "Can I get a shop under ₹5000 in Agra?", a: `Yes. Shops start from ${SHOP_FROM} per month. ${call} to hear what is currently available.` },
      { q: "What deposit is needed?", a: "The standard security deposit is 3 to 6 months of rent, discussed directly with the owner." },
    ],
    related: ["shop-for-rent-in-agra-under-10000", "shop-on-rent-in-agra", "shop-for-rent-near-me-agra"],
    offer: "Shop on rent under 5000 in Agra",
  },
  {
    slug: "shop-for-rent-near-me-agra",
    navLabel: "Shop for Rent Near Me",
    h1: "Shop for Rent Near Me in Agra — Raja Mandi",
    title: `Shop for Rent Near Me in Agra | Call ${PHONE_DISPLAY}`,
    description: `Shops for rent near you in central Agra, Raja Mandi Market. Small to big shops from ${SHOP_FROM}, direct owner, no broker. Call ${PHONE_DISPLAY}.`,
    keywords: ["shop for rent near me", "shops on rent near me", "shop on rent near me", "rental shop near me", "rent shop near me", "big shop for rent near me", "shops for rent near me by owner"],
    intro: [
      "If you are searching for a shop for rent near me in Agra, Raja Mandi Main Market is central, well connected and always busy.",
      `Choose from small to big shops, from ${SHOP_FROM} per month, directly from the owner. No broker, no commission.`,
      "Visits are possible 7 days a week between 10 AM and 7 PM, and we can share a video walkthrough on WhatsApp if you are outside Agra.",
    ],
    image: "Collage_shop_images.png", imageAlt: "Shops for rent near me in Agra collage of available units",
    gallery: [g("Big_Shop_image.png", "Big shop for rent near me in Agra"), g("Middle_shop_image.png", "Medium shop for rent near me in Agra"), g("Front_complex_image.jpg", "Complex front, shops on rent in Raja Mandi Agra")],
    highlights: ["Central Agra location", "Small, medium and big shops", "Visits 7 days a week", "Video tour on WhatsApp", "Direct from owner", "Ready to move in"],
    faqs: [
      { q: "Where are these shops in Agra?", a: "Trikon Complex, Raja Mandi Main Market, Agra, Uttar Pradesh 282002, near Raja Ki Mandi railway station." },
      { q: "Can I see the shop before deciding?", a: `Yes. Visits are open 7 days a week, 10 AM to 7 PM. ${call} to book a time.` },
    ],
    related: ["shop-on-rent-in-agra", "shop-near-raja-ki-mandi-railway-station", "shop-on-rent-under-5000-in-agra"],
    offer: "Shop for rent near me in Agra",
  },
  {
    slug: "shop-near-raja-ki-mandi-railway-station",
    navLabel: "Shop Near Railway Station",
    h1: "Shop for Rent Near Raja Ki Mandi Railway Station, Agra",
    title: `Shop Near Raja Ki Mandi Station, Agra | ${PHONE_DISPLAY}`,
    description: `Shop for rent near Raja Ki Mandi railway station, Agra. 5-minute walk, high footfall, from ${SHOP_FROM}/month. Direct owner. Call ${PHONE_DISPLAY}.`,
    keywords: ["railway station shop rent", "shop near raja ki mandi station", "rajamandi station", "shop on rent near raja mandi station", "retail shop near railway station agra"],
    intro: [
      "Station-side markets bring commuters, travellers and local buyers all day. Trikon Complex is about 400 metres, a 5-minute walk, from Raja Ki Mandi railway station.",
      `Retail shops start from ${SHOP_FROM} per month, with shutter fronts, power meters and ready interiors.`,
      "Good for tea and snacks, mobile accessories, medicines, travel goods, readymade garments and convenience stores.",
    ],
    image: "Front_Image_complex_1.png", imageAlt: "Trikon Complex near Raja Ki Mandi railway station Agra shop on rent",
    gallery: [g("Busy_market_place_image.png", "Busy market near Raja Ki Mandi railway station Agra"), g("Chai_and_beverages_shop_image.jpg", "Chai shop idea near railway station Agra"), g("Big_Shop_image.png", "Shop for rent near railway station Agra interior")],
    highlights: ["~400 m from the station", "Commuter and local footfall", "Near MG Road and Sanjay Place", "Shutter shops, ready", "Own electricity meter", "No brokerage"],
    faqs: [
      { q: "How far is the station from the shops?", a: "About 400 metres, a 5-minute walk. Agra Fort station is around 3 km away." },
      { q: "What sells well near the station?", a: "Food and beverages, mobile accessories, medicines, garments and daily-need items." },
    ],
    related: ["shop-in-raja-mandi-market-agra", "shop-for-rent-near-me-agra", "shop-on-rent-in-agra"],
    offer: "Shop for rent near Raja Ki Mandi railway station",
  },
  {
    slug: "commercial-property-for-rent-in-agra",
    navLabel: "Commercial Property in Agra",
    h1: "Commercial Property for Rent in Agra — Shops, Offices, Godown",
    title: `Commercial Property for Rent in Agra | Call ${PHONE_DISPLAY}`,
    description: `Commercial property for rent in Agra: shops, offices and godown at Raja Mandi from ${SHOP_FROM}/month. Direct owner, no broker. Call ${PHONE_DISPLAY}.`,
    keywords: ["commercial property for rent in agra", "commercial space for rent near me", "commercial shop for rent near me", "rent property near me", "space for rent near me", "lease shop near me"],
    intro: [
      "Trikon Complex is a three-storey commercial building in Raja Mandi Main Market with ground-floor shops, first-floor offices and a basement godown, 12+ units in all.",
      "Everything is rented directly by the owner, so there is no brokerage and terms are quick to settle. Units are ready to move in.",
      "Whether you need a retail counter, a quiet office or stock space, you can find all three in one address.",
    ],
    image: "Front_Image_complex_1.png", imageAlt: "Trikon Commercial Complex Raja Mandi Agra commercial property for rent",
    gallery: [g("Big_Shop_image.png", "Shop in commercial property for rent in Agra"), g("Middle_shop_image1.png", "Office in commercial property for rent in Agra"), g("Small_godown_space.png", "Godown in commercial property for rent in Agra")],
    highlights: ["Shops, offices and godown", "12+ units, 3 floors", "Ready to move in", "24x7 access, two-wheeler parking", "Near railway station", "Direct owner"],
    faqs: [
      { q: "What commercial property is available in Agra?", a: "Ground-floor shops, first-floor offices and a basement godown at Trikon Complex, Raja Mandi." },
      { q: "How do I enquire?", a: `${call}, or email rent@trikoncomplex.com.` },
    ],
    related: ["shop-on-rent-in-agra", "office-on-rent-in-agra", "small-godown-on-rent-in-raja-mandi-agra"],
    offer: "Commercial property for rent in Agra",
  },
  {
    slug: "shop-for-rent-in-agra-under-10000",
    navLabel: "Shop Under ₹10,000",
    h1: "Shop for Rent in Agra Under ₹10,000",
    title: `Shop for Rent in Agra Under ₹10,000 | Call ${PHONE_DISPLAY}`,
    description: `Shop for rent in Agra under ₹10,000/month at Raja Mandi Market. Bigger shutter shops, direct owner, no broker. Call ${PHONE_DISPLAY}.`,
    keywords: ["shop for rent in agra under 10000", "shop on rent near me under 10000", "500 sq ft shop for rent", "300 square feet shop", "retail shop for rent agra"],
    intro: [
      `With a budget of up to ₹10,000 a month you have a wider choice of shops in Agra, including larger units of up to around 300 sq ft at Raja Mandi, with rents starting from ${SHOP_FROM}.`,
      "More floor space means room for display racks, trial areas, a counter and storage, ideal for garments, footwear, electronics and general stores.",
      "Tell us your budget and business type and we will suggest a matching unit.",
    ],
    image: "Big_Shop_image.png", imageAlt: "Big shop for rent in Agra under 10000 at Raja Mandi",
    gallery: [g("before-after/real_04_balcony_unit.jpg", "Shop unit with balcony for rent in Agra"), g("before-after/real_03_bare_unit.jpg", "Bare shop unit for rent in Agra to customise"), g("Collage_shop_images.png", "Range of shops for rent in Agra")],
    highlights: ["Up to ~300 sq ft units", "Under ₹10,000 options", "Customise to your brand", "Main market location", "No brokerage", "Move in quickly"],
    faqs: [
      { q: "Can I customise the shop?", a: "Yes. Units can be fitted out for your trade, and the site has a shop customiser to preview ideas." },
      { q: "What size shops are there?", a: "From 100 up to roughly 300 sq ft. Call for current availability." },
    ],
    related: ["shop-on-rent-under-5000-in-agra", "shop-on-rent-in-agra", "commercial-property-for-rent-in-agra"],
    offer: "Shop for rent in Agra under 10000",
  },
];

export const getPage = (slug: string) => pages.find((p) => p.slug === slug);
