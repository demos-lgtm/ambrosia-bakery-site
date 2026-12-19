// Single source for business facts (from Knowledge Base v2, Jul 13 2026) and routes.
export const SITE = {
  // TEMP: domain not purchased yet. Revert to "https://patisserieambrosia.com" once it's live and pointed at Netlify.
  url: "https://cool-salamander-503d9b.netlify.app",
  name: "Pâtisserie Ambrosia",
  altName: "Ambrosia Bakery",
  street: "4657, boul. Samson",
  streetEn: "4657 Samson Blvd.",
  city: "Laval",
  region: "QC",
  regionLong: "Québec",
  postal: "H7W 2H2",
  phone: "450 686-2950",
  phoneIntl: "+14506862950",
  // Privacy contact only (Law 25 requests). Shown on the privacy policy, nowhere else.
  email: "info@patisserieambrosia.com",
  instagram: "https://www.instagram.com/ambrosiabakeryinc/",
  instagramHandle: "@ambrosiabakeryinc",
  maps: "https://www.google.com/maps?cid=763768971757780094",
  reviewsUrl: "https://www.google.com/maps?cid=763768971757780094",
  rating: "4,5",
  ratingEn: "4.5",
  reviewCount: 1714,
  founded: 1995,
  ghlWidgetId: "6a4424206112ba37bb92aa0a",
  hours: {
    fr: [["Lundi à samedi", "8 h – 20 h"], ["Dimanche", "8 h – 19 h"]],
    en: [["Monday to Saturday", "8 a.m. – 8 p.m."], ["Sunday", "8 a.m. – 7 p.m."]],
  },
};

export type Lang = "fr" | "en";

// The two shops, equal on the site: same cake services, catalogue in both. Laval (Chomedey) since 1995, Dollard-des-Ormeaux since 2026.
// Don't mention where cakes are made: customers see two shops offering the same thing.
// Everything location-related (footer, "find us" blocks, the DDO page, schema) reads from here.
// DDO: same hours as Laval. Phone not confirmed yet: fill phone/phoneIntl and every page updates;
// until then the site hides it and uses the Laval number.
export type ShopKey = "laval" | "ddo";
export type Shop = {
  key: ShopKey; route: string; name: string; label: Record<Lang, string>; area: Record<Lang, string>;
  street: string; streetEn: string; city: string; postal: string;
  phone: string; phoneIntl: string; maps: string;
  hours: Record<Lang, [string, string][]> | null;
  notes: Record<Lang, string[]>; opened: number;
  geo?: { latitude: number; longitude: number };
  hoursSpec?: { days: string[]; opens: string; closes: string }[];
  areaServed: string[];
  cakePickup: boolean; // custom/celebration cake orders can be picked up here
};
export const SHOPS: Record<ShopKey, Shop> = {
  laval: {
    key: "laval", route: "laval", name: "Pâtisserie Ambrosia – Laval",
    label: { fr: "Laval (Chomedey)", en: "Laval (Chomedey)" }, area: { fr: "Chomedey, Laval", en: "Chomedey, Laval" },
    street: SITE.street, streetEn: SITE.streetEn, city: SITE.city, postal: SITE.postal,
    phone: SITE.phone, phoneIntl: SITE.phoneIntl, maps: SITE.maps, hours: SITE.hours,
    notes: { fr: ["Coin boul. Samson et 100e Avenue", "Place 100, stationnement gratuit"], en: ["Corner of Samson Blvd. and 100th Avenue", "Place 100, free parking"] },
    opened: 1995, geo: { latitude: 45.5292585, longitude: -73.7587268 },
    hoursSpec: [{ days: ["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"], opens: "08:00", closes: "20:00" }, { days: ["Sunday"], opens: "08:00", closes: "19:00" }],
    areaServed: ["Laval", "Montréal"], cakePickup: true,
  },
  ddo: {
    key: "ddo", route: "ddo", name: "Pâtisserie Ambrosia – Dollard-des-Ormeaux",
    label: { fr: "Dollard-des-Ormeaux", en: "Dollard-des-Ormeaux" }, area: { fr: "Dollard-des-Ormeaux, Ouest-de-l'Île", en: "Dollard-des-Ormeaux, West Island" },
    street: "3706, boul. Saint-Jean", streetEn: "3706 Saint-Jean Blvd.", city: "Dollard-des-Ormeaux", postal: "H9G 1X1",
    phone: "", phoneIntl: "", // TODO owner: DDO phone, e.g. "514 000-0000" / "+15140000000"
    maps: "https://www.google.com/maps/search/?api=1&query=Ambrosia+Bakery+3706+Boul.+Saint-Jean+Dollard-des-Ormeaux+QC+H9G+1X1",
    hours: SITE.hours, // same hours as Laval
    notes: { fr: ["Boul. Saint-Jean, Ouest-de-l'Île"], en: ["Saint-Jean Blvd., West Island"] },
    opened: 2026,
    hoursSpec: [{ days: ["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"], opens: "08:00", closes: "20:00" }, { days: ["Sunday"], opens: "08:00", closes: "19:00" }],
    areaServed: ["Dollard-des-Ormeaux", "Pierrefonds-Roxboro", "Kirkland", "Pointe-Claire", "Dorval"],
    cakePickup: true, // both shops offer the same cake services (catalogue, custom and wedding cake pickup)
  },
};
export const SHOP_LIST = [SHOPS.laval, SHOPS.ddo];
// Cities the cake services cover (schema areaServed on service pages).
export const AREAS = ["Laval", "Dollard-des-Ormeaux", "Montréal", "Ouest-de-l'Île de Montréal"].map((name) => ({ "@type": "City", name }));
export const shopStreet = (s: Shop, lang: Lang) => (lang === "fr" ? s.street : s.streetEn);
// "Laval" or "Laval ou Dollard-des-Ormeaux", depending on where cake orders can be picked up.
export const pickupPlaces = (lang: Lang) => SHOP_LIST.filter((s) => s.cakePickup).map((s) => s.label[lang]).join(lang === "fr" ? " ou à " : " or ");

