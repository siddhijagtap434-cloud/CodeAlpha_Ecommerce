export type CategoryName =
  | 'Fashion'
  | 'Electronics'
  | 'Beauty'
  | 'Home & Living'
  | 'Accessories'
  | 'Footwear';

export interface Category {
  name: CategoryName;
  countLabel: string;
  image: string;
  alt: string;
}

export interface Product {
  id: string;
  name: string;
  category: CategoryName;
  price: number;
  originalPrice?: number;
  rating: number;
  reviews: number;
  badge?: string;
  image: string;
  alt: string;
  isTrending?: boolean;
  isBestSeller?: boolean;
  description: string;
  variants: string[];
  details: string[];
}

export interface CartItem {
  productId: string;
  variant: string;
  qty: number;
}

export interface OrderRecord {
  id: string;
  date: string;
  status: 'Confirmed' | 'Preparing Shipment' | 'In Transit' | 'Delivered';
  items: { name: string; variant: string; qty: number; price: number }[];
  subtotal: number;
  discount: number;
  shipping: number;
  total: number;
  shippingName: string;
  shippingAddress: string;
  paymentMethod: string;
}

export interface UserProfile {
  name: string;
  email: string;
  address: string;
  city: string;
  postalCode: string;
}

export interface Testimonial {
  id: string;
  quote: string;
  author: string;
  location: string;
  rating: number;
}

export const HERO_IMAGE =
  'https://lh3.googleusercontent.com/aida/ALJJyrBsVhfVpbAN1E5S2xbh9QuVplmlI4ggdKcpA6SIbRgfv2v73_0NTvrMs8vCXLh8FOdpMGiIAtKTO8l49HYASjONu05Zl7Nw6hoxDjN0-D_d3ZthqYNusk_To0SM2-_cWYaPucNnZpa7GA_Fkn11MufJ9XcSjSHDnIhlSDQe2-x_AuE3xQ0YldgzZcbms5KYUFj5HRy7drRKh4icn7-ZYc7-knrufLvKIP1nBi_fiR_bq2gp1CU';

export const PROMO_IMAGE =
  'https://lh3.googleusercontent.com/aida/ALJJyrBiTvIQOH0xbN1MU8--nRpkn0MT8wJ03fOFEFS1BLSZq3DBiNrEva68JdagO2XRT47QTjmgHOpzmpit4o6Vp2snX2qGJrq1SrXB7ybL9o0gr7IYgwyphLwsjRW1MOIVXeIIVK6EDr-d9vcyc__kqrBjcxRojcRU9iFTD5vtm1_g029VRdtJxPvYd4TgGy1Hh-T4F2MAdnllYHit5aiaIqsq2NNy3FjLCwjbfTzTofZ6zVljXZKJ';

