export const STUDIO_INFO = {
  name: "HBSTUDIO UNISEX SALON",
  tagline: "UNISEX SALON BY HUMA BILAL",
  founder: "Huma Bilal",
  address: "Sultan Complex 2nd Floor NH1A near Caraippa park",
  city: "Baramulla, 193101",
  phone: "+91 1952 284 420",
  email: "concierge@hbstudio.com",
  coordinates: "684W+37P",
  googleMapsUrl: "https://www.google.com/maps/place/684W%2B37P+HB+studio+unisex+salon,+Baramulla,+193101/data=!4m2!3m1!1s0x38e107004913ebe1:0x14be902e28ea11ba!18m1!1e1?entry=gps&coh=192189&g_ep=CAESBzI2LjI3LjUYACCIJyqVASw5NDI2NzcyNyw5NDI5MjE5NSw5NDI5OTUzMiwxMDA3OTY0OTgsMTAwNzk3NzYxLDEwMDc5NjUzNSw5NDI4MDU3Niw5NDIwNzM5NCw5NDIwNzUwNiw5NDIwODUwNiw5NDIxODY1Myw5NDIyOTgzOSw5NDI3NTE2OCw5NDI3OTYxOSwxMDA4MTU2MzUsMTAwODEyOTk4QgJJTg%3D%3D&skid=01b79561-ef19-41a1-98d5-825863ccea84",
  status: "OPEN TODAY • APPOINTMENTS AVAILABLE",
  hours: {
    weekday: "10:00 AM — 08:00 PM",
    saturday: "09:00 AM — 07:00 PM",
    sunday: "Special Appointments & Bridal Bookings"
  }
};

export const TRANSFORMATIONS = [
  {
    id: 1,
    title: "Anatomical Razor Cut & Platinum Overhaul",
    stylist: "Azeem",
    duration: "3.5 Hours",
    category: "Hair Expert Cut & Color",
    beforeImage: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&q=80&w=1000",
    afterImage: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&q=80&w=1000",
    notes: "Dry-sculpted precision cut by Azeem followed by zero-ammonia platinum tonal balancing."
  },
  {
    id: 2,
    title: "Dimensional Obsidian Balayage & Glow Therapy",
    stylist: "Ziyaul",
    duration: "4.0 Hours",
    category: "Color Architecture",
    beforeImage: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=1000",
    afterImage: "https://images.unsplash.com/photo-1562322140-8baeececf3df?auto=format&fit=crop&q=80&w=1000",
    notes: "Multi-layered freehand balayage crafted by Ziyaul with light-refractive gloss seal."
  },
  {
    id: 3,
    title: "Skin Radiance & Dermoscopy Facial Ritual",
    stylist: "Sonali",
    duration: "2.0 Hours",
    category: "Beauty Expert Ritual",
    beforeImage: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=1000",
    afterImage: "https://images.unsplash.com/photo-1509967419530-da38b4704bc6?auto=format&fit=crop&q=80&w=1000",
    notes: "Deep botanical facial cleansing & cryotherapy glow treatment by Sonali."
  }
];

export const AMENITIES = [
  {
    title: "Luxury Styling Stations",
    description: "Equipped with ergonomic leather chairs, ring light mirrors, and complete client comfort."
  },
  {
    title: "Espresso & Refreshment Lounge",
    description: "Complimentary organic matcha, cold-pressed juices, herbal teas, and artisanal espresso bar."
  },
  {
    title: "100% Organic Chemistry Lab",
    description: "Zero-ammonia botanical formulas mixed in real-time and logged to your digital client dossier."
  },
  {
    title: "Hygienic & Sanitized Tools",
    description: "Medical-grade UV autoclaved scissors, razors, and brushes for maximum safety."
  }
];

