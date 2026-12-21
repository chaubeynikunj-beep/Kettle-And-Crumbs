export type MenuCategoryId =
  | 'coffee'
  | 'tea'
  | 'matcha'
  | 'milkshakes'
  | 'fusion';

export interface CollectionCard {
  id: MenuCategoryId;
  title: string;
  description: string;
  image: string;
  alt: string;
  startingPrice: number;
  targetSection?: string;
}

export interface SignatureItem {
  id: string;
  name: string;
  badge: string;
  badgeVariant: 'primary' | 'secondary';
  category: MenuCategoryId;
  categoryLabel: string;
  description: string;
  price: number;
  servingNote: string;
  isVegetarian: boolean;
  image: string;
  alt: string;
  tastingNotes: string[];
  ingredients: string[];
  customizationOptions: string[];
  featuredLayout: 'wide' | 'compact';
}

export interface MenuItem {
  id: string;
  name: string;
  category: MenuCategoryId;
  description: string;
  price: number;
  isVegetarian: boolean;
  note?: string;
  image: string;
  alt: string;
}

export interface CoffeeCraftPillar {
  id: string;
  title: string;
  summary: string;
  details: string[];
}

export interface IngredientPillar {
  id: string;
  icon: 'coffee' | 'eco' | 'water_drop' | 'bakery_dining';
  iconColorClass: string;
  title: string;
  description: string;
}

export interface StoryPillar {
  id: string;
  title: string;
  description: string;
}

export interface GalleryPhoto {
  id: string;
  image: string;
  alt: string;
  caption: string;
  location: string;
}

export interface JournalArticle {
  id: string;
  slug: string;
  title: string;
  category: string;
  readTime: string;
  date: string;
  excerpt: string;
  keywords: string[];
  coverImage: string;
  coverAlt: string;
  relatedAnchor: { label: string; href: string };
  paragraphs: string[];
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  anchorLink?: { label: string; href: string };
}

// Local high-resolution generated menu photography (bundled via Vite copy plugin)
const REAL_IMAGES = {
  pistachioLatte: '/src/assets/images/menu_royal_pistachio_latte_1797825062457.jpg',
  kyotoStrawberry: '/src/assets/images/menu_kyoto_strawberry_matcha_1797825061985.jpg',
  saffronCloud: '/src/assets/images/menu_saffron_cloud_latte_1797825062466.jpg',
  crumbsOverload: '/src/assets/images/menu_crumbs_overload_shake_1797825062839.jpg',
  tandooriMelt: '/src/assets/images/menu_kettle_tandoori_melt_1797825062627.jpg',
  desiPestoPasta: '/src/assets/images/menu_indian_fusion_pasta_1797825063604.jpg',
};

export const HERO_IMAGE =
  'https://lh3.googleusercontent.com/aida/ALJJyrDCUB2G53oYZze5P46WfM2GQ5EfYJxmMJeI8fCxNTkFrqkhoK7D2efRZ3HL6esRILt3-bjKjfSNhaqfir4u0r41AjFaNtkNjVw9_QfjdykhSQNCxNgo6A0aCkZ2geNR-hsEQR_GKMI8IzGCx4-qXLJ3VWZAOORH0pGtFMPu5A803eCOWBN9fE7vluO8xTc0UctSMOiX3F4aM2BYMI-CAit-0DUzk8mJsvZE9u8o1cRiS0WieOcdQNYI89sE';

export const FUSION_IMAGES = {
  pasta: REAL_IMAGES.desiPestoPasta,
  sliders:
    'https://lh3.googleusercontent.com/aida/ALJJyrAzuzZV_CDMV2W8HkK1pk3BXZtZPkJKe5QrCSEDD-4KU-BCT4NxPHcBXwh8vQmHnnk6hAA_yjtGLAlPh2AOoNedp3KA2oFYZ9A1mhNubsyvmHL2uouK8tnEOb1DnRKcbQo_OP0CxQuYIsd9PRxHbHEtmzZwsrNKckF76TX3-ro7I2zroVqN47ulnBqCYQIyXqOxTK4GHA4P-qOndTHGA_y_6LlwwWWriAt6Xw6pUlti_GL1WLeRgnM4LyZxfjW7FeUd7ab7JQSSFA',
};