export const CATEGORIES: Category[] = [
  {
    name: 'Fashion',
    countLabel: '64 pieces',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrA5MzGF7AEGURdWh26MPGKun3vivATPCLRk4Vz7xSk5Z1U08Vkdt3TqF2iJ6v859oWTi21Sw6l7YbH1y5M-F6aGXK--U4GtGCxYTvgFQ-686o6jB_bDJj4s3x5hcfkqbSq3tUFSSfUcrlizKQwcn2gLungz0swxgvr5bVwgS5cZ3xqIAmpW15arOLPYnM98g5sVDbNOl5pNl_ZAVGExH-43UKjqe371ZS-Y-WGnRbc6jahjSEk',
    alt: 'Fashion collection',
  },
  {
    name: 'Electronics',
    countLabel: '28 devices',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrCxHrPEeJUXwiWcZbrgBxGM1mE_hLH3qkL_GW0KwEdIKxxUIgJ0uhiX6KPV7LYDyMFjUaC0BbNtRMmkVGHKOe23OGrJOBMgMnOxaP-6cgjEPM55PYRE20EXq0nq6ALLQ9Tc6ez86p_U-aEcTovW9Q4D6RLa0FHfQvo_R6TBJXfGTeNj-nEuQFd15z_DtzRu98UWmnca8OgDuhopIRsUyOfPEJxRT1_vr27eVYZ5HkWUD-HAl97uSSjJUA',
    alt: 'Electronics collection',
  },
  {
    name: 'Beauty',
    countLabel: '39 formulas',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrBZj8_NYd5aBHd1vITkHfXDe2vjTzEjQ94rUtYk44dBpgVoQv_AMICSPzG0oEdL20CMwJu-8waKBEY3pFG7uIQpiAvX6_4Bs-mE0LcoRtOqIYcasVLU4n1RExgXbTmpQN0oG0OY3dxv1ipfduYBoi2v19x6W1JAx4TQ8pQsOlFWG8jirmWTlWO6kq4k4tfrFXKlJKjkpGvZEmht3VbMRiipBb3p2gYXFFz1sxQMZ9lYZn3fHA',
    alt: 'Beauty collection',
  },
  {
    name: 'Home & Living',
    countLabel: '42 objects',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrDGSZFi6zg1BtBQMgVHfeauaFjzE_iOA_tMIx2BznSpFbx9-XAP8Bv4PjDlXt-1rDoS2s-esitm_48-d8mM7oYuUPkisFlMQ_tY36nzbHm22_AFpoOIFpI_b_-UG7OYti-gBjZsS1DoftpxhFuaDzjiYdYmRxT5ExFycJvKgBdsF-85G-YSXLO4cOa6EyLFvmx81ta07NvW8mYk8GY5dtjnQqDqdkkfsGxa-kyAuk1C3Q',
    alt: 'Home and Living collection',
  },
  {
    name: 'Accessories',
    countLabel: '51 pieces',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrCc9S3bxfI2XRZSrD80QMlDWK7ek2qqUdhxrjl1x8Yj6-eLMoV-H8QVXNwOQUvk_b4HGJS80Zv6TxPWbCfjyWchQMm-x0Ty0aqq3V2z2EfN1mT5O1El4L1mI2GCNF9eWwq1WeTGKnxyd2qLCjVbrTzNFtIixbMHQOTrA3C6ebH4suTLhdQ06n_3cikxvTkfTJNzbff7POmvg_hjIdp5HmEIZfFIh4yt0SI_v_mRZltLtNd20XcIBTLcuQ',
    alt: 'Accessories collection',
  },
  {
    name: 'Footwear',
    countLabel: '33 pairs',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrB0cfViY8HnxS7sUX8bXm00f-ANRfd7OHYWn5O8KiK1vJvVaNHmJF8o3PqGb406JJ2al7e3RrG98jLLWWU6ExNm02sRshQ2m7MA0ziNczfasor9SGKPQU9Ag8hMxhGVPL7LX_pJaw5-tRrrINKuDDePN_LB4yoCQrnEbInTC31angdUxSD623iJjhuI-IIdg-sSc2CUFPAPTuU7gkyYJmG_OfXEm22kTbTt6Adu888aLXBuB5I',
    alt: 'Footwear collection',
  },
];

