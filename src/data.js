// Everything a non-developer may want to change lives in this file.

export const business = {
  name: "Events Mementoes",
  phoneDisplay: "07909 416097",
  phoneLink: "+447909416097",
  whatsapp: "447909416097",
  instagram: "https://www.instagram.com/eventmementoesuk/",
  instagramHandle: "@eventmementoesuk",
};

// The hero table changes to match the chosen occasion.
export const occasions = [
  {
    id: "wedding",
    label: "Wedding",
    cloth: "#3f2018",
    clothDark: "#2a130d",
    napkin: "#6b3a2a",
    card: ["Mr", "& Mrs"],
    photo: "media/wedding-table.jpg",
    alt: "Wedding tables in brown velvet with gold candle stands, crystal drops and white roses",
  },
  {
    id: "baby-shower",
    label: "Baby shower",
    cloth: "#1440a8",
    clothDark: "#0d2c7a",
    napkin: "#2f6be0",
    card: ["Hello", "Baby"],
    photo: "media/baby-blue.jpg",
    alt: "Baby shower place setting with a gold charger plate, a babygrow-shaped menu and a royal blue napkin",
  },
  {
    id: "kids-party",
    label: "Kids' party",
    cloth: "#a62a63",
    clothDark: "#7b1a46",
    napkin: "#d95b93",
    card: ["Our", "Princess"],
    photo: "media/princess-plate.jpg",
    alt: "Pink princess party table with gold chargers, raspberry napkins and a white branch centrepiece",
  },
  {
    id: "birthday",
    label: "Milestone birthday",
    cloth: "#1d2c50",
    clothDark: "#121d38",
    napkin: "#38508a",
    card: ["Fifty", "& Fab"],
    photo: "media/navy-gold.jpg",
    alt: "Navy napkins in gold Greek-key rings on gold chargers with tall gold candle holders",
  },
];

export const services = [
  ["Weddings", "Stage and backdrop, dressed tables, centrepieces, walkway and lighting."],
  ["Baby showers", "Themed backdrops, balloons and place settings to match."],
  ["Birthdays", "From first birthdays to big milestones, with light-up numbers if you want them."],
  ["Kids' theme parties", "Character tables, child-size chairs and a backdrop they will want to stand in front of."],
  ["Proposals", "A private setup, ready before the two of you walk in."],
  ["Corporate events", "Décor and table settings for company dinners, launches and celebrations."],
  ["Planning and coordination", "We plan, manage and coordinate the event, so you can be a guest at it."],
];

export const gallery = [
  { src: "media/wedding-table.jpg", alt: occasions[0].alt, caption: "Brown velvet, gold and white roses" },
  { src: "media/princess-tree.jpg", alt: "White branch centrepiece on a pink table with a peach balloon garland behind", caption: "Princess party in pink" },
  { src: "media/navy-gold.jpg", alt: occasions[3].alt, caption: "Navy and gold" },
  { src: "media/baby-blue.jpg", alt: occasions[1].alt, caption: "Baby welcome party" },
  { src: "media/lets-celebrate.jpg", alt: "Orange Let's Celebrate sign with champagne flutes beside a sequin wall and dark velvet drapes", caption: "Sequin wall and velvet drapes" },
  { src: "media/velvet-gold.jpg", alt: "Close view of a brown velvet tablecloth with gold candle stands and a wine glass", caption: "Velvet cloth, gold stands" },
];

export const hireGroups = [
  { title: "Seating", items: ["Kids' tables", "Kids' chairs", "Adult chairs", "Chair covers and sashes"] },
  { title: "On the table", items: ["Table covers", "Charger plates", "Napkins", "Napkin rings", "Glasses", "Centrepieces", "Flowers and vases"] },
  { title: "Around the room", items: ["Backdrops", "Velvet and coloured fabrics", "Uplighting", "Light-up numbers", "Walkway runner", "Bouncy castle"] },
];

// The £300 price was advertised for November to December 2026. After `ends`,
// the site keeps the package but asks people to message for the price.
export const offer = {
  ends: "2026-12-31",
  price: "£300",
  includes: [
    "20 chairs",
    "Table setting for 20",
    "Designed backdrop",
    "Centrepieces",
    "Floral arrangements",
    "Walkway runner",
    "Uplighting and LED effects",
    "Optional chair covers and sashes",
    "Optional light-up numbers",
  ],
};
export const offerIsLive = (now = new Date()) => now <= new Date(`${offer.ends}T23:59:59`);

export const whatsappLink = (text) =>
  `https://wa.me/${business.whatsapp}?text=${encodeURIComponent(text)}`;