export const SERVICES = [
  {
    id: "couture-cut",
    category: "SCULPTURE & CUT (M/W)",
    title: "Unisex Hair Architecture",
    subtitle: "Precision dry-sculpted haircut by Hair Experts Azeem & Ziyaul",
    duration: "75 MIN",
    price: "₹4,500",
    popular: true,
    description: "Cranial structural analysis dry-cut tailored to men & women for a natural silhouette without heat styling.",
    includes: [
      "Microscopic Scalp Diagnostic Scan",
      "Structural Dry & Wet Haircut",
      "Botanical Cleansing & Steam Infusion",
      "Custom Blow-Dry & Silhouette Styling"
    ]
  },
  {
    id: "color-architecture",
    category: "COLOR CHEMISTRY",
    title: "Dimensional Color Architecture",
    subtitle: "Hand-painted balayage, tonal glossing, & micro-pigment highlights",
    duration: "180 MIN",
    price: "₹8,500",
    popular: true,
    description: "Multi-layered color formulation engineered to reflect natural light with hyper-real depth while reinforcing cysteine bonds.",
    includes: [
      "Chromatic Skin Tone Analysis",
      "Hand-Painted Foil/Freehand Placement",
      "Keratin Bond Reconstruction Mask",
      "Acidic Gloss Seal Treatment"
    ]
  },
  {
    id: "beauty-glow-ritual",
    category: "BEAUTY & SKIN",
    title: "Beauty Expert Radiance Facial",
    subtitle: "Clinical skin detox & radiance therapy by Beauty Experts Sonali & Dolly",
    duration: "90 MIN",
    price: "₹6,000",
    popular: false,
    description: "Rejuvenates stressed skin and balances microbiome through botanical clay detox and meridian massage.",
    includes: [
      "High-Definition Skin Scan",
      "Exfoliating Volcanic Clay Detox",
      "Cryotherapy & Micro-Steam Infusion",
      "Meridian Facial & Scalp Massage"
    ]
  },
  {
    id: "couture-bridal-glamour",
    category: "BRIDAL & GLAMOUR",
    title: "Couture Bridal & Makeover Transformation",
    subtitle: "Full salon makeover experience with Founder Huma Bilal & Master Team",
    duration: "FULL DAY (6 HRS)",
    price: "₹35,000",
    popular: false,
    description: "Ultimate makeover experience. Full cut, color overhaul, beauty facial therapy, and complete hair styling.",
    includes: [
      "Dedicated Senior Styling Station",
      "Founder Huma Bilal & Master Hair/Beauty Team",
      "Curated Refreshment & Espresso Service",
      "Full Makeover & Professional Photo Option"
    ]
  }
];

export const STYLISTS = [
  {
    id: "huma-bilal",
    name: "Huma Bilal",
    role: "Founder & Creative Director",
    specialty: "Unisex Hair Architecture & Creative Direction",
    experience: "15+ Years",
    status: "Available By Request",
    nextSlot: "2:30 PM",
    image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: "azeem",
    name: "Azeem",
    role: "Hair Expert (Men & Women)",
    specialty: "Precision Dry Cuts, Razor Sculpting & Styling",
    experience: "10 Years",
    status: "Available Today",
    nextSlot: "11:30 AM",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: "ziyaul",
    name: "Ziyaul",
    role: "Hair Expert (Men & Women)",
    specialty: "Dimensional Balayage & Color Overhaul",
    experience: "12 Years",
    status: "Available Today",
    nextSlot: "1:00 PM",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: "sonali",
    name: "Sonali",
    role: "Beauty Expert",
    specialty: "Skin Radiance, Cryotherapy & Trichology Rituals",
    experience: "8 Years",
    status: "Available Today",
    nextSlot: "3:30 PM",
    image: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: "dolly",
    name: "Dolly",
    role: "Beauty Expert",
    specialty: "Bridal Glow, Dermoscopy & Skin Balancing",
    experience: "9 Years",
    status: "Slots Open Tomorrow",
    nextSlot: "10:30 AM",
    image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=800"
  }
];

export const GALLERY_IMAGES = [
  {
    id: 1,
    title: "Precision Razor Bob Cut (Azeem)",
    category: "Couture Cuts",
    image: "https://images.unsplash.com/photo-1509967419530-da38b4704bc6?auto=format&fit=crop&q=80&w=1000"
  },
  {
    id: 2,
    title: "Dimensional Obsidian Balayage (Ziyaul)",
    category: "Color Architecture",
    image: "https://images.unsplash.com/photo-1562322140-8baeececf3df?auto=format&fit=crop&q=80&w=1000"
  },
  {
    id: 3,
    title: "Skin Radiance Facial (Sonali)",
    category: "Beauty Rituals",
    image: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&q=80&w=1000"
  },
  {
    id: 4,
    title: "Modern Unisex Salon Interior",
    category: "Studio Spaces",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=1000"
  },
  {
    id: 5,
    title: "Botanical Scalp & Skin Bar (Dolly)",
    category: "Rituals",
    image: "https://images.unsplash.com/photo-1512290900673-7002fe5cd6a7?auto=format&fit=crop&q=80&w=1000"
  },
  {
    id: 6,
    title: "Platinum Dimension Architecture (Huma Bilal)",
    category: "Color Architecture",
    image: "https://images.unsplash.com/photo-1527799820374-dcf8d9d4a388?auto=format&fit=crop&q=80&w=1000"
  }
];
