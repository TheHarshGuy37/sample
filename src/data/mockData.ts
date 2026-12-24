import { Vendor, MuhuratDate, BudgetItem, CeremonialEvent, RoyalGuest } from '../types';

export interface CityInfo {
  name: string;
  tagline: string;
}

export const POPULAR_CITIES: CityInfo[] = [
  { name: 'Visakhapatnam', tagline: 'City of Destiny' },
  { name: 'Jaipur', tagline: 'Pink City' },
  { name: 'Hyderabad', tagline: 'City of Pearls' },
  { name: 'Bengaluru', tagline: 'Garden City' },
  { name: 'Delhi NCR', tagline: 'Heart of the Nation' },
  { name: 'Mumbai', tagline: 'City of Dreams' },
  { name: 'Chennai', tagline: 'Gateway to South India' },
  { name: 'Kolkata', tagline: 'City of Joy' },
  { name: 'Goa', tagline: 'Beach Capital' },
  { name: 'Lucknow', tagline: 'City of Nawabs' },
  { name: 'Udaipur', tagline: 'City of Lakes' },
  { name: 'Ahmedabad', tagline: 'Heritage City' },
  { name: 'Pune', tagline: 'Cultural Capital' },
];

const ALL_UPCOMING_DATES = [
  '2027-01-18',
  '2027-02-14',
  '2027-02-21',
  '2027-03-04',
  '2027-04-21',
  '2027-05-16',
  '2027-06-11',
  '2027-11-26',
];