// Route pairs. Pages not built yet still get their final URL so links never change.
export const ROUTES: Record<string, { fr: string; en: string }> = {
  home: { fr: "/", en: "/en/" },
  wedding: { fr: "/gateaux-de-mariage/", en: "/en/wedding-cakes/" },
  order: { fr: "/commander-un-gateau/", en: "/en/order-a-cake/" },
  instore: { fr: "/en-boutique/", en: "/en/in-store/" },
  custom: { fr: "/gateaux-personnalises/", en: "/en/custom-cakes/" },
  birthday: { fr: "/gateaux-anniversaire/", en: "/en/birthday-cakes/" },
  kids: { fr: "/gateaux-anniversaire-enfant/", en: "/en/kids-birthday-cakes/" },
  baptism: { fr: "/gateaux-bapteme-communion/", en: "/en/baptism-communion-cakes/" },
  babyshower: { fr: "/gateaux-baby-shower/", en: "/en/baby-shower-cakes/" },
  graduation: { fr: "/gateaux-finissants/", en: "/en/graduation-cakes/" },
  engagement: { fr: "/gateaux-fiancailles-anniversaire-mariage/", en: "/en/engagement-anniversary-cakes/" },
  catalogue: { fr: "/gateaux-catalogue/", en: "/en/ready-made-cakes/" },
  sweet: { fr: "/table-sucree-mariage/", en: "/en/sweet-tables/" },
  cheesecake: { fr: "/gateau-au-fromage/", en: "/en/cheesecake/" },
  delivery: { fr: "/livraison-laval-montreal/", en: "/en/cake-delivery-laval-montreal/" },
  menu: { fr: "/menu/", en: "/en/menu/" },
  pastries: { fr: "/patisseries-grecques/", en: "/en/greek-pastries/" },
  gallery: { fr: "/galerie/", en: "/en/gallery/" },
  reviews: { fr: "/avis/", en: "/en/reviews/" },
  story: { fr: "/notre-histoire/", en: "/en/our-story/" },
  visit: { fr: "/visite/", en: "/en/visit/" },
  faq: { fr: "/faq/", en: "/en/faq/" },
  privacy: { fr: "/confidentialite/", en: "/en/privacy/" },
  laval: { fr: "/patisserie-laval/", en: "/en/bakery-laval/" },
  ddo: { fr: "/patisserie-dollard-des-ormeaux/", en: "/en/bakery-dollard-des-ormeaux/" },
};

