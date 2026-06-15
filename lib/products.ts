export interface ProductColor {
  name: string;
  hex: string;
  slug: string;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  shortName: string;
  sku: string;
  price: number;
  description: string;
  longDescription: string;
  features: string[];
  colors: ProductColor[];
  sizes: string[] | null;
  category: string;
  isBestSeller?: boolean;
  isNew?: boolean;
  collections: string[];
}

export const LUNA_COLORS: Record<string, ProductColor> = {
  eclipse_black: { name: 'Eclipse Black', hex: '#1a1a1a', slug: 'eclipse-black' },
  midnight_navy: { name: 'Midnight Navy', hex: '#1a2744', slug: 'midnight-navy' },
  gun_metal: { name: 'Gun Metal Gray', hex: '#4a4f54', slug: 'gun-metal-gray' },
  moss_green: { name: 'Moss Green', hex: '#5a6b4a', slug: 'moss-green' },
  ice_white: { name: 'Ice White', hex: '#f0f0ee', slug: 'ice-white' },
  cool_blue: { name: 'Cool Blue', hex: '#c8d8e8', slug: 'cool-blue' },
  garnet_red: { name: 'Garnet Red', hex: '#7a1a24', slug: 'garnet-red' },
  slate_gray: { name: 'Slate Gray', hex: '#8a8f94', slug: 'slate-gray' },
  nova_blue: { name: 'Nova Blue', hex: '#1a3a8a', slug: 'nova-blue' },
  coco_brown: { name: 'Coco Brown', hex: '#5a3a24', slug: 'coco-brown' },
  canyon_orange: { name: 'Canyon Orange', hex: '#d47a3a', slug: 'canyon-orange' },
  stone_white: { name: 'Stone White', hex: '#f5f0e8', slug: 'stone-white' },
};

