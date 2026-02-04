// lib/data.js
import { 
  FaCouch, FaDraftingCompass, FaTools, FaHandshake, 
  FaUtensils, FaLightbulb, FaHardHat, FaStore 
} from 'react-icons/fa';

export const COMPANY = {
  name: "Aura Spaces",
  tagline: "Spaces That Speak Value",
  phone: "+91 77788 81864",
  email: "info@optimawebdesign.in",
  address: "102, Titanium Heights, Corporate Rd, Ahmedabad, Gujarat",
};

export const SERVICES = [
  {
    id: 1,
    title: "Interior Design",
    desc: "Complete 2D/3D planning with mood boards and layout optimization.",
    icon: <FaDraftingCompass />,
  },
  {
    id: 2,
    title: "Custom Furniture",
    desc: "Factory-made sofas, beds, and wardrobes tailored to your space.",
    icon: <FaCouch />,
  },
  {
    id: 3,
    title: "Modular Kitchens",
    desc: "German-finish modular kitchens with Hettich/Hafele hardware.",
    icon: <FaUtensils />,
  },
  {
    id: 4,
    title: "Turnkey Execution",
    desc: "We manage civil, plumbing, electric, and carpentry work entirely.",
    icon: <FaTools />,
  },
  {
    id: 5,
    title: "Lighting & Decor",
    desc: "False ceiling designs, profile lights, and automated lighting setups.",
    icon: <FaLightbulb />,
  },
  {
    id: 6,
    title: "Civil & Renovation",
    desc: "Bathroom remodeling, flooring replacement, and structural changes.",
    icon: <FaHardHat />,
  },
  {
    id: 7,
    title: "Commercial Fitouts",
    desc: "Offices, retail showrooms, and cafes designed for high footfall.",
    icon: <FaStore />,
  },
  {
    id: 8,
    title: "Vastu Consultation",
    desc: "Scientific Vastu compliant layouts for peace and prosperity.",
    icon: <FaHandshake />,
  },
];