export const INITIAL_VENDORS: Vendor[] = [
  // ================= 1. VISAKHAPATNAM (City of Destiny) =================
  {
    id: 'v-vizag-1',
    name: 'Sai Priya Beach Resort & Lawns',
    category: 'Wedding Venues & Banquet Halls',
    city: 'Visakhapatnam',
    cityTagline: 'City of Destiny',
    rating: 4.85,
    reviewsCount: 168,
    basePrice: 250000,
    priceUnit: 'per day lawn + hall rent',
    image: '/assets/images/vizag_beach_venue_1793919694696.jpg',
    ceremonies: ['Sangeet', 'Wedding', 'Reception'],
    verified: true,
    budgetTier: 'Mid-Range',
    capacity: '400 - 1,200 Guests',
    description: 'Beautiful beach-facing wedding lawn right on Rushikonda Beach with sea breeze, open dining area, and 45 guest rooms.',
    features: [
      'Direct beach view open-air lawn and covered dining hall',
      '45 air-conditioned rooms for family stay',
      'Parking space for 200+ cars with valet support',
      'Backup generator and basic stage lighting included'
    ],
    packages: [
      {
        id: 'pkg-v1',
        name: 'Complete 2-Day Wedding Package',
        price: 450000,
        description: 'Includes full lawn, banquet hall, and 25 rooms for 24 hours.',
        inclusions: ['Full access to beachside lawn and AC hall', '25 Deluxe AC rooms for close guests', 'Free bride and groom dressing suites']
      },
      {
        id: 'pkg-v2',
        name: 'Single Day Reception Package',
        price: 250000,
        description: 'Lawn and dining hall booking for evening reception.',
        inclusions: ['6 hours evening lawn access', '2 complimentary day-use rooms']
      }
    ],
    availableDates: ['2027-01-18', '2027-02-14', '2027-03-04', '2027-05-16', '2027-11-26']
  },
  {
    id: 'v-vizag-2',
    name: 'Novotel Varun Beach Grand Ballroom',
    category: 'Wedding Venues & Banquet Halls',
    city: 'Visakhapatnam',
    cityTagline: 'City of Destiny',
    rating: 4.91,
    reviewsCount: 142,
    basePrice: 520000,
    priceUnit: 'per day grand hall package',
    image: '/assets/images/vizag_novotel_banquet_1798121723678.jpg',
    ceremonies: ['Sangeet', 'Wedding', 'Reception'],
    verified: true,
    budgetTier: 'Premium',
    capacity: '300 - 1,000 Guests',
    description: 'Modern pillarless seafront ballroom on RK Beach Road with warm crystal lighting, dedicated banquet team, and comfortable guest suites.',
    features: [
      'Air-conditioned sea-view ballroom with stage rigging',
      'In-house catering kitchen and spacious pre-function foyer',
      'Discounted room blocks for outstation relatives',
      'Valet parking and wheelchair-friendly access'
    ],
    packages: [
      {
        id: 'pkg-v2-a',
        name: 'Ballroom Reception Package',
        price: 520000,
        description: 'Full-evening ballroom with sound system and basic stage.',
        inclusions: ['8 hours AC ballroom booking', '2 bridal dressing rooms', 'Standard banquet tables and chair covers']
      }
    ],
    availableDates: ['2027-02-14', '2027-02-21', '2027-04-21', '2027-06-11', '2027-11-26']
  },
  {
    id: 'v-vizag-3',
    name: 'Dolphin Andhra & Coastal Caterers',
    category: 'Catering & Food Services',
    city: 'Visakhapatnam',
    cityTagline: 'City of Destiny',
    rating: 4.82,
    reviewsCount: 194,
    basePrice: 480,
    priceUnit: 'per plate (Andhra veg & coastal buffet)',
    image: '/assets/images/vizag_andhra_catering_1798121724638.jpg',
    ceremonies: ['Haldi', 'Wedding', 'Reception'],
    verified: true,
    budgetTier: 'Budget-Friendly',
    capacity: '150 - 2,000 Guests',
    description: 'Honest, homestyle Andhra wedding meals featuring pulihora, gutti vankaya, gongura dishes, pootarekulu, and crisp hot bobbatlu.',
    features: [
      'Traditional banana-leaf sit-down or buffet service',
      'Separate vegetarian and non-vegetarian kitchens',
      'Clean steel serving counters and uniformed staff',
      'Free family tasting for up to 5 members'
    ],
    packages: [
      {
        id: 'pkg-v3-a',
        name: 'Traditional Andhra Wedding Meal',
        price: 480,
        description: '22 pure veg dishes served hot on fresh banana leaves.',
        inclusions: ['Pulihora, Pappu, Gutti Vankaya, Sambar, Payasam', 'Hot Bobbatlu with pure ghee', 'Sweet pan and drinking water']
      },
      {
        id: 'pkg-v3-b',
        name: 'Grand Coastal Reception Buffet',
        price: 690,
        description: 'Veg + coastal starters, dum biryani, and live dessert counter.',
        inclusions: ['3 starters, biryani, 4 curries, breads', 'Live dosa & jalebi counter']
      }
    ],
    availableDates: ALL_UPCOMING_DATES
  },
  {
    id: 'v-vizag-4',
    name: 'Coastal Frames Vizag Photography',
    category: 'Photographers & Videographers',
    city: 'Visakhapatnam',
    cityTagline: 'City of Destiny',
    rating: 4.87,
    reviewsCount: 118,
    basePrice: 95000,
    priceUnit: 'for full wedding photo + video',
    image: '/assets/images/vizag_candid_photo_1798121723672.jpg',
    ceremonies: ['Haldi', 'Mehendi', 'Wedding', 'Reception'],
    verified: true,
    budgetTier: 'Mid-Range',
    capacity: 'Team of 5 Photographers',
    description: 'Friendly local studio known for bright beach pre-wedding shoots, clear family portraits, and timely album delivery.',
    features: [
      'Candid and traditional photography coverage',
      'Drone aerial shots for outdoor venues',
      'Same-week online gallery for sharing with relatives',
      'Layflat hardbound wedding album included'
    ],
    packages: [
      {
        id: 'pkg-v4-a',
        name: '2-Day Photo & Film Combo',
        price: 125000,
        description: 'Covers Haldi, Wedding, and Reception events.',
        inclusions: ['2 candid + 2 traditional photographers', 'Highlight video (4 mins) + full wedding video', '1 premium 50-page album']
      }
    ],
    availableDates: ['2027-01-18', '2027-02-14', '2027-02-21', '2027-03-04', '2027-04-21', '2027-06-11']
  },

  // ================= 2. JAIPUR (Pink City) =================
  {
    id: 'v-jpr-decor',
    name: 'Devkaran & Sons Stage & Floral Decor',
    category: 'Wedding Decor & Stage',
    city: 'Jaipur',
    cityTagline: 'Pink City',
    rating: 4.91,
    reviewsCount: 145,
    basePrice: 150000,
    priceUnit: 'per wedding stage & mandap setup',
    image: '/assets/images/utsava_mandap_decor_1793915760484.jpg',
    ceremonies: ['Haldi', 'Mehendi', 'Wedding', 'Reception'],
    verified: true,
    budgetTier: 'Mid-Range',
    capacity: 'Custom Sized Stages',
    description: 'Expert wedding decorators creating traditional flower mandaps with marigolds and fresh roses, clean stage backdrops, and photo booths.',
    features: [
      'Fresh flower mandap with marigold and rose garlands',
      'Entrance floral arch and welcome board',
      'Warm LED focus lights and fairy lighting',
      'Setup completed 4 hours before ceremony start'
    ],
    packages: [
      {
        id: 'pkg-j1',
        name: 'Complete Wedding Day Floral Setup',
        price: 220000,
        description: 'Mandap, main stage, entry gate, and walkway decor.',
        inclusions: ['16x16 ft decorated floral mandap', 'Grand entrance archway with fresh flowers', 'Stage sofa and photo backdrop']
      }
    ],
    availableDates: ['2027-01-18', '2027-02-14', '2027-03-04', '2027-04-21', '2027-11-26']
  },
  {
    id: 'v-jpr-2',
    name: 'Samode Bagh Heritage Lawn & Haveli',
    category: 'Wedding Venues & Banquet Halls',
    city: 'Jaipur',
    cityTagline: 'Pink City',
    rating: 4.93,
    reviewsCount: 176,
    basePrice: 480000,
    priceUnit: 'per day garden + courtyard rent',
    image: '/assets/images/jaipur_haveli_lawn_1798121723290.jpg',
    ceremonies: ['Sangeet', 'Wedding', 'Reception'],
    verified: true,
    budgetTier: 'Premium',
    capacity: '250 - 900 Guests',
    description: 'Welcoming sandstone haveli and sprawling green lawn on the outskirts of Jaipur with warm evening lights and family rooms.',
    features: [
      'Traditional pink sandstone courtyard for pheras',
      'Spacious front lawn for dinner and stage',
      '30 comfortable AC rooms for guests',
      'Large parking area for buses and cars'
    ],
    packages: [
      {
        id: 'pkg-j2-a',
        name: 'Weekend Haveli Wedding Package',
        price: 720000,
        description: 'Includes main lawn, courtyard, and 30 rooms for 2 nights.',
        inclusions: ['Lawn access for Haldi, Sangeet & Wedding', '30 guest rooms with breakfast', 'Power backup included']
      }
    ],
    availableDates: ['2027-02-14', '2027-02-21', '2027-03-04', '2027-05-16', '2027-11-26']
  },
  {
    id: 'v-jpr-3',
    name: 'Johari Bazaar Safa & Sherwani House',
    category: 'Bridal Wear & Groom Outfits',
    city: 'Jaipur',
    cityTagline: 'Pink City',
    rating: 4.86,
    reviewsCount: 215,
    basePrice: 28000,
    priceUnit: 'per groom sherwani + safa set',
    image: '/assets/images/jaipur_safa_sherwani_1798121723988.jpg',
    ceremonies: ['Sangeet', 'Wedding', 'Reception'],
    verified: true,
    budgetTier: 'Mid-Range',
    capacity: 'Groom & Family Bulk Orders',
    description: 'Popular family shop in Johari Bazaar for bandhej safas, hand-stitched groom sherwanis, kurta sets, and bridal odhanis at fair rates.',
    features: [
      'Custom turban tying service for baraat guests',
      'Wide range of pastel and ivory sherwanis',
      'In-house fitting and alteration within 48 hours',
      'Bulk family discount on 10+ kurtas or safas'
    ],
    packages: [
      {
        id: 'pkg-j3-a',
        name: 'Groom Complete Wedding Outfit',
        price: 38000,
        description: 'Embroidered sherwani, stole, safa, and matching mojris.',
        inclusions: ['Custom-fitted sherwani & churidar', 'Hand-tied bandhej safa', 'On-site dressing assistant']
      }
    ],
    availableDates: ALL_UPCOMING_DATES
  },
  {
    id: 'v-jpr-4',
    name: 'Kesariya Folk Music & DJ Collective',
    category: 'DJ, Band & Entertainment',
    city: 'Jaipur',
    cityTagline: 'Pink City',
    rating: 4.88,
    reviewsCount: 129,
    basePrice: 55000,
    priceUnit: 'per evening performance',
    image: '/assets/images/jaipur_folk_sangeet_1798121724366.jpg',
    ceremonies: ['Mehendi', 'Sangeet', 'Reception'],
    verified: true,
    budgetTier: 'Mid-Range',
    capacity: 'Folk Group + DJ Setup',
    description: 'Rajasthani folk singers with dholak and sarangi paired with a modern wedding DJ so elders and youngsters both enjoy the sangeet.',
    features: [
      'Live Rajasthani welcome music and folk dance troupe',
      'Modern DJ setup with clear sound for dance floor',
      'Wireless mics for family announcements and singing',
      'Flexible setlist from bhajans to Bollywood hits'
    ],
    packages: [
      {
        id: 'pkg-j4-a',
        name: 'Folk Welcome + Sangeet DJ Night',
        price: 75000,
        description: '4 hours live folk + Bollywood DJ with lights.',
        inclusions: ['6-member folk troupe', 'DJ console, speakers & truss lights']
      }
    ],
    availableDates: ['2027-01-18', '2027-02-14', '2027-02-21', '2027-04-21', '2027-05-16', '2027-11-26']
  },

  // ================= 3. HYDERABAD (City of Pearls) =================
  {
    id: 'v-hyd-1',
    name: 'Classic Convention Three AC Halls',
    category: 'Wedding Venues & Banquet Halls',
    city: 'Hyderabad',
    cityTagline: 'City of Pearls',
    rating: 4.9,
    reviewsCount: 220,
    basePrice: 380000,
    priceUnit: 'per day hall booking',
    image: '/assets/images/hyderabad_convention_hall_1793919694607.jpg',
    ceremonies: ['Sangeet', 'Wedding', 'Reception'],
    verified: true,
    budgetTier: 'Mid-Range',
    capacity: '600 - 2,500 Guests',
    description: 'Spacious air-conditioned convention center in Shamshabad with bright chandeliers, large dining hall, and easy highway access.',
    features: [
      'Spacious pillarless hall for up to 2,500 guests',
      'Separate dining hall seating 800 guests at a time',
      'Dedicated bride and groom rooms with mirrors',
      'Central AC and clean washrooms'
    ],
    packages: [
      {
        id: 'pkg-hyd1',
        name: 'Grand Wedding Day Package',
        price: 550000,
        description: 'Full convention hall with dining section and 10 guest rooms.',
        inclusions: ['Main hall, dining section, and kitchen access', '10 AC guest rooms', 'Dedicated housekeeping team']
      }
    ],
    availableDates: ['2027-01-18', '2027-02-14', '2027-03-04', '2027-04-21', '2027-11-26']
  },
  {
    id: 'v-photo-1',
    name: 'Pixel Stories Candid Films & Photo',
    category: 'Photographers & Videographers',
    city: 'Hyderabad',
    cityTagline: 'City of Pearls',
    rating: 4.94,
    reviewsCount: 310,
    basePrice: 120000,
    priceUnit: 'for 2-day wedding coverage',
    image: '/assets/images/indian_wedding_photography_1793919694846.jpg',
    ceremonies: ['Mehendi', 'Sangeet', 'Haldi', 'Wedding', 'Reception'],
    verified: true,
    budgetTier: 'Mid-Range',
    capacity: 'Team of 6 Photographers',
    description: 'Friendly team capturing real smiles, candid family moments, rituals, and highlight videos without awkward posing.',
    features: [
      'Candid photography + Traditional group photography',
      'HD 4-minute teaser and full ceremony film',
      'Two hardbound photo albums included',
      'All edited photos delivered on pendrive and cloud link'
    ],
    packages: [
      {
        id: 'pkg-p1',
        name: 'Complete 2-Day Wedding Package',
        price: 160000,
        description: 'Covers Sangeet, Haldi, Wedding, and Reception.',
        inclusions: ['3 candid + 2 traditional videographers + drone', 'Same-day 60-sec reel', '2 layflat albums']
      },
      {
        id: 'pkg-p2',
        name: 'Budget Wedding Day Only',
        price: 80000,
        description: 'Single-day ceremony and reception coverage.',
        inclusions: ['2 photographers + 1 videographer', '1 premium 40-page album']
      }
    ],
    availableDates: ALL_UPCOMING_DATES
  },
  {
    id: 'v-hyd-3',
    name: 'Syed Nizami Caterers & Dum Biryani',
    category: 'Catering & Food Services',
    city: 'Hyderabad',
    cityTagline: 'City of Pearls',
    rating: 4.91,
    reviewsCount: 265,
    basePrice: 580,
    priceUnit: 'per plate (Hyderabadi feast)',
    image: '/assets/images/hyderabad_biryani_feast_1798121726012.jpg',
    ceremonies: ['Sangeet', 'Wedding', 'Reception'],
    verified: true,
    budgetTier: 'Budget-Friendly',
    capacity: '200 - 3,000 Guests',
    description: 'Well-known Hyderabad catering team serving authentic kachche gosht Dum Biryani, mirchi ka salan, baghara baingan, and double ka meetha.',
    features: [
      'Separate pure veg and non-veg cooking teams',
      'Fresh copper-handi dum biryani opened live for guests',
      'Classic Hyderabadi sweets: qubani ka meetha & double ka meetha',
      'Clean buffet line setup with polite servers'
    ],
    packages: [
      {
        id: 'pkg-h3-a',
        name: 'Classic Nizami Buffet',
        price: 580,
        description: 'Complete dinner menu with starters, biryani, curries & 2 sweets.',
        inclusions: ['Veg/Chicken Dum Biryani, Mirchi ka Salan, Raita', 'Baghara Baingan, Paneer Qorma, Naan', 'Double ka Meetha & Ice Cream']
      }
    ],
    availableDates: ['2027-01-18', '2027-02-14', '2027-02-21', '2027-03-04', '2027-05-16', '2027-11-26']
  },
  {
    id: 'v-hyd-4',
    name: 'Begum Bazar Pearl & Floral Decor',
    category: 'Wedding Decor & Stage',
    city: 'Hyderabad',
    cityTagline: 'City of Pearls',
    rating: 4.88,
    reviewsCount: 152,
    basePrice: 185000,
    priceUnit: 'per full stage & mandap decor',
    image: '/assets/images/hyderabad_pearl_decor_1798121724030.jpg',
    ceremonies: ['Haldi', 'Mehendi', 'Wedding', 'Reception'],
    verified: true,
    budgetTier: 'Premium',
    capacity: 'Indoor & Lawn Venues',
    description: 'Elegant ivory, jasmine, and pearl-drape mandaps inspired by classic Hyderabad architecture with clean warm lighting.',
    features: [
      'Custom jasmine and orchid floral stage backdrops',
      'Pearl tassel entry arches and welcome signage',
      'Matching aisle carpets and guest table centerpieces',
      'Timely dismantling after the event'
    ],
    packages: [
      {
        id: 'pkg-h4-a',
        name: 'Pearl Mandap & Reception Stage',
        price: 260000,
        description: 'Complete venue transformation for wedding + dinner.',
        inclusions: ['18x18 ft jasmine & pearl mandap', 'Reception sofa backdrop', '30 table centerpieces']
      }
    ],
    availableDates: ['2027-02-14', '2027-02-21', '2027-04-21', '2027-05-16', '2027-06-11', '2027-11-26']
  },

  // ================= 4. BENGALURU (Garden City) =================
  {
    id: 'v-blr-1',
    name: 'Gayatri Vihar Palace Grounds Lawn',
    category: 'Wedding Venues & Banquet Halls',
    city: 'Bengaluru',
    cityTagline: 'Garden City',
    rating: 4.86,
    reviewsCount: 195,
    basePrice: 350000,
    priceUnit: 'per day lawn rental',
    image: '/assets/images/bengaluru_garden_lawn_1793919714165.jpg',
    ceremonies: ['Sangeet', 'Wedding', 'Reception'],
    verified: true,
    budgetTier: 'Mid-Range',
    capacity: '500 - 3,000 Guests',
    description: 'Lush green wedding lawn surrounded by old trees at Palace Grounds, great for pleasant evening receptions and family weddings.',
    features: [
      'Open green lawn with natural tree canopy',
      'Covered waterproof dining shelter for 1,000 guests',
      'Over 400 car parking spots inside campus',
      'Easy access from Bellary Road'
    ],
    packages: [
      {
        id: 'pkg-blr1',
        name: 'Full Evening Reception Lawn',
        price: 450000,
        description: '8-hour rental with tree lights and raised stage platform.',
        inclusions: ['Lawn access from 2 PM to 11 PM', 'Warm tree lighting', '4 furnished green rooms']
      }
    ],
    availableDates: ['2027-01-18', '2027-02-14', '2027-03-04', '2027-05-16', '2027-11-26']
  },
  {
    id: 'v-cater-1',
    name: 'Annapurna Grand Wedding Caterers',
    category: 'Catering & Food Services',
    city: 'Bengaluru',
    cityTagline: 'Garden City',
    rating: 4.88,
    reviewsCount: 280,
    basePrice: 550,
    priceUnit: 'per plate (veg buffet + live counters)',
    image: '/assets/images/indian_catering_buffet_1793919695382.jpg',
    ceremonies: ['Sangeet', 'Wedding', 'Haldi', 'Reception'],
    verified: true,
    budgetTier: 'Budget-Friendly',
    capacity: '200 - 3,000 Guests',
    description: 'Known for crisp South Indian breakfast, tasty North Indian dinner buffets, live dosa counters, and hot jalebis.',
    features: [
      'Live counters: Dosa, Chaat, Tandoor, and Ice Cream',
      'Separate pure veg and Jain cooking utensils',
      'Clean steel chafing dishes and uniformed staff',
      'Free food tasting for 6 family members'
    ],
    packages: [
      {
        id: 'pkg-c1',
        name: 'Grand Wedding Dinner Buffet (45 items)',
        price: 680,
        description: 'Welcome drink, starters, curries, biryani, and sweets.',
        inclusions: ['Paneer, Dal Makhani, Veg Biryani, Rotis', 'Live Dosa counter (6 varieties)', 'Hot Gulab Jamun & 2 Ice Creams']
      },
      {
        id: 'pkg-c2',
        name: 'South Indian Banana Leaf Lunch',
        price: 450,
        description: 'Sit-down lunch with 24 traditional dishes.',
        inclusions: ['Pulihora, Sambar, Rasam, 3 Poriyals, Payasam', 'Fresh banana leaves and traditional servers']
      }
    ],
    availableDates: ALL_UPCOMING_DATES
  },
  {
    id: 'v-blr-3',
    name: 'Indiranagar Glow Bridal Makeup',
    category: 'Mehendi & Makeup Artists',
    city: 'Bengaluru',
    cityTagline: 'Garden City',
    rating: 4.92,
    reviewsCount: 164,
    basePrice: 22000,
    priceUnit: 'per bridal makeup & draping',
    image: '/assets/images/bengaluru_bridal_makeup_1798121746035.jpg',
    ceremonies: ['Haldi', 'Mehendi', 'Sangeet', 'Wedding', 'Reception'],
    verified: true,
    budgetTier: 'Mid-Range',
    capacity: 'Bride + Family Group Makeup',
    description: 'Natural, skin-friendly bridal makeup, saree draping, and floral hairstyling suited for both South and North Indian brides.',
    features: [
      'HD and water-resistant makeup for long ceremonies',
      'Includes silk saree pleating, draping & jewelry setting',
      'Pre-wedding look trial available at studio',
      'On-venue travel across Bengaluru'
    ],
    packages: [
      {
        id: 'pkg-b3-a',
        name: 'Bridal Muhurtham + Reception',
        price: 38000,
        description: 'Two full bridal looks with hair, lashes, and draping.',
        inclusions: ['Morning wedding look + evening reception look', 'Free saree box-folding', '2 bridesmaids light touch-ups']
      }
    ],
    availableDates: ['2027-01-18', '2027-02-14', '2027-02-21', '2027-04-21', '2027-06-11', '2027-11-26']
  },
  {
    id: 'v-blr-4',
    name: 'Garden City Fusion Band & DJ',
    category: 'DJ, Band & Entertainment',
    city: 'Bengaluru',
    cityTagline: 'Garden City',
    rating: 4.85,
    reviewsCount: 112,
    basePrice: 58000,
    priceUnit: 'per evening live set + DJ',
    image: '/assets/images/bengaluru_acoustic_band_1798121746274.jpg',
    ceremonies: ['Sangeet', 'Reception'],
    verified: true,
    budgetTier: 'Mid-Range',
    capacity: '5-Piece Band + DJ',
    description: 'Crowd-pleasing acoustic fusion band mixing Hindi, Kannada, Tamil, and Telugu favorites with a lively dance-floor DJ.',
    features: [
      '5-piece live band (vocals, guitar, flute, keys, drums)',
      'Plays Hindi, English, Kannada, Telugu & Tamil songs',
      'Full PA speaker system and stage microphones',
      'Smooth transition to high-energy DJ set'
    ],
    packages: [
      {
        id: 'pkg-b4-a',
        name: 'Reception Live Band + After-Party DJ',
        price: 78000,
        description: '2 hours live band followed by 2 hours DJ.',
        inclusions: ['Live acoustic band', 'DJ console & party lighting']
      }
    ],
    availableDates: ['2027-02-14', '2027-02-21', '2027-03-04', '2027-04-21', '2027-05-16']
  },

  // ================= 5. DELHI NCR (Heart of the Nation) =================
  {
    id: 'v-band-1',
    name: 'Jea Band & Royal Dhol Troupe',
    category: 'DJ, Band & Entertainment',
    city: 'Delhi NCR',
    cityTagline: 'Heart of the Nation',
    rating: 4.89,
    reviewsCount: 340,
    basePrice: 35000,
    priceUnit: 'per baraat procession (2 hours)',
    image: '/assets/images/delhi_wedding_band_1793919715402.jpg',
    ceremonies: ['Wedding'],
    verified: true,
    budgetTier: 'Budget-Friendly',
    capacity: '15 - 35 Musicians Troupe',
    description: 'Popular Delhi wedding brass band with neat uniforms, energetic Punjabi dhol players, trumpets, and vintage lights.',
    features: [
      '21-member brass band in smart uniforms',
      '4 high-energy Punjabi & Nashik dhol players',
      'Portable light trolley with chandelier lamps',
      'Plays Bollywood hits and classic wedding tunes'
    ],
    packages: [
      {
        id: 'pkg-b1',
        name: 'Complete Baraat Band + 4 Dhols',
        price: 45000,
        description: '2 hours of non-stop procession music.',
        inclusions: ['21 band players + 4 dholis + 6 umbrella lights', 'Sound cart coordination']
      }
    ],
    availableDates: ALL_UPCOMING_DATES
  },
  {
    id: 'v-delhi-couture',
    name: 'Suryavanshi Lehengas & Sherwanis',
    category: 'Bridal Wear & Groom Outfits',
    city: 'Delhi NCR',
    cityTagline: 'Heart of the Nation',
    rating: 4.88,
    reviewsCount: 290,
    basePrice: 45000,
    priceUnit: 'per bridal lehenga set',
    image: '/assets/images/utsava_bridal_couture_1793915761159.jpg',
    ceremonies: ['Sangeet', 'Wedding', 'Reception'],
    verified: true,
    budgetTier: 'Mid-Range',
    capacity: 'Chandni Chowk & South Ex',
    description: 'Direct bridal wear store offering embroidered lehengas, reception gowns, and groom sherwanis at honest family prices.',
    features: [
      'Ready-to-wear and custom bridal lehengas',
      'Matching groom sherwani, safa & stole',
      'Free alteration trial within 7 days',
      'Video call selection & courier delivery across India'
    ],
    packages: [
      {
        id: 'pkg-d1',
        name: 'Bride & Groom Matching Combo',
        price: 75000,
        description: 'Bridal lehenga + embroidered groom sherwani with safa.',
        inclusions: ['Velvet/silk bridal lehenga with double dupatta', 'Groom sherwani with safa and mala']
      }
    ],
    availableDates: ALL_UPCOMING_DATES
  },
  {
    id: 'v-delhi-3',
    name: 'Chhatarpur Magnolia Farmhouse',
    category: 'Wedding Venues & Banquet Halls',
    city: 'Delhi NCR',
    cityTagline: 'Heart of the Nation',
    rating: 4.87,
    reviewsCount: 185,
    basePrice: 580000,
    priceUnit: 'per day lawn + AC tent hall',
    image: '/assets/images/delhi_chhatarpur_farm_1798121749211.jpg',
    ceremonies: ['Sangeet', 'Wedding', 'Reception'],
    verified: true,
    budgetTier: 'Premium',
    capacity: '400 - 1,800 Guests',
    description: 'Spacious wedding farmhouse on Chhatarpur Main Road featuring lush green lawns, waterproof German hanger hall, and valet parking.',
    features: [
      'Separate areas for pheras, dining, and sangeet stage',
      'Large parking lot for 350+ cars',
      'Bridal suite & 6 family changing rooms',
      'Open choice for approved caterers & decorators'
    ],
    packages: [
      {
        id: 'pkg-d3-a',
        name: 'Evening Wedding Farmhouse Booking',
        price: 580000,
        description: 'Full access from 4 PM to 1 AM with generator backup.',
        inclusions: ['Main lawn + covered dining hall', '6 AC family rooms', 'Valet & security staff']
      }
    ],
    availableDates: ['2027-01-18', '2027-02-14', '2027-02-21', '2027-04-21', '2027-11-26']
  },
  {
    id: 'v-delhi-4',
    name: 'Anand Chaat Bhandar & Halwai Caterers',
    category: 'Catering & Food Services',
    city: 'Delhi NCR',
    cityTagline: 'Heart of the Nation',
    rating: 4.9,
    reviewsCount: 305,
    basePrice: 520,
    priceUnit: 'per plate (pure veg North Indian)',
    image: '/assets/images/delhi_chaat_catering_1798121743223.jpg',
    ceremonies: ['Haldi', 'Mehendi', 'Sangeet', 'Wedding', 'Reception'],
    verified: true,
    budgetTier: 'Budget-Friendly',
    capacity: '150 - 2,500 Guests',
    description: 'Old Delhi favorite famous for live aloo tikki, golgappe, stuffed parathas, rich dal makhani, and hot rabri jalebi.',
    features: [
      '100% pure vegetarian halwai kitchen',
      '8 popular live chaat & street-food stalls',
      'Fresh tandoor breads served straight to tables',
      'Clean brass & stainless steel serving counters'
    ],
    packages: [
      {
        id: 'pkg-d4-a',
        name: 'Delhi Shahi Veg Buffet + Chaat Bazaar',
        price: 520,
        description: 'Full wedding dinner with live chaat, tandoor & sweets.',
        inclusions: ['Golgappe, Aloo Tikki, Dahi Bhalla live stall', 'Dal Makhani, Shahi Paneer, Jeera Pulao', 'Moong Dal Halwa & Hot Jalebi']
      }
    ],
    availableDates: ['2027-01-18', '2027-02-14', '2027-03-04', '2027-04-21', '2027-05-16', '2027-06-11']
  },

  // ================= 6. MUMBAI (City of Dreams) =================
  {
    id: 'v-mum-sangeet',
    name: 'Rang Mahal Sangeet DJ & LED Stage',
    category: 'DJ, Band & Entertainment',
    city: 'Mumbai',
    cityTagline: 'City of Dreams',
    rating: 4.9,
    reviewsCount: 205,
    basePrice: 65000,
    priceUnit: 'per sangeet night',
    image: '/assets/images/utsava_sangeet_celebration_1793915762348.jpg',
    ceremonies: ['Sangeet', 'Reception'],
    verified: true,
    budgetTier: 'Mid-Range',
    capacity: 'Events up to 1,500 guests',
    description: 'Energetic wedding DJ with professional sound, moving head lights, LED screens, and custom song mixes for family dances.',
    features: [
      'Experienced wedding DJ + friendly MC host',
      'Clear JBL sound system & wireless mics',
      'Cold sparklers & dry-ice effect for couple dance',
      'Custom audio mixing for family choreographies'
    ],
    packages: [
      {
        id: 'pkg-mum1',
        name: 'Full Sangeet Rocker Package',
        price: 95000,
        description: 'DJ setup, MC host, lights, and special effects.',
        inclusions: ['5 hours DJ + 4 cold sparklers', 'LED backdrop wall for family photos/videos']
      }
    ],
    availableDates: ALL_UPCOMING_DATES
  },
  {
    id: 'v-mum-2',
    name: 'Juhu Seafront Terrace & Banquet Hall',
    category: 'Wedding Venues & Banquet Halls',
    city: 'Mumbai',
    cityTagline: 'City of Dreams',
    rating: 4.92,
    reviewsCount: 162,
    basePrice: 540000,
    priceUnit: 'per day terrace + AC hall',
    image: '/assets/images/mumbai_seafront_terrace_1798121772682.jpg',
    ceremonies: ['Sangeet', 'Wedding', 'Reception'],
    verified: true,
    budgetTier: 'Premium',
    capacity: '200 - 850 Guests',
    description: 'Breezy coastal terrace paired with an elegant indoor AC banquet hall near Juhu Beach — perfect for sunset pheras and dinner.',
    features: [
      'Open-air sea-breeze terrace for pheras & cocktails',
      'Connected indoor AC banquet hall for elders and dining',
      'Dedicated valet parking for 150 cars',
      'In-house lighting and bridal changing room'
    ],
    packages: [
      {
        id: 'pkg-m2-a',
        name: 'Sunset Terrace + AC Hall Package',
        price: 540000,
        description: 'Evening booking covering ceremony and dinner.',
        inclusions: ['8 hours access to both terrace and hall', '2 bridal dressing suites', 'Security and housekeeping']
      }
    ],
    availableDates: ['2027-01-18', '2027-02-14', '2027-02-21', '2027-03-04', '2027-11-26']
  },
  {
    id: 'v-mum-3',
    name: 'Bandra Bloom Modern Floral Decor',
    category: 'Wedding Decor & Stage',
    city: 'Mumbai',
    cityTagline: 'City of Dreams',
    rating: 4.89,
    reviewsCount: 138,
    basePrice: 175000,
    priceUnit: 'per wedding & reception decor',
    image: '/assets/images/mumbai_pastel_decor_1798121748010.jpg',
    ceremonies: ['Haldi', 'Mehendi', 'Sangeet', 'Wedding', 'Reception'],
    verified: true,
    budgetTier: 'Premium',
    capacity: 'Banquets & Terraces',
    description: 'Fresh pastel floral mandaps, soft fabric draping, and tasteful stage styling designed for clean, timeless wedding photos.',
    features: [
      'Pastel rose, lily, and marigold arrangements',
      'Minimalist stage backdrops & welcoming signboards',
      'Warm ambient pendant lamps and candle clusters',
      '3D layout sketch shared before finalizing'
    ],
    packages: [
      {
        id: 'pkg-m3-a',
        name: 'Pastel Mandap & Stage Package',
        price: 215000,
        description: 'Fresh flower mandap, reception stage, and dining table flowers.',
        inclusions: ['Custom 4-pillar pastel mandap', 'Couple seating backdrop', 'Entrance floral arch']
      }
    ],
    availableDates: ['2027-02-14', '2027-03-04', '2027-04-21', '2027-05-16', '2027-06-11', '2027-11-26']
  },
  {
    id: 'v-mum-4',
    name: 'Marine Drive Wedding Films & Photo',
    category: 'Photographers & Videographers',
    city: 'Mumbai',
    cityTagline: 'City of Dreams',
    rating: 4.91,
    reviewsCount: 174,
    basePrice: 135000,
    priceUnit: 'for 2-day candid photo + film',
    image: '/assets/images/mumbai_doc_photo_1798121747740.jpg',
    ceremonies: ['Mehendi', 'Sangeet', 'Haldi', 'Wedding', 'Reception'],
    verified: true,
    budgetTier: 'Mid-Range',
    capacity: 'Team of 5 Professionals',
    description: 'Documentary-style wedding photographers capturing real emotions, parents’ blessings, and lively reception moments.',
    features: [
      'Natural, lightly edited photos that stay timeless',
      'Full HD ceremony film + 4-minute highlight reel',
      'Quick preview of 40 photos within 48 hours',
      'Hardbound linen wedding album included'
    ],
    packages: [
      {
        id: 'pkg-m4-a',
        name: 'Storyteller 2-Day Package',
        price: 170000,
        description: 'Full coverage across Mumbai & Lonavala venues.',
        inclusions: ['2 candid + 2 traditional crew + 1 cinematographer', 'Online gallery + USB drive', '2 albums']
      }
    ],
    availableDates: ['2027-01-18', '2027-02-14', '2027-02-21', '2027-04-21', '2027-05-16']
  },

  // ================= 7. CHENNAI (Gateway to South India) =================
  {
    id: 'v-saree-1',
    name: 'Nalli Silks Bridal Kanjeevaram Studio',
    category: 'Bridal Wear & Groom Outfits',
    city: 'Chennai',
    cityTagline: 'Gateway to South India',
    rating: 4.92,
    reviewsCount: 410,
    basePrice: 35000,
    priceUnit: 'per pure silk bridal saree',
    image: '/assets/images/south_indian_bridal_saree_1793919696441.jpg',
    ceremonies: ['Wedding', 'Reception'],
    verified: true,
    budgetTier: 'Mid-Range',
    capacity: 'Ready & Custom Blouses',
    description: 'Trusted destination for pure mulberry Kanjeevaram silk sarees with genuine zari, groom dhotis, and custom bridal blouses.',
    features: [
      'Silk Mark certified pure Kanjeevaram sarees',
      'In-house tailoring for bridal blouses',
      'Matching silk dhoti and angavastram sets for groom',
      'Video shopping support for outstation families'
    ],
    packages: [
      {
        id: 'pkg-s1',
        name: 'Muhurtham Saree + Blouse Combo',
        price: 55000,
        description: 'Gold zari Kanjeevaram saree with tailored maggam blouse.',
        inclusions: ['Pure silk wedding saree', 'Custom-stitched embroidery blouse', 'Matching silk stole']
      }
    ],
    availableDates: ALL_UPCOMING_DATES
  },
  {
    id: 'v-mandapam-1',
    name: 'Sri Padmavathi Kalyana Mandapam',
    category: 'Wedding Venues & Banquet Halls',
    city: 'Chennai',
    cityTagline: 'Gateway to South India',
    rating: 4.82,
    reviewsCount: 260,
    basePrice: 180000,
    priceUnit: 'per day traditional hall rent',
    image: '/assets/images/traditional_kalyana_mandapam_1793919715979.jpg',
    ceremonies: ['Wedding', 'Reception'],
    verified: true,
    budgetTier: 'Budget-Friendly',
    capacity: '400 - 1,000 Guests',
    description: 'Clean, authentic South Indian wedding hall with raised wooden stage, banana tree welcome gate, and ground-floor dining hall.',
    features: [
      'Traditional raised stage for homam and muhurtham',
      'Spacious dining hall with granite tables',
      '12 attached AC rooms with hot water',
      'In-house priest and vessel store support'
    ],
    packages: [
      {
        id: 'pkg-mand1',
        name: '24-Hour Traditional Wedding Package',
        price: 240000,
        description: 'Hall from morning muhurtham through evening reception.',
        inclusions: ['Main hall, homam stage, dining hall & 12 rooms', 'Kitchen vessel access']
      }
    ],
    availableDates: ['2027-01-18', '2027-02-14', '2027-02-21', '2027-03-04', '2027-05-16', '2027-11-26']
  },
  {
    id: 'v-che-3',
    name: 'Mylapore Banana Leaf & Filter Coffee',
    category: 'Catering & Food Services',
    city: 'Chennai',
    cityTagline: 'Gateway to South India',
    rating: 4.93,
    reviewsCount: 298,
    basePrice: 420,
    priceUnit: 'per leaf (veg sadhya / kalyana sapadu)',
    image: '/assets/images/chennai_banana_leaf_1798121744544.jpg',
    ceremonies: ['Haldi', 'Wedding', 'Reception'],
    verified: true,
    budgetTier: 'Budget-Friendly',
    capacity: '200 - 2,500 Guests',
    description: 'Traditional Tamil Brahmin and South Indian wedding catering famous for steaming sambar, avial, badam halwa, and degree filter coffee.',
    features: [
      'Authentic morning tiffin, muhurtham lunch & evening snacks',
      'Hot brass davara-tumbler filter coffee counter',
      'Fresh banana leaf serving by experienced staff',
      'Pure vegetarian kitchen with no artificial colors'
    ],
    packages: [
      {
        id: 'pkg-ch3-a',
        name: 'Classic Kalyana Sapadu (24 Items)',
        price: 420,
        description: 'Sit-down banana leaf lunch with sweets, rice & payasam.',
        inclusions: ['Sambar, Rasam, Avial, Kootu, 2 Poriyals, Vadai', 'Semiya & Paruppu Payasam', 'Hot Degree Filter Coffee']
      }
    ],
    availableDates: ALL_UPCOMING_DATES
  },
  {
    id: 'v-che-4',
    name: 'Thirumayilai Nadaswaram & Thavil',
    category: 'DJ, Band & Entertainment',
    city: 'Chennai',
    cityTagline: 'Gateway to South India',
    rating: 4.9,
    reviewsCount: 184,
    basePrice: 28000,
    priceUnit: 'per morning muhurtham session',
    image: '/assets/images/chennai_nadaswaram_1798121749681.jpg',
    ceremonies: ['Wedding', 'Reception'],
    verified: true,
    budgetTier: 'Budget-Friendly',
    capacity: '4 to 6 Classical Musicians',
    description: 'Auspicious live Nadaswaram and Thavil ensemble bringing classic temple melodies to South Indian wedding mornings and receptions.',
    features: [
      'Experienced senior artists in traditional silk attire',
      'Played during guest welcome, Oonjal & Mangalya Dharanam',
      'Optional evening Carnatic violin/flute reception set',
      'Punctual arrival 1 hour before muhurtham'
    ],
    packages: [
      {
        id: 'pkg-ch4-a',
        name: 'Muhurtham + Evening Reception Music',
        price: 42000,
        description: 'Morning auspicious Nadaswaram + evening light classical.',
        inclusions: ['2 Nadaswaram + 2 Thavil artists', 'Travel within Chennai included']
      }
    ],
    availableDates: ['2027-01-18', '2027-02-14', '2027-02-21', '2027-04-21', '2027-06-11', '2027-11-26']
  },

  // ================= 8. KOLKATA (City of Joy) =================
  {
    id: 'v-kol-1',
    name: 'PC Chandra Gardens Heritage Banquet',
    category: 'Wedding Venues & Banquet Halls',
    city: 'Kolkata',
    cityTagline: 'City of Joy',
    rating: 4.9,
    reviewsCount: 175,
    basePrice: 320000,
    priceUnit: 'per day banquet & lawn',
    image: '/assets/images/kolkata_wedding_banquet_1793919741232.jpg',
    ceremonies: ['Wedding', 'Reception'],
    verified: true,
    budgetTier: 'Mid-Range',
    capacity: '500 - 1,500 Guests',
    description: 'Well-loved wedding venue on EM Bypass with warm ambient lights, indoor AC hall, and open green lawn for dinner.',
    features: [
      'Indoor AC hall connected to open-air lawn',
      'Dedicated area for Saat Paake Bandha and Sindoor Daan',
      'Parking for 250 vehicles with guards',
      'Works with your preferred local caterer'
    ],
    packages: [
      {
        id: 'pkg-k1',
        name: 'Biar Utsab Evening Package',
        price: 420000,
        description: 'Full evening booking with basic floral decor.',
        inclusions: ['Banquet hall + lawn + 4 AC dressing rooms', 'Stage lighting & basic sound']
      }
    ],
    availableDates: ['2027-01-18', '2027-02-14', '2027-02-21', '2027-03-04', '2027-11-26']
  },
  {
    id: 'v-kol-2',
    name: 'Park Street Red Benarasi Trousseau',
    category: 'Bridal Wear & Groom Outfits',
    city: 'Kolkata',
    cityTagline: 'City of Joy',
    rating: 4.89,
    reviewsCount: 224,
    basePrice: 26000,
    priceUnit: 'per pure silk Benarasi saree',
    image: '/assets/images/kolkata_benarasi_saree_1798121768121.jpg',
    ceremonies: ['Wedding', 'Reception'],
    verified: true,
    budgetTier: 'Mid-Range',
    capacity: 'Bridal Sarees & Dhuti-Panjabi',
    description: 'Classic red, maroon, and gold handloom Benarasi sarees, matching embroidered blouses, and silk panjabi sets for grooms.',
    features: [
      'Genuine zari handloom Benarasi and Baluchari silks',
      'Matching groom silk panjabi and dhoti sets',
      'Custom blouse stitching and fall-pico included',
      'Friendly family consultation corner'
    ],
    packages: [
      {
        id: 'pkg-k2-a',
        name: 'Complete Bengali Bride & Groom Set',
        price: 46000,
        description: 'Red Benarasi saree + groom silk panjabi & dhoti.',
        inclusions: ['Pure silk red Benarasi saree', 'Tailored bridal blouse', 'Groom silk panjabi set']
      }
    ],
    availableDates: ALL_UPCOMING_DATES
  },
  {
    id: 'v-kol-3',
    name: 'Ballygunge Bengali Feast & Mishti',
    category: 'Catering & Food Services',
    city: 'Kolkata',
    cityTagline: 'City of Joy',
    rating: 4.92,
    reviewsCount: 240,
    basePrice: 590,
    priceUnit: 'per plate (Bengali biyer bhoj)',
    image: '/assets/images/kolkata_mishti_feast_1798121768073.jpg',
    ceremonies: ['Haldi', 'Wedding', 'Reception'],
    verified: true,
    budgetTier: 'Budget-Friendly',
    capacity: '150 - 1,800 Guests',
    description: 'Authentic Kolkata wedding catering with fish fry, pulao, kosha mangsho, paneer dalna, hot luchi, nolen gur rosogolla, and mishti doi.',
    features: [
      'Dedicated pure veg menu alongside classic Bengali dishes',
      'Live phuchka and hot jilipi counters',
      'Fresh mishti doi & rosogolla from local confectioners',
      'Neat table service and buffet options'
    ],
    packages: [
      {
        id: 'pkg-k3-a',
        name: 'Traditional Biyer Bhoj Menu',
        price: 590,
        description: 'Luchi, cholar dal, pulao, main curries & 3 Bengali sweets.',
        inclusions: ['Luchi, Cholar Dal, Basanti Pulao', 'Fish Fry / Veg Cutlet starter', 'Rosogolla, Mishti Doi & Paan']
      }
    ],
    availableDates: ['2027-01-18', '2027-02-14', '2027-03-04', '2027-04-21', '2027-05-16', '2027-11-26']
  },
  {
    id: 'v-kol-4',
    name: 'Salt Lake Chandan & Alpona Makeup',
    category: 'Mehendi & Makeup Artists',
    city: 'Kolkata',
    cityTagline: 'City of Joy',
    rating: 4.86,
    reviewsCount: 148,
    basePrice: 14000,
    priceUnit: 'per bridal look & kolka art',
    image: '/assets/images/kolkata_alpona_makeup_1798121772689.jpg',
    ceremonies: ['Haldi', 'Mehendi', 'Wedding', 'Reception'],
    verified: true,
    budgetTier: 'Budget-Friendly',
    capacity: 'Bride + 6 Family Members',
    description: 'Delicate traditional Bengali bridal makeup featuring fine white-and-red chandan kolka artwork, natural skin finish, and saree draping.',
    features: [
      'Fine hand-painted chandan kolka forehead designs',
      'Traditional mukut and topor placement',
      'Long-lasting humid-weather proof base',
      'On-location service anywhere in Kolkata'
    ],
    packages: [
      {
        id: 'pkg-k4-a',
        name: 'Bridal Wedding + Reception Duo',
        price: 26000,
        description: 'Traditional wedding kolka look + modern reception styling.',
        inclusions: ['2 full bridal looks + hair + draping', 'Mother of the bride complimentary touch-up']
      }
    ],
    availableDates: ['2027-01-18', '2027-02-14', '2027-02-21', '2027-04-21', '2027-06-11']
  },

  // ================= 9. GOA (Beach Capital) =================
  {
    id: 'v-goa-1',
    name: 'Kenilworth Beach Resort & Mandap',
    category: 'Wedding Venues & Banquet Halls',
    city: 'Goa',
    cityTagline: 'Beach Capital',
    rating: 4.93,
    reviewsCount: 215,
    basePrice: 480000,
    priceUnit: 'per day beachfront venue',
    image: '/assets/images/goa_beach_mandap_1793919741126.jpg',
    ceremonies: ['Sangeet', 'Wedding', 'Reception'],
    verified: true,
    budgetTier: 'Premium',
    capacity: '150 - 600 Guests',
    description: 'Sunset wedding venue right on Utorda Beach, South Goa, with wooden pergola mandap, ocean breeze, and relaxed resort stay.',
    features: [
      'Private beachside lawn for sunset vows',
      'Wooden mandap with fairy lights and comfortable chairs',
      'Poolside lawn for evening dinner & music',
      'Group room discounts for family guests'
    ],
    packages: [
      {
        id: 'pkg-g1',
        name: 'Sunset Beach Vows Package',
        price: 650000,
        description: 'Includes beach mandap setup, sound, and poolside lawn.',
        inclusions: ['Beach lawn access 3 PM to midnight', 'Fresh flower mandap decor', 'Bridal dressing villa']
      }
    ],
    availableDates: ['2027-01-18', '2027-02-14', '2027-02-21', '2027-03-04', '2027-11-26']
  },
  {
    id: 'v-goa-2',
    name: 'Panjim Coastal Boho Mandap Decor',
    category: 'Wedding Decor & Stage',
    city: 'Goa',
    cityTagline: 'Beach Capital',
    rating: 4.89,
    reviewsCount: 119,
    basePrice: 165000,
    priceUnit: 'per beach mandap & fairy decor',
    image: '/assets/images/goa_boho_decor_1798121773889.jpg',
    ceremonies: ['Haldi', 'Mehendi', 'Wedding', 'Reception'],
    verified: true,
    budgetTier: 'Mid-Range',
    capacity: 'Beach & Garden Setups',
    description: 'Breezy driftwood mandaps, fairy-light canopies, rattan lanterns, and local tropical flowers built to handle coastal wind gracefully.',
    features: [
      'Wind-safe bamboo and wood mandap framing',
      'Warm Edison string lights for dinner lawns',
      'Recycled eco-friendly floral styling',
      'Quick setup and beach cleanup included'
    ],
    packages: [
      {
        id: 'pkg-g2-a',
        name: 'Coastal Sunset Ceremony Decor',
        price: 195000,
        description: 'Mandap, aisle chairs, entrance board, and dinner lights.',
        inclusions: ['Bamboo mandap with white drapes & flowers', 'Seating decor for 150 guests', 'Fairy-light canopy']
      }
    ],
    availableDates: ['2027-01-18', '2027-02-14', '2027-03-04', '2027-04-21', '2027-11-26']
  },
  {
    id: 'v-goa-3',
    name: 'Mandovi Sunset Wedding Photography',
    category: 'Photographers & Videographers',
    city: 'Goa',
    cityTagline: 'Beach Capital',
    rating: 4.91,
    reviewsCount: 134,
    basePrice: 130000,
    priceUnit: 'for 2-day coastal wedding',
    image: '/assets/images/goa_sunset_photo_1798121774118.jpg',
    ceremonies: ['Haldi', 'Mehendi', 'Sangeet', 'Wedding', 'Reception'],
    verified: true,
    budgetTier: 'Mid-Range',
    capacity: 'Team of 4 Photographers',
    description: 'Goa-based photographers who know the best sunset light and calm beach spots for natural couple portraits and fun family shots.',
    features: [
      'Golden-hour beach portraits with natural light',
      'Drone coastline clips for your wedding film',
      'Relaxed, candid approach with zero stiff posing',
      'All high-res photos delivered within 10 days'
    ],
    packages: [
      {
        id: 'pkg-g3-a',
        name: 'Weekend Beach Wedding Story',
        price: 165000,
        description: 'Covers welcome party, Haldi, sunset vows & reception.',
        inclusions: ['2 photographers + 1 filmmaker + drone', '4-min wedding highlight film', 'Hardbound album']
      }
    ],
    availableDates: ['2027-02-14', '2027-02-21', '2027-03-04', '2027-04-21', '2027-05-16', '2027-11-26']
  },
  {
    id: 'v-goa-4',
    name: 'Calangute Acoustic Trio & Beach DJ',
    category: 'DJ, Band & Entertainment',
    city: 'Goa',
    cityTagline: 'Beach Capital',
    rating: 4.86,
    reviewsCount: 98,
    basePrice: 52000,
    priceUnit: 'per evening acoustic + DJ set',
    image: '/assets/images/goa_live_band_1798121775165.jpg',
    ceremonies: ['Sangeet', 'Reception'],
    verified: true,
    budgetTier: 'Mid-Range',
    capacity: 'Trio Band + DJ Console',
    description: 'Chill sunset acoustic music followed by upbeat Bollywood, Goan, and English dance hits to keep guests smiling under the stars.',
    features: [
      'Acoustic guitar, percussion & vocalist trio',
      'Sound-limiter compliant setup for Goa resorts',
      'Includes wireless mic for speeches and toasts',
      'Seamless switch to party DJ set'
    ],
    packages: [
      {
        id: 'pkg-g4-a',
        name: 'Sunset Cocktails + Reception DJ',
        price: 68000,
        description: '4 hours of live coastal vibes and dance hits.',
        inclusions: ['Live acoustic trio (90 mins)', 'DJ set (2.5 hrs) + lighting']
      }
    ],
    availableDates: ALL_UPCOMING_DATES
  },

  // ================= 10. LUCKNOW (City of Nawabs) =================
  {
    id: 'v-lko-food',
    name: 'Khansama Catering & Awadhi Biryani',
    category: 'Catering & Food Services',
    city: 'Lucknow',
    cityTagline: 'City of Nawabs',
    rating: 4.95,
    reviewsCount: 230,
    basePrice: 650,
    priceUnit: 'per plate (veg & non-veg feast)',
    image: '/assets/images/utsava_royal_feast_1793915761998.jpg',
    ceremonies: ['Wedding', 'Reception'],
    verified: true,
    budgetTier: 'Mid-Range',
    capacity: '150 - 2,000 Guests',
    description: 'Authentic Lucknowi wedding catering known for slow-cooked Awadhi Dum Biryani, Galouti kebabs, roomali rotis, and shahi tukda.',
    features: [
      'Traditional recipes cooked in sealed copper handis',
      'Separate pure veg live counter with paneer & dal',
      'Neat brass tableware and courteous service staff',
      'Complimentary paan & kesari tea counter'
    ],
    packages: [
      {
        id: 'pkg-lko1',
        name: 'Awadhi Wedding Dastarkhwan (32 Items)',
        price: 850,
        description: 'Biryani, kebabs, 4 curries, breads, and sweets.',
        inclusions: ['Dum Biryani, Galouti Kebab, Paneer Qorma', 'Shahi Tukda, Kulfi Falooda & Meetha Paan']
      }
    ],
    availableDates: ALL_UPCOMING_DATES
  },
  {
    id: 'v-lko-2',
    name: 'Hazratganj Courtyard & Banquet Hall',
    category: 'Wedding Venues & Banquet Halls',
    city: 'Lucknow',
    cityTagline: 'City of Nawabs',
    rating: 4.88,
    reviewsCount: 158,
    basePrice: 290000,
    priceUnit: 'per day courtyard + hall rent',
    image: '/assets/images/lucknow_haveli_venue_1798121773774.jpg',
    ceremonies: ['Sangeet', 'Wedding', 'Reception'],
    verified: true,
    budgetTier: 'Mid-Range',
    capacity: '300 - 1,100 Guests',
    description: 'Classic arched courtyard and clean AC banquet hall in central Lucknow with easy parking and comfortable rooms for guests.',
    features: [
      'Traditional arched verandah overlooking green lawn',
      'Indoor AC dining hall for comfortable family meals',
      '18 clean rooms for outstation relatives',
      'Generator backup and ample parking'
    ],
    packages: [
      {
        id: 'pkg-l2-a',
        name: 'Full Wedding Day Booking',
        price: 360000,
        description: 'Courtyard, lawn, dining hall, and 10 guest rooms.',
        inclusions: ['24-hour venue access', '10 AC rooms', 'Basic courtyard lighting']
      }
    ],
    availableDates: ['2027-01-18', '2027-02-14', '2027-02-21', '2027-04-21', '2027-05-16', '2027-11-26']
  },
  {
    id: 'v-lko-3',
    name: 'Aminabad Chikankari Bridal Studio',
    category: 'Bridal Wear & Groom Outfits',
    city: 'Lucknow',
    cityTagline: 'City of Nawabs',
    rating: 4.9,
    reviewsCount: 276,
    basePrice: 18000,
    priceUnit: 'per handwork bridal suit / lehenga',
    image: '/assets/images/lucknow_chikankari_1798121772632.jpg',
    ceremonies: ['Haldi', 'Mehendi', 'Sangeet', 'Wedding'],
    verified: true,
    budgetTier: 'Budget-Friendly',
    capacity: 'Bridal & Family Outfits',
    description: 'Honest family shop in Aminabad offering delicate hand-embroidered Chikankari lehengas, kurtas, and pastel sarees for all ceremonies.',
    features: [
      'Direct artisan pricing with zero middlemen',
      'Pastel chikankari kurtas ideal for Haldi & Mehendi',
      'Custom dyeing in any family color theme',
      'Safe parcel shipping across India'
    ],
    packages: [
      {
        id: 'pkg-l3-a',
        name: 'Mehendi & Haldi Couple Set',
        price: 24000,
        description: 'Hand-embroidered bridal anarkali + groom chikankari kurta.',
        inclusions: ['2-piece bridal chikankari outfit with dupatta', 'Matching groom kurta-pajama']
      }
    ],
    availableDates: ALL_UPCOMING_DATES
  },
  {
    id: 'v-lko-4',
    name: 'Gomti Qawwali & Ghazal Troupe',
    category: 'DJ, Band & Entertainment',
    city: 'Lucknow',
    cityTagline: 'City of Nawabs',
    rating: 4.91,
    reviewsCount: 121,
    basePrice: 48000,
    priceUnit: 'per live evening mehfil',
    image: '/assets/images/lucknow_ghazal_night_1798121823420.jpg',
    ceremonies: ['Sangeet', 'Reception'],
    verified: true,
    budgetTier: 'Mid-Range',
    capacity: '7-Member Live Troupe',
    description: 'Soulful live qawwali and ghazal singers with harmonium and tabla, creating a warm, memorable evening that elders and youth love.',
    features: [
      'Classic ghazals, sufi hits, and Bollywood unplugged',
      'Includes harmonium, tabla, dholak & vocalists',
      'Stage microphones and warm floor sound included',
      'Requests welcomed from family guests'
    ],
    packages: [
      {
        id: 'pkg-l4-a',
        name: 'Evening Qawwali & Sufi Night',
        price: 62000,
        description: '3 hours of live acoustic performance with stage mics.',
        inclusions: ['7 musicians & vocalists', 'Stage carpet, bolsters & audio mics']
      }
    ],
    availableDates: ['2027-01-18', '2027-02-14', '2027-03-04', '2027-04-21', '2027-06-11', '2027-11-26']
  },

  // ================= 11. UDAIPUR (City of Lakes) =================
  {
    id: 'v-udr-palace',
    name: 'Jagmandir Island & Lakeview Lawns',
    category: 'Wedding Venues & Banquet Halls',
    city: 'Udaipur',
    cityTagline: 'City of Lakes',
    rating: 4.97,
    reviewsCount: 160,
    basePrice: 850000,
    priceUnit: 'per celebration day',
    image: '/assets/images/utsava_palace_venue_1793915760225.jpg',
    ceremonies: ['Sangeet', 'Wedding', 'Reception'],
    verified: true,
    budgetTier: 'Luxury',
    capacity: '300 - 800 Guests',
    description: 'Iconic island venue on Lake Pichola with marble courtyards, boat transfers, and sweeping water views for destination weddings.',
    features: [
      'Private boat ferry transfers for all wedding guests',
      'Marble garden courtyard lit with warm lanterns',
      'Dedicated lakeview bridal dressing suite',
      'Sound and lighting permissions until midnight'
    ],
    packages: [
      {
        id: 'pkg-u1',
        name: 'Lakeview Wedding Day Package',
        price: 1200000,
        description: 'Full island courtyard access, boat ferry, and bridal suite.',
        inclusions: ['8 hours island courtyard access', 'Private boats for up to 500 guests', 'Bridal suite included']
      }
    ],
    availableDates: ['2027-02-14', '2027-02-21', '2027-03-04', '2027-11-26']
  },
  {
    id: 'v-udr-2',
    name: 'Pichola Lantern & Marigold Decor',
    category: 'Wedding Decor & Stage',
    city: 'Udaipur',
    cityTagline: 'City of Lakes',
    rating: 4.94,
    reviewsCount: 112,
    basePrice: 280000,
    priceUnit: 'per lakefront mandap & lighting',
    image: '/assets/images/udaipur_lakeview_decor_1798121821789.jpg',
    ceremonies: ['Haldi', 'Mehendi', 'Sangeet', 'Wedding', 'Reception'],
    verified: true,
    budgetTier: 'Premium',
    capacity: 'Palaces, Terraces & Lawns',
    description: 'Warm sandstone-friendly floral decor using brass lanterns, fresh marigold curtains, jasmine strings, and soft ivory drapes.',
    features: [
      'Traditional brass diyas and glass candle lanterns',
      'Heavy marigold and mogra floral arches',
      'Custom seating cushions matching heritage walls',
      'Experienced with Udaipur lakefront wind conditions'
    ],
    packages: [
      {
        id: 'pkg-u2-a',
        name: 'Twilight Terrace Mandap Package',
        price: 340000,
        description: 'Full mandap, terrace railings, lanterns & dinner tables.',
        inclusions: ['4-pillar draped mandap', '100+ brass & candle lanterns', 'Entrance marigold curtains']
      }
    ],
    availableDates: ['2027-01-18', '2027-02-14', '2027-02-21', '2027-04-21', '2027-11-26']
  },
  {
    id: 'v-udr-3',
    name: 'Mewar Cinema & Drone Wedding Films',
    category: 'Photographers & Videographers',
    city: 'Udaipur',
    cityTagline: 'City of Lakes',
    rating: 4.95,
    reviewsCount: 94,
    basePrice: 240000,
    priceUnit: 'for 3-day destination wedding',
    image: '/assets/images/udaipur_cinema_crew_1798121824915.jpg',
    ceremonies: ['Haldi', 'Mehendi', 'Sangeet', 'Wedding', 'Reception'],
    verified: true,
    budgetTier: 'Luxury',
    capacity: 'Team of 8 Filmmakers & Photo',
    description: 'Experienced cinema crew specializing in multi-day destination weddings with smooth gimbal shots, aerial drone films, and crisp audio.',
    features: [
      'Cinema-grade cameras, stabilizers & lapel audio',
      'Dedicated family group photographer',
      '4K highlight trailer + full documentary edit',
      '2 luxury linen-bound coffee table albums'
    ],
    packages: [
      {
        id: 'pkg-u3-a',
        name: '3-Day Destination Film & Photo',
        price: 320000,
        description: 'Covers welcome lunch, Sangeet, Haldi, Wedding & Reception.',
        inclusions: ['3 candid + 2 traditional + 2 cinema + drone', 'Same-day teaser edit', '2 archival albums']
      }
    ],
    availableDates: ['2027-02-14', '2027-02-21', '2027-03-04', '2027-05-16', '2027-11-26']
  },
  {
    id: 'v-udr-4',
    name: 'Fateh Sagar Bridal Hair & Makeup',
    category: 'Mehendi & Makeup Artists',
    city: 'Udaipur',
    cityTagline: 'City of Lakes',
    rating: 4.92,
    reviewsCount: 127,
    basePrice: 35000,
    priceUnit: 'per bridal wedding look',
    image: '/assets/images/udaipur_bridal_artist_1798121824840.jpg',
    ceremonies: ['Haldi', 'Mehendi', 'Sangeet', 'Wedding', 'Reception'],
    verified: true,
    budgetTier: 'Premium',
    capacity: 'Bride + Destination Group',
    description: 'Calm, experienced bridal stylist offering soft airbrush makeup, fresh flower hairstyling, and careful lehenga & jewelry draping.',
    features: [
      'Breathable airbrush finish for outdoor sunlight',
      'Custom double-dupatta pinning & jewelry setting',
      'Assistant artists available for mothers and sisters',
      'Travels to all Udaipur hotels & resorts'
    ],
    packages: [
      {
        id: 'pkg-u4-a',
        name: 'Complete 3-Event Bridal Package',
        price: 85000,
        description: 'Mehendi/Sangeet, Wedding Day, and Reception styling.',
        inclusions: ['3 custom bridal looks & hair', 'Lehenga & jewelry draping', 'Touch-up kit included']
      }
    ],
    availableDates: ['2027-01-18', '2027-02-14', '2027-03-04', '2027-04-21', '2027-11-26']
  },

  // ================= 12. AHMEDABAD (Heritage City) =================
  {
    id: 'v-ahm-1',
    name: 'SG Highway Grand Party Plot & Lawns',
    category: 'Wedding Venues & Banquet Halls',
    city: 'Ahmedabad',
    cityTagline: 'Heritage City',
    rating: 4.86,
    reviewsCount: 204,
    basePrice: 220000,
    priceUnit: 'per day party plot rental',
    image: '/assets/images/ahmedabad_party_plot_1798121824935.jpg',
    ceremonies: ['Sangeet', 'Wedding', 'Reception'],
    verified: true,
    budgetTier: 'Mid-Range',
    capacity: '400 - 2,000 Guests',
    description: 'Well-maintained open party plot on SG Highway with crisp green lawn, bright string lights, spacious stage, and easy ring-road access.',
    features: [
      'Clean level lawn suited for Garba and wedding mandap',
      'Spacious white canopy stage with warm lighting',
      'Large parking ground for 300+ cars',
      '4 AC dressing rooms with attached washrooms'
    ],
    packages: [
      {
        id: 'pkg-a1-a',
        name: 'Full Evening Wedding Party Plot',
        price: 290000,
        description: 'Includes main lawn, stage lighting, and 4 AC rooms.',
        inclusions: ['Lawn booking 4 PM to midnight', 'Tree & overhead fairy lighting', 'Parking attendants & generator']
      }
    ],
    availableDates: ['2027-01-18', '2027-02-14', '2027-02-21', '2027-03-04', '2027-05-16', '2027-11-26']
  },
  {
    id: 'v-ahm-2',
    name: 'Rajwadi Pure Veg & Jain Caterers',
    category: 'Catering & Food Services',
    city: 'Ahmedabad',
    cityTagline: 'Heritage City',
    rating: 4.91,
    reviewsCount: 256,
    basePrice: 460,
    priceUnit: 'per plate (Gujarati & Jain veg)',
    image: '/assets/images/ahmedabad_gujarati_thali_1798121825576.jpg',
    ceremonies: ['Haldi', 'Mehendi', 'Sangeet', 'Wedding', 'Reception'],
    verified: true,
    budgetTier: 'Budget-Friendly',
    capacity: '150 - 3,000 Guests',
    description: '100% pure vegetarian and Jain wedding catering famous for dhokla, dal baati, undhiyu, hot puris, mohanthal, and jalebi.',
    features: [
      'Strict separate Jain & Swaminarayan cooking counters',
      'Live farsan, khandvi, and hot jalebi stalls',
      'Brass thali or modern buffet setup available',
      'Free family tasting prior to confirming'
    ],
    packages: [
      {
        id: 'pkg-a2-a',
        name: 'Traditional Gujarati Wedding Feast',
        price: 460,
        description: 'Complete veg/Jain dinner with farsan, mains & 2 sweets.',
        inclusions: ['Dhokla, Khandvi, Dal Baati, Paneer, Undhiyu', 'Hot Puris, Jeera Rice & Dal Fry', 'Mohanthal & Hot Jalebi']
      }
    ],
    availableDates: ALL_UPCOMING_DATES
  },
  {
    id: 'v-ahm-3',
    name: 'Navrangpura Garba & Sangeet DJ Crew',
    category: 'DJ, Band & Entertainment',
    city: 'Ahmedabad',
    cityTagline: 'Heritage City',
    rating: 4.89,
    reviewsCount: 167,
    basePrice: 48000,
    priceUnit: 'per garba / sangeet night',
    image: '/assets/images/ahmedabad_garba_dj_1798121825224.jpg',
    ceremonies: ['Sangeet', 'Reception'],
    verified: true,
    budgetTier: 'Mid-Range',
    capacity: 'Singer + Dhol + DJ Setup',
    description: 'High-energy Garba, Dandiya, and Bollywood Sangeet crew with live Gujarati singers, dhol players, truss lights, and clear sound.',
    features: [
      'Live Garba & Dandiya singer with 2 dhol players',
      'Modern DJ truss with warm stage lighting',
      'Wooden dandiya sticks arranged for guests',
      'Mixes traditional folk with popular dance tracks'
    ],
    packages: [
      {
        id: 'pkg-a3-a',
        name: 'Grand Garba + Dandiya Night',
        price: 68000,
        description: 'Complete live orchestra, DJ, truss lighting & sound.',
        inclusions: ['Lead singer + percussion + DJ for 4 hours', 'LED wall & moving head lights', '150 pairs of dandiya sticks']
      }
    ],
    availableDates: ['2027-01-18', '2027-02-14', '2027-02-21', '2027-04-21', '2027-06-11', '2027-11-26']
  },
  {
    id: 'v-ahm-4',
    name: 'Law Garden Chaniya Choli & Patola',
    category: 'Bridal Wear & Groom Outfits',
    city: 'Ahmedabad',
    cityTagline: 'Heritage City',
    rating: 4.87,
    reviewsCount: 232,
    basePrice: 24000,
    priceUnit: 'per Patola saree / chaniya choli',
    image: '/assets/images/ahmedabad_patola_bridal_1798121826011.jpg',
    ceremonies: ['Mehendi', 'Sangeet', 'Wedding', 'Reception'],
    verified: true,
    budgetTier: 'Mid-Range',
    capacity: 'Bridal & Family Shopping',
    description: 'Bright family boutique near Law Garden offering colorful bandhani & Patola sarees, mirror-work chaniya cholis, and matching family sets.',
    features: [
      'Authentic Patola silk and hand-embroidered cholis',
      'Matching outfits for sisters and bridesmaids',
      'Honest fixed pricing and quick alterations',
      'Comfortable AC seating for elders while shopping'
    ],
    packages: [
      {
        id: 'pkg-a4-a',
        name: 'Garba Choli + Wedding Patola Combo',
        price: 42000,
        description: 'Embroidered sangeet chaniya choli plus bridal Patola saree.',
        inclusions: ['Mirror-work chaniya choli with blouse', 'Pure silk Patola wedding saree']
      }
    ],
    availableDates: ALL_UPCOMING_DATES
  },

  // ================= 13. PUNE (Cultural Capital) =================
  {
    id: 'v-mehendi-1',
    name: 'Shringar Bridal Mehendi & Makeover',
    category: 'Mehendi & Makeup Artists',
    city: 'Pune',
    cityTagline: 'Cultural Capital',
    rating: 4.91,
    reviewsCount: 180,
    basePrice: 12000,
    priceUnit: 'for bridal mehendi (hands & feet)',
    image: '/assets/images/indian_bridal_mehendi_1793919714650.jpg',
    ceremonies: ['Mehendi', 'Haldi', 'Wedding'],
    verified: true,
    budgetTier: 'Budget-Friendly',
    capacity: 'Bride + 25 Family Members',
    description: 'Expert bridal henna artist using 100% natural Sojat mehendi for a rich reddish-brown stain. Fast and comfortable home service.',
    features: [
      'Chemical-free natural henna with eucalyptus oil',
      'Custom bridal motifs and family guest designs',
      'Team of 4 assistants for cousins and aunts',
      'Home and venue service across Pune'
    ],
    packages: [
      {
        id: 'pkg-m1',
        name: 'Bridal Henna + 15 Family Guests',
        price: 18000,
        description: 'Full bridal hands/feet plus 15 guest palm designs.',
        inclusions: ['Lead artist for bride', '3 assistant artists for 4 hours']
      }
    ],
    availableDates: ALL_UPCOMING_DATES
  },
  {
    id: 'v-pune-2',
    name: 'Koregaon Hillview Lawn & Pavilion',
    category: 'Wedding Venues & Banquet Halls',
    city: 'Pune',
    cityTagline: 'Cultural Capital',
    rating: 4.9,
    reviewsCount: 147,
    basePrice: 280000,
    priceUnit: 'per day hillside lawn + pavilion',
    image: '/assets/images/pune_hillview_lawn_1798121825780.jpg',
    ceremonies: ['Haldi', 'Sangeet', 'Wedding', 'Reception'],
    verified: true,
    budgetTier: 'Mid-Range',
    capacity: '200 - 750 Guests',
    description: 'Peaceful open-air wedding lawn overlooking green Sahyadri hills with a covered wooden pavilion and simple marigold mandap.',
    features: [
      'Scenic hillside backdrop for daytime pheras',
      'Covered dining pavilion in case of rain or sun',
      'Comfortable parking for 150+ vehicles',
      '8 cottages for close family members'
    ],
    packages: [
      {
        id: 'pkg-pn2-a',
        name: 'Full-Day Hillview Wedding Package',
        price: 350000,
        description: 'Lawn, covered pavilion, wooden mandap & 8 cottages.',
        inclusions: ['Morning muhurtham through evening dinner', 'Basic marigold mandap frame', '8 guest cottages']
      }
    ],
    availableDates: ['2027-01-18', '2027-02-14', '2027-02-21', '2027-03-04', '2027-05-16', '2027-11-26']
  },
  {
    id: 'v-pune-3',
    name: 'Laxmi Road Peshwai Paithani House',
    category: 'Bridal Wear & Groom Outfits',
    city: 'Pune',
    cityTagline: 'Cultural Capital',
    rating: 4.88,
    reviewsCount: 285,
    basePrice: 22000,
    priceUnit: 'per handwoven Paithani saree',
    image: '/assets/images/pune_paithani_saree_1798121827540.jpg',
    ceremonies: ['Wedding', 'Reception'],
    verified: true,
    budgetTier: 'Mid-Range',
    capacity: 'Bridal Sarees & Nauvari',
    description: 'Traditional Laxmi Road family store offering rich silk Paithani and Nauvari sarees with peacock zari borders at honest prices.',
    features: [
      'Authentic Yeola handwoven silk Paithani sarees',
      'Traditional 9-yard Nauvari stitching available',
      'Matching embroidered blouses and groom pheta sets',
      'Special family saree bundles for gifts'
    ],
    packages: [
      {
        id: 'pkg-pn3-a',
        name: 'Bridal Paithani + Family Gift Pack',
        price: 38000,
        description: 'Pure silk bridal Paithani plus 2 semi-silk family sarees.',
        inclusions: ['Peacock-border bridal Paithani', '2 silk gift sarees for mothers']
      }
    ],
    availableDates: ALL_UPCOMING_DATES
  },
  {
    id: 'v-pune-4',
    name: 'Deccan Veg Pangat Caterers',
    category: 'Catering & Food Services',
    city: 'Pune',
    cityTagline: 'Cultural Capital',
    rating: 4.87,
    reviewsCount: 212,
    basePrice: 410,
    priceUnit: 'per leaf (Maharashtrian pangat)',
    image: '/assets/images/pune_maharashtrian_feast_1798121824632.jpg',
    ceremonies: ['Haldi', 'Wedding', 'Reception'],
    verified: true,
    budgetTier: 'Budget-Friendly',
    capacity: '150 - 2,000 Guests',
    description: 'Wholesome, traditional Maharashtrian vegetarian wedding catering serving masala bhaat, varan, puris, koshimbir, shrikhand, and steamed modaks.',
    features: [
      'Sit-down banana leaf pangat or buffet service',
      'Freshly made ukadiche modak, puran poli & shrikhand',
      'Hygienic homestyle taste appreciated by elders',
      'Transparent per-plate pricing with zero hidden fees'
    ],
    packages: [
      {
        id: 'pkg-pn4-a',
        name: 'Traditional Lagna Pangat (20 Items)',
        price: 410,
        description: 'Complete Maharashtrian wedding lunch with sweets.',
        inclusions: ['Masala Bhaat, Varan, Puri, 2 Bhajis, Koshimbir', 'Shrikhand & Ukadiche Modak', 'Masala Taak & Mukhwas']
      }
    ],
    availableDates: ['2027-01-18', '2027-02-14', '2027-03-04', '2027-04-21', '2027-05-16', '2027-06-11']
  }
];

