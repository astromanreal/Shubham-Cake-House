export const BUSINESS = {
  name: 'Shubham Cake House',
  tagline: 'Cakes, Full Meals & Grand Event Catering — All in One Place',
  category: 'Bakery, Food Restaurant (Non-Residential Hotel) & Event Catering',
  address: 'Chirki, Giridih, Jharkhand 825108',
  shortAddress: 'Chirki, Giridih 825108',
  coordinates: {
    lat: 24.0428365,
    lng: 86.1596491,
    label: '24.0428365, 86.1596491',
  },
  phoneDisplay: '+91 [Insert Business Phone Number]',
  phoneHref: 'tel:+910000000000',
  whatsappNumber: '910000000000',
  hours: 'Daily: 9:00 AM – 10:00 PM (Editable)',
  email: 'shubhamcakehouse.chirki@example.com',
  mapEmbedUrl:
    'https://maps.google.com/maps?q=24.0428365,86.1596491&t=k&z=20&ie=UTF8&iwloc=&output=embed',
  directionsUrl:
    'https://www.google.com/maps/dir/?api=1&destination=24.0428365,86.1596491',
  owner: {
    name: 'Shubham [Insert Full Name]',
    role: 'Founder & Head Baker (Editable Placeholder)',
    initials: 'SC',
    story:
      'Founded in the heart of Chirki, Giridih, Shubham Cake House began with a simple promise: every celebration and every family meal deserves honest ingredients, warm hospitality, and consistent taste. From hand-decorated birthday and wedding cakes to hearty dine-in Indian meals and full-scale event catering, our kitchen brings bakery craftsmanship and restaurant dining together under one roof.',
    quote:
      'Whether it is a 1 kg birthday cake or a 500-plate wedding feast, we prepare every order as if we are serving our own family.',
  },
} as const;

export const ASSETS = {
  heroFeast: '/src/assets/images/hero_bakery_feast_1798624283319.jpg',
  designerCake: '/src/assets/images/designer_celebration_cake_1798624283108.jpg',
  pastriesCounter: '/src/assets/images/bakery_pastries_counter_1798624284618.jpg',
  indianMeals: '/src/assets/images/indian_thali_meals_1798624283064.jpg',
  snacksChinese: '/src/assets/images/snacks_chinese_spread_1798624284478.jpg',
  eventCatering: '/src/assets/images/event_catering_setup_1798624284513.jpg',
} as const;

export type RoutePath = '/' | '/menu' | '/catering' | '/gallery' | '/contact';

export const NAV_LINKS: {label: string; path: RoutePath}[] = [
  {label: 'Home', path: '/'},
  {label: 'Menu', path: '/menu'},
  {label: 'Catering', path: '/catering'},
  {label: 'Gallery', path: '/gallery'},
  {label: 'Contact', path: '/contact'},
];

export type MenuCategory =
  | 'All Items'
  | 'Custom & Birthday Cakes'
  | 'Pastries & Bakery'
  | 'Snacks & Fast Food'
  | 'Chinese & Noodles'
  | 'Indian Main Course (Full Meals)'
  | 'Cold Drinks & Shakes';

export const MENU_CATEGORIES: MenuCategory[] = [
  'All Items',
  'Custom & Birthday Cakes',
  'Pastries & Bakery',
  'Snacks & Fast Food',
  'Chinese & Noodles',
  'Indian Main Course (Full Meals)',
  'Cold Drinks & Shakes',
];

export interface MenuItem {
  id: string;
  name: string;
  category: Exclude<MenuCategory, 'All Items'>;
  description: string;
  price: string;
  serving: string;
  isVeg: boolean;
  image?: string;
  featured?: boolean;
  tone?: 'chocolate' | 'amber' | 'rose' | 'espresso' | 'cream';
}

