export const SITE = {
  name: "The Potted Poundcake",
  tagline: "Sweet Treats & Little Green Things",
  location: "Hapeville, Georgia",
  email: "hello@pottedpoundcake.com",
  logo: "/logo.png",
};

export const NAV = [
  { label: "Home", to: "/", id: "home" },
  { label: "Signature Collection", to: "/collection", id: "collection" },
  { label: "Custom Cakes", to: "/custom-cakes", id: "custom-cakes" },
  { label: "Our Story", to: "/our-story", id: "story" },
  { label: "Inquiries", to: "/inquiries", id: "inquiries" },
];

export type Flavor = {
  id: string;
  name: string;
  note: string;
  description: string;
  status: "available" | "coming-soon";
  featured?: boolean;
  image?: string | null;
  alt?: string;
};

type FlavorInput = Partial<Flavor> & Pick<Flavor, "id" | "name" | "note" | "description">;
const flavor = (f: FlavorInput): Flavor => ({
  status: "coming-soon",
  image: null,
  ...f,
});

export type Collection = {
  id: string;
  title: string;
  subtitle: string;
  numbered?: boolean;
  flavors: Flavor[];
};

export const COLLECTIONS: Collection[] = [
  {
    id: "timeless",
    title: "The Timeless Collection",
    subtitle: "Beloved classics, beautifully elevated.",
    flavors: [
      flavor({
        id: "vanilla-orchid",
        name: "The Vanilla Orchid",
        note: "Delicate by nature. Decadent by design.",
        description:
          "Tender Madagascar vanilla bean cake crowned with silky vanilla bean buttercream. Delicately fragrant, beautifully refined and anything but ordinary.",
      }),
      flavor({
        id: "midnight-fudge",
        name: "Midnight Fudge",
        note: "For the chocolate purist.",
        description:
          "Deep cocoa cake layered with velvety chocolate fudge buttercream. Rich, decadent and unapologetically chocolate.",
      }),
      flavor({
        id: "red-velvet-dream",
        name: "Red Velvet Dream",
        note: "A Southern classic.",
        description:
          "Classic Southern red velvet cake finished with silky, delicately tangy frosting.",
        status: "available",
        featured: true,
        image: "/photos/red-velvet.webp",
        alt: "Red velvet cake with white frosting and red velvet crumb",
      }),
      flavor({
        id: "southern-carrot-pecan",
        name: "Southern Carrot & Pecan",
        note: "Comfort, beautifully refined.",
        description:
          "Moist carrot cake infused with warm cinnamon spices and toasted pecans, complemented by brown sugar vanilla buttercream.",
      }),
      flavor({
        id: "golden-hour",
        name: "Golden Hour",
        note: "Some things never go out of style.",
        description:
          "Rich, buttery yellow cake with a tender golden crumb, crowned with luxuriously whipped Midnight Silk chocolate frosting. A timeless childhood favorite, all grown up.",
      }),
      flavor({
        id: "gilded-lemon",
        name: "The Gilded Lemon",
        note: "Sunshine, exquisitely dressed.",
        description:
          "Lusciously tender lemon cake bursting with vibrant citrus zest, crowned with silky, tangy lemon buttercream. Bright, unapologetically tart and exquisitely indulgent.",
      }),
    ],
  },
  {
    id: "house-signatures",
    title: "The House Signatures",
    subtitle: "A little imagination. A lot of indulgence.",
    flavors: [
      flavor({
        id: "strawberry-crunch",
        name: "Strawberry Crunch",
        note: "Sweet with a little snap.",
        description:
          "Luscious strawberry cake finished with silky frosting and nostalgic strawberry cookie crumbles.",
        status: "available",
        featured: true,
      }),
      flavor({
        id: "dulce-de-leche",
        name: "Dulce de Leche",
        note: "Golden and caramel-kissed.",
        description:
          "Tender vanilla cake crowned with caramel frosting, spiced Biscoff cookie crumbles and a decadent caramel finish.",
        status: "available",
        featured: true,
      }),
      flavor({
        id: "blackberry-nocturne",
        name: "Blackberry Nocturne",
        note: "Darkly romantic. Deliciously untamed.",
        description:
          "Delicate vanilla bean cake layered with luscious, sweet-tart blackberry preserves and crowned with silky blackberry buttercream. A captivating contrast of color, texture and flavor.",
      }),
      flavor({
        id: "cookies-and-cream",
        name: "Cookies & Cream",
        note: "Nostalgia, reimagined.",
        description:
          "Rich chocolate cake paired with creamy chocolate sandwich cookie buttercream and delightful cookie crumbles.",
      }),
      flavor({
        id: "cocoa-cloud-nine",
        name: "Cocoa Cloud Nine",
        note: "For the chocolate devoted.",
        description:
          "Decadent chocolate cake finished with silky frosting, chocolate almond toffee shavings and a luxurious caramel drizzle.",
        status: "available",
        featured: true,
      }),
      flavor({
        id: "salted-caramel-mocha",
        name: "Salted Caramel Mocha",
        note: "Bold meets beautifully balanced.",
        description:
          "Espresso-infused chocolate cake complemented by rich salted caramel and silky espresso buttercream.",
      }),
    ],
  },
  {
    id: "southern-heritage",
    title: "The Southern Heritage Collection",
    subtitle: "Generations of flavor, beautifully reimagined.",
    numbered: false,
    flavors: [
      flavor({
        id: "sweet-potato-pecan-pie",
        name: "Sweet Potato Pecan Pie",
        note: "Two Southern classics. One unforgettable indulgence.",
        description:
          "A warmly spiced sweet potato filling crowned with a rich pecan pie layer.",
        status: "available",
      }),
    ],
  },
];

