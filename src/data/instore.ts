// "En boutique" page content. Everything here is sold every day, no ordering, in both shops.
// Each item shows, in order of preference: `file` (a photo in src/assets/instore/), `photo` (an existing site photo key),
// or a placeholder tile. Set SHOW_PLACEHOLDERS to false to hide every item that has no photo yet (e.g. if you launch
// before the photoshoot). Names are editable; items marked "TODO owner" are best guesses to confirm.
export const SHOW_PLACEHOLDERS = true;

export type Item = { fr: string; en: string; photo?: string; file?: string };
export type Section = { id: string; label: { fr: string; en: string }; title: [string, string, string, string]; sub: { fr: string; en: string }; tone: "cream" | "blush" | "dark" | "paper"; items: Item[] };

export const HERO = { photo: "fruits-fromage/004", file: "" as string }; // TODO photographer: the counter / display case

export const SECTIONS: Section[] = [
  {
    id: "grecques", tone: "cream",
    label: { fr: "Chaque jour au comptoir", en: "Every day at the counter" },
    title: ["Pâtisseries", "grecques", "Greek", "pastries"],
    sub: { fr: "Les recettes de la famille, faites chaque jour depuis 1995.", en: "Family recipes, made every day since 1995." },
    items: [
      { fr: "Baklava aux noix", en: "Walnut baklava", photo: "patisseries-grecques/016" },
      { fr: "Galaktoboureko", en: "Galaktoboureko", photo: "patisseries-grecques/015" },
      { fr: "Kataïfi", en: "Kataifi", photo: "patisseries-grecques/011" },
      { fr: "Nids de baklava à la pistache", en: "Pistachio baklava nests", photo: "patisseries-grecques/005" },
      { fr: "Baklava en spirale", en: "Spiral baklava", photo: "patisseries-grecques/013" },
      { fr: "Tarte au filo", en: "Phyllo pie", photo: "patisseries-grecques/012" },
      { fr: "Rouleaux de filo", en: "Phyllo rolls", photo: "patisseries-grecques/020" },
      { fr: "Bougatsa", en: "Bougatsa" }, // TODO photographer
    ],
  },
  {
    id: "europeennes", tone: "blush",
    label: { fr: "Au comptoir", en: "At the counter" },
    title: ["Pâtisseries", "européennes", "European", "pastries"],
    sub: { fr: "Cannolis, macarons, mini tartelettes et les classiques du matin.", en: "Cannoli, macarons, mini tarts and the morning classics." },
    items: [
      { fr: "Cornets et cannolis", en: "Cream horns and cannoli", photo: "patisseries-grecques/001" },
      { fr: "Macarons", en: "Macarons", photo: "table-sucree/005" },
      { fr: "Mini tartelettes aux petits fruits", en: "Mini berry tarts", photo: "table-sucree/010" },
      { fr: "Mini pâtisseries", en: "Mini pastries", photo: "table-sucree/031" },
      { fr: "Croissants", en: "Croissants" },       // TODO photographer
      { fr: "Éclairs", en: "Éclairs" },             // TODO owner + photographer
      { fr: "Profiteroles", en: "Profiteroles" },   // TODO photographer
      { fr: "Tiramisu", en: "Tiramisu" },           // TODO photographer
    ],
  },
  {
    id: "signature", tone: "dark",
    label: { fr: "Prêts à emporter", en: "Ready to take home" },
    title: ["Gâteaux", "signature", "Signature", "cakes"],
    sub: { fr: "Du gâteau au fromage aux gâteaux mousse et au chocolat : choisissez-en un dans la vitrine, sans commander.", en: "From cheesecake to mousse and chocolate cakes: pick one from the display case, no ordering." },
    items: [
      { fr: "Gâteau au fromage aux cerises", en: "Cherry cheesecake", photo: "fruits-fromage/013" },
      { fr: "Gâteau Opéra", en: "Opéra cake", photo: "fruits-fromage/015" },
      { fr: "Charlotte aux fraises", en: "Strawberry charlotte", photo: "fruits-fromage/014" },
      { fr: "Gâteau au chocolat et fruits frais", en: "Chocolate cake with fresh fruit", photo: "fruits-fromage/011" },
      { fr: "Fraises et crème fouettée", en: "Strawberries and whipped cream", photo: "fruits-fromage/001" },
      { fr: "Tartes aux fruits", en: "Fruit tarts", photo: "fruits-fromage/010" },
      { fr: "Gâteaux mousse", en: "Mousse cakes" },        // TODO photographer
      { fr: "Gâteaux au chocolat", en: "Chocolate cakes" }, // TODO photographer
    ],
  },
  {
    id: "saison", tone: "paper",
    label: { fr: "Selon la saison", en: "Seasonal" },
    title: ["Douceurs", "de saison", "Seasonal", "treats"],
    sub: { fr: "Des créations qui changent avec les fêtes et les saisons.", en: "Creations that change with the holidays and seasons." },
    items: [
      { fr: "Tsoureki de Pâques", en: "Easter tsoureki", photo: "patisseries-grecques/002" },
      { fr: "Pâques grecque", en: "Greek Easter", photo: "patisseries-grecques/003" },
      { fr: "Les Fêtes", en: "The holidays" },             // TODO owner + photographer
      { fr: "Saint-Valentin", en: "Valentine's Day" },     // TODO owner + photographer
    ],
  },
];

export const SHOP_PHOTOS: Item[] = [ // TODO photographer: the shops themselves
  { fr: "Le comptoir", en: "The counter" },
  { fr: "La vitrine des gâteaux", en: "The cake display" },
  { fr: "Les pâtisseries du jour", en: "Today's pastries" },
  { fr: "L'équipe", en: "The team" },
  { fr: "Laval · Chomedey", en: "Laval · Chomedey" },
  { fr: "Dollard-des-Ormeaux", en: "Dollard-des-Ormeaux" },
];