export const POUROVER_IMAGE =
  'https://lh3.googleusercontent.com/aida/ALJJyrBgPKOoRvxMcvo6WVf4jS19ikmkdxPp9JhATfE-TUNsc2ghY0is9o2oPGPUjL0L7TnCx0lHr3IzKpS-WwqXbS-Jw6NLg-e5h_aTFPWu472P34Kwc9EmnQBU-lVC6pk01Hkhf7KmkAosntzGZk7FUh5KMv_Z8afJ5yti3KldRJmK9RtuGp8Z1JRHHRHqWyuWvIo6k4hIbFkj5RfOKC6zN6u-RHClJ2Oq1NRV2dSAenZthrDjdiPJtypfE6Twvr7T9W1r';

export const INGREDIENTS_FLATLAY_IMAGE =
  'https://lh3.googleusercontent.com/aida/ALJJyrDMMG4MN82EDU3X2DhbxG7SPKftL_lAIFBvX1Vo-DqITQeRMQE4yo-olh_3RDwCwUsk562hVHtKr1nb-J2NdhiM6pCYg4H02M-VZkjBjxgS8KxbHWsRHo44N1GQfLw6dtJBYltj29HYKxa6S1t_juMsLNFJ-zqneJIFnR-6oTNFPIz0M95Yzr9JxZqQpXK90XRFbb2bL9hCWfAqnb_Cx9dA7RSgeiKeebLOsGpC3vLT7E7RERBuNN2nlN5wmcs';

export const INTERIOR_AMBIENCE_IMAGE =
  'https://lh3.googleusercontent.com/aida/ALJJyrC3sFVupRg3BhvLqlXq9VWTgOvqrhffMbFr2XSS69jZHAiHuItKZCExK58bkpt6uSjDyI1m--FL-wYbSOAxA69KQZV1Dr504cAE-iHi-oX6QV79UoM3eYQlViQOCIaZkAt9qHdOUsvjcLfTmRgYNxQ6OwoDuCINa6127lwkS8FYqwpbyFqrkY25ORqAYFc4lg6F2MQGtkZOU3SeqkID5axIkMWoUZbQdGy5Q6Al5uDqrpS2BL_u-u4j7HmHgUWpnYqV';

const COLLECTION_IMAGES = {
  coffee: REAL_IMAGES.saffronCloud,
  tea: 'https://lh3.googleusercontent.com/aida/ALJJyrDX9AVdEh-316ag5XUuV2V6UghGAW6tXciX6rOvtJr0cn5THy7aZnK5VIg07igl5XpPtLe3rRS53b9N2cQjgMYe6GsbWJkPphCnaAVYg_vy_a6JClTprIzOTZBuOYjk7Hd6msZK6qzoulIDnqJBKdDi2DHjWhu1IQVb1OQlWBo7po96S6e4xjFliBcpLuIr1t3lBKjVzgH4cErjYfxGVm9aXmxtou1zgWXWYB4wOj4MXVx8aKWmqzt-6-DC5ykZtk5QeE',
  matcha: REAL_IMAGES.kyotoStrawberry,
  milkshakes: REAL_IMAGES.crumbsOverload,
};

export const COLLECTIONS: CollectionCard[] = [
  {
    id: 'coffee',
    title: 'Specialty Coffee',
    description:
      'Arabica espresso classics, slow cold brews, and precision pour-overs from ₹140.',
    image: COLLECTION_IMAGES.coffee,
    alt: 'Handcrafted saffron cardamom specialty coffee latte in stoneware ceramic cup at Kettle & Crumbs',
    startingPrice: 140,
    targetSection: '#art-of-coffee',
  },
  {
    id: 'tea',
    title: 'Artisanal Tea',
    description:
      'Classic masala chai, Kashmiri kahwa, loose-leaf infusions, and berry coolers from ₹150.',
    image: COLLECTION_IMAGES.tea,
    alt: 'Glass teapot pouring golden Kashmiri kahwa tea infused with saffron threads and green cardamom',
    startingPrice: 150,
  },
  {
    id: 'matcha',
    title: 'Premium Matcha',
    description:
      'Hand-whisked Japanese-style matcha, layered fruit lattes, and dirty matcha from ₹250.',
    image: COLLECTION_IMAGES.matcha,
    alt: 'Layered iced ceremonial Japanese matcha latte over house strawberry compote in tall fluted glass',
    startingPrice: 250,
  },
  {
    id: 'milkshakes',
    title: 'Gourmet Milkshakes',
    description:
      'Velvety Belgian chocolate, roasted pistachio, and Biscoff shakes from ₹240.',
    image: COLLECTION_IMAGES.milkshakes,
    alt: 'Thick Belgian dark chocolate gourmet milkshake crowned with whipped cream and dark cookie crumbs',
    startingPrice: 240,
  },
];

