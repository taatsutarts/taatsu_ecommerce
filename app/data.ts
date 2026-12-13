export const brand = {
  name: "Taatsu",
  phone: "+918591099128",
  phoneDisplay: "+91 85910 99128",
  email: "support@taatsutarts.com",
  instagram: "",
  franchiseForm: "https://api.leadconnectorhq.com/widget/form/VFdZ25KskG3mYu4OJDfv",
};

export type Store = {
  name: string;
  address: string;
  landmark: string;
  howToReach: string;
  hours: string;
  phone: string;
  phoneDisplay: string;
  mapsUrl: string;
  mapQuery: string;
};

export const stores: Store[] = [
  {
    name: "Bandra",
    address: "Shop No 2, House No 49, Chapel Road, Bandra (W), Mumbai, Maharashtra 400050",
    landmark: "Opp. Matiwala House",
    howToReach: "Nearest station: Bandra (Western line), then a short auto ride.",
    hours: "Open daily, 10 am – 12 midnight",
    phone: "+919326615173",
    phoneDisplay: "+91 93266 15173",
    mapsUrl: "https://maps.app.goo.gl/25w5bcCDrTViUTGVA",
    mapQuery: "Taatsu, 49 Chapel Road, Bandra West, Mumbai 400050",
  },
  {
    name: "Matunga",
    address:
      "Shop A-5, Ground Floor, Vora Bhavan, Plot No 467A, Dr Babasaheb Ambedkar Road, Kings Circle, Matunga, Mumbai",
    landmark: "",
    howToReach: "Nearest station: King's Circle (Harbour line), a short walk away.",
    hours: "Open daily, 10 am – 12 midnight",
    phone: "+919653108036",
    phoneDisplay: "+91 96531 08036",
    mapsUrl: "https://maps.app.goo.gl/n4rKGJLZN3SX1u7F6",
    mapQuery: "Taatsu, Vora Bhavan, Dr Babasaheb Ambedkar Road, Kings Circle, Matunga, Mumbai",
  },
  {
    name: "Kandivali",
    address: "Krishna Vasant Sagar, #65, Thakur Village, Kandivali East, Mumbai, Maharashtra 400101",
    landmark: "Near Thakur Cinema",
    howToReach: "Nearest station: Kandivali (Western line), then an auto to Thakur Village.",
    hours: "Open daily, 10 am – 12 midnight",
    phone: "+918850898264",
    phoneDisplay: "+91 88508 98264",
    mapsUrl: "https://maps.app.goo.gl/zP9eN2Q9nEx8tXPR9",
    mapQuery: "Taatsu, Krishna Vasant Sagar, Thakur Village, Kandivali East, Mumbai 400101",
  },
];

export function whatsappUrl(phone: string) {
  return `https://wa.me/${phone.replace(/\D/g, "")}`;
}

export function mapEmbedUrl(query: string) {
  return `https://maps.google.com/maps?q=${encodeURIComponent(query)}&z=16&output=embed`;
}

export const deliveryApps: { name: string; url: string; logo?: string; color: string }[] = [
  { name: "Swiggy", url: "https://www.swiggy.com/search?query=Taatsu", logo: "/aggregators/swiggy.png", color: "#fc8019" },
  { name: "Zomato", url: "https://www.zomato.com/", logo: "/aggregators/zomato.svg", color: "#e23744" },
  { name: "Ownly", url: "https://ownly.food", logo: "/aggregators/ownly.jpg", color: "#e8196f" },
];

export const deliveryOutlets: { city: string; areas: string[] }[] = [
  {
    city: "Mumbai",
    areas: [
      "Gamdevi",
      "Worli",
      "Matunga",
      "Bandra",
      "Juhu",
      "Andheri West",
      "Marol",
      "Powai",
      "Goregaon",
      "Malad",
      "Kandivali",
      "Borivali West",
    ],
  },
  { city: "Thane", areas: ["Thane"] },
  { city: "Pune", areas: ["Baner", "Kalyani Nagar"] },
];
export const outletCount = deliveryOutlets.reduce((n, c) => n + c.areas.length, 0);

