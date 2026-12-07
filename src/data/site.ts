export const site = {
  name: "The Nature Resort",
  shortName: "Nature Resort",
  tagline: "A garden hideaway in Dambulla, Sri Lanka",
  description:
    "A family-run garden retreat in Dambulla, Sri Lanka — 700 m from town, 2.4 km from the Dambulla Cave Temple and within easy reach of Sigiriya. Garden rooms, home-cooked breakfast and slow, green days.",
  address: "Aluthwaththa, Dambulla 21100, Sri Lanka",
  addressShort: "Aluthwaththa, Dambulla",
  district: "Matale District, Sri Lanka",
  phone: "+94 66 228 4870",
  phoneHref: "tel:+94662284870",
  whatsapp: "https://wa.me/94662284870",
  email: "stay@thenatureresort.lk",
  emailHref: "mailto:stay@thenatureresort.lk",
  bookingUrl: "https://www.booking.com/hotel/lk/the-nature-resort.en-gb.html",
  mapUrl:
    "https://www.google.com/maps/search/?api=1&query=The+Nature+Resort+Aluthwaththa+Dambulla+Sri+Lanka",
  coordinates: { lat: 7.8676, lng: 80.6517 },
  checkIn: "12:00 – 23:00",
  checkOut: "Until 10:00",
  rating: 9.1,
  reviewCount: 77,
  priceFrom: 7819,
  taxRate: 0.18,
  languages: "English",
  socials: {
    booking: "https://www.booking.com/hotel/lk/the-nature-resort.en-gb.html",
    whatsapp: "https://wa.me/94662284870",
    maps:
      "https://www.google.com/maps/search/?api=1&query=The+Nature+Resort+Aluthwaththa+Dambulla+Sri+Lanka",
  },
};

export const scoreCategories = [
  { label: "Staff", score: 9.5 },
  { label: "Cleanliness", score: 9.4 },
  { label: "Comfort", score: 9.4 },
  { label: "Value for money", score: 9.4 },
  { label: "Location", score: 9.3 },
  { label: "Facilities", score: 8.9 },
];

export const highlights = [
  { value: "9.1", label: "Guest rating", detail: "Wonderful · 77 reviews" },
  { value: "700 m", label: "To town", detail: "Dambulla centre" },
  { value: "2.4 km", label: "Cave temple", detail: "UNESCO heritage" },
  { value: "17 km", label: "To Sigiriya", detail: "Lion Rock" },
];

export type Room = {
  slug: string;
  name: string;
  tagline: string;
  description: string;
  longDescription: string[];
  price: number;
  rateNote: string;
  size: string;
  guests: number;
  beds: string;
  bedLabel: string;
  view: string;
  badge: string;
  images: { src: string; alt: string }[];
  amenities: string[];
  goodToKnow: string[];
};