export const SIGNATURE_ITEMS: SignatureItem[] = [
  {
    id: 'royal-pistachio-latte',
    name: 'The Royal Pistachio Latte',
    badge: 'Kettle Signature',
    badgeVariant: 'primary',
    category: 'coffee',
    categoryLabel: 'Signature Espresso',
    description:
      'Espresso, pistachio cream and silky milk with a delicate nutty finish.',
    price: 320,
    servingNote: 'Hot or Iced · Oat Milk Available',
    isVegetarian: true,
    image: REAL_IMAGES.pistachioLatte,
    alt: 'The Royal Pistachio Latte in a fluted glass topped with silky cream and crushed green pistachios',
    tastingNotes: ['Toasted pistachio', 'Velvety cocoa', 'Sweet cream'],
    ingredients: [
      'Double shot medium-roast Arabica espresso',
      'House-churned roasted pistachio cream',
      'Textured farm dairy or barista oat milk',
      'Crushed Iranian pistachio garnish',
    ],
    customizationOptions: ['Hot', 'Iced', 'Barista Oat Milk (+₹50)', 'Less Sweet'],
    featuredLayout: 'wide',
  },
  {
    id: 'kyoto-strawberry',
    name: 'The Kyoto Strawberry',
    badge: 'Matcha Bar',
    badgeVariant: 'secondary',
    category: 'matcha',
    categoryLabel: 'Layered Matcha',
    description:
      'Japanese-style matcha whisked over house strawberry compote and chilled milk.',
    price: 340,
    servingNote: 'Iced Only · Dairy or Almond',
    isVegetarian: true,
    image: REAL_IMAGES.kyotoStrawberry,
    alt: 'The Kyoto Strawberry three-layer iced matcha latte with ruby strawberry compote and chilled milk',
    tastingNotes: ['Bright berry', 'Sweet umami', 'Clean herbaceous finish'],
    ingredients: [
      'First-harvest Japanese-style matcha, bamboo whisked',
      'Small-batch macerated strawberry compote',
      'Chilled whole dairy or almond milk',
      'Crystal cube ice',
    ],
    customizationOptions: ['Almond Milk (+₹50)', 'Extra Matcha Shot (+₹90)', 'Unsweetened'],
    featuredLayout: 'wide',
  },
  {
    id: 'saffron-cloud-latte',
    name: 'Saffron Cloud Latte',
    badge: 'Spiced Espresso',
    badgeVariant: 'primary',
    category: 'coffee',
    categoryLabel: 'Spiced Espresso',
    description:
      'Espresso, saffron-infused milk and a gentle cardamom finish.',
    price: 310,
    servingNote: 'Hot or Iced',
    isVegetarian: true,
    image: REAL_IMAGES.saffronCloud,
    alt: 'Saffron Cloud Latte garnished with crimson saffron threads and crushed green cardamom on walnut wood',
    tastingNotes: ['Floral saffron', 'Green cardamom', 'Caramelised espresso'],
    ingredients: [
      'Single-origin house espresso blend',
      'Slow-steeped Kashmiri saffron milk cloud',
      'Freshly crushed green cardamom',
      'Light raw cane sweetness',
    ],
    customizationOptions: ['Hot', 'Iced', 'Extra Espresso Shot (+₹60)', 'Oat Milk (+₹50)'],
    featuredLayout: 'compact',
  },
  {
    id: 'crumbs-overload',
    name: 'The Crumbs Overload',
    badge: 'Gourmet Shake',
    badgeVariant: 'secondary',
    category: 'milkshakes',
    categoryLabel: 'Gourmet Shake',
    description:
      'A decadent milkshake with Belgian chocolate, cookie crumbs and whipped cream.',
    price: 350,
    servingNote: 'Chilled Thick Shake',
    isVegetarian: true,
    image: REAL_IMAGES.crumbsOverload,
    alt: 'The Crumbs Overload dark Belgian chocolate milkshake topped with whipped cream and cookie crumble',
    tastingNotes: ['Dark Belgian cocoa', 'Crunchy cocoa biscuit', 'Rich vanilla cream'],
    ingredients: [
      '70% Belgian dark chocolate ganache',
      'House-baked dark cocoa cookie crumble',
      'Small-batch Madagascar vanilla gelato',
      'Lightly whipped chantilly cream',
    ],
    customizationOptions: ['Extra Cookie Crumble', 'Espresso Affogato Shot (+₹60)'],
    featuredLayout: 'compact',
  },
  {
    id: 'kettle-tandoori-melt',
    name: 'The Kettle Tandoori Melt',
    badge: 'Fusion Kitchen',
    badgeVariant: 'primary',
    category: 'fusion',
    categoryLabel: 'Fusion Kitchen',
    description:
      'Tandoori paneer, melted cheese and house mint chutney in toasted sourdough.',
    price: 360,
    servingNote: 'Served Warm with Crisps',
    isVegetarian: true,
    image: REAL_IMAGES.tandooriMelt,
    alt: 'The Kettle Tandoori Melt toasted country sourdough sandwich with tandoori paneer, cheese pull, and mint chutney',
    tastingNotes: ['Smoky tandoori spice', 'Bright mint-coriander', 'Tangy crisp crust'],
    ingredients: [
      '36-hour fermented country sourdough',
      'Char-grilled tandoori marinated malai paneer',
      'Aged cheddar & mozzarella pull',
      'Pickled shallots and house green chutney',
    ],
    customizationOptions: ['Mild Spice', 'Extra Sharp Chutney', 'Gluten-friendly Loaf'],
    featuredLayout: 'compact',
  },
];