export type MenuItem = {
  name: string;
  slug: string;
  photo?: boolean;
  description?: string;
  tag?: "Bestseller" | "New" | "In season" | "Back next season" | "Stores only";
};

export type MenuSection = {
  id: string;
  title: string;
  note?: string;
  items: MenuItem[];
};

export const menuSections: MenuSection[] = [
  {
    id: "tarts",
    title: "Cheesecake tarts",
    items: [
      {
        name: "Original Vanilla Cheesecake Tart",
        slug: "vanilla",
        photo: true,
        tag: "Bestseller",
        description: "A mousse made with vanilla and our signature cheesecake blend, baked in a classic crumbly tart shell.",
      },
      {
        name: "Salted Caramel Cheesecake Tart",
        slug: "salted-caramel",
        photo: true,
        tag: "Bestseller",
        description: "A layer of salted caramel, topped with our signature cheesecake blend, baked in a buttery, crumbly tart base.",
      },
      {
        name: "Belgian Chocolate Cheesecake Tart",
        slug: "belgian-chocolate",
        photo: true,
        tag: "Bestseller",
        description: "Rich Belgian chocolate blended with our creamy cheesecake base, baked in a dark chocolate tart crust.",
      },
      {
        name: "Lemon Mousse Cheesecake Tart",
        slug: "lemon",
        photo: true,
        tag: "Bestseller",
        description: "House-made lemon curd with freshly grated zest, blended into our cheesecake base for a bright citrus filling.",
      },
      {
        name: "Nutella Cheesecake Tart",
        slug: "nutella",
        photo: true,
        tag: "Bestseller",
        description: "A layer of Nutella topped with our signature cheese blend, baked in a crumbly dark chocolate crust. Contains nuts.",
      },
      {
        name: "Brownie Cheesecake Tart",
        slug: "brownie-cheesecake",
        photo: true,
        tag: "Bestseller",
        description: "A layer of fudgy brownie topped with our signature cheesecake blend, in a buttery crumbly tart crust.",
      },
      {
        name: "Blueberry Cheesecake Tart",
        slug: "blueberry",
        photo: true,
        description: "Our signature cheesecake blend topped with a sweet and tangy blueberry compote.",
      },
      {
        name: "Apple Crumble Cheesecake Tart",
        slug: "apple-crumble",
        photo: true,
        description: "Warm spiced apples with our creamy cheesecake blend, baked in a buttery, crumbly tart base.",
      },
      {
        name: "Kunafa Chocolate Cheesecake Tart",
        slug: "kunafa-chocolate",
        photo: true,
        description: "Crispy kunafa and pistachio layered with smooth chocolate cheesecake in a buttery tart crust.",
      },
      {
        name: "Tiramisu Cheesecake Tart",
        slug: "tiramisu",
        photo: true,
        tag: "New",
        description: "A velvety tiramisu cheesecake filling with bold coffee notes and a cocoa dusting, in a buttery biscuit crust.",
      },
      {
        name: "Black Forest Cheesecake Tart",
        slug: "black-forest",
        photo: true,
        description: "Chocolate cheesecake layered with house-made cherry compote. Deep cocoa with bursts of sweet-tart cherry.",
      },
      {
        name: "Coconut Chocolate Cheesecake Tart",
        slug: "coconut-chocolate",
        photo: true,
        description: "Chocolate cheesecake layered with desiccated coconut, for that nostalgic Bounty-style flavour.",
      },
      {
        name: "Peanut Butter & Jelly Cheesecake Tart",
        slug: "peanut-butter-jelly",
        photo: true,
        description: "Smooth peanut butter folded into our cheesecake blend, with a tangy-sweet raspberry compote.",
      },
    ],
  },
  {
    id: "seasonal",
    title: "Seasonal specials",
    note: "Made with fresh fruit while it's in season, so each one is only around for a few months a year.",
    items: [
      {
        name: "Strawberry Cheesecake Tart",
        slug: "strawberry-cheesecake",
        photo: true,
        tag: "In season",
        description: "In-season strawberries made into a fresh, tangy compote and paired with our signature cheese blend.",
      },
      {
        name: "Belgian Strawberry Cheesecake Tart",
        slug: "belgian-strawberry",
        photo: true,
        tag: "In season",
        description: "Fresh strawberry jam in our chocolate tart shell, topped with rich Belgian chocolate cheesecake.",
      },
      {
        name: "Mango Tart",
        slug: "mango",
        photo: true,
        tag: "Back next season",
        description: "Made with fresh mangoes. Back when mangoes are in season.",
      },
    ],
  },
  {
    id: "savoury",
    title: "Savoury tarts",
    items: [
      {
        name: "Jalapeño Cheddar Tart",
        slug: "jalapeno-cheddar",
        photo: true,
        description: "Sharp cheddar and the bright heat of jalapeño in a smooth, savoury filling and a buttery golden crust.",
      },
      { name: "Mushroom Cheesecake Tart", slug: "mushroom-cheesecake", tag: "Stores only" },
    ],
  },
  {
    id: "sets",
    title: "Sets & boxes",
    note: "Great for sharing or gifting.",
    items: [
      {
        name: "Taatsu's Classics",
        slug: "set-classics",
        photo: true,
        description: "Set of 3: Original Vanilla, Belgian Chocolate and Lemon Mousse.",
      },
      {
        name: "Taatsu's Indulgence",
        slug: "set-indulgence",
        photo: true,
        tag: "Bestseller",
        description: "Set of 3: Nutella, Belgian Chocolate and Salted Caramel.",
      },
      {
        name: "Taatsu's Munchies",
        slug: "set-munchies",
        photo: true,
        description: "A sweet and savoury set of 3: Blueberry, Brownie and Jalapeño Cheddar.",
      },
      {
        name: "Build your own box",
        slug: "box-9",
        photo: true,
        tag: "Bestseller",
        description: "Pick your favourite flavours in a box of 3, 6 or 9.",
      },
    ],
  },
  {
    id: "beverages",
    title: "Beverages",
    note: "350 ml. Made at our stores, so order them in store or from one of our stores on the delivery apps.",
    items: [
      {
        name: "Vietnamese Cold Brew",
        slug: "vietnamese-cold-brew",
        photo: true,
        description: "Cold brew coffee, milk and condensed milk, served on ice.",
      },
      {
        name: "Coconut Cold Brew",
        slug: "coconut-cold-brew",
        photo: true,
        description: "Coconut and cold brew coffee topped with vanilla cold foam.",
      },
      {
        name: "Orange Cold Brew",
        slug: "orange-cold-brew",
        photo: true,
        description: "Cold brew layered with zesty orange soda.",
      },
      {
        name: "Summer Berry Fizz",
        slug: "summer-berry-fizz",
        photo: true,
        description: "Mixed berry syrup with a bubbly finish.",
      },
    ],
  },
];