export const AUSPICIOUS_MUHURATS: MuhuratDate[] = [
  {
    date: '2027-01-18',
    dayOfWeek: 'Monday',
    month: 'January 2027',
    tithi: 'Shukla Navami',
    nakshatra: 'Hasta & Rohini',
    muhuratWindow: '06:30 PM to 09:15 PM',
    muhuratName: 'Subham Time',
    season: 'Winter Wedding Season',
    suitabilityScore: 95,
    simpleExplanation: 'First major wedding date after Makar Sankranti / Pongal. Fresh, prosperous start for new couples.',
    highlightColor: '#D97706',
    isPeak: false
  },
  {
    date: '2027-02-14',
    dayOfWeek: 'Sunday',
    month: 'February 2027',
    tithi: 'Shukla Saptami',
    nakshatra: 'Anuradha',
    muhuratWindow: '05:15 PM to 07:45 PM',
    muhuratName: 'Godhuli Sunset',
    season: 'Spring Wedding Season',
    suitabilityScore: 99,
    simpleExplanation: 'Pleasant weather across India on a Sunday. Anuradha nakshatra is known for friendship, harmony, and a happy marriage.',
    highlightColor: '#b90538',
    isPeak: true
  },
  {
    date: '2027-02-21',
    dayOfWeek: 'Sunday',
    month: 'February 2027',
    tithi: 'Shukla Purnima',
    nakshatra: 'Magha (Auspicious)',
    muhuratWindow: '06:00 PM to 09:10 PM',
    muhuratName: 'Amrit Kaal',
    season: 'Spring Wedding Season',
    suitabilityScore: 97,
    simpleExplanation: 'A bright full-moon Sunday evening favored by families across North and South India with great guest turnout.',
    highlightColor: '#D97706',
    isPeak: true
  },
  {
    date: '2027-03-04',
    dayOfWeek: 'Thursday',
    month: 'March 2027',
    tithi: 'Krishna Dwadashi',
    nakshatra: 'Uttara Ashadha',
    muhuratWindow: '07:10 PM to 10:30 PM',
    muhuratName: 'Abhijit Muhurat',
    season: 'Spring Wedding Season',
    suitabilityScore: 94,
    simpleExplanation: 'Clear springtime evening skies ideal for outdoor lawn weddings and relaxed evening receptions.',
    highlightColor: '#006947',
    isPeak: false
  },
  {
    date: '2027-04-21',
    dayOfWeek: 'Wednesday',
    month: 'April 2027',
    tithi: 'Shukla Chaturthi',
    nakshatra: 'Rohini',
    muhuratWindow: '09:30 AM to 12:15 PM',
    muhuratName: 'Morning Shubh Lagna',
    season: 'Spring Wedding Season',
    suitabilityScore: 96,
    simpleExplanation: 'Bright morning wedding window suited for traditional indoor halls and banana leaf lunches.',
    highlightColor: '#b90538',
    isPeak: false
  },
  {
    date: '2027-05-16',
    dayOfWeek: 'Sunday',
    month: 'May 2027',
    tithi: 'Shukla Dashami',
    nakshatra: 'Uttara Phalguni',
    muhuratWindow: '06:45 PM to 09:30 PM',
    muhuratName: 'Godhuli Sunset',
    season: 'Spring Wedding Season',
    suitabilityScore: 95,
    simpleExplanation: 'Popular summer vacation Sunday date making travel easy for cousins, students, and relatives from other cities.',
    highlightColor: '#D97706',
    isPeak: true
  },
  {
    date: '2027-06-11',
    dayOfWeek: 'Friday',
    month: 'June 2027',
    tithi: 'Shukla Saptami',
    nakshatra: 'Hasta',
    muhuratWindow: '05:30 PM to 08:20 PM',
    muhuratName: 'Subham Time',
    season: 'Spring Wedding Season',
    suitabilityScore: 93,
    simpleExplanation: 'Final major early-monsoon wedding window before the mid-year pause; often easier to get hall discounts.',
    highlightColor: '#006947',
    isPeak: false
  },
  {
    date: '2027-11-26',
    dayOfWeek: 'Friday',
    month: 'November 2027',
    tithi: 'Dev Uthani Ekadashi',
    nakshatra: 'Mrigashirsha',
    muhuratWindow: '05:55 PM to 08:45 PM',
    muhuratName: 'Amrit Kaal',
    season: 'Winter Wedding Season',
    suitabilityScore: 99,
    simpleExplanation: 'Marks the start of the winter wedding season. Cool weather and one of the most auspicious dates of 2027.',
    highlightColor: '#b90538',
    isPeak: true
  }
];