export const FUSION_HIGHLIGHTS = [
  {
    name: 'Desi Pesto Pasta',
    description: 'Fresh coriander-basil pesto, roasted pine nuts & aged cheese.',
    price: 340,
  },
  {
    name: 'Butter Chicken-inspired Sliders',
    description: 'Toasted brioche buns, spiced tomato makhani & pickled onions.',
    price: 360,
  },
  {
    name: 'Tandoori Paneer Sourdough',
    description: 'Char-grilled paneer, caramelised onions & house green chutney.',
    price: 320,
  },
];

export const MENU_CATEGORIES: { id: MenuCategoryId; label: string }[] = [
  { id: 'coffee', label: 'Specialty Coffee' },
  { id: 'tea', label: 'Artisanal Tea' },
  { id: 'matcha', label: 'Premium Matcha' },
  { id: 'milkshakes', label: 'Gourmet Milkshakes' },
  { id: 'fusion', label: 'Indian Fusion Kitchen' },
];

export const FULL_MENU: MenuItem[] = [
  // Specialty Coffee
  {
    id: 'espresso-doppio',
    name: 'Single-Origin Espresso',
    category: 'coffee',
    description: 'Pulled double shot highlighting dark cocoa and stone fruit clarity.',
    price: 140,
    isVegetarian: true,
    note: 'Hot',
    image: POUROVER_IMAGE,
    alt: 'Single-origin specialty Arabica coffee extraction at Kettle & Crumbs',
  },
  {
    id: 'cortado',
    name: 'Classic Cortado',
    category: 'coffee',
    description: 'Equal parts rich espresso and silky warm microfoam.',
    price: 180,
    isVegetarian: true,
    note: 'Hot',
    image: REAL_IMAGES.saffronCloud,
    alt: 'Warm espresso cortado with silky microfoam in stoneware cup',
  },
  {
    id: 'v60-pourover',
    name: 'V60 Hand Pour-Over',
    category: 'coffee',
    description: 'Light-roast Chikmagalur lot brewed to order for clean florals.',
    price: 230,
    isVegetarian: true,
    note: 'Hot or Iced',
    image: POUROVER_IMAGE,
    alt: 'V60 glass pour-over coffee brewing on a brushed brass stand',
  },
  {
    id: 'cold-brew-orange',
    name: 'Zested Orange Cold Brew',
    category: 'coffee',
    description: '18-hour steeped cold brew layered with fresh Nagpur orange peel.',
    price: 260,
    isVegetarian: true,
    note: 'Iced',
    image: REAL_IMAGES.pistachioLatte,
    alt: 'Iced slow-steeped specialty cold brew served in a fluted glass',
  },
  {
    id: 'menu-royal-pistachio',
    name: 'The Royal Pistachio Latte',
    category: 'coffee',
    description: 'Espresso, house pistachio cream and silky milk with nutty finish.',
    price: 320,
    isVegetarian: true,
    note: 'Signature',
    image: REAL_IMAGES.pistachioLatte,
    alt: 'The Royal Pistachio Latte with crushed green Iranian pistachios',
  },
  {
    id: 'menu-saffron-cloud',
    name: 'Saffron Cloud Latte',
    category: 'coffee',
    description: 'Espresso, saffron-infused milk and gentle green cardamom.',
    price: 310,
    isVegetarian: true,
    note: 'Signature',
    image: REAL_IMAGES.saffronCloud,
    alt: 'Saffron Cloud Latte garnished with crimson saffron threads',
  },

  // Artisanal Tea
  {
    id: 'masala-chai',
    name: 'Estate Masala Chai',
    category: 'tea',
    description: 'Whole-leaf Assam tea simmered with crushed ginger, clove, and cardamom.',
    price: 150,
    isVegetarian: true,
    note: 'Hot',
    image: COLLECTION_IMAGES.tea,
    alt: 'Steaming Assam masala chai brewed with whole spices',
  },
  {
    id: 'kashmiri-kahwa',
    name: 'Kashmiri Saffron Kahwa',
    category: 'tea',
    description: 'Delicate green tea steeped with saffron threads, cinnamon bark, and almonds.',
    price: 210,
    isVegetarian: true,
    note: 'Pot for One',
    image: COLLECTION_IMAGES.tea,
    alt: 'Golden Kashmiri saffron kahwa poured from a clear glass teapot',
  },
  {
    id: 'darjeeling-first-flush',
    name: 'Darjeeling First Flush',
    category: 'tea',
    description: 'Muscatel and floral springtime loose-leaf brew, zero bitterness.',
    price: 220,
    isVegetarian: true,
    note: 'Loose Leaf',
    image: COLLECTION_IMAGES.tea,
    alt: 'Springtime Darjeeling first flush loose-leaf tea infusion',
  },
  {
    id: 'hibiscus-berry-cooler',
    name: 'Hibiscus & Berry Iced Tea',
    category: 'tea',
    description: 'Cold-steeped hibiscus petals muddled with wild berries and lime.',
    price: 200,
    isVegetarian: true,
    note: 'Iced',
    image: REAL_IMAGES.kyotoStrawberry,
    alt: 'Chilled ruby hibiscus and berry iced tea over crystal ice',
  },

  // Premium Matcha
  {
    id: 'ceremonial-matcha-latte',
    name: 'Ceremonial Matcha Latte',
    category: 'matcha',
    description: 'Hand-whisked Japanese-style matcha poured over lightly textured milk.',
    price: 250,
    isVegetarian: true,
    note: 'Hot or Iced',
    image: REAL_IMAGES.kyotoStrawberry,
    alt: 'Vibrant jade ceremonial matcha latte whisked fresh to order',
  },
  {
    id: 'dirty-matcha',
    name: 'Espresso Dirty Matcha',
    category: 'matcha',
    description: 'Layered chilled milk, velvety matcha, and a floating espresso shot.',
    price: 290,
    isVegetarian: true,
    note: 'Iced',
    image: REAL_IMAGES.pistachioLatte,
    alt: 'Layered iced espresso dirty matcha with creamy microfoam',
  },
  {
    id: 'menu-kyoto-strawberry',
    name: 'The Kyoto Strawberry',
    category: 'matcha',
    description: 'Japanese-style matcha over house strawberry compote and chilled milk.',
    price: 340,
    isVegetarian: true,
    note: 'Signature',
    image: REAL_IMAGES.kyotoStrawberry,
    alt: 'The Kyoto Strawberry layered iced matcha with berry compote',
  },
  {
    id: 'yuzu-matcha-tonic',
    name: 'Yuzu Matcha Fizz',
    category: 'matcha',
    description: 'Bright citrus tonic water crowned with freshly whisked matcha.',
    price: 300,
    isVegetarian: true,
    note: 'Iced',
    image: REAL_IMAGES.kyotoStrawberry,
    alt: 'Refreshing sparkling yuzu matcha tonic over ice',
  },

  // Gourmet Milkshakes
  {
    id: 'belgian-choco-shake',
    name: 'Dark Belgian Chocolate Shake',
    category: 'milkshakes',
    description: '70% single-origin cocoa blended thick with chilled farm cream.',
    price: 240,
    isVegetarian: true,
    image: REAL_IMAGES.crumbsOverload,
    alt: 'Thick 70% dark Belgian chocolate milkshake in glass',
  },
  {
    id: 'roasted-pistachio-shake',
    name: 'Roasted Pistachio Gelato Shake',
    category: 'milkshakes',
    description: 'Stone-ground pistachio paste spun with vanilla bean gelato.',
    price: 290,
    isVegetarian: true,
    image: REAL_IMAGES.pistachioLatte,
    alt: 'Creamy roasted pistachio gelato milkshake with crushed nuts',
  },
  {
    id: 'biscoff-caramel-shake',
    name: 'Spiced Biscoff Caramel Shake',
    category: 'milkshakes',
    description: 'Caramelised biscuit butter, sea salt caramel ribbon, and biscuit dust.',
    price: 310,
    isVegetarian: true,
    image: REAL_IMAGES.crumbsOverload,
    alt: 'Spiced Biscoff caramel thick milkshake with biscuit crumbs',
  },
  {
    id: 'menu-crumbs-overload',
    name: 'The Crumbs Overload',
    category: 'milkshakes',
    description: 'Belgian chocolate, dark cookie crumbs and lightly whipped cream.',
    price: 350,
    isVegetarian: true,
    note: 'Signature',
    image: REAL_IMAGES.crumbsOverload,
    alt: 'The Crumbs Overload dark chocolate cookie crumb milkshake',
  },

  // Indian Fusion Kitchen
  {
    id: 'menu-desi-pesto',
    name: 'Desi Pesto Pasta',
    category: 'fusion',
    description: 'Fresh coriander-basil pesto, roasted pine nuts & aged cheese.',
    price: 340,
    isVegetarian: true,
    image: REAL_IMAGES.desiPestoPasta,
    alt: 'Desi Pesto Pasta tossed with coriander-basil sauce, pine nuts, and blistered tomatoes',
  },
  {
    id: 'menu-butter-chicken-sliders',
    name: 'Butter Chicken-inspired Sliders',
    category: 'fusion',
    description: 'Toasted brioche buns, spiced tomato makhani & pickled onions.',
    price: 360,
    isVegetarian: false,
    image: FUSION_IMAGES.sliders,
    alt: 'Butter chicken-inspired brioche sliders on stoneware platter',
  },
  {
    id: 'menu-tandoori-sourdough',
    name: 'Tandoori Paneer Sourdough',
    category: 'fusion',
    description: 'Char-grilled paneer, caramelised onions & house green chutney.',
    price: 320,
    isVegetarian: true,
    image: REAL_IMAGES.tandooriMelt,
    alt: 'Char-grilled tandoori paneer layered inside toasted sourdough',
  },
  {
    id: 'menu-kettle-melt',
    name: 'The Kettle Tandoori Melt',
    category: 'fusion',
    description: 'Tandoori paneer, melted cheese and mint chutney in toasted sourdough.',
    price: 360,
    isVegetarian: true,
    note: 'Signature',
    image: REAL_IMAGES.tandooriMelt,
    alt: 'The Kettle Tandoori Melt sourdough grilled cheese with paneer and mint chutney',
  },
  {
    id: 'masala-avocado-toast',
    name: 'Chaat-Spiced Avocado Tartine',
    category: 'fusion',
    description: 'Smashed avocado, pomegranate arils, roasted cumin & sourdough toast.',
    price: 310,
    isVegetarian: true,
    image: REAL_IMAGES.desiPestoPasta,
    alt: 'Herb-dressed Indian fusion tartine served in ceramic stoneware',
  },
  {
    id: 'cardamom-french-toast',
    name: 'Cardamom Brioche French Toast',
    category: 'fusion',
    description: 'Thick-cut brioche soaked in saffron custard with jaggery maple glaze.',
    price: 330,
    isVegetarian: true,
    image: REAL_IMAGES.saffronCloud,
    alt: 'Saffron and cardamom café pairing served warm',
  },
];