export const MENU_ITEMS: MenuItem[] = [
  // Custom & Birthday Cakes
  {
    id: 'cake-royal-truffle',
    name: 'Royal Chocolate Truffle Cake',
    category: 'Custom & Birthday Cakes',
    description: 'Rich layered chocolate sponge coated in glossy dark ganache and hand-curled chocolate shavings.',
    price: '₹550',
    serving: '500g (Editable)',
    isVeg: true,
    image: ASSETS.designerCake,
    featured: true,
  },
  {
    id: 'cake-butterscotch-crunch',
    name: 'Caramel Butterscotch Gateau',
    category: 'Custom & Birthday Cakes',
    description: 'Vanilla sponge stacked with golden praline crunch, whipped cream, and warm caramel drizzle.',
    price: '₹480',
    serving: '500g (Editable)',
    isVeg: true,
    image: ASSETS.heroFeast,
  },
  {
    id: 'cake-red-velvet',
    name: 'Classic Red Velvet Celebration',
    category: 'Custom & Birthday Cakes',
    description: 'Soft cocoa-kissed crimson layers paired with smooth cream cheese frosting and rose petals.',
    price: '₹620',
    serving: '500g (Editable)',
    isVeg: true,
    image: ASSETS.pastriesCounter,
  },
  {
    id: 'cake-wedding-tier',
    name: 'Two-Tier Custom Wedding Cake',
    category: 'Custom & Birthday Cakes',
    description: 'Made-to-order multi-tier cake crafted to match your wedding theme, colors, and preferred flavors.',
    price: '₹1,850',
    serving: '2 kg Base (Editable)',
    isVeg: true,
    image: ASSETS.designerCake,
  },

  // Pastries & Bakery
  {
    id: 'pastry-belgian-slice',
    name: 'Dark Chocolate Truffle Pastry',
    category: 'Pastries & Bakery',
    description: 'Single-serve moist dark chocolate cake layered with silky ganache frosting.',
    price: '₹70',
    serving: '1 Piece (Editable)',
    isVeg: true,
    image: ASSETS.pastriesCounter,
    featured: true,
  },
  {
    id: 'pastry-red-velvet',
    name: 'Red Velvet Cream Pastry',
    category: 'Pastries & Bakery',
    description: 'Velvety sponge with tangy-sweet whipped cream cheese frosting finished with red crumbs.',
    price: '₹85',
    serving: '1 Piece (Editable)',
    isVeg: true,
    image: ASSETS.pastriesCounter,
  },
  {
    id: 'pastry-black-forest',
    name: 'Black Forest Cherry Pastry',
    category: 'Pastries & Bakery',
    description: 'Chocolate sponge, fresh cream, sweet cherry compote, and chocolate flakes.',
    price: '₹65',
    serving: '1 Piece (Editable)',
    isVeg: true,
    tone: 'chocolate',
  },
  {
    id: 'bakery-veg-puff',
    name: 'Fresh Baked Paneer Patties',
    category: 'Pastries & Bakery',
    description: 'Golden flaky puff pastry stuffed with spiced cottage cheese and roasted herbs.',
    price: '₹40',
    serving: '1 Piece (Editable)',
    isVeg: true,
    tone: 'amber',
  },

  // Snacks & Fast Food
  {
    id: 'snack-paneer-sandwich',
    name: 'Grilled Paneer Club Sandwich',
    category: 'Snacks & Fast Food',
    description: 'Toasted jumbo bread packed with marinated paneer, veggies, cheese, and mint chutney.',
    price: '₹120',
    serving: '2 Halves (Editable)',
    isVeg: true,
    image: ASSETS.snacksChinese,
    featured: true,
  },
  {
    id: 'snack-spring-rolls',
    name: 'Crispy Veg Spring Rolls',
    category: 'Snacks & Fast Food',
    description: 'Crackling golden rolls filled with seasoned julienne vegetables served with tangy dip.',
    price: '₹110',
    serving: '6 Pieces (Editable)',
    isVeg: true,
    image: ASSETS.snacksChinese,
  },
  {
    id: 'snack-chicken-burger',
    name: 'Crispy Chicken Crunch Burger',
    category: 'Snacks & Fast Food',
    description: 'Golden fried chicken fillet with lettuce, onion rings, and smoky house mayo in a toasted bun.',
    price: '₹140',
    serving: '1 Burger (Editable)',
    isVeg: false,
    tone: 'espresso',
  },
  {
    id: 'snack-masala-fries',
    name: 'Peri-Peri Loaded Fries',
    category: 'Snacks & Fast Food',
    description: 'Double-fried potato crisps tossed in warm spice blend with creamy dipping sauce.',
    price: '₹95',
    serving: '1 Basket (Editable)',
    isVeg: true,
    tone: 'amber',
  },

  // Chinese & Noodles
  {
    id: 'chi-hakka-noodles',
    name: 'Wok-Tossed Veg Hakka Noodles',
    category: 'Chinese & Noodles',
    description: 'Classic smoky street-style noodles stir-fried with bell peppers, cabbage, and scallions.',
    price: '₹140',
    serving: 'Full Plate (Editable)',
    isVeg: true,
    image: ASSETS.snacksChinese,
    featured: true,
  },
  {
    id: 'chi-paneer-chilli',
    name: 'Chilli Paneer (Dry / Gravy)',
    category: 'Chinese & Noodles',
    description: 'Soft paneer cubes tossed in soy-garlic glaze, crunchy capsicum, and green chillies.',
    price: '₹190',
    serving: 'Full Plate (Editable)',
    isVeg: true,
    image: ASSETS.snacksChinese,
  },
  {
    id: 'chi-chicken-chowmein',
    name: 'Chicken Schezwan Noodles',
    category: 'Chinese & Noodles',
    description: 'Spicy stir-fried noodles loaded with shredded chicken, garlic, and roasted chilli paste.',
    price: '₹185',
    serving: 'Full Plate (Editable)',
    isVeg: false,
    tone: 'rose',
  },
  {
    id: 'chi-veg-manchurian',
    name: 'Veg Manchurian Gravy',
    category: 'Chinese & Noodles',
    description: 'Crisp vegetable dumplings simmered in savory ginger-garlic soy sauce.',
    price: '₹160',
    serving: 'Full Plate (Editable)',
    isVeg: true,
    tone: 'chocolate',
  },

  // Indian Main Course (Full Meals)
  {
    id: 'ind-paneer-butter',
    name: 'Paneer Butter Masala',
    category: 'Indian Main Course (Full Meals)',
    description: 'Cottage cheese simmered in a rich, creamy tomato-cashew gravy finished with butter.',
    price: '₹220',
    serving: 'Serves 2 (Editable)',
    isVeg: true,
    image: ASSETS.indianMeals,
    featured: true,
  },
  {
    id: 'ind-dal-makhani',
    name: 'Slow-Cooked Dal Makhani',
    category: 'Indian Main Course (Full Meals)',
    description: 'Black lentils slow-simmered overnight with aromatic spices, butter, and a swirl of fresh cream.',
    price: '₹170',
    serving: 'Serves 2 (Editable)',
    isVeg: true,
    image: ASSETS.indianMeals,
  },
  {
    id: 'ind-veg-biryani',
    name: 'Shubham Special Veg Dum Biryani',
    category: 'Indian Main Course (Full Meals)',
    description: 'Fragrant saffron basmati rice layered with spiced vegetables and served with chilled raita.',
    price: '₹195',
    serving: '1 Handi (Editable)',
    isVeg: true,
    image: ASSETS.indianMeals,
    featured: true,
  },
  {
    id: 'ind-butter-chicken',
    name: 'Classic Chicken Curry & Naan',
    category: 'Indian Main Course (Full Meals)',
    description: 'Homestyle spiced chicken masala paired with two hot tandoori butter naans.',
    price: '₹260',
    serving: 'Full Meal (Editable)',
    isVeg: false,
    image: ASSETS.heroFeast,
  },
  {
    id: 'ind-butter-naan',
    name: 'Tandoori Butter Naan',
    category: 'Indian Main Course (Full Meals)',
    description: 'Soft clay-oven flatbread brushed with melted butter and fresh chopped coriander.',
    price: '₹45',
    serving: '1 Piece (Editable)',
    isVeg: true,
    tone: 'cream',
  },

  // Cold Drinks & Shakes
  {
    id: 'drink-cold-coffee',
    name: 'Belgian Chocolate Cold Coffee',
    category: 'Cold Drinks & Shakes',
    description: 'Chilled espresso blended thick with milk, chocolate syrup, and velvety foam.',
    price: '₹110',
    serving: '300 ml (Editable)',
    isVeg: true,
    tone: 'espresso',
  },
  {
    id: 'drink-oreo-shake',
    name: 'Creamy Oreo Thick Shake',
    category: 'Cold Drinks & Shakes',
    description: 'Crushed chocolate cookies spun with vanilla ice cream and chilled milk.',
    price: '₹120',
    serving: '300 ml (Editable)',
    isVeg: true,
    tone: 'chocolate',
  },
  {
    id: 'drink-mango-shake',
    name: 'Fresh Mango Mastani',
    category: 'Cold Drinks & Shakes',
    description: 'Seasonal ripe mango puree topped with chilled ice cream and crunchy nuts.',
    price: '₹130',
    serving: '300 ml (Editable)',
    isVeg: true,
    tone: 'amber',
  },
  {
    id: 'drink-mint-mojito',
    name: 'Virgin Mint Lime Mojito',
    category: 'Cold Drinks & Shakes',
    description: 'Refreshing sparkler with muddled garden mint, fresh lime juice, and crushed ice.',
    price: '₹85',
    serving: '300 ml (Editable)',
    isVeg: true,
    tone: 'cream',
  },
];