export const PROJECTS = [
  {
    id: 1,
    title: "The Mehta Villa",
    category: "Residential",
    location: "Satellite, Ahmedabad",
    area: "3,200 sq ft",
    budget: "₹45 Lakh",
    images: [
      "/Projects/mehta-villa-living.png", // Exterior/Living
      "/Projects/mehta-villa-kitchen.png", // Kitchen
      "/Projects/mehta-villa-master-bed.png", // Master Bed
      "/Projects/mehta-villa-bathroom.png"  // Bathroom
    ],
    desc: "A luxurious 4BHK villa designed with a mix of Italian marble and teak wood. Features a double-height living room and a terrace garden."
  },
  {
    id: 2,
    title: "TechSpace HQ",
    category: "Commercial",
    location: "GIFT City, Gandhinagar",
    area: "5,000 sq ft",
    budget: "₹80 Lakh",
    images: [
      "/Projects/techspace-open-office.png", // Open Office
      "/Projects/techspace-meeting-room.png", // Meeting Room
      "/Projects/techspace-reception.png", // Reception
      "/Projects/techspace-breakout-area.png"  // Breakout Area
    ],
    desc: "A modern open-plan office for a tech startup. Designed for collaboration with acoustic glass partitions and ergonomic Herman Miller furniture."
  },
  {
    id: 3,
    title: "Urban 3BHK",
    category: "Residential",
    location: "Andheri West, Mumbai",
    area: "1,500 sq ft",
    budget: "₹22 Lakh",
    images: [
      "/Projects/urban-bhk-living.png", // Living
      "/Projects/urban-bhk-kitchen.png", // Kitchen
      "/Projects/urban-bhk-bedroom.png", // Bedroom
      "/Projects/urban-bhk-kids-room.png"  // Kids Room
    ],
    desc: "Space-saving minimalist design for a Mumbai apartment. Features hidden storage, foldable furniture, and a neutral beige palette."
  },
  {
    id: 4,
    title: "Saffron Bistro",
    category: "Commercial",
    location: "Sindhu Bhavan Rd, Ahmedabad",
    area: "1,200 sq ft",
    budget: "₹35 Lakh",
    images: [
      "/Projects/saffron-bistro-interior.png", // Cafe Interior
      "/Projects/saffron-bistro-seating.png", // Seating
      "/Projects/saffron-bistro-bar-counter.png", // Bar Counter
      "/Projects/saffron-bistro-entrance.png"  // Entrance
    ],
    desc: "A warm, rustic themed cafe with exposed brick walls, warm filament lighting, and custom wrought-iron furniture."
  },
  {
    id: 5,
    title: "The White Penthouse",
    category: "Residential",
    location: "Vesu, Surat",
    area: "4,500 sq ft",
    budget: "₹65 Lakh",
    images: [
      "/Projects/white-penthouse-living.png", // Living
      "/Projects/white-penthouse-bathroom.png", // Bathroom
      "/Projects/white-penthouse-kitchen.png", // Kitchen
      "/Projects/white-penthouse-lounge.png"  // Lounge
    ],
    desc: "An ultra-modern all-white theme penthouse. High-gloss finishes, Italian marble flooring, and smart home automation."
  },
  {
    id: 6,
    title: "Luxe Dental Clinic",
    category: "Commercial",
    location: "Bodakdev, Ahmedabad",
    area: "900 sq ft",
    budget: "₹18 Lakh",
    images: [
      "/Projects/luxe-dental-reception.png", // Reception
      "/Projects/luxe-dental-corridor.png", // Hospital Corridor
      "/Projects/luxe-dental-waiting.png", // Waiting Area
      "/Projects/luxe-dental-treatment.png"  // Treatment Room
    ],
    desc: "A clean, hygienic, and calming dental clinic designed with blue and white tones to reduce patient anxiety."
  },
  {
    id: 7,
    title: "Minimalist 2BHK",
    category: "Residential",
    location: "Wakad, Pune",
    area: "1,100 sq ft",
    budget: "₹14 Lakh",
    images: [
      "/Projects/minimalist-bhk-bedroom.png", // Bedroom
      "/Projects/minimalist-bhk-kitchen.png", // Kitchen
      "/Projects/minimalist-bhk-dining.png", // Dining
      "/Projects/minimalist-bhk-living.png"  // Living
    ],
    desc: "Budget-friendly minimalist home using laminate finishes and modular furniture. Designed for a young couple."
  },
  {
    id: 8,
    title: "Zuri Fashion Studio",
    category: "Commercial",
    location: "South Delhi",
    area: "2,000 sq ft",
    budget: "₹40 Lakh",
    images: [
      "/Projects/zuri-fashion-showroom.png", // Showroom
      "/Projects/zuri-fashion-clothes-rack.png", // Clothes Rack
      "/Projects/zuri-fashion-mirror.png", // Mirror
      "/Projects/zuri-fashion-entrance.png"  // Entrance
    ],
    desc: "A boutique fashion studio with gold accents, full-length mirrors, and focus lighting to highlight designer wear."
  },
  {
    id: 9,
    title: "Greenfield Farmhouse",
    category: "Residential",
    location: "Sanand, Gujarat",
    area: "6,000 sq ft",
    budget: "₹95 Lakh",
    images: [
      "/Projects/greenfield-farmhouse-exterior.png", // Exterior
      "/Projects/greenfield-farmhouse-garden.png", // Garden
      "/Projects/greenfield-farmhouse-living.png", // Living
      "/Projects/greenfield-farmhouse-patio.png"  // Patio
    ],
    desc: "A weekend getaway farmhouse with rustic stone walls, a large patio, and open-to-sky bathrooms."
  },
  {
    id: 10,
    title: "Cozy Studio Apt",
    category: "Residential",
    location: "Koramangala, Bangalore",
    area: "600 sq ft",
    budget: "₹8 Lakh",
    images: [
      "/Projects/cozy-studio-room.png", // Room
      "/Projects/cozy-studio-loft.png", // Loft
      "/Projects/cozy-studio-kitchen.png", // Kitchen
      "/Projects/cozy-studio-desk.png"  // Desk
    ],
    desc: "Industrial style studio apartment with exposed brick walls, loft bed, and multi-functional furniture."
  },
  {
    id: 11,
    title: "Apex Co-Working",
    category: "Commercial",
    location: "Prahlad Nagar, Ahmedabad",
    area: "3,500 sq ft",
    budget: "₹55 Lakh",
    images: [
      "/Projects/apex-co-working-desk.png", // Desk
      "/Projects/apex-co-working-lounge.png", // Lounge
      "/Projects/apex-co-working-meeting.png", // Meeting
      "/Projects/apex-co-working-cafe.png"  // Cafe Area
    ],
    desc: "Vibrant co-working space with hot desks, private cabins, and a gaming zone. Designed to boost productivity."
  },
  {
    id: 12,
    title: "Heritage Courtyard",
    category: "Residential",
    location: "Jaipur, Rajasthan",
    area: "2,800 sq ft",
    budget: "₹50 Lakh",
    images: [
      "/Projects/heritage-courtyard.png", // Courtyard
      "/Projects/heritage-traditional-living.png", // Traditional Living
      "/Projects/heritage-bedroom.png", // Bedroom
      "/Projects/heritage-decor.png"  // Decor
    ],
    desc: "Traditional Rajasthani home restoration. Features Jaisalmer stone flooring, Jaali work, and antique wooden furniture."
  },
];