export const COFFEE_CRAFT_PILLARS: CoffeeCraftPillar[] = [
  {
    id: 'brewing-methods',
    title: 'Brewing Methods',
    summary: 'Espresso, 18-hour cold brew, and precision hand pour-over.',
    details: [
      '9-bar calibrated double espresso pulled fresh at 93°C',
      '18-hour slow immersion cold brew filtered twice for clarity',
      'V60 glass pour-over with gooseneck bloom control',
    ],
  },
  {
    id: 'milk-options',
    title: 'Milk Options',
    summary: 'Whole dairy, skimmed milk, barista oat milk, and almond milk.',
    details: [
      'Single-farm whole dairy steamed for glossy microfoam',
      'Unsweetened barista oat milk crafted for latte texture',
      'Roasted almond milk with zero chalky separation',
    ],
  },
  {
    id: 'bean-profiles',
    title: 'Bean Profiles',
    summary: 'Single-origin lots and balanced house blends across three roasts.',
    details: [
      'Light Roast: Honey-processed notes of citrus & jasmine',
      'Medium Roast: House signature of toasted almond & milk cocoa',
      'Dark Roast: Velvety bittersweet chocolate & low acidity',
    ],
  },
  {
    id: 'customisations',
    title: 'Customisations',
    summary: 'Extra espresso shot, tailored sweetness, and house-made syrups.',
    details: [
      'Adjustable raw cane sweetness from unsweetened to full',
      'Small-batch saffron, vanilla bean, and cardamom syrups',
      'Single or double extra ristretto shots on request',
    ],
  },
];