export const rooms: Room[] = [
  {
    slug: "deluxe-double-room",
    name: "Deluxe Double Room",
    tagline: "A quiet double with the garden at your window.",
    description:
      "White walls, warm timber and a private terrace that opens to the trees — a simple, restful room made for two.",
    longDescription: [
      "Our Deluxe Double is the room we would choose ourselves: cool tiled floors, a comfortable full bed, and doors that open onto a private terrace with the garden just beyond. Morning light comes through the trees; evenings are for tea on the veranda.",
      "The room is air-conditioned and soundproofed, with a private bathroom, dining table and kettle. Breakfast is included, and the garden pavilion is only a few steps away.",
    ],
    price: 7819,
    rateNote: "for 2 guests · breakfast included",
    size: "16 m²",
    guests: 2,
    beds: "1 full bed",
    bedLabel: "Full double bed",
    view: "Garden view",
    badge: "Guest favourite",
    images: [
      { src: "/images/097_717027401.jpg", alt: "Deluxe Double Room with green curtains and garden light" },
      { src: "/images/037_717026607.jpg", alt: "Deluxe Double Room with twin beds and folded towels" },
      { src: "/images/054_717026747.jpg", alt: "Bright Deluxe Double Room with two beds" },
      { src: "/images/083_717027265.jpg", alt: "Close view of white linen and floral cushions" },
      { src: "/images/005_717026783.jpg", alt: "Deluxe Double Room with green drapes and towel swans" },
      { src: "/images/010_717026328.jpg", alt: "Tea tray and water on a wooden table" },
    ],
    amenities: [
      "Garden view",
      "Air conditioning",
      "Private bathroom",
      "Soundproofing",
      "Private terrace",
      "Dining table",
      "Electric kettle",
      "Mosquito net",
      "Clothes rack",
      "Free breakfast",
      "Daily housekeeping",
      "Room service",
    ],
    goodToKnow: [
      "Check-in from 12:00, check-out until 10:00",
      "No extra beds or cribs available",
      "Non-smoking room",
      "Free private parking on site",
    ],
  },
  {
    slug: "standard-double-room",
    name: "Standard Double Room",
    tagline: "Flexible beds, garden air and room to spread out.",
    description:
      "A twin-plus-double room for friends, small families or travellers who like a little more space — with the same green outlook.",
    longDescription: [
      "The Standard Double offers a twin bed and a full bed, making it a practical choice for three guests or two friends travelling together. A private bathroom, terrace and soundproofed walls keep things peaceful, while ceiling fans and garden air keep the room naturally cool.",
      "Like all our rooms, it comes with breakfast included and free parking on site. The garden, dining pavilion and outdoor seating are shared spaces to slow down in.",
    ],
    price: 8388,
    rateNote: "for 3 guests · breakfast included",
    size: "16 m²",
    guests: 3,
    beds: "1 twin + 1 full bed",
    bedLabel: "Twin and double",
    view: "Garden view",
    badge: "Great for families",
    images: [
      { src: "/images/104_717027451.jpg", alt: "Standard Double Room in green and white tones" },
      { src: "/images/028_717026494.jpg", alt: "Standard Double Room with green and white bedding" },
      { src: "/images/064_717026928.jpg", alt: "White bed with blue and white cushions" },
      { src: "/images/057_717026802.jpg", alt: "Room with two beds and blue and white pillows" },
      { src: "/images/023_717026230.jpg", alt: "Private veranda seating by the green-curtained window" },
      { src: "/images/015_717026398.jpg", alt: "Tea set on a tray in the room" },
    ],
    amenities: [
      "Garden view",
      "Private bathroom",
      "Soundproofing",
      "Private terrace",
      "Dining table",
      "Ceiling fan",
      "Mosquito net",
      "Clothes rack",
      "Free breakfast",
      "Daily housekeeping",
      "Room service",
      "Family friendly",
    ],
    goodToKnow: [
      "Check-in from 12:00, check-out until 10:00",
      "Sleeps up to 3 guests",
      "No extra beds or cribs available",
      "Non-smoking room",
    ],
  },
  {
    slug: "deluxe-triple-room",
    name: "Deluxe Triple Room",
    tagline: "Our most spacious room for three.",
    description:
      "Twin and double beds, air conditioning and a terrace facing the garden — a generous base for family or friends.",
    longDescription: [
      "The Deluxe Triple pairs a twin and a full bed with air conditioning, a private bathroom and a terrace that looks into the garden. It is the room to choose when three of you are exploring the Cultural Triangle together and want somewhere calm to come home to.",
      "Breakfast is included each morning, served in the open-air pavilion or outside among the trees. Packed breakfasts can be arranged for early starts to Sigiriya or a Minneriya safari.",
    ],
    price: 11983,
    rateNote: "for 3 guests · breakfast included",
    size: "16 m²",
    guests: 3,
    beds: "1 twin + 1 full bed",
    bedLabel: "Twin and double",
    view: "Garden view",
    badge: "Most spacious",
    images: [
      { src: "/images/009_717026323.jpg", alt: "Deluxe Triple Room with two beds and garden window" },
      { src: "/images/002_717026551.jpg", alt: "Triple room with two beds and timber door" },
      { src: "/images/003_717026335.jpg", alt: "Hotel room with two beds and a desk" },
      { src: "/images/086_717027293.jpg", alt: "Twin beds with white linen and a study desk" },
      { src: "/images/089_717027324.jpg", alt: "Room with two beds and green curtains" },
      { src: "/images/101_717027434.jpg", alt: "Tea set and potted plant on a wooden tray" },
    ],
    amenities: [
      "Garden view",
      "Air conditioning",
      "Private bathroom",
      "Soundproofing",
      "Private terrace",
      "Dining table",
      "Electric kettle",
      "Mosquito net",
      "Clothes rack",
      "Free breakfast",
      "Daily housekeeping",
      "Room service",
    ],
    goodToKnow: [
      "Check-in from 12:00, check-out until 10:00",
      "Sleeps up to 3 guests",
      "No extra beds or cribs available",
      "Non-smoking room",
    ],
  },
];

export type Experience = {
  slug: string;
  title: string;
  distance: string;
  drive: string;
  tag: string;
  description: string;
  image: string;
  alt: string;
  note: string;
};