export const PACKAGES = [
  {
    name: "Essential Home",
    price: "₹5 - ₹8 Lakh",
    features: ["Standard Modular Kitchen", "2 Wardrobes", "TV Unit", "False Ceiling (Living)"],
    color: "bg-gray-100",
  },
  {
    name: "Premium Living",
    price: "₹10 - ₹18 Lakh",
    features: ["Acrylic Kitchen", "Full Home Furniture", "Premium Lighting", "Wall Paneling"],
    color: "bg-stone-200",
  },
  {
    name: "Luxury Turnkey",
    price: "₹25 Lakh+",
    features: ["Italian Marble / HDF Flooring", "Designer Furniture", "Smart Automation", "Complete Decor"],
    color: "bg-charcoal text-white",
  },
];

export const BLOG_POSTS = [
  {
    id: 1,
    title: "The Real Cost of Interior Design in 2025",
    excerpt: "Breakdown of costs for 2BHK and 3BHK in metro cities like Ahmedabad and Mumbai. Where to save and where to splurge.",
    date: "Feb 10, 2025",
    image: "/journal/real-cost-interior-design.png",
  },
  {
    id: 2,
    title: "Modular vs Custom Furniture: The Truth",
    excerpt: "Why carpenters might be cheating you on plywood quality, and why factory finish matters for long-term durability.",
    date: "Jan 28, 2025",
    image: "/journal/modular-vs-custom-furniture.png",
  },
  {
    id: 3,
    title: "5 Vastu Tips for Your Master Bedroom",
    excerpt: "Simple changes in bed direction, colors, and mirror placement that can bring peace and prosperity to your home.",
    date: "Jan 15, 2025",
    image: "/journal/vastu-tips-master-bedroom.png",
  },
  {
    id: 4,
    title: "Lighting Guide: Warm White vs Cool White",
    excerpt: "How to choose the right color temperature for your living room vs your kitchen workspace.",
    date: "Dec 20, 2024",
    image: "/journal/lighting-guide-warm-vs-cool-white.png",
  },
];