export const HIGHLIGHTS = [
  {
    title: 'Fresh Custom Cakes',
    description: 'Handcrafted daily for birthdays, anniversaries, and weddings with eggless options available.',
    detail: 'Same-day & pre-order',
  },
  {
    title: 'Full Dine-In Food Hotel',
    description: 'Hearty Indian main courses, tandoori breads, crispy snacks, and wok-tossed Chinese meals.',
    detail: 'Family dining comfort',
  },
  {
    title: 'Bulk Event Supply',
    description: 'Dependable catering for weddings, receptions, community feasts, and corporate gatherings.',
    detail: '25 to 1,000+ guests',
  },
  {
    title: 'Hygienic Kitchen',
    description: 'Strict freshness checks, clean food preparation areas, and quality-sourced ingredients.',
    detail: 'Prepared fresh per order',
  },
];

export const CATERING_PACKAGES = [
  {
    id: 'birthday-combo',
    title: 'Birthday Party Combo',
    subtitle: 'Ideal for 20–50 guests · Editable Package',
    priceRange: 'From ₹4,500',
    image: ASSETS.designerCake,
    includes: [
      'Custom 2 kg birthday theme cake',
      'Fresh pastries & baked patties platter',
      'Veg hakka noodles & chilli paneer starter',
      'Chilled mocktails or cold coffee service',
    ],
  },
  {
    id: 'wedding-cake-sweets',
    title: 'Wedding Cake & Sweets',
    subtitle: 'Ideal for receptions & engagements · Editable Package',
    priceRange: 'From ₹8,500',
    image: ASSETS.eventCatering,
    includes: [
      'Multi-tier designer wedding cake (3 kg+)',
      'Assorted dessert counter & mini pastries',
      'Custom floral and ribbon cake presentation',
      'On-time venue delivery across Chirki & Giridih',
    ],
  },
  {
    id: 'full-event-meal',
    title: 'Full Event Meal Supply',
    subtitle: 'Ideal for 100–500+ guests · Editable Package',
    priceRange: 'From ₹260 / plate',
    image: ASSETS.indianMeals,
    includes: [
      'Welcome snacks & Indo-Chinese live starters',
      'Paneer butter masala, dal makhani & seasonal sabzi',
      'Saffron veg biryani, pulao & hot butter naan',
      'Dessert station with custom cake slices',
    ],
  },
  {
    id: 'custom-bulk-orders',
    title: 'Custom Bulk Orders',
    subtitle: 'Corporate meets, school functions & family feasts',
    priceRange: 'Custom Quote',
    image: ASSETS.snacksChinese,
    includes: [
      'Boxed snacks, patties, sandwiches & pastries',
      'Packed full-meal lunch & dinner trays',
      'Tailored vegetarian or mixed menus',
      'Flexible advance booking & batch scheduling',
    ],
  },
];

