import { Product, CategoryInfo, Testimonial, GalleryItem, FeatureItem } from '../types';

export const SHOWROOM_CONTACT = {
  address: "Sai Samarth Furniture, Belapur Road, near Pravara High School, Kolhar Budruk, Maharashtra 413710",
  phone: "+91 75880 24169",
  email: "contact@saisamarthfurniture.com",
  whatsappNumber: "+917588024169", // For the floating WhatsApp chat
  hours: [
    { days: "Mon - Sun", hours: "8:00 AM - 8:00 PM" }
  ],
  mapsIframeUrl: "https://maps.google.com/maps?q=Sai+Samarth+Furniture+Belapur+Road+near+Pravara+High+School+Kolhar+Budruk+Maharashtra+413710&t=&z=15&ie=UTF8&iwloc=&output=embed"
};

export const CATEGORIES: CategoryInfo[] = [
  {
    name: 'Sofas',
    description: 'Sumptuous modular sofas and loungers designed for ultimate comfort and aesthetic poise.',
    count: 4,
    image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&q=80&w=800',
    featuredProductIds: ['sofa-1', 'sofa-2']
  },
  {
    name: 'Beds',
    description: 'Solid wood platform beds and elegant upholstered frames designed for deep, peaceful sleep.',
    count: 3,
    image: 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&q=80&w=800',
    featuredProductIds: ['bed-1', 'bed-2']
  },
  {
    name: 'Wardrobes',
    description: 'Expansive closets, custom sliding armoires, and minimalist storage chests crafted to organize with ease.',
    count: 3,
    image: 'https://images.unsplash.com/photo-1595428774223-ef52624120d2?auto=format&fit=crop&q=80&w=800',
    featuredProductIds: ['wardrobe-1', 'wardrobe-2']
  },
  {
    name: 'Dining Tables',
    description: 'Statement dining tables carved from solid Teakwood and Sheesham wood to gather families for lifetimes.',
    count: 3,
    image: 'https://images.unsplash.com/photo-1615066390971-03e4e1c36ddf?auto=format&fit=crop&q=80&w=800',
    featuredProductIds: ['dining-1', 'dining-2']
  },
  {
    name: 'Office Furniture',
    description: 'Ergonomic solid wood desks and premium leather office seating tailored for flow, focus, and productivity.',
    count: 3,
    image: 'https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&q=80&w=800',
    featuredProductIds: ['office-1', 'office-2']
  }
];