export const INGREDIENT_PILLARS: IngredientPillar[] = [
  {
    id: 'beans-roasts',
    icon: 'coffee',
    iconColorClass: 'text-gold-deep',
    title: 'Coffee Beans & Roasts',
    description:
      'Selected Arabica blends roasted for clarity, sweetness, and balanced crema.',
  },
  {
    id: 'tea-matcha',
    icon: 'eco',
    iconColorClass: 'text-sage-deep',
    title: 'Tea Leaves & Matcha',
    description:
      'Whole-leaf teas, Indian spice blends, and vibrant Japanese-style matcha.',
  },
  {
    id: 'dairy-plant',
    icon: 'water_drop',
    iconColorClass: 'text-gold-deep',
    title: 'Dairy & Plant Milks',
    description:
      'Fresh farm dairy alongside silky barista oat and almond milk options.',
  },
  {
    id: 'chocolate-syrups',
    icon: 'bakery_dining',
    iconColorClass: 'text-gold-deep',
    title: 'Chocolate, Pistachio & Syrups',
    description:
      'Belgian chocolate, roasted pistachio cream, saffron, and house-made syrups.',
  },
];

export const STORY_PILLARS: StoryPillar[] = [
  {
    id: 'quality',
    title: 'Quality',
    description: 'Carefully sourced beans, rich milk, and honest kitchen staples.',
  },
  {
    id: 'creativity',
    title: 'Creativity',
    description: 'Signature pours and contemporary Indian fusion plates.',
  },
  {
    id: 'experience',
    title: 'Experience',
    description: 'Warm hospitality in a calm, thoughtfully lit café space.',
  },
];