// The order page (chat-based requests). Every "order" and "wedding" button links here with the cake type,
// so customers read how it works before the chat opens. The store QR codes point here too.
export type OrderType = "mariage" | "celebration";
export const orderUrl = (lang: Lang, type: OrderType) => `${ROUTES.order[lang]}?type=${type}`;

export const FLAVOURS = [
  "Amigdalou", "Birthday Cake", "Biscoff", "Black Forest", "Carrot Cake", "Double Chocolate", "Fruit Cake",
  "Half & Half with Chocolate Chips", "Lemon Blueberry", "Lemon Poppy Raspberry", "Moka / Praline", "Nougatina", "Oreo",
  "Pistachio", "Praline Double Chocolate with Nuts", "Red Velvet", "Serano", "Serano Special", "Serano Special No Nuts",
  "Serano Special with Custard", "Serano Special with Chocolate & Vanilla Custard", "Sokolatina", "Strawberry Shortcake",
  "Tiramisu", "Vanilla", "Vanilla with Mixed Berries",
];

export const T = {
  fr: {
    nav: [["wedding", "Mariage"], ["custom", "Célébrations"], ["pastries", "Pâtisseries"], ["gallery", "Galerie"], ["reviews", "Avis"], ["visit", "Visite"]],
    order: "Gâteau de célébration", orderLong: "Commander mon gâteau", wed: "Gâteau de mariage", wedLong: "Commander mon gâteau de mariage", call: "Appeler", directions: "Itinéraire", menu: "Menu", close: "Fermer",
    home: "Accueil", skip: "Aller au contenu",
    reviewsLine: (n: string) => `${n} avis Google`,
    chatTitle: "Commande de gâteau", chatSub: "Assistant Ambrosia · clavardage ou texto",
    chatHello: "Bonjour! Qu'est-ce qu'on fête?",
    chatFallback: "Le clavardage n'a pas pu s'ouvrir ici. Appelez-nous au 450 686-2950, on prend votre commande au téléphone.",
    chatPrep: "Ayez votre idée en tête : une photo d'ici, de Pinterest ou d'Instagram, ou simplement un thème. Délai minimum : 7 jours.",
    likeThis: "M'en inspirer pour mon gâteau", ref: "Réf.", mention: "Mentionnez cette référence à notre assistant",
    prev: "Photo précédente", next: "Photo suivante", all: "Tous", photos: "photos", seeAll: "Voir toute la galerie",
    footerCakes: "Gâteaux", footerVisit: "Nous trouver", footerFollow: "Suivez-nous", rights: "Tous droits réservés.",
    privacy: "Confidentialité", langName: "Français",
  },
  en: {
    nav: [["wedding", "Weddings"], ["custom", "Celebrations"], ["pastries", "Pastries"], ["gallery", "Gallery"], ["reviews", "Reviews"], ["visit", "Visit"]],
    order: "Celebration cake", orderLong: "Order my cake", wed: "Wedding cake", wedLong: "Order my wedding cake", call: "Call", directions: "Directions", menu: "Menu", close: "Close",
    home: "Home", skip: "Skip to content",
    reviewsLine: (n: string) => `${n} Google reviews`,
    chatTitle: "Cake order", chatSub: "Ambrosia assistant · chat or text",
    chatHello: "Hi! What are we celebrating?",
    chatFallback: "The chat couldn't open here. Call us at 450 686-2950 and we'll take your order by phone.",
    chatPrep: "Have your idea in mind: a photo from here, Pinterest or Instagram, or just a theme. Minimum notice: 7 days.",
    likeThis: "Use this as inspiration", ref: "Ref.", mention: "Mention this reference to our assistant",
    prev: "Previous photo", next: "Next photo", all: "All", photos: "photos", seeAll: "See the full gallery",
    footerCakes: "Cakes", footerVisit: "Find us", footerFollow: "Follow us", rights: "All rights reserved.",
    privacy: "Privacy", langName: "English",
  },
};