export const REVIEWS = [
  {
    id: 'rev-1',
    name: 'Anjali Verma',
    occasion: 'Daughter’s Birthday Cake · Chirki',
    quote:
      'Ordered a two-tier chocolate truffle cake and snacks for 40 guests. The cake looked elegant, tasted super fresh, and everything arrived right on schedule.',
    note: 'Sample Review (Editable)',
  },
  {
    id: 'rev-2',
    name: 'Rajesh Kumar',
    occasion: 'Family Dinner · Giridih',
    quote:
      'Love that we can enjoy proper paneer butter masala, naan, and biryani together, then pick up pastries for dessert without visiting two different shops.',
    note: 'Sample Review (Editable)',
  },
  {
    id: 'rev-3',
    name: 'Priya & Aman',
    occasion: 'Wedding Reception Catering',
    quote:
      'Shubham Cake House handled our reception cake and evening starter trays wonderfully. Warm service and generous portions for all our relatives.',
    note: 'Sample Review (Editable)',
  },
  {
    id: 'rev-4',
    name: 'Sandeep Mahto',
    occasion: 'Office Meeting Bulk Order',
    quote:
      'Clean packaging, crisp grilled sandwiches, fresh patties, and fair pricing. Our regular choice whenever we need bulk snacks in Chirki.',
    note: 'Sample Review (Editable)',
  },
];