export const INITIAL_BUDGET_ITEMS: BudgetItem[] = [
  {
    id: 'b-1',
    category: 'Wedding Venues & Banquet Halls',
    title: 'Sai Priya Beach Resort — Hall & 25 Rooms',
    vendorName: 'Sai Priya Beach Resort, Vizag',
    allocatedAmount: 450000,
    advancePaid: 150000,
    dueDate: '2027-01-25',
    status: 'Advance Paid',
    notes: 'Advance paid for hall booking; balance due 20 days before wedding.'
  },
  {
    id: 'b-2',
    category: 'Catering & Food Services',
    title: 'Wedding Dinner Buffet (800 Plates)',
    vendorName: 'Annapurna Grand Wedding Caterers',
    allocatedAmount: 520000,
    advancePaid: 150000,
    dueDate: '2027-02-01',
    status: 'Advance Paid',
    notes: 'Tasting done; 45 menu items approved by elders.'
  },
  {
    id: 'b-3',
    category: 'Photographers & Videographers',
    title: '2-Day Photo & Cinematic Video Package',
    vendorName: 'Pixel Stories Photography',
    allocatedAmount: 160000,
    advancePaid: 60000,
    dueDate: '2027-02-05',
    status: 'Advance Paid',
    notes: 'Includes 2 photo albums and drone coverage.'
  },
  {
    id: 'b-4',
    category: 'Wedding Decor & Stage',
    title: 'Stage Flower Decor & Entrance Archway',
    vendorName: 'Devkaran & Sons Floral Decor',
    allocatedAmount: 180000,
    advancePaid: 50000,
    dueDate: '2027-02-08',
    status: 'Advance Paid',
    notes: 'Design sample selected from catalog.'
  },
  {
    id: 'b-5',
    category: 'Bridal Wear & Groom Outfits',
    title: 'Bridal Saree & Sherwani Outfits',
    vendorName: 'Nalli Silks & Johari Bazaar',
    allocatedAmount: 95000,
    advancePaid: 95000,
    dueDate: '2027-01-10',
    status: 'Fully Paid',
    notes: 'Outfits stitched, fitted, and brought home.'
  },
  {
    id: 'b-6',
    category: 'DJ, Band & Entertainment',
    title: 'Baraat Brass Band & Dhol Players',
    vendorName: 'Jea Band & Royal Dhol Troupe',
    allocatedAmount: 45000,
    advancePaid: 15000,
    dueDate: '2027-02-10',
    status: 'Advance Paid',
    notes: '21-member band booked for 2 hours groom procession.'
  },
  {
    id: 'b-7',
    category: 'Mehendi & Makeup Artists',
    title: 'Bridal Mehendi & Family Henna',
    vendorName: 'Shringar Bridal Mehendi Studio',
    allocatedAmount: 18000,
    advancePaid: 5000,
    dueDate: '2027-02-12',
    status: 'Advance Paid',
    notes: 'Booked for bride + 15 family members at home.'
  },
  {
    id: 'b-8',
    category: 'Travel & Cars',
    title: '3 Mini Buses & 4 Innova Cars for Relatives',
    vendorName: 'City Travel Services',
    allocatedAmount: 65000,
    advancePaid: 20000,
    dueDate: '2027-02-11',
    status: 'Payment Due',
    notes: 'Pickups from railway station and airport.'
  }
];