export const PRODUCTS: Product[] = [
  {
    id: 'tailored-cashmere-blazer',
    name: 'Tailored Cashmere Blazer',
    category: 'Fashion',
    price: 245.0,
    originalPrice: 298.0,
    rating: 4.9,
    reviews: 128,
    badge: '18% OFF',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrB-BnGn-CuUVbA9LY77t9_xFBJ50kLV1gsjQGOL4ZhuTsyxnbyhMgULnrS9srZFyOtOe6IGn7yxcZsW7RaDlMaYfwGmLpgk99p00Uoye88xiHtkizORYWbQTopWDBDahWE-rnPQ54GRzJ34WcrKJa7W_apc-XqLgLU5zHSjRQg_P2V6STkwaRzYkh3QXoXjC_rx-0xvw_GVh0x2O-oOSqLThMOS9VTq0z48aVD9XEU-eFns',
    alt: 'Tailored Cashmere Blazer',
    isTrending: true,
    description:
      'Softly structured double-faced blazer woven from traceable Mongolian cashmere and virgin wool. Finished with horn buttons and breathable cupro lining for effortless year-round draping.',
    variants: ['XS', 'S', 'M', 'L', 'XL'],
    details: [
      '70% Virgin Wool, 30% Traceable Cashmere',
      'Relaxed tailored shoulder with notched lapel',
      'Dry clean only · Wrapped in reusable linen tissue',
    ],
  },
  {
    id: 'aurelia-chrono-watch',
    name: 'Aurelia Chrono Watch',
    category: 'Accessories',
    price: 320.0,
    rating: 4.8,
    reviews: 94,
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrDQt-EieyCoq38Hh-2nTiAFyIh_V7Swi4bphWy3Pxzm-fStAIE7eAd85o07TUuF6mVIwhIVtIhitgI8EDobjXnWDmL8E1A71z6QpiosSqakaYV_48geSmp6xUKfNIUxfclgCBV94h9jaAHq4pxcRnU0PbPaV_ZEJfDcnQ86N0dCwMLRDXScLMqKu391IODzpwQX1MD3FC1mUpoWbJnjnY_viJfKwetyknfU8XV9J74WEpHE',
    alt: 'Aurelia Chrono Watch',
    isTrending: true,
    description:
      'Architectural 38mm timepiece featuring a brushed stainless-steel case, domed sapphire crystal, and recessed warm-gold indices paired with an Italian saddle leather strap.',
    variants: ['Obsidian / Tan', 'Champagne / Espresso', 'Brushed Steel'],
    details: [
      'Swiss quartz chronograph movement',
      '5 ATM water resistance · Scratch-proof sapphire glass',
      'Quick-release vegetable-tanned leather strap',
    ],
  },
  {
    id: 'noir-brass-desk-lamp',
    name: 'Noir Brass Desk Lamp',
    category: 'Home & Living',
    price: 165.0,
    originalPrice: 195.0,
    rating: 4.9,
    reviews: 76,
    badge: '15% OFF',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrCNZsijlssPri1xIXbbBqHyj-QuZCB4Bzr1dfQCA5v1BsV8ZB9IjsjUkt73EQhCQit3-tmi9RfSEWDTb5qopqqaTk5z9hNz8xhW4fLX6UcUxJO2-pEAbUqFPGVMn2BuqkcEwxpbuaYOk8FxSOMpYCdiXBZm71UexGEVPDcjcbp2oGjau_6hUDmgJbo6UI2dTh7YTdJv9DO9TRxKefCO1WxOCVP2wVUVDRQPHSY2x48Y_RMV',
    alt: 'Noir Brass Desk Lamp',
    isTrending: true,
    description:
      'Sculptural task lamp crafted from matte-black powder-coated aluminum and solid brushed brass accents. Features an integrated rotary dimmer casting warm, glare-free illumination.',
    variants: ['Matte Noir / Brass', 'Warm Ivory / Brass'],
    details: [
      '2700K warm LED · 3-stage touch dimmer',
      'Weighted travertine-balanced base',
      '2m braided fabric cord included',
    ],
  },
  {
    id: 'atelier-canvas-tote',
    name: 'Atelier Canvas & Leather Tote',
    category: 'Accessories',
    price: 188.0,
    rating: 4.7,
    reviews: 112,
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrBRBicn6oz5Cuxns9vpkKzI0DOlfGA0oBzjfs5E9xvvZNrI3t1M4_8IL2HmhGzj7X_zBn-GVtMtW_yC8zigTP1s7i8q_atwUNylUFbgSZVBLiWhLoSmBkgqcyM-WXjnVQXnuj-tgdpKT9bVfg72pw0l5l3bi4gu7jPSm8DdAX1wf77cAKsTrli-xTI9692xw7YdmPT6Mjd0rpUueOA5L7SwBYAlUz0OuADDeqcf5FVx2E5W',
    alt: 'Atelier Canvas and Leather Tote',
    isTrending: true,
    description:
      'Daily carryall cut from heavyweight 18oz waxed cotton canvas with full-grain bridle leather straps, solid brass rivets, and a padded sleeve sized for 15-inch laptops.',
    variants: ['Natural / Cognac', 'Stone / Charcoal'],
    details: [
      'Fits up to 15" laptop + daily essentials',
      'Water-repellent organic waxed canvas',
      'Reinforced base and interior zippered pocket',
    ],
  },
  {
    id: 'studio-anc-headphones',
    name: 'Studio ANC Wireless Headphones',
    category: 'Electronics',
    price: 279.0,
    originalPrice: 329.0,
    rating: 4.9,
    reviews: 342,
    badge: 'Best Seller',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrCxHrPEeJUXwiWcZbrgBxGM1mE_hLH3qkL_GW0KwEdIKxxUIgJ0uhiX6KPV7LYDyMFjUaC0BbNtRMmkVGHKOe23OGrJOBMgMnOxaP-6cgjEPM55PYRE20EXq0nq6ALLQ9Tc6ez86p_U-aEcTovW9Q4D6RLa0FHfQvo_R6TBJXfGTeNj-nEuQFd15z_DtzRu98UWmnca8OgDuhopIRsUyOfPEJxRT1_vr27eVYZ5HkWUD-HAl97uSSjJUA',
    alt: 'Studio ANC Wireless Headphones',
    isBestSeller: true,
    description:
      'Reference-tuned over-ear headphones engineered with custom 40mm dynamic drivers, hybrid active noise cancellation, and lambskin-soft memory foam ear cushions.',
    variants: ['Warm Charcoal', 'Sandstone Silver', 'Brushed Bronze'],
    details: [
      'Up to 42 hours wireless playback with ANC on',
      'USB-C fast charge (10 min for 5 hours)',
      'Multipoint Bluetooth 5.3 + hard-shell travel case',
    ],
  },
  {
    id: 'botanical-renewal-serum',
    name: 'Botanical Renewal Serum',
    category: 'Beauty',
    price: 84.0,
    rating: 4.8,
    reviews: 215,
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrBZj8_NYd5aBHd1vITkHfXDe2vjTzEjQ94rUtYk44dBpgVoQv_AMICSPzG0oEdL20CMwJu-8waKBEY3pFG7uIQpiAvX6_4Bs-mE0LcoRtOqIYcasVLU4n1RExgXbTmpQN0oG0OY3dxv1ipfduYBoi2v19x6W1JAx4TQ8pQsOlFWG8jirmWTlWO6kq4k4tfrFXKlJKjkpGvZEmht3VbMRiipBb3p2gYXFFz1sxQMZ9lYZn3fHA',
    alt: 'Botanical Renewal Serum',
    isBestSeller: true,
    description:
      'Concentrated cold-pressed elixir formulated with bakuchiol, rosehip seed oil, and stabilized vitamin C to restore luminosity and support the skin barrier without irritation.',
    variants: ['30 ml', '50 ml'],
    details: [
      'Dermatologist tested · Vegan & fragrance-free',
      'UV-protective apothecary amber glass bottle',
      'Sustainably harvested botanical actives',
    ],
  },
  {
    id: 'fluted-ceramic-vessel-set',
    name: 'Fluted Ceramic Vessel Set',
    category: 'Home & Living',
    price: 92.0,
    originalPrice: 115.0,
    rating: 4.9,
    reviews: 167,
    badge: '20% OFF',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrDGSZFi6zg1BtBQMgVHfeauaFjzE_iOA_tMIx2BznSpFbx9-XAP8Bv4PjDlXt-1rDoS2s-esitm_48-d8mM7oYuUPkisFlMQ_tY36nzbHm22_AFpoOIFpI_b_-UG7OYti-gBjZsS1DoftpxhFuaDzjiYdYmRxT5ExFycJvKgBdsF-85G-YSXLO4cOa6EyLFvmx81ta07NvW8mYk8GY5dtjnQqDqdkkfsGxa-kyAuk1C3Q',
    alt: 'Fluted Ceramic Vessel Set',
    isBestSeller: true,
    description:
      'Trio of wheel-thrown stoneware vases finished in a tactile matte bone glaze. Subtle architectural fluting catches shifting daylight across dining tables and open shelving.',
    variants: ['Matte Bone (Set of 3)', 'Warm Clay (Set of 3)'],
    details: [
      'Hand-finished high-fire matte stoneware',
      'Watertight interior glaze for fresh stems',
      'Heights: 14cm, 20cm, and 26cm',
    ],
  },
  {
    id: 'minimalist-calfskin-sneakers',
    name: 'Minimalist Calfskin Sneakers',
    category: 'Footwear',
    price: 195.0,
    rating: 4.8,
    reviews: 189,
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrB0cfViY8HnxS7sUX8bXm00f-ANRfd7OHYWn5O8KiK1vJvVaNHmJF8o3PqGb406JJ2al7e3RrG98jLLWWU6ExNm02sRshQ2m7MA0ziNczfasor9SGKPQU9Ag8hMxhGVPL7LX_pJaw5-tRrrINKuDDePN_LB4yoCQrnEbInTC31angdUxSD623iJjhuI-IIdg-sSc2CUFPAPTuU7gkyYJmG_OfXEm22kTbTt6Adu888aLXBuB5I',
    alt: 'Minimalist Calfskin Sneakers',
    isBestSeller: true,
    description:
      'Hand-stitched low-top sneakers crafted in northern Portugal from supple full-grain Italian calfskin with tonal waxed laces and a durable stitched Margom rubber cupsole.',
    variants: ['EU 38', 'EU 39', 'EU 40', 'EU 41', 'EU 42', 'EU 43', 'EU 44'],
    details: [
      'LWG Gold-rated Italian calfskin upper',
      'Breathable leather lining & cushioned footbed',
      'Resoleable stitched natural rubber outsole',
    ],
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 'clara',
    quote:
      '"The Cashmere Blazer arrived in two days wrapped in linen tissue. The tailoring rivals boutiques twice the price."',
    author: 'Clara Lindqvist',
    location: 'Stockholm, Sweden',
    rating: 5,
  },
  {
    id: 'marcus',
    quote:
      '"Cleanest checkout experience I\'ve used. The Studio ANC Headphones sound warm and balanced straight out of the box."',
    author: 'Marcus Vance',
    location: 'Toronto, Canada',
    rating: 5,
  },
  {
    id: 'amara',
    quote:
      '"Every Home & Living piece feels intentional. Customer support helped me update my delivery address in minutes."',
    author: 'Amara Okafor',
    location: 'London, United Kingdom',
    rating: 5,
  },
];

