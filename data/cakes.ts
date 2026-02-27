import type { Cake } from "@/types/cake";

export const cakeCategories = [
  "Birthday Cakes",
  "Wedding Cakes",
  "Graduation Cakes",
  "Kids Theme Cakes",
  "Custom Cakes",
  "Cupcakes",
  "Anniversary Cakes",
] as const;

export const cakes: Cake[] = [
  {
    id: "rose-velvet-birthday",
    name: "Rose Velvet Celebration",
    category: "Birthday Cakes",
    image:
      "https://images.unsplash.com/photo-1464349095431-e9a21285b5f3?auto=format&fit=crop&w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1464349095431-e9a21285b5f3?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?auto=format&fit=crop&w=1200&q=80",
    ],
    description:
      "A soft pink velvet sponge finished with whipped vanilla cream and handcrafted sugar roses.",
    flavors: ["Vanilla", "Red Velvet", "Strawberry"],
    sizes: [
      { label: "1 Kg", servings: "8-10", price: 3200 },
      { label: "2 Kg", servings: "16-20", price: 5800 },
      { label: "3 Kg", servings: "24-30", price: 8200 },
    ],
    rating: 4.9,
  },
  {
    id: "lavender-tier-wedding",
    name: "Lavender Garden Tier",
    category: "Wedding Cakes",
    image:
      "https://images.unsplash.com/photo-1535254973040-607b474cb50d?auto=format&fit=crop&w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1535254973040-607b474cb50d?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1621303837174-89787a7d4729?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1562440499-64c9a111f713?auto=format&fit=crop&w=1200&q=80",
    ],
    description:
      "Elegant three-tier wedding cake with lavender accents, pearl texture, and silk ribbon detail.",
    flavors: ["Vanilla Bean", "Lemon Zest", "Salted Caramel"],
    sizes: [
      { label: "Small Tier", servings: "35-45", price: 12000 },
      { label: "Classic Tier", servings: "60-75", price: 18000 },
      { label: "Grande Tier", servings: "90-110", price: 25500 },
    ],
    rating: 5,
  },
  {
    id: "cap-gown-graduation",
    name: "Cap & Gown Triumph",
    category: "Graduation Cakes",
    image:
      "https://images.unsplash.com/photo-1587668178277-295251f900ce?auto=format&fit=crop&w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1587668178277-295251f900ce?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1607478900766-efe13248b125?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1558301211-0d8c8ddee6ec?auto=format&fit=crop&w=1200&q=80",
    ],
    description:
      "Chocolate ganache cake with graduation cap topper and custom name plaque for your proud milestone.",
    flavors: ["Chocolate Fudge", "Mocha", "Cookies & Cream"],
    sizes: [
      { label: "1.5 Kg", servings: "12-15", price: 4500 },
      { label: "2.5 Kg", servings: "20-25", price: 6900 },
      { label: "3.5 Kg", servings: "28-35", price: 9300 },
    ],
    rating: 4.8,
  },
  {
    id: "unicorn-dream-kids",
    name: "Unicorn Dream Party",
    category: "Kids Theme Cakes",
    image:
      "https://images.unsplash.com/photo-1486427944299-d1955d23e34d?auto=format&fit=crop&w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1486427944299-d1955d23e34d?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1576618148400-f54bed99fcfd?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=1200&q=80",
    ],
    description:
      "Bright and playful pastel cake featuring rainbow swirls, edible glitter, and unicorn detailing.",
    flavors: ["Vanilla", "Funfetti", "Bubblegum Strawberry"],
    sizes: [
      { label: "1 Kg", servings: "8-10", price: 3500 },
      { label: "2 Kg", servings: "16-20", price: 6100 },
      { label: "3 Kg", servings: "24-30", price: 8600 },
    ],
    rating: 4.9,
  },
  {
    id: "signature-custom",
    name: "Signature Custom Masterpiece",
    category: "Custom Cakes",
    image:
      "https://images.unsplash.com/photo-1626803775151-61d756612f97?auto=format&fit=crop&w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1626803775151-61d756612f97?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1621303837174-89787a7d4729?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1550617931-e17a7b70dce2?auto=format&fit=crop&w=1200&q=80",
    ],
    description:
      "Bespoke cake crafted from your vision, from sculpted fondant art to hand-painted premium finishes.",
    flavors: ["Vanilla Bean", "Chocolate Truffle", "Passion Fruit"],
    sizes: [
      { label: "2 Kg", servings: "16-20", price: 8500 },
      { label: "3 Kg", servings: "24-30", price: 12500 },
      { label: "4 Kg", servings: "32-40", price: 16800 },
    ],
    rating: 4.9,
  },
  {
    id: "blush-cupcake-box",
    name: "Blush Cupcake Box",
    category: "Cupcakes",
    image:
      "https://images.unsplash.com/photo-1506459225024-1428097a7e18?auto=format&fit=crop&w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1506459225024-1428097a7e18?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1519869325930-281384150729?auto=format&fit=crop&w=1200&q=80",
    ],
    description:
      "A premium box of hand-piped cupcakes in soft pinks and creams, perfect for gifting and events.",
    flavors: ["Vanilla", "Chocolate", "Lemon Raspberry"],
    sizes: [
      { label: "Box of 6", servings: "6", price: 1800 },
      { label: "Box of 12", servings: "12", price: 3400 },
      { label: "Box of 24", servings: "24", price: 6500 },
    ],
    rating: 4.7,
  },
  {
    id: "golden-anniversary",
    name: "Golden Promise Cake",
    category: "Anniversary Cakes",
    image:
      "https://images.unsplash.com/photo-1594054521659-7f4b7a4f53f2?auto=format&fit=crop&w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1594054521659-7f4b7a4f53f2?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1562440499-64c9a111f713?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1559620192-032c4bc4674e?auto=format&fit=crop&w=1200&q=80",
    ],
    description:
      "Rich vanilla cake with white chocolate mousse and edible gold leaf for timeless anniversary moments.",
    flavors: ["Vanilla Bean", "White Chocolate", "Caramel Crunch"],
    sizes: [
      { label: "1 Kg", servings: "8-10", price: 3600 },
      { label: "2 Kg", servings: "16-20", price: 6400 },
      { label: "3 Kg", servings: "24-30", price: 8900 },
    ],
    rating: 4.8,
  },
];

export const featuredCakeIds = [
  "rose-velvet-birthday",
  "lavender-tier-wedding",
  "unicorn-dream-kids",
  "golden-anniversary",
];
