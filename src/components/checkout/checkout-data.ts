export interface OrderBump {
  id: string;
  productId: string;
  priceId: string;
  title: string;
  price: number;
  originalPrice?: number;
  headline: string;
  description: string;
  /** Live tagline shown directly above the product image. */
  tagline: string;
  /** Live navy bar text shown directly under the product image. */
  specs: string;
  image: string;
  alt: string;
}

export const ORDER_BUMPS: OrderBump[] = [
  {
    id: "battle-pack",
    productId: "6aea28e6c8660af2460ce463",
    priceId: "6aea28e6c8660af2460ce46b",
    title: "Add The Homework & Screens Battle Pack · $9",
    price: 9,
    headline: "Are homework and screen time a daily battle?",
    description:
      'End the after-school fights. Get 6 printables: a step-by-step homework routine, a break menu and a screens-off plan with 10- and 5-minute warnings for your child, plus word-for-word scripts for you for "just one more minute!", "that\'s not fair!" and the moment homework turns into tears. Print it tonight, start tomorrow. Just $9.',
    tagline: "Homework without tears. Screens off without a fight.",
    specs: "6 printables · for your child + you · instant download",
    image:
      "https://vibe.filesafe.space/1796765677444805946/attachments/6c001870-d767-49ba-b2b1-a42619681687.png",
    alt: "The Homework & Screens Battle Pack",
  },
  {
    id: "sensory-toolkit",
    productId: "6aac2dab4c5e7b0f3e5541aa",
    priceId: "6adfff342ce8699986a64806",
    title: "Add The Sensory Seeker Survival Toolkit · $17 (normally $27)",
    price: 17,
    originalPrice: 27,
    headline: "Does your child crash, climb and never stop moving?",
    description:
      "For the kid who crashes, climbs and never stops moving, and the mom who's touched out by 4 p.m. Get 9 printables, including two 18×24 posters, My Sensory Menu and My Body Feels, that your child points to instead of climbing on you, a calm-body routine for before school or the store, and a My Bedtime Routine picture chart for wound-up nights. Plus a 7-module guide for ages 4–10 from an OT and sensory-seeker mom. Normally $27, just $17 here.",
    tagline: "Picture boards your kid can point to, plus a real plan.",
    specs: "79 pages · 9 printables · 2 posters · instant download",
    image:
      "https://vibe.filesafe.space/1796765677444805946/attachments/eaf37123-3064-437b-9b17-23a1f81f824f.png",
    alt: "The Sensory Seeker Survival Toolkit",
  },
  {
    id: "school-pack",
    productId: "6afa2bed3c710e6aa116318b",
    priceId: "6afa2bed3c710e6aa1163198",
    title: "Add The School Pack · $9",
    price: 9,
    headline: "Added the Sensory Seeker toolkit?",
    description:
      "Take it to school. The School Pack has a ready-to-send teacher letter, a classroom movement break board your child can point to, an All About Me page for teachers and aides, conversation starters for your next school meeting, a school-to-home note for hard days and a note for the coach. Print it tonight, send it tomorrow.",
    tagline: "So your child feels understood at school.",
    specs: "7 printables · for your child + their teacher · instant download",
    image:
      "https://vibe.filesafe.space/1796765677444805946/attachments/8b4497f3-7aa2-4e87-9b9f-b559be0a8b23.png",
    alt: "The Sensory Seeker School Pack",
  },
];

export const BASE_PRODUCT = {
  productId: "6acd1f2fa332b9e6cd1f9adf",
  priceId: "6acd1f2fa332b9e6cd1f9ae7",
  title: "The ADHD Survival Toolkit for Parents",
  quantity: 1,
  price: 27,
};