export const products: Product[] = [
  {
    id: 'LNA00005',
    slug: 'luna-tracer-v1-trucker-hat',
    name: 'LUNA Tracer-V1 Trucker Hat',
    shortName: 'Tracer-V1 Trucker Hat',
    sku: 'LNA00005',
    price: 38,
    description: 'Designed for motion, with the intent for movement. Together, a meaning.',
    longDescription: 'Designed for motion, with the intent for movement. Together, a meaning. The Tracer-V1 Trucker Hat captures performance in its purest form—structured, breathable, and effortlessly refined. Whether you\'re training, traveling, or simply moving through your day, the Tracer-V1 adapts to your environment with precision and ease.',
    features: ['Adjustable snapback', 'Mesh ventilation panels', 'Curved brim', 'Lightweight construction', 'Tonal logo embroidery'],
    colors: [LUNA_COLORS.eclipse_black, LUNA_COLORS.midnight_navy, LUNA_COLORS.gun_metal, LUNA_COLORS.moss_green],
    sizes: null,
    category: 'Accessories',
    isBestSeller: true,
    isNew: false,
    collections: ['calm', 'eclipse', 'balanced', 'essence'],
  },
  {
    id: 'LNA00003',
    slug: 'luna-element-v1-training-tee',
    name: 'LUNA Element-V1 Training Tee',
    shortName: 'Element-V1 Training Tee',
    sku: 'LNA00003',
    price: 55,
    description: 'The Element-V1 redefines what a performance tee should feel like.',
    longDescription: 'The Element-V1 Training Tee redefines what a performance tee should feel like. Engineered with four-way stretch and advanced moisture control, it moves with you through every rep, every set, every moment. The soft-touch fabric sits close to the body without restriction, delivering a refined silhouette that transitions effortlessly from the gym to everyday life.',
    features: ['Four-way stretch fabric', 'Advanced moisture control', 'Lightweight construction', 'Soft-touch finish', 'Everyday versatility'],
    colors: [LUNA_COLORS.eclipse_black, LUNA_COLORS.midnight_navy, LUNA_COLORS.gun_metal, LUNA_COLORS.moss_green, LUNA_COLORS.ice_white, LUNA_COLORS.cool_blue, LUNA_COLORS.garnet_red, LUNA_COLORS.slate_gray, LUNA_COLORS.stone_white, LUNA_COLORS.canyon_orange],
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
    category: 'Tops',
    isBestSeller: true,
    isNew: false,
    collections: ['calm', 'eclipse', 'balanced', 'serene', 'bliss', 'pure', 'essence', 'desire'],
  },
  {
    id: 'LNA00001',
    slug: 'halo-v1-motion-short',
    name: 'Halo V1-Motion Short 5"',
    shortName: 'Halo V1-Motion Short',
    sku: 'LNA00001',
    price: 68,
    description: 'Redefining performance shorts with a 5" inseam that balances coverage and mobility.',
    longDescription: 'The Halo V1-Motion Short redefines performance shorts with a 5" inseam that balances coverage and mobility. Built with four-way stretch fabric and breathable mesh panels, they\'re engineered for training, travel, and everything in between. Zipper pockets secure your essentials while moisture-wicking technology keeps you cool under pressure.',
    features: ['Four-way stretch fabric', 'Breathable mesh panels', 'Secure zipper pockets', 'Moisture-wicking technology', 'Lightweight construction'],
    colors: [LUNA_COLORS.eclipse_black, LUNA_COLORS.midnight_navy, LUNA_COLORS.gun_metal, LUNA_COLORS.moss_green, LUNA_COLORS.ice_white, LUNA_COLORS.cool_blue, LUNA_COLORS.garnet_red, LUNA_COLORS.slate_gray, LUNA_COLORS.stone_white, LUNA_COLORS.canyon_orange],
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
    category: 'Shorts',
    isBestSeller: true,
    isNew: true,
    collections: ['calm', 'eclipse', 'balanced', 'serene', 'bliss', 'pure', 'essence', 'desire'],
  },
  {
    id: 'LNA00002',
    slug: 'orbit-v1-heavyweight-hoodie',
    name: 'Orbit-V1 Heavyweight Hoodie',
    shortName: 'Orbit-V1 Hoodie',
    sku: 'LNA00002',
    price: 89.99,
    description: 'Built for the moments between movement.',
    longDescription: 'The Orbit-V1 Heavyweight Hoodie is built for the moments between movement. Crafted from premium heavyweight fleece, it wraps you in warmth without sacrificing form. The relaxed silhouette and double-lined hood create a refined, effortless look that moves seamlessly from the studio to the street. Every stitch is a commitment to quality.',
    features: ['Premium heavyweight fleece', 'Double-lined hood', 'Kangaroo pocket', 'Relaxed oversized fit', 'Premium ribbed cuffs and hem'],
    colors: [LUNA_COLORS.eclipse_black, LUNA_COLORS.midnight_navy, LUNA_COLORS.gun_metal, LUNA_COLORS.moss_green, LUNA_COLORS.ice_white, LUNA_COLORS.garnet_red, LUNA_COLORS.slate_gray, LUNA_COLORS.stone_white, LUNA_COLORS.coco_brown],
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
    category: 'Hoodies',
    isBestSeller: true,
    isNew: false,
    collections: ['calm', 'eclipse', 'balanced', 'serene', 'essence', 'desire'],
  },
  {
    id: 'LNA00004',
    slug: 'focusform-v1-sweatpants',
    name: 'FocusFORM-V1 Sweatpants',
    shortName: 'FocusFORM-V1 Sweatpants',
    sku: 'LNA00004',
    price: 82,
    description: 'The perfect marriage of structure and comfort.',
    longDescription: 'The FocusFORM-V1 Sweatpants deliver the perfect marriage of structure and comfort. Built from heavyweight double-knit fleece with an athletic taper, they move with precision through every stride. A hidden drawcord maintains a clean silhouette, while zipper pockets and articulated knees ensure form follows function at every step.',
    features: ['Heavyweight double-knit fleece', 'Athletic tapered fit', 'Hidden drawcord waistband', 'Secure zipper pockets', 'Articulated knees for mobility'],
    colors: [LUNA_COLORS.eclipse_black, LUNA_COLORS.midnight_navy, LUNA_COLORS.gun_metal, LUNA_COLORS.moss_green, LUNA_COLORS.ice_white, LUNA_COLORS.garnet_red, LUNA_COLORS.slate_gray, LUNA_COLORS.stone_white, LUNA_COLORS.coco_brown],
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
    category: 'Bottoms',
    isBestSeller: false,
    isNew: true,
    collections: ['calm', 'eclipse', 'balanced', 'serene', 'essence', 'desire'],
  },
];

export function getProductBySlug(slug: string): Product | undefined {
  return products.find(p => p.slug === slug);
}

export function getProductsByCollection(collectionSlug: string): Product[] {
  return products.filter(p => p.collections.includes(collectionSlug));
}

export function getBestSellers(): Product[] {
  return products.filter(p => p.isBestSeller);
}