export type GalleryItem = {
  id: string;
  label: string;
  image: string;
  alt: string;
  focus: string;
};

export const GALLERY: GalleryItem[] = [
  { id: "g1", label: "Three-tier floral celebration cake", image: "/photos/floral-three-tier.webp", alt: "Three-tier white textured celebration cake with cascading fresh flowers on a crystal stand", focus: "50% 45%" },
  { id: "g6", label: "Teapot cake with pearl and gold lace details", image: "/photos/teapot.webp", alt: "Two-tier white cake topped with a sculpted teapot, pearl strands, gold lace band and a pink sugar rose", focus: "50% 40%" },
  { id: "g3", label: "Chocolate drip celebration cake", image: "/photos/chocolate-drip.webp", alt: "Tall white cake with glossy chocolate drip, piped rosettes and chocolate truffles", focus: "55% 50%" },
  { id: "g2", label: "Chocolate-topped celebration cake", image: "/photos/chocolate-topped.webp", alt: "White frosted cake with chocolate rosettes and chocolate pieces on a gold board", focus: "50% 50%" },
  { id: "g7", label: "Quilted two-tier cake with ballet slippers", image: "/photos/ballet-slippers.webp", alt: "Two-tier quilted ivory and pink cake with pearl accents, tulle trim and sugar ballet slippers on top", focus: "50% 45%" },
  { id: "g8", label: "Three-tier cake with Eiffel Tower topper", image: "/photos/eiffel-three-tier.webp", alt: "Square three-tier white cake with red and blue ribbon bands, a red flower and a lit Eiffel Tower topper", focus: "50% 55%" },
  { id: "g9", label: "Rainbow and unicorn cake", image: "/photos/rainbow-unicorn.webp", alt: "Sky-blue buttercream cake with fondant clouds, grass, a rainbow topper and a sculpted unicorn", focus: "40% 50%" },
  { id: "g10", label: "Cupcake tower with monogram cake", image: "/photos/cupcake-tower.webp", alt: "Tiered stand of frosted cupcakes topped with a small white cake and a sparkling letter H", focus: "50% 40%" },
  { id: "g4", label: "Chocolate cake with toasted nut topping", image: "/photos/nut-topped-chocolate.webp", alt: "Chocolate frosted cake with piped chocolate border and a caramel nut topping", focus: "50% 50%" },
  { id: "g5", label: "Red velvet celebration cake", image: "/photos/red-velvet.webp", alt: "Red velvet cake with white frosting, piped rosettes and red velvet crumb", focus: "50% 45%" },
  { id: "g11", label: "Black and gold tiered birthday cake", image: "/photos/black-gold-30th.webp", alt: "Three-tier gold quilted, black and ivory cake with a lace mask, red sugar roses and a Happy 30th Birthday topper", focus: "50% 50%" },
  { id: "g12", label: "Pixel block themed birthday cake", image: "/photos/block-world-birthday.webp", alt: "Square cake covered in green and brown fondant pixel tiles with sculpted block figures and a number 7", focus: "50% 45%" },
  { id: "g13", label: "Baseball diamond cake with matching cupcakes", image: "/photos/baseball-diamond.webp", alt: "Square green fondant baseball field cake reading Grand Slam, surrounded by baseball-decorated cupcakes", focus: "50% 50%" },
  { id: "g14", label: "Sprinkle-covered 21st birthday cake", image: "/photos/sprinkle-21st.webp", alt: "Two-tier cake with a mint fondant top tier, number 21 and bow over a rainbow nonpareil sprinkle tier", focus: "50% 45%" },
];

export const COMMISSION_STEPS = [
  { t: "Inquire", d: "Share your occasion, date and any ideas you're dreaming of." },
  { t: "Consult", d: "Talk through flavors, design details and the finishing touches." },
  { t: "Craft", d: "Your cake is made by hand, in small batch, with care at every step." },
  { t: "Celebrate", d: "Hand-off details are arranged together, so your cake arrives ready for the moment." },
];

export const STORY_PILLARS = [
  { t: "Handcrafted", d: "Every cake is made by hand, never rushed and never mass-produced." },
  { t: "Small-batch", d: "Baking in small batches keeps attention on the details of each one." },
  { t: "Thoughtful presentation", d: "Finishing and packaging are treated as part of the gift." },
];

export const INQUIRY_TYPES = [
  { value: "signature-cakes", label: "Signature Cake Bars" },
  { value: "custom-celebration-cake", label: "Custom Celebration Cake" },
  { value: "events-markets", label: "Events & Markets" },
  { value: "general", label: "General Question" },
];

export const MARKETS: {
  id: string;
  name: string;
  date: string;
  time: string;
  venue: string;
  city: string;
  confirmed: boolean;
}[] = [
  {
    id: "reynoldstown-holiday-market-2026",
    name: "Reynoldstown Holiday Market",
    date: "2026-12-13",
    time: "11 AM – 3 PM",
    venue: "Lang-Carson Recreation Center",
    city: "Atlanta, Georgia",
    confirmed: false,
  },
];

export const ALL_FLAVORS = COLLECTIONS.flatMap((c) => c.flavors);