export type GalleryCategory =
  | 'All'
  | 'Designer Cakes'
  | 'Dine-In Food & Meals'
  | 'Event Setups'
  | 'Interior & Counter';

export const GALLERY_CATEGORIES: GalleryCategory[] = [
  'All',
  'Designer Cakes',
  'Dine-In Food & Meals',
  'Event Setups',
  'Interior & Counter',
];

export interface GalleryItem {
  id: string;
  title: string;
  category: Exclude<GalleryCategory, 'All'>;
  caption: string;
  image: string;
  spanWide?: boolean;
}

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-1',
    title: 'Two-Tier Rose Gold Celebration Cake',
    category: 'Designer Cakes',
    caption: 'Custom ganache drip cake finished with chocolate curls, macarons, and delicate rose-gold leaf accents.',
    image: ASSETS.designerCake,
  },
  {
    id: 'gal-2',
    title: 'Signature Feast & Truffle Table',
    category: 'Interior & Counter',
    caption: 'Our signature pairing: warm North Indian main courses alongside freshly baked celebration cakes.',
    image: ASSETS.heroFeast,
    spanWide: true,
  },
  {
    id: 'gal-3',
    title: 'Grand Wedding & Birthday Buffet',
    category: 'Event Setups',
    caption: 'Complete brass chafing buffet setup centered around a custom multi-tier celebration cake.',
    image: ASSETS.eventCatering,
    spanWide: true,
  },
  {
    id: 'gal-4',
    title: 'Daily Fresh Pastry Display',
    category: 'Interior & Counter',
    caption: 'Belgian truffle, red velvet, butterscotch crunch, and classic black forest slices prepared fresh daily.',
    image: ASSETS.pastriesCounter,
  },
  {
    id: 'gal-5',
    title: 'Traditional Indian Full Meal Spread',
    category: 'Dine-In Food & Meals',
    caption: 'Creamy paneer butter masala, slow-cooked dal makhani, tandoori butter naan, and saffron veg biryani.',
    image: ASSETS.indianMeals,
  },
  {
    id: 'gal-6',
    title: 'Indo-Chinese & Café Snacks',
    category: 'Dine-In Food & Meals',
    caption: 'Wok-tossed veg hakka noodles, glossy chilli paneer, crispy spring rolls, and grilled club sandwiches.',
    image: ASSETS.snacksChinese,
  },
];