export const experiences: Experience[] = [
  {
    slug: "dambulla-cave-temple",
    title: "Dambulla Cave Temple",
    distance: "2.4 km",
    drive: "7 min drive",
    tag: "Ancient wonder",
    description:
      "Five painted cave temples, 150 Buddha statues and views over the green plain. Go early, before the day warms up.",
    image: "/images/places/dambulla-temple.jpg",
    alt: "The golden Buddha statue at the entrance to Dambulla Cave Temple",
    note: "UNESCO World Heritage Site",
  },
  {
    slug: "sigiriya",
    title: "Sigiriya Lion Rock",
    distance: "17 km",
    drive: "30 min drive",
    tag: "The icon",
    description:
      "Climb the sky fortress at sunrise, when the rock glows and the crowds are still asleep. We will pack you breakfast.",
    image: "/images/places/pidurangala.jpg",
    alt: "Sigiriya rock rising above the jungle, seen from Pidurangala",
    note: "Best at sunrise or late afternoon",
  },
  {
    slug: "minneriya",
    title: "Minneriya National Park",
    distance: "18 km",
    drive: "35 min drive",
    tag: "Wildlife",
    description:
      "Between June and September, hundreds of elephants gather by the reservoir — one of Asia's great wildlife spectacles.",
    image: "/images/places/minneriya.jpg",
    alt: "A large herd of elephants grazing at Minneriya National Park",
    note: "Afternoon safari recommended",
  },
  {
    slug: "the-garden",
    title: "The garden itself",
    distance: "On-site",
    drive: "No travel needed",
    tag: "At home",
    description:
      "Frond-heavy trees, birdsong, wrought-iron chairs and a pavilion for tea. Some of the best moments here need no itinerary at all.",
    image: "/images/046_717026910.jpg",
    alt: "Lush courtyard garden at The Nature Resort",
    note: "Open to guests all day",
  },
];

export const nearby = [
  {
    group: "Culture & history",
    items: [
      { name: "Dambulla Cave Temple", distance: "2.4 km" },
      { name: "Ibbankatuwa Megalithic Tombs", distance: "4.4 km" },
      { name: "Sigiriya Museum", distance: "17 km" },
      { name: "Sigiriya Rock", distance: "18 km" },
      { name: "The Forgotten Temple Kaludiya Pokuna", distance: "16 km" },
    ],
  },
  {
    group: "Nature & wildlife",
    items: [
      { name: "Apullana Wewa (lake)", distance: "1.3 km" },
      { name: "Popham's Arboretum", distance: "4.7 km" },
      { name: "Proposed Reserve forest", distance: "6 km" },
      { name: "Minneriya-Giritale", distance: "18 km" },
      { name: "Gamudawa Public Playground", distance: "2.3 km" },
    ],
  },
  {
    group: "Restaurants & cafés",
    items: [
      { name: "Jayabima Restaurant", distance: "850 m" },
      { name: "Okra Restaurant", distance: "950 m" },
      { name: "City Restaurant", distance: "1.4 km" },
      { name: "Dambulla town centre", distance: "700 m" },
    ],
  },
  {
    group: "Getting here",
    items: [
      { name: "Sigiriya Airport", distance: "15 km" },
      { name: "Victoria Reservoir Seaplane Base", distance: "81 km" },
      { name: "Airport shuttle", distance: "On request" },
      { name: "Free private parking", distance: "On site" },
    ],
  },
];

export const itinerary = [
  {
    day: "Day one",
    title: "Caves, gardens & a slow sunset",
    items: [
      { time: "07:30", text: "Breakfast in the garden pavilion — fruit, eggs, toast and proper Sri Lankan tea." },
      { time: "09:00", text: "Walk or take a short tuk-tuk ride to the Dambulla Cave Temple before the heat arrives." },
      { time: "13:00", text: "Lunch in town, then back for a nap under the fans or a book on the terrace." },
      { time: "16:00", text: "A quiet loop through Popham's Arboretum, or simply stay put and let the garden do its thing." },
      { time: "18:30", text: "Sunset by Apullana Wewa, followed by a home-cooked dinner on request." },
    ],
  },
  {
    day: "Day two",
    title: "Sunrise rock & the elephant gathering",
    items: [
      { time: "05:15", text: "Leave with a packed breakfast for Sigiriya — the early start is worth every minute." },
      { time: "06:00", text: "Climb Lion Rock as the light comes up over the jungle canopy." },
      { time: "10:30", text: "Return for a late breakfast, a cool shower and nowhere to be." },
      { time: "14:30", text: "Head to Minneriya or Kaudulla for an afternoon jeep safari with a local guide." },
      { time: "19:00", text: "Back to the garden for tea, stories and an early night." },
    ],
  },
];