export const INITIAL_EVENTS: CeremonialEvent[] = [
  {
    id: 'ev-1',
    title: 'Mehendi & Sangeet Evening',
    day: 'Day 1 (Evening)',
    date: '2027-02-13',
    timeRange: '05:00 PM to 10:30 PM',
    muhuratTiming: '06:00 PM (Lamp Lighting)',
    venuePavilion: 'Community Banquet Hall / Home Lawn',
    dressCode: 'Comfortable Indian Festive / Yellow & Green',
    dressCodeColors: 'Yellow, Light Green, Peach',
    description: 'Relaxed evening with family henna application, Bollywood dance performances by cousins, and dinner buffet.',
    assignedVendors: ['Shringar Bridal Mehendi', 'Annapurna Grand Caterers'],
    checklist: [
      { id: 'c1', task: 'Mehendi artist table and comfortable seating set up', completed: true },
      { id: 'c2', task: 'Sound speaker and mic tested for cousin dances', completed: true },
      { id: 'c3', task: 'Snacks and hot tea counter ready for arriving guests', completed: true },
      { id: 'c4', task: 'Gifts and bangles arranged for ladies', completed: false }
    ],
    tag: 'Mehendi'
  },
  {
    id: 'ev-2',
    title: 'Haldi Ceremony',
    day: 'Day 2 (Morning)',
    date: '2027-02-14',
    timeRange: '09:30 AM to 12:30 PM',
    muhuratTiming: '10:15 AM (Auspicious Haldi Start)',
    venuePavilion: 'Open Terrace / Resort Lawn',
    dressCode: 'Bright Yellow Cotton / Kurta Pajama',
    dressCodeColors: 'Turmeric Yellow, White, Orange',
    description: 'Fun family ritual of applying turmeric paste with laughter, flower petals, and morning South Indian breakfast.',
    assignedVendors: ['Pixel Stories Photography', 'Annapurna Grand Caterers'],
    checklist: [
      { id: 'c5', task: 'Fresh turmeric and sandalwood paste prepared', completed: true },
      { id: 'c6', task: 'Flower petal baskets arranged for photo moments', completed: true },
      { id: 'c7', task: 'Extra towels and changing rooms ready', completed: true }
    ],
    tag: 'Haldi'
  },
  {
    id: 'ev-3',
    title: 'Wedding Ceremony & Muhurtham (Pheras)',
    day: 'Day 2 (Evening)',
    date: '2027-02-14',
    timeRange: '05:00 PM to 09:30 PM',
    muhuratTiming: '05:15 PM to 07:45 PM (Shubh Muhurtham)',
    venuePavilion: 'Main Mandap Stage at Wedding Hall',
    dressCode: 'Traditional Silk Sarees & Dhoti / Kurta',
    dressCodeColors: 'Red, Maroon, Gold, Cream',
    description: 'The main wedding rituals: Baraat arrival, Jaimala garland exchange, Kanyadaan, and 7 sacred vows around the fire.',
    assignedVendors: ['Sai Priya Beach Resort', 'Pixel Stories Photography', 'Devkaran Stage Decor'],
    checklist: [
      { id: 'c8', task: 'Purohit / Pandit ji arrived with puja samagri list', completed: true },
      { id: 'c9', task: 'Fresh Jaimala flower garlands ready in cool room', completed: true },
      { id: 'c10', task: 'Mangalsutra and toe rings kept in safe tray', completed: true },
      { id: 'c11', task: 'Havan firewood and pure ghee ready at mandap', completed: false }
    ],
    tag: 'Wedding'
  },
  {
    id: 'ev-4',
    title: 'Grand Wedding Reception & Dinner',
    day: 'Day 3 (Evening)',
    date: '2027-02-15',
    timeRange: '07:00 PM to 11:00 PM',
    muhuratTiming: '07:30 PM (Stage Entry)',
    venuePavilion: 'Main Banquet Hall Lawn',
    dressCode: 'Formal Party Wear / Suits & Designer Sarees',
    dressCodeColors: 'Navy Blue, Wine Red, Emerald, Black',
    description: 'Reception for extended family, neighbors, colleagues, and friends with stage greeting and full buffet dinner.',
    assignedVendors: ['Annapurna Grand Caterers', 'Pixel Stories Photography'],
    checklist: [
      { id: 'c12', task: 'Stage sofa and photo backdrop checked', completed: true },
      { id: 'c13', task: 'Dinner buffet counters opened on time at 7:30 PM', completed: false },
      { id: 'c14', task: 'Return gift bags placed near the exit counter', completed: false }
    ],
    tag: 'Reception'
  }
];