export const PRODUCTS: Product[] = [
  {
    id: 'sofa-1',
    name: 'Soren Modular Velvet Sofa',
    category: 'Sofas',
    price: 18500,
    image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&q=80&w=1000',
    description: 'Draped in signature premium cotton-blend velvet, the Soren is a testament to soft lines and visual warmth. Featuring high-density resilient foam cores wrapped in double-down feathers, it yields custom configuration with fully movable corner, middle, and ottoman units.',
    rating: 4.9,
    reviewsCount: 42,
    features: [
      'Modular configuration tailored to your space',
      'Solid dried Malabar Teakwood kiln-baked frame',
      'Double down-feather cushion layers',
      'Includes 3 complementary velvet accent pillows'
    ],
    dimensions: '112" W x 40" D x 32" H',
    materials: ['Cotton-Blend Velvet', 'Solid Teakwood', 'Down Feather', 'High-Density Foam'],
    colors: ['Forest Green', 'Cream White', 'Warm Ochre', 'Charcoal Gray'],
    isFeatured: true
  },
  {
    id: 'sofa-2',
    name: 'Royal Saddle Leather Lounger',
    category: 'Sofas',
    price: 24000,
    image: 'https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?auto=format&fit=crop&q=80&w=1000',
    description: 'An architectural centerpiece built for modern living. Wrapped entirely in hand-finished aniline saddle leather, this sofa ages gracefully with rich, natural patina. Slender steel-alloy legs float the deep, luxurious profile.',
    rating: 4.8,
    reviewsCount: 29,
    features: [
      '100% full-grain aniline premium leather',
      'High-tensile black alloy steel legs',
      'Reinforced corner-blocked Sheesham frame',
      'Breathable leather cushion backs'
    ],
    dimensions: '88" W x 36" D x 30" H',
    materials: ['Full-Grain Leather', 'Solid Sheesham', 'Blackened Steel'],
    colors: ['Cognac Tan', 'Rich Espresso', 'Obsidian Black'],
    isFeatured: true
  },
  {
    id: 'sofa-3',
    name: 'Hygge Cozy Bouclé Armchair',
    category: 'Sofas',
    price: 8500,
    image: 'https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?auto=format&fit=crop&q=80&w=1000',
    description: 'Envelop yourself in pure warmth. This snug single-seater features high-grade organic bouclé fabric over a continuous curved backrest. Beautifully balanced with solid Teakwood peg legs.',
    rating: 4.9,
    reviewsCount: 56,
    features: [
      'Tactile organic wool-bouclé blend',
      'Sinuous high-comfort spring core',
      'Ergonomic curved back wrap-around support'
    ],
    dimensions: '34" W x 32" D x 34" H',
    materials: ['Organic Bouclé', 'Teakwood Pegs', 'Sinuous Steel Springs'],
    colors: ['Oatmeal', 'Soft Sand', 'Sage Green'],
  },
  {
    id: 'bed-1',
    name: 'Hale Solid Teak Platform Bed',
    category: 'Beds',
    price: 16500,
    image: 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&q=80&w=1000',
    description: 'Carved from premium Central Province Teakwood (Sagwan), the Hale features an elegantly angled headboard highlighting natural live-edge wood grains. No box spring needed due to its premium interlocking wooden slat system.',
    rating: 4.9,
    reviewsCount: 38,
    features: [
      'Solid certified premium Indian Teakwood',
      'Natural hand-rubbed linseed oil finish',
      'Interlocking heavy-duty wood slat foundation',
      'Tapered mid-century statement legs'
    ],
    dimensions: '84" L x 66" W x 44" H (Queen)',
    materials: ['Solid Teakwood', 'Wood Slat System', 'Natural Oils'],
    colors: ['Natural Teak', 'Honey Walnut Finish', 'Dark Walnut'],
    isFeatured: true
  },
  {
    id: 'bed-2',
    name: 'Penelope Upholstered Wingback Bed',
    category: 'Beds',
    price: 14000,
    image: 'https://images.unsplash.com/photo-1540518614846-7eded433c457?auto=format&fit=crop&q=80&w=1000',
    description: 'Bring five-star hotel comfort to your personal sanctuary. Hand-tufted with vertical channel padding in a refined linen-weave blend. Framed by delicate wingback edges and matching upholstered sideboards.',
    rating: 4.7,
    reviewsCount: 21,
    features: [
      'Tailored breathable Indian cotton-linen fabric',
      'Dense foam upholstered side rails and footboard',
      'Sleek brass-plated metal corner legs',
      'Sturdy steel-reinforced frame'
    ],
    dimensions: '86" L x 68" W x 50" H (Queen)',
    materials: ['Indian Cotton-Linen', 'Dense Urethane', 'Reinforced Steel', 'Mango Wood'],
    colors: ['Oatmeal Linen', 'Pewter Gray', 'Midnight Blue'],
  },
  {
    id: 'wardrobe-1',
    name: 'Astrid Teak Triple Almirah',
    category: 'Wardrobes',
    price: 21000,
    image: 'https://images.unsplash.com/photo-1595428774223-ef52624120d2?auto=format&fit=crop&q=80&w=1000',
    description: 'An heirloom piece built for absolute organization. Features three soft-close wooden doors, adjustable interior solid wood shelving, a brass hanging rail, and two deep bottom drawers fitted with solid brass pull rings.',
    rating: 4.8,
    reviewsCount: 15,
    features: [
      'Triple door design with integrated full-height mirror',
      'Premium durable soft-close hinges',
      'Solid brushed brass cabinet hardware',
      'Aromatic Neem wood back panel accents to repel pests'
    ],
    dimensions: '64" W x 24" D x 78" H',
    materials: ['Solid Teakwood', 'Aromatic Neem Wood', 'Brushed Brass'],
    colors: ['Natural Teak', 'Charcoal Stained Teak'],
    isFeatured: true
  },
  {
    id: 'wardrobe-2',
    name: 'Freya Glass Sliding Wardrobe',
    category: 'Wardrobes',
    price: 26000,
    image: 'https://images.unsplash.com/photo-1558882224-cca166733360?auto=format&fit=crop&q=80&w=1000',
    description: 'Blurring the lines of luxury display and storage. The Freya uses tinted, tempered safety glass sliding panels set in a matte-black aluminum frame, featuring built-in warm LED sensor strips that light up upon sliding.',
    rating: 4.9,
    reviewsCount: 19,
    features: [
      'Fluted smoked tempered safety glass doors',
      'Anodized aerospace-grade aluminum tracks',
      'Integrated motion-activated warm LED light bars',
      'Modular internal drawers and velvet tray compartments'
    ],
    dimensions: '72" W x 26" D x 82" H',
    materials: ['Tempered Glass', 'Anodized Aluminum', 'Velvet-lined MDF', 'LEDs'],
    colors: ['Matte Black / Smoked Glass', 'Warm Bronze / Bronze Glass'],
  },
  {
    id: 'dining-1',
    name: 'Modena Sheesham Dining Table',
    category: 'Dining Tables',
    price: 18000,
    image: 'https://images.unsplash.com/photo-1615066390971-03e4e1c36ddf?auto=format&fit=crop&q=80&w=1000',
    description: 'Crafted with a stunning double-beveled premium Sheesham top, the Modena table brings fluid architectural shape to your dining room. Solid Sheesham wood trestle legs provide plenty of legroom and incredible stability.',
    rating: 4.9,
    reviewsCount: 31,
    features: [
      'Sustainably harvested Indian Sheesham (Rosewood)',
      'Seats 6-8 guests comfortably',
      'Finished with heat-and-water resistant clear matte lacquer',
      'Angled profile detailing on all edges'
    ],
    dimensions: '76" W x 38" D x 30" H',
    materials: ['Indian Sheesham Wood', 'Steel Fasteners', 'Water-Resistant Lacquer'],
    colors: ['Natural Sheesham', 'Dark Honey Sheesham'],
    isFeatured: true
  },
  {
    id: 'dining-2',
    name: 'Trestle Reclaimed Mango Wood Table',
    category: 'Dining Tables',
    price: 12000,
    image: 'https://images.unsplash.com/photo-1577140917170-285929fb55b7?auto=format&fit=crop&q=80&w=1000',
    description: 'Celebrating history and rugged textures. Handcrafted from solid reclaimed mango wood salvaged from heritage local structures. Each table tells a deep story with unique knots and beautiful grain.',
    rating: 4.6,
    reviewsCount: 18,
    features: [
      '100% genuine reclaimed local mango wood',
      'Rustic double-pedestal timber base structure',
      'Deep wax coating highlights beautiful timber scars',
      'Eco-friendly and carbon neutral construction'
    ],
    dimensions: '82" W x 40" D x 30" H',
    materials: ['Reclaimed Mango Timber', 'Natural Wax Coatings'],
    colors: ['Weathered Gray Wood', 'Warm Honey Mango'],
  },
  {
    id: 'office-1',
    name: 'Apex Ergonomic Solid Teak Desk',
    category: 'Office Furniture',
    price: 7500,
    image: 'https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&q=80&w=1000',
    description: 'Designed to elevate your daily focus. Features a solid teak work surface with chamfered edges, an integrated leather desk pad in the center, a hidden cable storage trough at the back, and two smooth slide drawers.',
    rating: 4.9,
    reviewsCount: 47,
    features: [
      'Premium solid CP Teakwood workspace',
      'Integrated pebble-grain leather writing inlay',
      'Rear access wire-management flip-top channel',
      'Dual drawers with full extension undermount tracks'
    ],
    dimensions: '60" W x 28" D x 30" H',
    materials: ['Solid Teakwood', 'Genuine Grain Leather', 'Steel Runners'],
    colors: ['Natural Teak / Brown Leather', 'Smoked Teak / Black Leather'],
    isFeatured: true
  },
  {
    id: 'office-2',
    name: 'Chronos Ergonomic Leather Chair',
    category: 'Office Furniture',
    price: 4500,
    image: 'https://images.unsplash.com/photo-1580481072645-022f9a6dbf27?auto=format&fit=crop&q=80&w=1000',
    description: 'Ergonomics meets executive luxury. The Chronos boasts contoured spinal lumbar support wrapped in breathable pebbled leather, complete with solid Teakwood armrests and a pneumatic height tilt adjustment system.',
    rating: 4.8,
    reviewsCount: 35,
    features: [
      'Adjustable tension synchronized tilt-lock mechanism',
      'Heavy-duty cast aluminum base with silent-glide casters',
      'Solid Teak wood arm accents',
      'Full lumbar adjustable contour support'
    ],
    dimensions: '26" W x 26" D x 42"-46" H',
    materials: ['Pebbled Top Leather', 'Cast Aluminum', 'Solid Teak', 'Pneumatics'],
    colors: ['Saddle Brown', 'Executive Black', 'Chalk White'],
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 'test-1',
    name: 'Sanjay Deshmukh',
    role: 'Local Resident',
    location: 'Babhaleshwar, Maharashtra',
    rating: 5,
    comment: 'Sofa ki quality ekdum heavy hai bhau! Kam price me bohot badhiya kapda aur teakwood frame lagakar diya hai. Sai Samarth Furniture se delivery bhi ghar tak free mili, family bohot khush hai!',
    avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=150',
    date: '2 weeks ago'
  },
  {
    id: 'test-2',
    name: 'Amol Gholap',
    role: 'School Teacher',
    location: 'Loni, Maharashtra',
    rating: 5,
    comment: 'Ghar ke liye solid teakwood bed banwaya tha yahan se. Finishing ekdum perfect hai aur price bhi hamare budget me fit baithi. Loni me aisi quality milna mushkil hai. Highly recommended!',
    avatar: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&q=80&w=150',
    date: '1 month ago'
  },
  {
    id: 'test-3',
    name: 'Sunita Patil',
    role: 'Home Maker',
    location: 'Kolhar, Maharashtra',
    rating: 5,
    comment: 'Dining table ka design ekdum clean aur majboot hai. Kolhar me hi dukan hone se customization samjhana bohot aasan raha. Staff ka nature bohot helpful hai. Bahut badhiya service!',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=150',
    date: '3 weeks ago'
  }
];