export const FURNITURE_ITEMS = [
  // --- SOFAS ---
  {
    id: 101,
    name: "The Chesterfield Royale",
    category: "Sofas",
    price: "Starts ₹45,000",
    images: [
      "/Products/Sofa/chesterfield-royale-front.png", // Front View
      "/Products/Sofa/chesterfield-royale-side.png", // Side View (Similar vibe)
      "/Products/Sofa/chesterfield-royale-fabric.png", // Fabric Detail
      "/Products/Sofa/chesterfield-royale-in-room.png"  // In Room Setting
    ],
    desc: "Classic deep button tufting with Italian leather upholstery. Perfect for luxury living rooms.",
  },
  {
    id: 102,
    name: "L-Shaped Cloud Sectional",
    category: "Sofas",
    price: "Starts ₹65,000",
    images: [
      "/Products/Sofa/l-shaped-cloud-sectional-full.png", // Full View
      "/Products/Sofa/l-shaped-cloud-sectional-cushion.png", // Cushion Detail
      "/Products/Sofa/l-shaped-cloud-sectional-side.png", // Side Angle
      "/Products/Sofa/l-shaped-cloud-sectional-fabric.png"  // Fabric Texture
    ],
    desc: "Ultra-soft fabric sectional sofa with memory foam cushions. Ideal for lounging and movie nights.",
  },
  {
    id: 103,
    name: "Minimalist 3-Seater",
    category: "Sofas",
    price: "Starts ₹32,000",
    images: [
      "/Products/Sofa/minimalist-3-seater-front.png", // Main
      "/Products/Sofa/minimalist-3-seater-leg.png", // Leg Detail
      "/Products/Sofa/minimalist-3-seater-back.png", // Back View
      "/Products/Sofa/minimalist-3-seater-fabric.png"  // Fabric Swatch
    ],
    desc: "Teak wood legs with sweat-resistant fabric for Indian summers. Compact design for apartments.",
  },

  // --- BEDS ---
  {
    id: 201,
    name: "Hydraulic King Storage Bed",
    category: "Beds",
    price: "Starts ₹55,000",
    images: [
      "/Products/Bed/hydraulic-king-storage-bed-front.png", // Front
      "/Products/Bed/hydraulic-king-storage-bed-open.png", // Open Storage
      "/Products/Bed/hydraulic-king-storage-bed-headboard.png", // Headboard Detail
      "/Products/Bed/hydraulic-king-storage-bed-side-table.png"  // Side Table Match
    ],
    desc: "Full hydraulic lift storage with cushioned headboard. Premium velvet finish available.",
  },
  {
    id: 202,
    name: "Floating Teak Bed",
    category: "Beds",
    price: "Starts ₹48,000",
    images: [
      "/Products/Bed/floating-teak-bed-front.png", // Main
      "/Products/Bed/floating-teak-bed-wood-grain.png", // Wood Grain
      "/Products/Bed/floating-teak-bed-leg.png", // Leg Detail
      "/Products/Bed/floating-teak-bed-night-view.png"  // Night View
    ],
    desc: "Solid teak wood frame with a floating design aesthetic. Minimalist and sturdy.",
  },

  // --- DINING ---
  {
    id: 301,
    name: "Italian Marble 6-Seater",
    category: "Dining",
    price: "Starts ₹85,000",
    images: [
      "/Products/Dinings/italian-marble-6-seater-full.png", // Full Set
      "/Products/Dinings/italian-marble-6-seater-marble.png", // Marble Top Close up
      "/Products/Dinings/italian-marble-6-seater-chair.png", // Chair Detail
      "/Products/Dinings/italian-marble-6-seater-ambience.png"  // Ambience
    ],
    desc: "Real Italian marble top with rose gold plated base. Includes 6 suede upholstered chairs.",
  },
  {
    id: 302,
    name: "Compact 4-Seater Wood",
    category: "Dining",
    price: "Starts ₹35,000",
    images: [
      "/Products/Dinings/compact-4-seater-wood-full.png", // Full Set
      "/Products/Dinings/compact-4-seater-wood-wood-grain.png", // Wood Finish
      "/Products/Dinings/compact-4-seater-wood-chair.png", // Chair Back
      "/Products/Dinings/compact-4-seater-wood-kitchen.png"  // In Kitchen
    ],
    desc: "Perfect for apartments. Solid Sheesham wood finish with washable seat covers.",
  },

  // --- WARDROBES ---
  {
    id: 401,
    name: "Glass Profile Wardrobe",
    category: "Wardrobes",
    price: "Starts ₹1,200 / sqft",
    images: [
      "/Products/Wardrobeses/glass-profile-wardrobe-closed.png", // Closed
      "/Products/Wardrobeses/glass-profile-wardrobe-open.png", // Open (Internal)
      "/Products/Wardrobeses/glass-profile-wardrobe-handle.png", // Handle Detail
      "/Products/Wardrobeses/glass-profile-wardrobe-lighting.png"  // Lighting Effect
    ],
    desc: "Tinted glass shutters with internal sensor lighting and soft-close Hettich hinges.",
  },
  {
    id: 402,
    name: "Slider Laminate Wardrobe",
    category: "Wardrobes",
    price: "Starts ₹950 / sqft",
    images: [
      "/Products/Wardrobeses/slider-laminate-wardrobe-full.png", // Full View
      "/Products/Wardrobeses/slider-laminate-wardrobe-slider.png", // Slider Mechanism
      "/Products/Wardrobeses/slider-laminate-wardrobe-internal-drawer.png", // Internal Drawer
      "/Products/Wardrobeses/slider-laminate-wardrobe-finish.png"  // Finish Texture
    ],
    desc: "Soft-close slider mechanism with high-gloss laminate. Anti-bend technology for tall shutters.",
  },
];