export type Review = {
  quote: string;
  name: string;
  origin: string;
  date: string;
  score: string;
};

export const reviews: Review[] = [
  {
    quote:
      "We came for two nights and stayed for four. The garden is the kind of place where you accidentally do nothing all afternoon — in the best way. Breakfast was enormous and home-cooked, and the family could not have been kinder.",
    name: "Hannah & Tom",
    origin: "United Kingdom",
    date: "February 2026",
    score: "10",
  },
  {
    quote:
      "The perfect base for Dambulla and Sigiriya. Quiet, spotless, and only a short walk into town. We loved having dinner in the garden after a long day of exploring — it felt like staying with friends.",
    name: "Lukas",
    origin: "Germany",
    date: "January 2026",
    score: "9.6",
  },
  {
    quote:
      "A little green oasis. The room was simple but so comfortable, with a lovely terrace looking into the trees. The welcome drink and the breakfast were highlights of our whole trip.",
    name: "Aiko",
    origin: "Japan",
    date: "December 2025",
    score: "9.3",
  },
  {
    quote:
      "Exceptional value. The hosts arranged our airport shuttle, packed breakfast for an early safari, and gave us the best advice for avoiding the crowds at Sigiriya. We would return in a heartbeat.",
    name: "Priya",
    origin: "India",
    date: "November 2025",
    score: "10",
  },
];

export const amenities = [
  {
    icon: "trees",
    title: "Garden & terrace",
    text: "A leafy courtyard, outdoor dining and quiet corners for tea.",
  },
  {
    icon: "coffee",
    title: "Breakfast included",
    text: "Continental, English/Irish, vegetarian, gluten-free or Asian.",
  },
  {
    icon: "parking",
    title: "Free private parking",
    text: "On-site parking, no reservation needed.",
  },
  {
    icon: "plane",
    title: "Airport shuttle",
    text: "Paid transfers can be arranged from Sigiriya Airport.",
  },
  {
    icon: "bike",
    title: "Bike & car hire",
    text: "Explore Dambulla at your own pace, with local advice.",
  },
  {
    icon: "concierge",
    title: "24-hour front desk",
    text: "Private check-in and out, express service and wake-up calls.",
  },
  {
    icon: "paw",
    title: "Pets welcome",
    text: "Bring your companion — pets stay free of charge.",
  },
  {
    icon: "service",
    title: "Room service",
    text: "Meals, packed lunches and grocery deliveries on request.",
  },
];

export const faqs = [
  {
    q: "What time is check-in and check-out?",
    a: "Check-in is from 12:00 to 23:00, and check-out is until 10:00. Private check-in and check-out are available, and our front desk is staffed 24 hours.",
  },
  {
    q: "Is breakfast really included?",
    a: "Yes. Breakfast is included with every room and served in the garden pavilion. Choose from continental, full English/Irish, vegetarian, gluten-free or Asian options — just let us know in advance.",
  },
  {
    q: "Do you have Wi-Fi?",
    a: "There is no internet access at the resort — a deliberate part of the slow-travel experience. Mobile data coverage is widely available in Dambulla if you need to stay connected.",
  },
  {
    q: "How far are the main sights?",
    a: "Dambulla town centre is 700 m away, the Dambulla Cave Temple is 2.4 km, Sigiriya is 17 km, Minneriya National Park is 18 km and Sigiriya Airport is 15 km.",
  },
  {
    q: "Do you offer airport transfers?",
    a: "Yes, a paid shuttle service can be arranged from Sigiriya Airport. We can also help arrange car and bicycle hire, and packed breakfasts for early starts.",
  },
  {
    q: "Are pets allowed?",
    a: "Pets are very welcome and stay free of charge. Please let us know when you book so we can prepare the room.",
  },
  {
    q: "What is the cancellation policy?",
    a: "It depends on the rate you choose. Flexible rates can be cancelled free of charge before 6:00 PM on the day of arrival; non-refundable rates are paid before arrival. Both options are shown when you book.",
  },
  {
    q: "Can I pay at the property?",
    a: "Yes. On selected flexible rates you can pay at the property, and no credit card is needed to reserve. Taxes and fees are added to the room rate.",
  },
];