export const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: 'ambience',
    image: INTERIOR_AMBIENCE_IMAGE,
    alt: 'Kettle & Crumbs luxury cafe interior with walnut wood and brass espresso bar',
    caption: 'Walnut counters, brushed brass espresso bar, and morning light.',
    location: 'Main Lounge',
  },
  {
    id: 'pistachio-detail',
    image: REAL_IMAGES.pistachioLatte,
    alt: 'The Royal Pistachio Latte topped with crushed green pistachios on stone counter',
    caption: 'The Royal Pistachio Latte finished with crushed green pistachios.',
    location: 'Espresso Bar',
  },
  {
    id: 'tandoori-melt-detail',
    image: REAL_IMAGES.tandooriMelt,
    alt: 'The Kettle Tandoori Melt toasted sourdough sandwich with melted cheese and mint chutney',
    caption: 'The Kettle Tandoori Melt on toasted 36-hour country sourdough.',
    location: 'Fusion Kitchen',
  },
];

export const JOURNAL_ARTICLES: JournalArticle[] = [
  {
    id: 'single-origin-ratios',
    slug: 'single-origin-arabica-pour-over-guide',
    title: 'Dialing In Single-Origin Arabica: Water, Grind & Patience',
    category: 'Coffee Craft',
    readTime: '4 min read',
    date: 'February 2026',
    excerpt:
      'How our baristas calibrate 92°C water, grind size, and a 45-second bloom for floral Chikmagalur pour-overs.',
    keywords: ['single-origin Arabica', 'V60 pour-over ratio', 'specialty coffee brewing'],
    coverImage: REAL_IMAGES.saffronCloud,
    coverAlt: 'Artisanal saffron cardamom latte and roasted Arabica coffee craft on walnut table',
    relatedAnchor: { label: 'Explore The Art of Coffee', href: '#art-of-coffee' },
    paragraphs: [
      'A remarkable cup of hand-poured coffee starts long before hot water touches the grounds. We rest every small-batch Chikmagalur and Baba Budangiri lot for seven days after roasting so trapped aromatics settle without overpowering the delicate sweetness.',
      'For our house V60 recipe, we hold water strictly at 92°C and use a 1:15.5 coffee-to-water ratio. The initial 45-second bloom releases carbon dioxide gently, clearing the way for floral notes of jasmine, sweet citrus, and toasted hazelnut.',
      'At Kettle & Crumbs, we never rush extraction. Whether you sit by the sunlit walnut bar or carry a cup into a creative afternoon, precision should feel effortless in the final sip.',
    ],
  },
  {
    id: 'ceremonial-matcha-ritual',
    slug: 'whisking-ceremonial-matcha-latte-guide',
    title: 'Beyond Green Lattes: Whisking First-Harvest Matcha with Balance',
    category: 'Matcha Bar',
    readTime: '3 min read',
    date: 'January 2026',
    excerpt:
      'Why water below 80°C, fine sifting, and bamboo whisking turn first-harvest matcha into velvety jade foam.',
    keywords: ['ceremonial matcha', 'Kyoto strawberry matcha', 'bamboo whisk guide'],
    coverImage: REAL_IMAGES.kyotoStrawberry,
    coverAlt: 'Three-layer iced ceremonial Japanese matcha latte over strawberry compote',
    relatedAnchor: { label: 'See Signature Drinks', href: '#signature' },
    paragraphs: [
      'True Japanese-style matcha should glow with a vibrant jade color and carry zero astringent bitterness. When water climbs past 80°C, delicate amino acids scorch—leaving a harsh edge that demands too much sugar.',
      'Every bowl at our matcha bar begins with fine mesh sifting followed by a brisk M-shaped whisk using a hand-carved bamboo chasen. The goal is a velvety micro-foam that floats naturally over chilled milk.',
      'In The Kyoto Strawberry, our small-batch macerated berry compote bridges sweetness and bright acidity, allowing the grassy, rounded depth of the tea leaf to linger cleanly.',
    ],
  },
  {
    id: 'indian-fusion-sourdough',
    slug: 'indian-fusion-sourdough-desi-pesto-guide',
    title: 'Saffron, Chutney & Sourdough: Writing a New Indian Café Language',
    category: 'Fusion Kitchen',
    readTime: '5 min read',
    date: 'December 2025',
    excerpt:
      'Pairing coriander-basil Desi pesto and char-grilled tandoori paneer with 36-hour slow-fermented country sourdough.',
    keywords: ['Indian fusion café', 'Desi pesto pasta', 'tandoori paneer sourdough'],
    coverImage: REAL_IMAGES.desiPestoPasta,
    coverAlt: 'Desi Pesto Pasta with coriander-basil pesto, roasted pine nuts, and blistered tomatoes',
    relatedAnchor: { label: 'Explore Fusion Kitchen', href: '#fusion-kitchen' },
    paragraphs: [
      'Indian flavours are often treated as heavy dinner fare, yet their botanical building blocks—coriander leaf, toasted cumin, saffron, charred chili, and green cardamom—feel remarkably bright beside modern café craft.',
      'Our kitchen spent four months testing sourdough hydration levels until the crust stayed crisp against juicy tandoori-marinated paneer and fresh mint chutney without turning dense.',
      'The result is food meant for unhurried mornings and lingering table conversations—dishes familiar enough to comfort and inventive enough to remember.',
    ],
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'plant-milks',
    question: 'Do you offer plant-based milk options for coffee and matcha?',
    answer:
      'Yes. Every espresso drink, saffron latte, and hand-whisked matcha can be prepared with whole dairy, skimmed milk, unsweetened barista oat milk, or roasted almond milk.',
    anchorLink: { label: 'Explore milk options in The Art of Coffee', href: '#art-of-coffee' },
  },
  {
    id: 'vegetarian-options',
    question: 'Are most items on the Kettle & Crumbs menu vegetarian?',
    answer:
      'All beverages and nearly all Indian fusion plates—including The Kettle Tandoori Melt, Desi Pesto Pasta, and Tandoori Paneer Sourdough—are vegetarian. Use the Vegetarian Only filter inside our full menu.',
    anchorLink: { label: 'Browse our Indian Fusion Kitchen', href: '#fusion-kitchen' },
  },
  {
    id: 'table-reservations',
    question: 'How can I reserve a table at Kettle & Crumbs?',
    answer:
      'Submit your preferred date and party size through the table request form below or message our team directly on WhatsApp. Walk-ins are also warmly welcomed throughout the day.',
    anchorLink: { label: 'Jump to Reserve Your Corner', href: '#visit' },
  },
  {
    id: 'coffee-roasts',
    question: 'What coffee beans and roast profiles do you brew?',
    answer:
      'We brew single-origin Indian Arabica lots and balanced house blends in light, medium, and dark roast profiles across 9-bar espresso, 18-hour cold brew, and V60 hand pour-over.',
    anchorLink: { label: 'Read our Single-Origin Pour-Over Guide', href: '#journal' },
  },
];

export function formatINR(amount: number): string {
  return `₹${amount.toLocaleString('en-IN')}`;
}