export const COUPONS: Record<string, { rate: number; label: string }> = {
  EASE20: { rate: 0.2, label: '20% off signature order' },
  WELCOME15: { rate: 0.15, label: '15% off first order' },
};

export const INITIAL_CART: CartItem[] = [
  { productId: 'tailored-cashmere-blazer', variant: 'M', qty: 1 },
  { productId: 'studio-anc-headphones', variant: 'Warm Charcoal', qty: 1 },
];

export const INITIAL_WISHLIST: string[] = [
  'aurelia-chrono-watch',
  'studio-anc-headphones',
];

export const INITIAL_ORDERS: OrderRecord[] = [
  {
    id: 'SE-2026-1042',
    date: 'December 12, 2026',
    status: 'Delivered',
    items: [
      {
        name: 'Fluted Ceramic Vessel Set',
        variant: 'Matte Bone (Set of 3)',
        qty: 1,
        price: 92.0,
      },
    ],
    subtotal: 92.0,
    discount: 0,
    shipping: 12.0,
    total: 104.0,
    shippingName: 'Elena Vance',
    shippingAddress: '418 Mercer St, Suite 4B, New York, NY 10012',
    paymentMethod: 'Card ending in 4242',
  },
];

export const FREE_SHIPPING_THRESHOLD = 150;
export const STANDARD_SHIPPING_FEE = 12;