export type GalleryItem = {
  src: string;
  alt: string;
  category: "Rooms" | "Garden" | "Dining" | "Details";
};

export const gallery: GalleryItem[] = [
  { src: "/images/097_717027401.jpg", alt: "Green curtains framing a garden-facing room", category: "Rooms" },
  { src: "/images/100_717027427.jpg", alt: "The resort garden under a canopy of trees", category: "Garden" },
  { src: "/images/039_717026627.jpg", alt: "Breakfast spread with fruit, toast and eggs", category: "Dining" },
  { src: "/images/046_717026910.jpg", alt: "Lush courtyard with potted plants and stone paving", category: "Garden" },
  { src: "/images/054_717026747.jpg", alt: "Twin beds with white linen and blue accents", category: "Rooms" },
  { src: "/images/005_717026783.jpg", alt: "Bright bedroom with green drapes and towel swans", category: "Rooms" },
  { src: "/images/074_717027155.jpg", alt: "Open-air dining pavilion surrounded by trees", category: "Garden" },
  { src: "/images/083_717027265.jpg", alt: "White bedding with floral cushions and towel art", category: "Rooms" },
  { src: "/images/066_717026959.jpg", alt: "Sri Lankan breakfast dishes on a wooden table", category: "Dining" },
  { src: "/images/004_717026080.jpg", alt: "The resort house framed by tall trees", category: "Garden" },
  { src: "/images/009_717026323.jpg", alt: "Deluxe triple room with two beds and timber door", category: "Rooms" },
  { src: "/images/001_717026989.jpg", alt: "The pavilion lit warmly at night", category: "Garden" },
  { src: "/images/027_717026486.jpg", alt: "Two plates of eggs and toast for breakfast", category: "Dining" },
  { src: "/images/037_717026607.jpg", alt: "Twin beds with towels shaped into hearts", category: "Rooms" },
  { src: "/images/029_717026504.jpg", alt: "Wrought-iron chairs on the garden terrace", category: "Garden" },
  { src: "/images/018_717026374.jpg", alt: "A table set for breakfast with coffee", category: "Dining" },
  { src: "/images/028_717026494.jpg", alt: "Room with green and white pillows", category: "Rooms" },
  { src: "/images/014_717026382.jpg", alt: "Orange juice and toast in the morning light", category: "Dining" },
  { src: "/images/082_717027257.jpg", alt: "Garden dining pavilion glowing at night", category: "Garden" },
  { src: "/images/057_717026802.jpg", alt: "Fresh white linen and blue cushions", category: "Rooms" },
  { src: "/images/099_717027419.jpg", alt: "Plate of watermelon and pineapple", category: "Dining" },
  { src: "/images/045_717026714.jpg", alt: "Timber dining table under the pavilion", category: "Garden" },
  { src: "/images/086_717027293.jpg", alt: "Twin room with a writing desk", category: "Rooms" },
  { src: "/images/010_717026328.jpg", alt: "Tea pot and water bottle on a wooden table", category: "Details" },
  { src: "/images/038_717026618.jpg", alt: "Breakfast table with juice and plates", category: "Dining" },
  { src: "/images/064_717026928.jpg", alt: "White bed with patterned cushions", category: "Rooms" },
  { src: "/images/053_717026730.jpg", alt: "Wooden tea tray with two cups", category: "Details" },
  { src: "/images/055_717026759.jpg", alt: "Full breakfast with eggs, sausage and toast", category: "Dining" },
  { src: "/images/023_717026230.jpg", alt: "Two chairs by a green-curtained window", category: "Details" },
  { src: "/images/104_717027451.jpg", alt: "Twin beds in green and white", category: "Rooms" },
  { src: "/images/102_717027443.jpg", alt: "Two glasses of fresh orange juice", category: "Dining" },
  { src: "/images/059_717026831.jpg", alt: "Outdoor table and chairs under the stars", category: "Garden" },
  { src: "/images/003_717026335.jpg", alt: "Room with two beds and a desk", category: "Rooms" },
  { src: "/images/031_717026539.jpg", alt: "Toast and fruit on a white plate", category: "Dining" },
  { src: "/images/101_717027434.jpg", alt: "A small potted plant on a timber table", category: "Details" },
  { src: "/images/089_717027324.jpg", alt: "Twin room with green curtains", category: "Rooms" },
  { src: "/images/002_717026551.jpg", alt: "A calm room with two beds and a window", category: "Rooms" },
];

export const galleryCategories = ["All", "Rooms", "Garden", "Dining", "Details"] as const;