export const WHY_CHOOSE_US: FeatureItem[] = [
  {
    id: 'feat-1',
    title: '100% Real Solid Wood',
    description: 'We use genuine CP Teakwood (Sagwan), Sheesham, and Mango wood. No weak particle board.',
    iconName: 'Trees'
  },
  {
    id: 'feat-2',
    title: 'Experienced Local Karigars',
    description: 'Handmade with care by expert carpenters in our local Kolhar workshop.',
    iconName: 'Hammer'
  },
  {
    id: 'feat-3',
    title: 'Free Home Delivery & Setup',
    description: 'We deliver and assemble your furniture at home for free in nearby local areas.',
    iconName: 'Truck'
  },
  {
    id: 'feat-4',
    title: 'Long-Life Guarantee',
    description: 'Strong wood joinery and solid frame for long-lasting durability for decades.',
    iconName: 'ShieldCheck'
  }
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-1',
    image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&q=80&w=800',
    title: 'Modern Oasis Living Room',
    subtitle: 'Featuring Soren Modular Sofa in Pune Apartment',
    category: 'Living Room'
  },
  {
    id: 'gal-2',
    image: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&q=80&w=800',
    title: 'Warm Indian Dining Room',
    subtitle: 'Modena Sheesham Dining Table custom setup',
    category: 'Dining'
  },
  {
    id: 'gal-3',
    image: 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&q=80&w=800',
    title: 'Serene Sanctuary Bedroom',
    subtitle: 'Hale Teakwood Bed configured in honey walnut finish',
    category: 'Bedroom'
  },
  {
    id: 'gal-4',
    image: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&q=80&w=800',
    title: 'Sunlit Productive Study',
    subtitle: 'Apex Solid Teak Desk and Chronos Chair in Mumbai home',
    category: 'Office'
  },
  {
    id: 'gal-5',
    image: 'https://images.unsplash.com/photo-1618219908412-a29a1bb7b86e?auto=format&fit=crop&q=80&w=800',
    title: 'Nordic Minimal Living Space',
    subtitle: 'Saddle Leather Lounger in modern Nashik bungalow',
    category: 'Living Room'
  },
  {
    id: 'gal-6',
    image: 'https://images.unsplash.com/photo-1540518614846-7eded433c457?auto=format&fit=crop&q=80&w=800',
    title: 'Upholstered Guest Bed Suite',
    subtitle: 'Penelope Wingback Bed in contemporary Shrirampur guest house',
    category: 'Bedroom'
  }
];

