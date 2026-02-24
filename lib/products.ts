export interface Product {
  id: string
  slug: string
  name: string
  nameZh: string
  category: 'sticks' | 'coils' | 'chips' | 'accessories'
  categoryLabel: string
  price: number
  originalPrice?: number
  images: string[]
  description: string
  longDescription: string
  origin: string
  weight: string
  burnTime: string
  quantity: string
  rating: number
  reviewCount: number
  inStock: boolean
  featured: boolean
  isNew: boolean
  tags: string[]
  details: { label: string; value: string }[]
  reviews: { author: string; country: string; rating: number; comment: string; date: string }[]
}

export const PRODUCTS: Product[] = [
  {
    id: '1',
    slug: 'vietnam-premium-agarwood-sticks',
    name: 'Vietnam Premium Agarwood Sticks',
    nameZh: '越南顶级沉香线香',
    category: 'sticks',
    categoryLabel: 'Incense Sticks',
    price: 68,
    originalPrice: 88,
    images: [
      'https://images.unsplash.com/photo-1617791160588-241658ad0a23?w=800&q=80',
      'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=800&q=80',
    ],
    description: 'Hand-crafted from the finest Vietnamese Aquilaria crassna wood, these premium incense sticks carry a deep, resinous fragrance with subtle sweet notes.',
    longDescription: 'Sourced directly from the pristine forests of Nha Trang, Vietnam, these hand-rolled incense sticks represent the pinnacle of agarwood artistry. Each stick contains a high resin concentration of over 12%, ensuring a rich, complex aroma profile that unfolds gradually over 45–60 minutes of burn time. The scent begins with warm, woody base notes before revealing subtle floral and balsamic heart notes, finishing with a clean, lingering sweetness. Perfect for meditation, ceremonial use, or simply elevating your living space.',
    origin: 'Nha Trang, Vietnam',
    weight: '50g',
    burnTime: '45–60 min',
    quantity: '30 sticks',
    rating: 4.9,
    reviewCount: 128,
    inStock: true,
    featured: true,
    isNew: false,
    tags: ['premium', 'vietnam', 'meditation', 'bestseller'],
    details: [
      { label: 'Wood Species', value: 'Aquilaria crassna' },
      { label: 'Resin Content', value: '≥ 12%' },
      { label: 'Diameter', value: '3 mm' },
      { label: 'Length', value: '22 cm' },
      { label: 'Processing', value: 'Hand-rolled, natural binder' },
      { label: 'Certificate', value: 'CITES II compliant' },
    ],
    reviews: [
      { author: 'James T.', country: 'US', rating: 5, comment: 'The most authentic agarwood incense I have ever experienced. The resinous depth is unparalleled.', date: '2025-11-20' },
      { author: 'Sophia W.', country: 'UK', rating: 5, comment: 'Absolutely divine. I use these for my morning meditation and the scent creates a truly sacred atmosphere.', date: '2025-10-15' },
      { author: 'Kenji M.', country: 'JP', rating: 5, comment: 'Superior quality. Reminds me of traditional Japanese kodo practice. Highly recommended.', date: '2025-09-08' },
    ],
  },
  {
    id: '2',
    slug: 'kynam-grade-wood-chips',
    name: 'Kynam Grade Agarwood Chips',
    nameZh: '奇楠级沉香木片',
    category: 'chips',
    categoryLabel: 'Wood Chips',
    price: 298,
    images: [
      'https://images.unsplash.com/photo-1559825481-12a05cc00344?w=800&q=80',
      'https://images.unsplash.com/photo-1617791160588-241658ad0a23?w=800&q=80',
    ],
    description: 'Ultra-rare Kynam (奇楠) grade agarwood chips from the Hainan island. The rarest and most precious form of agarwood in the world.',
    longDescription: 'Kynam, known as "Qi Nan" in Chinese, is the most revered and rarest grade of agarwood. These hand-selected chips from Hainan Island exhibit the characteristic "five tastes in one" phenomenon — simultaneously sweet, bitter, sour, salty, and pungent — a hallmark of genuine Kynam quality. Used in Japanese kodo ceremonies and prized by collectors and connoisseurs worldwide, Kynam chips are traditionally burned on a mica plate over low-heat charcoal to release their full aromatic spectrum without combustion. Each piece has been carefully graded and authenticated.',
    origin: 'Hainan Island, China',
    weight: '5g',
    burnTime: 'N/A (heated)',
    quantity: '5g premium chips',
    rating: 5.0,
    reviewCount: 47,
    inStock: true,
    featured: true,
    isNew: false,
    tags: ['kynam', 'rare', 'collector', 'hainan', 'premium'],
    details: [
      { label: 'Grade', value: 'Kynam (奇楠)' },
      { label: 'Origin', value: 'Hainan Island, China' },
      { label: 'Color', value: 'Deep amber to black' },
      { label: 'Resin Content', value: '≥ 40%' },
      { label: 'Authentication', value: 'Expert certified' },
      { label: 'Usage', value: 'Heated on mica plate' },
    ],
    reviews: [
      { author: 'Robert C.', country: 'US', rating: 5, comment: 'I have been collecting agarwood for 15 years. This is the real Kynam. The five-taste phenomenon is genuinely present.', date: '2025-12-01' },
      { author: 'Lin H.', country: 'SG', rating: 5, comment: '正宗奇楠，香气层次丰富，值得收藏。快递包装也非常精美。', date: '2025-11-15' },
    ],
  },
  {
    id: '3',
    slug: 'cambodia-wild-coil-incense',
    name: 'Cambodia Wild Agarwood Coils',
    nameZh: '柬埔寨野生沉香盘香',
    category: 'coils',
    categoryLabel: 'Coil Incense',
    price: 45,
    images: [
      'https://images.unsplash.com/photo-1557456170-0cf4f4d0d362?w=800&q=80',
      'https://images.unsplash.com/photo-1559825481-12a05cc00344?w=800&q=80',
    ],
    description: 'Long-burning coil incense crafted from wild-harvested Cambodian agarwood. Each coil burns for 3–4 hours, ideal for large spaces and extended ceremonies.',
    longDescription: 'Wild-harvested from the ancient Cardamom Mountains of Cambodia, these premium coil incense pieces represent centuries of traditional forest knowledge. The wild agarwood used in these coils has naturally matured over decades within the living tree, resulting in a complex, multi-layered fragrance profile that is impossible to replicate with cultivated wood. Each coil is hand-formed and naturally dried, then individually wrapped in archival paper to preserve its integrity. The 3–4 hour burn time makes these coils ideal for space purification, extended meditation sessions, or ceremonial use.',
    origin: 'Cardamom Mountains, Cambodia',
    weight: '180g',
    burnTime: '3–4 hours',
    quantity: '12 coils',
    rating: 4.8,
    reviewCount: 89,
    inStock: true,
    featured: true,
    isNew: false,
    tags: ['wild', 'cambodia', 'coils', 'long-burning'],
    details: [
      { label: 'Wood Species', value: 'Aquilaria malaccensis' },
      { label: 'Harvest Type', value: 'Wild-harvested' },
      { label: 'Coil Diameter', value: '11 cm' },
      { label: 'Thickness', value: '2.5 mm' },
      { label: 'Binder', value: 'Natural makko powder' },
      { label: 'Certificate', value: 'CITES I certified' },
    ],
    reviews: [
      { author: 'Maria S.', country: 'ES', rating: 5, comment: 'The scent fills my entire living room with such a calming energy. I burn one every evening.', date: '2025-11-28' },
      { author: 'Chen W.', country: 'AU', rating: 4, comment: 'Great quality coils with long burn time. The fragrance is complex and beautiful.', date: '2025-10-20' },
    ],
  },
  {
    id: '4',
    slug: 'malaysia-sinking-grade-chips',
    name: 'Malaysia Sinking Grade Wood Chips',
    nameZh: '马来西亚沉水级沉香',
    category: 'chips',
    categoryLabel: 'Wood Chips',
    price: 158,
    images: [
      'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=800&q=80',
      'https://images.unsplash.com/photo-1617791160588-241658ad0a23?w=800&q=80',
    ],
    description: '"Sinking grade" agarwood — so dense with resin it sinks in water. The highest wild-grade classification, delivering extraordinary aromatic intensity.',
    longDescription: 'The "sinking grade" (沉水) designation is awarded only to agarwood so saturated with precious resin that it sinks completely in water — a quality threshold achieved by fewer than 2% of harvested wood. This Malaysian sinking-grade agarwood from the ancient forests of Pahang state exhibits extraordinary resin density of over 35%, resulting in an intense, warm, and complex aroma that evolves beautifully when heated. Rich in sesquiterpenes, these chips are treasured by collectors and perfumers alike. Each piece is hand-selected by our master agarwood authenticator.',
    origin: 'Pahang, Malaysia',
    weight: '10g',
    burnTime: 'N/A (heated)',
    quantity: '10g select pieces',
    rating: 4.9,
    reviewCount: 73,
    inStock: true,
    featured: false,
    isNew: true,
    tags: ['sinking-grade', 'malaysia', 'collector', 'premium'],
    details: [
      { label: 'Grade', value: 'Sinking (沉水)' },
      { label: 'Specific Gravity', value: '> 1.0 g/cm³' },
      { label: 'Resin Content', value: '≥ 35%' },
      { label: 'Wood Species', value: 'Aquilaria malaccensis' },
      { label: 'Forest Source', value: 'Wild, secondary growth' },
      { label: 'Certificate', value: 'CITES II compliant' },
    ],
    reviews: [
      { author: 'Ahmed K.', country: 'AE', rating: 5, comment: 'Exceptional quality. The aroma when heated is intoxicating. Worth every penny.', date: '2025-12-10' },
      { author: 'Nathalie B.', country: 'FR', rating: 5, comment: 'I am a perfumer and use this for creating my luxury oud-based fragrances. Superb raw material.', date: '2025-11-05' },
    ],
  },
  {
    id: '5',
    slug: 'incense-burner-brass',
    name: 'Hand-Hammered Brass Incense Burner',
    nameZh: '手工锻造黄铜香炉',
    category: 'accessories',
    categoryLabel: 'Accessories',
    price: 128,
    images: [
      'https://images.unsplash.com/photo-1561409106-46fc05eefb91?w=800&q=80',
      'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=800&q=80',
    ],
    description: 'A masterfully hand-hammered brass incense burner, crafted by artisans in Suzhou. Compatible with all incense formats — sticks, coils, and chips.',
    longDescription: 'This exquisite incense burner is handcrafted by fourth-generation bronze artisans in Suzhou, China\'s "Venice of the East." Each piece takes over 12 hours of skilled hand-hammering to complete, resulting in a unique surface texture that catches light beautifully. The burner features a traditional "cloud and dragon" motif on the lid, with precision-drilled ventilation holes calibrated to create the ideal air flow for both stick and coil incense. The interior ash tray is removable for easy cleaning. Comes in an elegant gift box with a certificate of authenticity.',
    origin: 'Suzhou, China',
    weight: '280g',
    burnTime: 'N/A',
    quantity: '1 burner',
    rating: 4.8,
    reviewCount: 156,
    inStock: true,
    featured: false,
    isNew: false,
    tags: ['burner', 'brass', 'artisan', 'gift'],
    details: [
      { label: 'Material', value: 'Pure brass (H62)' },
      { label: 'Dimensions', value: '12 × 12 × 8 cm' },
      { label: 'Weight', value: '280g' },
      { label: 'Finish', value: 'Antique patina' },
      { label: 'Compatible', value: 'Sticks, coils, chips' },
      { label: 'Includes', value: 'Gift box + ash sand' },
    ],
    reviews: [
      { author: 'Isabella R.', country: 'IT', rating: 5, comment: 'A true work of art. The craftsmanship is extraordinary. It is displayed prominently in my home.', date: '2025-10-30' },
      { author: 'Thomas N.', country: 'DE', rating: 5, comment: 'Perfect gift. My wife was speechless. The packaging was as beautiful as the burner itself.', date: '2025-09-25' },
    ],
  },
  {
    id: '6',
    slug: 'indonesia-borneo-sticks',
    name: 'Borneo Reserve Incense Sticks',
    nameZh: '婆罗洲储备林沉香线香',
    category: 'sticks',
    categoryLabel: 'Incense Sticks',
    price: 42,
    images: [
      'https://images.unsplash.com/photo-1617791160588-241658ad0a23?w=800&q=80',
      'https://images.unsplash.com/photo-1559825481-12a05cc00344?w=800&q=80',
    ],
    description: 'Sustainably sourced from certified agarwood plantations in Borneo, these incense sticks deliver a lighter, sweeter profile perfect for everyday use.',
    longDescription: 'Crafted from plantation-grown Aquilaria microcarpa from our certified sustainable forest in Kalimantan, Borneo, these incense sticks offer an accessible entry into the world of genuine agarwood fragrance. The Borneo variety is characterized by a lighter, greener opening note with a warm, sweet dry-down that is distinct from the heavier Vietnamese and Cambodian varieties. Our plantation agarwood is inoculated using traditional methods and harvested after a minimum of 8 years, ensuring meaningful resin development. A portion of each sale supports local reforestation initiatives.',
    origin: 'Kalimantan, Indonesia',
    weight: '60g',
    burnTime: '40–55 min',
    quantity: '40 sticks',
    rating: 4.7,
    reviewCount: 214,
    inStock: true,
    featured: false,
    isNew: true,
    tags: ['sustainable', 'borneo', 'everyday', 'value'],
    details: [
      { label: 'Wood Species', value: 'Aquilaria microcarpa' },
      { label: 'Certification', value: 'FSC certified plantation' },
      { label: 'Resin Content', value: '≥ 6%' },
      { label: 'Diameter', value: '3 mm' },
      { label: 'Length', value: '24 cm' },
      { label: 'Initiative', value: '5% supports reforestation' },
    ],
    reviews: [
      { author: 'Sara P.', country: 'CA', rating: 5, comment: 'Great everyday incense. The scent is lighter and fresh — perfect for my home office.', date: '2025-12-05' },
      { author: 'Erik L.', country: 'SE', rating: 4, comment: 'Good quality and I appreciate the sustainable sourcing. Lovely fragrance.', date: '2025-11-18' },
    ],
  },
  {
    id: '7',
    slug: 'luxury-gift-set',
    name: 'Agarwood Luxury Gift Set',
    nameZh: '沉香奢华礼盒套装',
    category: 'accessories',
    categoryLabel: 'Gift Sets',
    price: 188,
    originalPrice: 235,
    images: [
      'https://images.unsplash.com/photo-1512436991641-6745cdb1723f?w=800&q=80',
      'https://images.unsplash.com/photo-1617791160588-241658ad0a23?w=800&q=80',
    ],
    description: 'A curated collection of our finest agarwood products presented in a handcrafted rosewood gift box. The perfect luxury gift.',
    longDescription: 'The Chen Xiang luxury gift set brings together our most celebrated products in a single, beautifully presented package. Enclosed in a handcrafted rosewood box with dovetail joinery and a silk-lined interior, this set includes 10 pieces of Vietnam Premium sticks, 5g of Malaysia Sinking Grade chips, one hand-hammered brass travel burner, and a mica heating plate. Each component is individually wrapped in archival tissue paper. The set is accompanied by our illuminated product guide and a personal certificate signed by our master agarwood authenticator. An unforgettable gift for discerning connoisseurs.',
    origin: 'Multi-origin curated set',
    weight: '320g total',
    burnTime: 'Varies',
    quantity: '1 complete gift set',
    rating: 5.0,
    reviewCount: 92,
    inStock: true,
    featured: true,
    isNew: false,
    tags: ['gift', 'luxury', 'set', 'rosewood', 'curated'],
    details: [
      { label: 'Box Material', value: 'Handcrafted rosewood' },
      { label: 'Includes', value: '10 premium sticks + 5g chips + burner + mica plate' },
      { label: 'Lining', value: 'Hand-stitched silk' },
      { label: 'Certificate', value: 'Signed authenticity card' },
      { label: 'Gift Wrapping', value: 'Complimentary' },
      { label: 'Personalization', value: 'Available on request' },
    ],
    reviews: [
      { author: 'David H.', country: 'US', rating: 5, comment: 'Bought this as a corporate gift. The presentation was impeccable and the recipients were thoroughly impressed.', date: '2025-12-15' },
      { author: 'Yuki T.', country: 'JP', rating: 5, comment: 'A perfect gift for my father\'s 70th birthday. The rosewood box is stunning and the incense extraordinary.', date: '2025-11-22' },
    ],
  },
  {
    id: '8',
    slug: 'myanmar-forest-sticks',
    name: 'Myanmar Ancient Forest Sticks',
    nameZh: '缅甸古森林沉香线香',
    category: 'sticks',
    categoryLabel: 'Incense Sticks',
    price: 52,
    images: [
      'https://images.unsplash.com/photo-1615811361523-6bd03d7748e7?w=800&q=80',
      'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=800&q=80',
    ],
    description: 'Wild-harvested from the untouched forests of Myanmar\'s Kachin State. A uniquely earthy, deep profile with animalic undertones beloved by oud connoisseurs.',
    longDescription: 'Myanmar\'s Kachin State harbors some of the last remaining stands of wild Aquilaria malaccensis in the world. The agarwood from this region is legendary for its unique character — a deep, dark, resinous base overlaid with compelling earthy and animalic facets that oud lovers prize above all others. Our sourcing partner in Myitkyina works exclusively with licensed forest cooperatives, ensuring that each batch is legally harvested with full documentation. These sticks represent an increasingly rare opportunity to experience Myanmar agarwood before supply becomes even more restricted.',
    origin: 'Kachin State, Myanmar',
    weight: '45g',
    burnTime: '50–65 min',
    quantity: '25 sticks',
    rating: 4.8,
    reviewCount: 61,
    inStock: true,
    featured: false,
    isNew: false,
    tags: ['wild', 'myanmar', 'dark', 'earthy', 'oud'],
    details: [
      { label: 'Wood Species', value: 'Aquilaria malaccensis' },
      { label: 'Harvest', value: 'Licensed wild harvest' },
      { label: 'Resin Content', value: '≥ 10%' },
      { label: 'Fragrance Profile', value: 'Earthy, dark, animalic' },
      { label: 'Length', value: '22 cm' },
      { label: 'Certificate', value: 'CITES II compliant' },
    ],
    reviews: [
      { author: 'Hassan A.', country: 'SA', rating: 5, comment: 'A very "oud-like" incense. Dark, deep, complex. This is for serious fragrance lovers.', date: '2025-10-10' },
      { author: 'Petra V.', country: 'NL', rating: 4, comment: 'Unique profile, quite different from Vietnamese varieties. Grew on me after several burns.', date: '2025-09-30' },
    ],
  },
]

export const CATEGORIES = [
  { id: 'sticks', label: 'Incense Sticks', labelZh: '线香', description: 'Traditional hand-rolled incense sticks for daily ritual and meditation' },
  { id: 'coils', label: 'Coil Incense', labelZh: '盘香', description: 'Long-burning coiled incense for extended ceremonies and large spaces' },
  { id: 'chips', label: 'Wood Chips', labelZh: '木片', description: 'Pure agarwood chips for heating on mica plates — the ultimate experience' },
  { id: 'accessories', label: 'Accessories', labelZh: '香具', description: 'Artisan incense burners, gift sets, and ceremonial accessories' },
]

export function getProductBySlug(slug: string): Product | undefined {
  return PRODUCTS.find((p) => p.slug === slug)
}

export function getProductsByCategory(category: string): Product[] {
  if (category === 'all') return PRODUCTS
  return PRODUCTS.filter((p) => p.category === category)
}

export function getFeaturedProducts(): Product[] {
  return PRODUCTS.filter((p) => p.featured)
}