// Hero photos chosen for each section (owner-facing: change here).
export const COVERS = { wedding: "mariage/023", custom: "thematiques/205" } as const;

// Every page in the site, for menus, footer and the sitemap check. Label per language.
export const PAGES: Record<string, { fr: string; en: string }> = {
  home: { fr: "Accueil", en: "Home" },
  wedding: { fr: "Gâteaux de mariage", en: "Wedding cakes" },
  order: { fr: "Commander sur mesure", en: "Order a custom cake" },
  instore: { fr: "En boutique", en: "In store" },
  sweet: { fr: "Tables sucrées", en: "Sweet tables" },
  custom: { fr: "Gâteaux de célébration", en: "Celebration cakes" },
  birthday: { fr: "Anniversaire adulte", en: "Adult birthday" },
  kids: { fr: "Anniversaire enfant", en: "Kids' birthday" },
  baptism: { fr: "Baptême et communion", en: "Baptism & communion" },
  babyshower: { fr: "Baby shower", en: "Baby shower" },
  graduation: { fr: "Finissants", en: "Graduation" },
  engagement: { fr: "Fiançailles", en: "Engagement" },
  catalogue: { fr: "Catalogue en boutique", en: "In-store catalogue" },
  pastries: { fr: "Pâtisseries grecques", en: "Greek pastries" },
  cheesecake: { fr: "Gâteau au fromage", en: "Cheesecake" },
  menu: { fr: "Menu", en: "Menu" },
  gallery: { fr: "Galerie", en: "Gallery" },
  reviews: { fr: "Avis", en: "Reviews" },
  story: { fr: "Notre histoire", en: "Our story" },
  delivery: { fr: "Livraison", en: "Delivery" },
  visit: { fr: "Nos boutiques et heures", en: "Our shops & hours" },
  laval: { fr: "Boutique Laval", en: "Laval shop" },
  ddo: { fr: "Boutique Dollard-des-Ormeaux", en: "Dollard-des-Ormeaux shop" },
  faq: { fr: "Questions fréquentes", en: "FAQ" },
  privacy: { fr: "Confidentialité", en: "Privacy" },
};
export const LOCAL = {
  corner: { fr: "Coin boul. Samson et 100e Avenue, Chomedey", en: "Corner of Samson Blvd. and 100th Avenue, Chomedey" },
  parking: { fr: "Dans Place 100, stationnement gratuit sur place", en: "In Place 100, free parking on site" },
  shops: { fr: "Deux boutiques : Laval (Chomedey) et Dollard-des-Ormeaux.", en: "Two shops: Laval (Chomedey) and Dollard-des-Ormeaux." },
  delivery: { fr: "Livraison à Laval, à Montréal et dans les environs; les frais dépendent de la distance.", en: "Delivery across Laval, Montréal and nearby; fees depend on distance." },
  pay: { fr: "Comptant ou débit en boutique.", en: "Cash or debit in store." },
  langs: { fr: "On vous répond en français, en anglais et en grec.", en: "We answer in French, English and Greek." },
};