export const allTarts = menuSections
  .filter((s) => ["tarts", "seasonal", "savoury"].includes(s.id))
  .flatMap((s) => s.items);

export const faqs: { q: string; a: string }[] = [
  {
    q: "Do you deliver?",
    a: "Yes. Order on Swiggy, Zomato or Ownly and we'll deliver from the closest of our 15 outlets across Mumbai, Thane and Pune.",
  },
  {
    q: "Are your tarts eggless and vegetarian?",
    a: "Yes, all our tarts are eggless and vegetarian.",
  },
  {
    q: "Can I get beverages delivered?",
    a: "Yes. Beverages are made at our three stores (Bandra, Matunga and Kandivali), so order them from one of those stores on the delivery app.",
  },
  {
    q: "What are your store timings?",
    a: "All three stores are open every day from 10 am to 12 midnight.",
  },
  {
    q: "Do you have savoury tarts?",
    a: "Yes. Jalapeño Cheddar is available at all outlets, and Mushroom Cheesecake at our stores.",
  },
  {
    q: "How long do the tarts stay fresh?",
    a: "Up to 48 hours when kept in the refrigerator. To reheat, use an oven only.",
  },
  {
    q: "Can I order in bulk or for an event?",
    a: "Yes. Call or WhatsApp us and we'll put together a box for you.",
  },
];