export const INITIAL_GUESTS: RoyalGuest[] = [
  {
    id: 'g-1',
    name: 'Suresh & Lakshmi Rao (Uncle & Aunt)',
    familySide: "Bride's Side",
    partySize: 4,
    suiteAssigned: 'Room 102 (First Floor)',
    rsvpStatus: 'Confirmed',
    dietaryPreference: 'Vegetarian',
    airportConcierge: 'Need Car Pickup',
    welcomeHamperDelivered: true,
    contact: '+91 98480 12345'
  },
  {
    id: 'g-2',
    name: 'Venkatesh & Sunita Sharma',
    familySide: "Groom's Side",
    partySize: 3,
    suiteAssigned: 'Room 105 (First Floor)',
    rsvpStatus: 'Confirmed',
    dietaryPreference: 'Vegetarian',
    airportConcierge: 'Coming on Own',
    welcomeHamperDelivered: true,
    contact: '+91 98201 67890'
  },
  {
    id: 'g-3',
    name: 'K. Satyanarayana (Grandfather)',
    familySide: 'Close Family',
    partySize: 2,
    suiteAssigned: 'Ground Floor Room 12 (Easy Walk)',
    rsvpStatus: 'Confirmed',
    dietaryPreference: 'Vegetarian',
    airportConcierge: 'Need Car Pickup',
    welcomeHamperDelivered: true,
    contact: '+91 94401 55667'
  },
  {
    id: 'g-4',
    name: 'Praveen Kumar & College Friends',
    familySide: 'Friends & Colleagues',
    partySize: 5,
    suiteAssigned: 'Dormitory Hall A',
    rsvpStatus: 'Confirmed',
    dietaryPreference: 'Non-Vegetarian',
    airportConcierge: 'Coming on Own',
    welcomeHamperDelivered: false,
    contact: '+91 99880 33441'
  },
  {
    id: 'g-5',
    name: 'Anand & Meera Verma (Delhi Relatives)',
    familySide: 'Outstation Guests',
    partySize: 3,
    suiteAssigned: 'Room 204 (Second Floor)',
    rsvpStatus: 'Pending',
    dietaryPreference: 'Vegetarian',
    airportConcierge: 'Need Car Pickup',
    welcomeHamperDelivered: false,
    contact: '+91 98110 44332'
  }
];
