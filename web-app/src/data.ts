export interface ComplianceRule {
  eu: string;
  vietnam?: string;
  other?: string;
}

export interface SpiceProduct {
  id: number;
  name: string;
  hsCode: string;
  botanicalOrGrade?: string;
  origin: string;
  moq: string;
  certifications: string;
  description: string;
  compliance: ComplianceRule;
  image: string;
  videoPlaceholder: string;
  keySpecs: { label: string; value: string }[];
}

export const SPICES_DATA: SpiceProduct[] = [
  {
    id: 1,
    name: "Black Cardamom",
    hsCode: "09083110",
    botanicalOrGrade: "AMOMUM SUBULATUM • SMOKY PODS",
    origin: "Himalayan Belt, Sikkim, West Bengal",
    moq: "5-10 MT",
    certifications: "ISO, HACCP, FSSAI, APEDA, Organic options on request",
    description: "Smoky, earthy pods used in Himalayan and Indian cuisine and high-potency flavouring extracts.",
    compliance: {
      eu: "Pesticide residue (MRL) and heavy-metal limits apply; Certificate of Analysis recommended.",
      vietnam: "Not available in source data - verify current import rules with the importer."
    },
    image: "https://images.unsplash.com/photo-1599940824399-b87987ceb72a?auto=format&fit=crop&w=800&q=80",
    videoPlaceholder: "Black Cardamom Harvest & Steam Drying Process",
    keySpecs: [
      { label: "Moisture", value: "< 11.5%" },
      { label: "Volatile Oil", value: "> 1.5% min" },
      { label: "Total Ash", value: "< 8.0%" }
    ]
  },
  {
    id: 2,
    name: "Black Pepper",
    hsCode: "090411 (whole) / 090412 (crushed/ground)",
    botanicalOrGrade: "PIPER NIGRUM • MALABAR & TELLICHERRY MG-1",
    origin: "Kerala, Karnataka, Tamil Nadu",
    moq: "15 - 25 MT",
    certifications: "ISO, HACCP, FSSAI, APEDA, Spices Board",
    description: "Pungent, aromatic berries; traded by size and density (e.g. Tellicherry Bold, Pinhead grades).",
    compliance: {
      eu: "Pesticide residue (MRL) and heavy-metal limits apply; Certificate of Analysis recommended.",
      vietnam: "Not available in source data - verify current import rules with the importer."
    },
    image: "https://images.unsplash.com/photo-1509358271058-acd22cc93898?auto=format&fit=crop&w=800&q=80",
    videoPlaceholder: "Malabar Black Pepper Processing, Grading & Density Sorting",
    keySpecs: [
      { label: "Bulk Density", value: "550 - 580 g/l" },
      { label: "Piperine", value: "4.5% - 5.5%" },
      { label: "Size Grade", value: "4.25mm+ Extra Bold" }
    ]
  },
  {
    id: 3,
    name: "Carrom Seeds",
    hsCode: "09109914",
    botanicalOrGrade: "TRACHYSPERMUM AMMI • AJWAIN SEEDS",
    origin: "Gujarat, Rajasthan, Punjab",
    moq: "5-10 MT",
    certifications: "ISO, HACCP, FSSAI, APEDA; organic / clean label options available",
    description: "Small, thyme-like aromatic seeds (ajwain) used in cooking, oleoresin extraction, and traditional remedies.",
    compliance: {
      eu: "Pesticide residue (MRL) and heavy-metal limits apply; Certificate of Analysis recommended.",
      vietnam: "Not available in source data - verify current import rules with the importer."
    },
    image: "https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&w=800&q=80",
    videoPlaceholder: "Ajwain Sorting & Essential Oil Extraction Corridor",
    keySpecs: [
      { label: "Thymol Content", value: "35% - 60% in oil" },
      { label: "Purity", value: "99% Machine Cleaned" },
      { label: "Moisture", value: "< 10.0%" }
    ]
  },
  {
    id: 4,
    name: "Chilli Flakes",
    hsCode: "09042210",
    botanicalOrGrade: "CAPSICUM ANNUUM • COARSELY CRUSHED (SKIN, SEEDS)",
    origin: "Andhra Pradesh, Telangana, Madhya Pradesh",
    moq: "5-10 MT",
    certifications: "ISO, HACCP, FSSAI, APEDA, Organic",
    description: "Coarsely crushed red chilli (skin, seeds, placenta) for pizza toppings, marinades and food manufacturing.",
    compliance: {
      eu: "Aflatoxin below 10 ppb; Sudan dyes absent; Salmonella absent in 25 g; Pesticide residue (MRL) and heavy-metal limits apply; Certificate of Analysis recommended.",
      vietnam: "Not available in source data - verify current import rules with the importer."
    },
    image: "https://images.unsplash.com/photo-1588252303782-cb80119abd6d?auto=format&fit=crop&w=800&q=80",
    videoPlaceholder: "Guntur Crushed Chilli Milling & Heat Standardization",
    keySpecs: [
      { label: "Heat Level", value: "30,000 - 45,000 SHU" },
      { label: "Sudan Dyes", value: "Zero Tolerance (Absent)" },
      { label: "Salmonella", value: "Absent in 25g" }
    ]
  },
  {
    id: 5,
    name: "Cinnamon Bark",
    hsCode: "09061110",
    botanicalOrGrade: "CINNAMOMUM VERUM / CASSIA • QUILLS & STICKS",
    origin: "Kerala, Tamil Nadu, Western Ghats",
    moq: "5-10 MT",
    certifications: "ISO, HACCP, FSSAI, APEDA; Organic certification available upon request",
    description: "Cassia and Ceylon bark in quills, sticks and powder for bakery, beverages and aromatic spice blends.",
    compliance: {
      eu: "Pesticide residue (MRL) and heavy-metal limits apply; Certificate of Analysis recommended.",
      vietnam: "Not available in source data - verify current import rules with the importer."
    },
    image: "https://images.unsplash.com/photo-1509358740172-f77c168f6312?auto=format&fit=crop&w=800&q=80",
    videoPlaceholder: "Cinnamon Bark Harvesting, Peeling & Quill Rolling",
    keySpecs: [
      { label: "Volatile Oil", value: "> 1.2% min" },
      { label: "Coumarin", value: "Low / Monitored level" },
      { label: "Moisture", value: "< 12.0%" }
    ]
  },
  {
    id: 6,
    name: "Cloves",
    hsCode: "09071000",
    botanicalOrGrade: "SYZYGIUM AROMATICUM • WHOLE DRIED FLOWER BUDS",
    origin: "Kerala, Tamil Nadu, Karnataka, Andhra Pradesh",
    moq: "5-10 MT",
    certifications: "ISO, HACCP, FSSAI, APEDA, Organic",
    description: "Whole dried flower buds with strong, sweet-pungent aroma for culinary, pharma, distillation and oil use.",
    compliance: {
      eu: "Pesticide residue (MRL) and heavy-metal limits apply; Certificate of Analysis recommended.",
      vietnam: "Not available in source data - verify current import rules with the importer."
    },
    image: "https://images.unsplash.com/photo-1615485290382-441e4d049cb5?auto=format&fit=crop&w=800&q=80",
    videoPlaceholder: "Handpicked Cloves Sorting & Head-Integrity Testing",
    keySpecs: [
      { label: "Eugenol Content", value: "> 78% in oil" },
      { label: "Headless Cloves", value: "< 5.0% max" },
      { label: "Moisture", value: "< 11.0%" }
    ]
  },
  {
    id: 7,
    name: "Coriander Powder",
    hsCode: "09092010",
    botanicalOrGrade: "CORIANDRUM SATIVUM • STEAM STERILIZED POWDER",
    origin: "Rajasthan, Madhya Pradesh, Gujarat",
    moq: "10-20 MT",
    certifications: "FSSAI, AGMARK, ISO 22000, APEDA, Organic (if applicable)",
    description: "Ground coriander with mild citrusy flavour; sold by mesh size and volatile oil content.",
    compliance: {
      eu: "Aflatoxin below 10 ppb; Salmonella absent in 25 g; Pesticide residue (MRL) and heavy-metal limits apply; Certificate of Analysis recommended.",
      vietnam: "Not available in source data - verify current import rules with the importer."
    },
    image: "https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&w=800&q=80",
    videoPlaceholder: "Coriander Cold-Milling & Mesh Standardization",
    keySpecs: [
      { label: "Fineness", value: "60 - 80 Mesh" },
      { label: "Aflatoxin", value: "< 10 ppb" },
      { label: "Salmonella", value: "Absent in 25g" }
    ]
  },
  {
    id: 8,
    name: "Coriander Seeds",
    hsCode: "09092100",
    botanicalOrGrade: "EAGLE, SCOOTER & SINGLE PARROT GRADES",
    origin: "Rajasthan, Madhya Pradesh, Gujarat, Maharashtra",
    moq: "5-10 MT",
    certifications: "ISO, HACCP, FSSAI, APEDA, Organic",
    description: "Whole seeds in Eagle, Scooter and Single Parrot style grades; graded by colour, size and split ratio.",
    compliance: {
      eu: "Salmonella absent in 25 g; Pesticide residue (MRL) and heavy-metal limits apply; Certificate of Analysis recommended.",
      vietnam: "Not available in source data - verify current import rules with the importer."
    },
    image: "https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&w=800&q=80",
    videoPlaceholder: "Sortex Green Coriander Grading Facility Tour",
    keySpecs: [
      { label: "Purity Grade", value: "99% Eagle / Scooter" },
      { label: "Split Seeds", value: "< 3.0%" },
      { label: "Moisture", value: "< 9.0%" }
    ]
  },
  {
    id: 9,
    name: "Cumin Powder",
    hsCode: "090931",
    botanicalOrGrade: "CUMINUM CYMINUM • FINELY GROUND POWDER",
    origin: "Rajasthan, Madhya Pradesh, Gujarat",
    moq: "10-20 MT",
    certifications: "FSSAI, AGMARK, ISO 22000",
    description: "Finely ground cumin with earthy, warm aroma; specified by mesh size and volatile oil.",
    compliance: {
      eu: "Aflatoxin below 10 ppb; Salmonella absent in 25 g; Pesticide residue (MRL) and heavy-metal limits apply; Certificate of Analysis recommended.",
      vietnam: "Not available in source data - verify current import rules with the importer."
    },
    image: "https://images.unsplash.com/photo-1509358271058-acd22cc93898?auto=format&fit=crop&w=800&q=80",
    videoPlaceholder: "Cumin Powder Cryogenic Grinding Workflow",
    keySpecs: [
      { label: "Volatile Oil", value: "> 2.0% min" },
      { label: "Aflatoxin Total", value: "< 10 ppb" },
      { label: "Moisture", value: "< 8.0%" }
    ]
  },
  {
    id: 10,
    name: "Cumin Seeds",
    hsCode: "09093100",
    botanicalOrGrade: "EUROPE 99.5% & SINGAPORE 99% SORTEX",
    origin: "Rajasthan, Gujarat, Madhya Pradesh",
    moq: "5-10 MT",
    certifications: "ISO, HACCP, FSSAI, APEDA, Organic",
    description: "Whole jeera seeds, machine-cleaned/sortex; graded by purity (Europe 99.5%, Singapore 99%).",
    compliance: {
      eu: "Salmonella absent in 25 g; Pesticide residue (MRL) and heavy-metal limits apply; Certificate of Analysis recommended.",
      vietnam: "Not available in source data - verify current import rules with the importer."
    },
    image: "https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&w=800&q=80",
    videoPlaceholder: "Optical Sortex Machine Cleaning Cumin Seeds",
    keySpecs: [
      { label: "Purity", value: "99.5% Europe Quality" },
      { label: "Volatile Oil", value: "2.5% - 3.5%" },
      { label: "Moisture", value: "< 8.5%" }
    ]
  },
  {
    id: 11,
    name: "Dried Ginger",
    hsCode: "09101120",
    botanicalOrGrade: "ZINGIBER OFFICINALE • SUN-DRIED SPLIT / WHOLE",
    origin: "Kerala, Karnataka, Meghalaya, Assam",
    moq: "5-10 MT",
    certifications: "ISO, HACCP, FSSAI, APEDA; organic certification (USDA / EU) available",
    description: "Sun-dried peeled or unpeeled ginger rhizome with high pungency and volatile oil.",
    compliance: {
      eu: "Pesticide residue (MRL) and heavy-metal limits apply; EU organic certification available; Certificate of Analysis recommended.",
      vietnam: "Not available in source data - verify current import rules with the importer."
    },
    image: "https://images.unsplash.com/photo-1615485290382-441e4d049cb5?auto=format&fit=crop&w=800&q=80",
    videoPlaceholder: "Cochin Sun-Dried Ginger Processing & Inspection",
    keySpecs: [
      { label: "Gingerol", value: "> 1.5%" },
      { label: "Lime Coated / Bleached", value: "Optional / Unbleached" },
      { label: "Moisture", value: "< 10.0%" }
    ]
  },
  {
    id: 12,
    name: "Dried Red Chilli",
    hsCode: "09042110",
    botanicalOrGrade: "TEJA, SANAM S4, BYADGI, 334 • STEMLESS / WITH STEM",
    origin: "Guntur, Karnataka, Telangana, Maharashtra, Odisha",
    moq: "5-10 MT",
    certifications: "ISO, HACCP, FSSAI, APEDA, Organic",
    description: "Whole dried red chillies, graded by heat (SHU) and colour (ASTA); stemless and stemmed options.",
    compliance: {
      eu: "Aflatoxin below 10 ppb; Pesticide residue (MRL) and heavy-metal limits apply; Certificate of Analysis recommended.",
      vietnam: "Not available in source data - verify current import rules with the importer."
    },
    image: "https://images.unsplash.com/photo-1588252303782-cb80119abd6d?auto=format&fit=crop&w=800&q=80",
    videoPlaceholder: "Guntur Yard Red Chilli Sun-Curing & De-stemming",
    keySpecs: [
      { label: "Scoville Heat (SHU)", value: "40,000 - 85,000" },
      { label: "ASTA Color", value: "60 - 120 ASTA" },
      { label: "Moisture", value: "< 11.0%" }
    ]
  },
  {
    id: 13,
    name: "Dry Ginger Powder",
    hsCode: "09109931",
    botanicalOrGrade: "FINELY PULVERIZED SOONT POWDER",
    origin: "Meghalaya, Kerala, Karnataka",
    moq: "10-26 MT",
    certifications: "FSSAI, ISO 22000, HACCP, AGMARK, APEDA",
    description: "Fine, uniform ginger powder for spice blends, bakery, nutraceuticals and beverages.",
    compliance: {
      eu: "Pesticide residue (MRL) and heavy-metal limits apply; Certificate of Analysis recommended.",
      vietnam: "Not available in source data - verify current import rules with the importer."
    },
    image: "https://images.unsplash.com/photo-1615485290382-441e4d049cb5?auto=format&fit=crop&w=800&q=80",
    videoPlaceholder: "Ginger Powder Milling and Sieving Process",
    keySpecs: [
      { label: "Fineness", value: "80 - 100 Mesh" },
      { label: "Total Ash", value: "< 6.0%" },
      { label: "Acid Insoluble Ash", value: "< 1.5%" }
    ]
  },
  {
    id: 14,
    name: "Dry Mango Powder",
    hsCode: "091099 (Amchur)",
    botanicalOrGrade: "MANGIFERA INDICA • AMCHUR POWDER",
    origin: "Uttar Pradesh, Madhya Pradesh, Gujarat",
    moq: "10-20 MT",
    certifications: "FSSAI, AGMARK, ISO 22000",
    description: "Amchur: tangy, tart powder from sun-dried green mango, an unadulterated natural souring agent.",
    compliance: {
      eu: "Pesticide residue (MRL) and heavy-metal limits apply; Certificate of Analysis recommended.",
      vietnam: "Not available in source data - verify current import rules with the importer."
    },
    image: "https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&w=800&q=80",
    videoPlaceholder: "Raw Green Mango Sun-Drying & Powder Milling",
    keySpecs: [
      { label: "Acidity (as Citric)", value: "11.5% - 14.5%" },
      { label: "Crude Fiber", value: "< 4.5%" },
      { label: "Mesh", value: "60 - 80 Mesh" }
    ]
  },
  {
    id: 15,
    name: "Fennel Seeds",
    hsCode: "09096100",
    botanicalOrGrade: "FOENICULUM VULGARE • SAUNF SEEDS",
    origin: "Gujarat, Rajasthan, Maharashtra",
    moq: "5-10 MT",
    certifications: "ISO, HACCP, FSSAI, APEDA; organic certifications available",
    description: "Bright green, sweet aromatic seeds for culinary, mouth-freshener and herbal use.",
    compliance: {
      eu: "Pesticide residue (MRL) and heavy-metal limits apply; Certificate of Analysis recommended.",
      vietnam: "Not available in source data - verify current import rules with the importer."
    },
    image: "https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&w=800&q=80",
    videoPlaceholder: "Bright Green Fennel Seeds Color Sorting Line",
    keySpecs: [
      { label: "Purity", value: "99% Machine Cleaned / Sortex" },
      { label: "Volatile Oil", value: "> 1.5% min" },
      { label: "Moisture", value: "< 9.5%" }
    ]
  },
  {
    id: 16,
    name: "Fennel Seeds Powder",
    hsCode: "09096129",
    botanicalOrGrade: "GROUND FOENICULUM VULGARE",
    origin: "Gujarat, Rajasthan",
    moq: "5-10 MT",
    certifications: "ISO, HACCP, FSSAI, APEDA, Organic",
    description: "Ground fennel for spice mixes, marinades, dry soup mixes and herbal products.",
    compliance: {
      eu: "Pesticide residue (MRL) and heavy-metal limits apply; Certificate of Analysis recommended.",
      vietnam: "Not available in source data - verify current import rules with the importer."
    },
    image: "https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&w=800&q=80",
    videoPlaceholder: "Fennel Powder Micro-Pulverization in Food Facility",
    keySpecs: [
      { label: "Mesh Size", value: "60 - 80 Mesh" },
      { label: "Volatile Oil", value: "> 1.0%" },
      { label: "Salmonella", value: "Absent in 25g" }
    ]
  },
  {
    id: 17,
    name: "Fenugreek Seeds",
    hsCode: "09109912",
    botanicalOrGrade: "TRIGONELLA FOENUM-GRAECUM • METHI DANA",
    origin: "Rajasthan, Gujarat, Madhya Pradesh, Uttar Pradesh, Punjab",
    moq: "5-10 MT",
    certifications: "ISO, HACCP, FSSAI, APEDA; organic certifications (USDA / EU / India) available",
    description: "Bitter-sweet seeds used in curries, pickles, herbal and nutraceutical extracts.",
    compliance: {
      eu: "Pesticide residue (MRL) and heavy-metal limits apply; EU organic certification available; Certificate of Analysis recommended.",
      vietnam: "Not available in source data - verify current import rules with the importer."
    },
    image: "https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&w=800&q=80",
    videoPlaceholder: "Fenugreek Seed Clean & Sort Inspection",
    keySpecs: [
      { label: "Purity", value: "99% Machine Cleaned" },
      { label: "Foreign Matter", value: "< 0.5%" },
      { label: "Moisture", value: "< 10.0%" }
    ]
  },
  {
    id: 18,
    name: "Garlic Powder",
    hsCode: "071290",
    botanicalOrGrade: "ALLIUM SATIVUM • DEHYDRATED POWDER",
    origin: "Madhya Pradesh, Gujarat, Maharashtra",
    moq: "5-10 MT",
    certifications: "ISO, HACCP, FSSAI, APEDA",
    description: "Dehydrated ground garlic for seasonings, sauces and processed foods.",
    compliance: {
      eu: "Salmonella absent in 25 g; Pesticide residue (MRL) and heavy-metal limits apply; Certificate of Analysis recommended.",
      vietnam: "Not available in source data - verify current import rules with the importer."
    },
    image: "https://images.unsplash.com/photo-1615485290382-441e4d049cb5?auto=format&fit=crop&w=800&q=80",
    videoPlaceholder: "Dehydrated Garlic Flakes to Powder Milling",
    keySpecs: [
      { label: "Moisture", value: "< 6.0%" },
      { label: "Allicin Potential", value: "High potency" },
      { label: "Mesh", value: "80 - 100 Mesh" }
    ]
  },
  {
    id: 19,
    name: "Green Cardamom",
    hsCode: "090830",
    botanicalOrGrade: "ELETTARIA CARDAMOMUM • ALLEPPEY GREEN EXTRA BOLD (AGEB)",
    origin: "Kerala (Idukki / Wayanad), Tamil Nadu",
    moq: "5-10 MT",
    certifications: "ISO, HACCP, FSSAI, APEDA; Organic variants available",
    description: "The 'queen of spices' - aromatic pods graded by size and colour (7mm, 8mm, 8.5mm AGEB).",
    compliance: {
      eu: "Pesticide residue (MRL) and heavy-metal limits apply; Certificate of Analysis recommended.",
      vietnam: "Not available in source data - verify current import rules with the importer."
    },
    image: "https://images.unsplash.com/photo-1599940824399-b87987ceb72a?auto=format&fit=crop&w=800&q=80",
    videoPlaceholder: "Western Ghats High-Elevation Cardamom Curing Kilns",
    keySpecs: [
      { label: "Size Grade", value: "7.5mm - 8mm+ Extra Bold" },
      { label: "Volatile Oil", value: "> 6.5% min" },
      { label: "Colour", value: "Vibrant Deep Green" }
    ]
  },
  {
    id: 20,
    name: "Hing (Asafoetida) Powder",
    hsCode: "33011990",
    botanicalOrGrade: "FERULA ASSA-FOETIDA • COMPOUNDED POWDER",
    origin: "India",
    moq: "10-20 MT",
    certifications: "FSSAI, ISO 22000, AGMARK",
    description: "Pungent resin-based seasoning used in small quantities in Indian cooking and savory manufacturing.",
    compliance: {
      eu: "Pesticide residue (MRL) and heavy-metal limits apply; Certificate of Analysis recommended.",
      vietnam: "Not available in source data - verify current import rules with the importer."
    },
    image: "https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&w=800&q=80",
    videoPlaceholder: "Hing Resin Processing & Clean Formulation",
    keySpecs: [
      { label: "Alcohol Soluble Extract", value: "> 5.0%" },
      { label: "Ash Content", value: "< 15.0%" },
      { label: "Resin Quality", value: "Grade 1 Compounded" }
    ]
  },
  {
    id: 21,
    name: "Mace",
    hsCode: "09082200",
    botanicalOrGrade: "MYRISTICA FRAGRANS • RED-ORANGE ARIL BLADES",
    origin: "Kerala, Karnataka",
    moq: "5-10 MT",
    certifications: "ISO, HACCP, FSSAI, APEDA, Organic",
    description: "Red-orange aril of the nutmeg seed with delicate, warm flavour and intense aroma.",
    compliance: {
      eu: "Pesticide residue (MRL) and heavy-metal limits apply; Certificate of Analysis recommended.",
      vietnam: "Not available in source data - verify current import rules with the importer."
    },
    image: "https://images.unsplash.com/photo-1509358740172-f77c168f6312?auto=format&fit=crop&w=800&q=80",
    videoPlaceholder: "Harvesting & Blade Drying of Fresh Crimson Mace",
    keySpecs: [
      { label: "Grade", value: "Golden Yellow / Red Flakes" },
      { label: "Volatile Oil", value: "> 7.0%" },
      { label: "Moisture", value: "< 10.0%" }
    ]
  },
  {
    id: 22,
    name: "Moringa Powder",
    hsCode: "1211",
    botanicalOrGrade: "MORINGA OLEIFERA • AIR-DRIED LEAF POWDER",
    origin: "Tamil Nadu, Andhra Pradesh, Gujarat",
    moq: "5-10 MT",
    certifications: "ISO, HACCP, FSSAI, APEDA, Organic",
    description: "Nutrient-rich dried leaf powder for health foods, teas and superfood supplements.",
    compliance: {
      eu: "Salmonella absent in 25 g; Pesticide residue (MRL) and heavy-metal limits apply; Lead < 3 ppm, Arsenic < 1 ppm; Certificate of Analysis recommended.",
      vietnam: "Not available in source data - verify current import rules with the importer."
    },
    image: "https://images.unsplash.com/photo-1615485290382-441e4d049cb5?auto=format&fit=crop&w=800&q=80",
    videoPlaceholder: "Organic Moringa Shade Drying & Micro-Pulverization",
    keySpecs: [
      { label: "Protein Content", value: "> 25%" },
      { label: "Lead (Pb)", value: "< 3 ppm" },
      { label: "Arsenic (As)", value: "< 1 ppm" }
    ]
  },
  {
    id: 23,
    name: "Mustard Seeds",
    hsCode: "12075090",
    botanicalOrGrade: "BRASSICA NIGRA / JUNCEA • YELLOW, BROWN & BLACK",
    origin: "Rajasthan, Haryana, Madhya Pradesh, Uttar Pradesh",
    moq: "5-10 MT",
    certifications: "ISO, HACCP, FSSAI, APEDA, Organic",
    description: "Yellow, brown and black seeds for pickling, condiments, cooking and industrial oil extraction.",
    compliance: {
      eu: "Pesticide residue (MRL) and heavy-metal limits apply; Certificate of Analysis recommended.",
      vietnam: "Not available in source data - verify current import rules with the importer."
    },
    image: "https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&w=800&q=80",
    videoPlaceholder: "Mustard Seeds Triple-Cleaning & Gravity Separation",
    keySpecs: [
      { label: "Purity", value: "99.5% Machine Cleaned" },
      { label: "Oil Content", value: "38% - 42%" },
      { label: "Moisture", value: "< 8.0%" }
    ]
  },
  {
    id: 24,
    name: "Nutmeg",
    hsCode: "09081100",
    botanicalOrGrade: "MYRISTICA FRAGRANS • WHOLE WITH / WITHOUT SHELL",
    origin: "Kerala, Karnataka",
    moq: "5-10 MT",
    certifications: "ISO, HACCP, FSSAI, APEDA, Organic",
    description: "Whole or ground kernels with warm, sweet flavour for bakery, sauces and confectionery.",
    compliance: {
      eu: "Pesticide residue (MRL) and heavy-metal limits apply; Certificate of Analysis recommended.",
      vietnam: "Not available in source data - verify current import rules with the importer."
    },
    image: "https://images.unsplash.com/photo-1509358740172-f77c168f6312?auto=format&fit=crop&w=800&q=80",
    videoPlaceholder: "Nutmeg Cracking, Grading & Aflatoxin Screening",
    keySpecs: [
      { label: "Volatile Oil", value: "> 6.5%" },
      { label: "Aflatoxin", value: "< 10 ppb (EU Standard)" },
      { label: "Grading", value: "ABCD / Sound Whole" }
    ]
  },
  {
    id: 25,
    name: "Onion Powder",
    hsCode: "07108090",
    botanicalOrGrade: "ALLIUM CEPA • DEHYDRATED TOASTED / WHITE",
    origin: "Gujarat, Maharashtra",
    moq: "5-20 MT",
    certifications: "AGMARK, FSSAI, ISO 22000",
    description: "Dehydrated onion for seasonings, snacks, soups and ready meals.",
    compliance: {
      eu: "Pesticide residue (MRL) and heavy-metal limits apply; Certificate of Analysis recommended.",
      vietnam: "Not available in source data - verify current import rules with the importer."
    },
    image: "https://images.unsplash.com/photo-1615485290382-441e4d049cb5?auto=format&fit=crop&w=800&q=80",
    videoPlaceholder: "Onion Flaking & Dehydration Control Chambers",
    keySpecs: [
      { label: "Moisture", value: "< 5.0%" },
      { label: "Total Plate Count", value: "< 50,000 CFU/g" },
      { label: "Mesh", value: "80 - 100 Mesh" }
    ]
  },
  {
    id: 26,
    name: "Paprika Powder",
    hsCode: "09102090",
    botanicalOrGrade: "CAPSICUM ANNUUM • SWEET HIGH ASTA POWDER",
    origin: "Karnataka, Andhra Pradesh",
    moq: "5-20 MT",
    certifications: "AGMARK, FSSAI, ISO 22000",
    description: "Mild, brightly coloured red pepper powder used for natural food colour and flavour.",
    compliance: {
      eu: "Pesticide residue (MRL) and heavy-metal limits apply; Certificate of Analysis recommended.",
      vietnam: "Not available in source data - verify current import rules with the importer."
    },
    image: "https://images.unsplash.com/photo-1588252303782-cb80119abd6d?auto=format&fit=crop&w=800&q=80",
    videoPlaceholder: "High ASTA Sweet Paprika Extraction & Color Profiling",
    keySpecs: [
      { label: "Color Value", value: "100 - 160 ASTA" },
      { label: "Heat", value: "Non-pungent (< 1,000 SHU)" },
      { label: "Aflatoxin", value: "< 10 ppb" }
    ]
  },
  {
    id: 27,
    name: "Powdered Garam Masala",
    hsCode: "09109939",
    botanicalOrGrade: "TRADITIONAL INDIAN ROASTED BLEND",
    origin: "Rajasthan, Uttar Pradesh, Madhya Pradesh",
    moq: "5-25 MT",
    certifications: "AGMARK, FSSAI, ISO 22000, APEDA, Organic (if applicable)",
    description: "Ready blend of ground warm spices for Indian and global cuisine.",
    compliance: {
      eu: "Pesticide residue (MRL) and heavy-metal limits apply; Certificate of Analysis recommended.",
      vietnam: "Not available in source data - verify current import rules with the importer."
    },
    image: "https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&w=800&q=80",
    videoPlaceholder: "Artisan Roasting & Multi-Spice Cryo Blending Line",
    keySpecs: [
      { label: "Spice Components", value: "Cardamom, Clove, Cinnamon, Cumin, Pepper" },
      { label: "Moisture", value: "< 9.0%" },
      { label: "Purity", value: "100% Pure Spices, Zero Fillers" }
    ]
  },
  {
    id: 28,
    name: "Red Chilly Powder",
    hsCode: "090422",
    botanicalOrGrade: "CAPSICUM ANNUUM • STANDARDIZED SHU & ASTA",
    origin: "Andhra Pradesh (Guntur), Karnataka",
    moq: "20 MT",
    certifications: "ISO, HACCP, FSSAI, APEDA",
    description: "Ground red chilli; specified by ASTA colour and SHU heat levels.",
    compliance: {
      eu: "Aflatoxin below 10 ppb; Sudan dyes absent; Salmonella absent in 25 g; Pesticide residue (MRL) and heavy-metal limits apply; Certificate of Analysis recommended.",
      vietnam: "Not available in source data - verify current import rules with the importer."
    },
    image: "https://images.unsplash.com/photo-1588252303782-cb80119abd6d?auto=format&fit=crop&w=800&q=80",
    videoPlaceholder: "Steam Sterilized Red Chilli Milling & Lab Testing",
    keySpecs: [
      { label: "Heat (SHU)", value: "30,000 - 80,000 SHU" },
      { label: "ASTA Colour", value: "50 - 90 ASTA" },
      { label: "Sudan Dyes", value: "Not Detected (LC-MS/MS)" }
    ]
  },
  {
    id: 29,
    name: "Saffron (Kesar)",
    hsCode: "091020",
    botanicalOrGrade: "CROCUS SATIVUS • KASHMIR GI MONGRA & LACHA",
    origin: "Kashmir - GI Certified, India",
    moq: "Small batches / Customized",
    certifications: "ISO 3632 lab-tested, purity verified, GI Tagged",
    description: "Premium hand-harvested stigmas, graded under ISO 3632 (Kashmir GI saffron available).",
    compliance: {
      eu: "Pesticide residue (MRL) and heavy-metal limits apply; Certificate of Analysis recommended.",
      vietnam: "Not available in source data - verify current import rules with the importer."
    },
    image: "https://images.unsplash.com/photo-1615485290382-441e4d049cb5?auto=format&fit=crop&w=800&q=80",
    videoPlaceholder: "Pampore Kashmir Autumn Saffron Blossom Plucking",
    keySpecs: [
      { label: "Crocin (Coloring)", value: "> 220 (ISO Grade I)" },
      { label: "Safranal (Aroma)", value: "30 - 50" },
      { label: "Picrocrocin (Bitterness)", value: "> 70" }
    ]
  },
  {
    id: 30,
    name: "Salt & Salt Substitutes",
    hsCode: "25010010",
    botanicalOrGrade: "EDIBLE LOW-SODIUM & ROCK SALT (PINK / BLACK)",
    origin: "Rajasthan, Gujarat, Tamil Nadu",
    moq: "5-10 MT",
    certifications: "ISO, HACCP, FSSAI, APEDA",
    description: "Edible salt and low-sodium substitutes in powdered or granular form for food production.",
    compliance: {
      eu: "Pesticide residue (MRL) and heavy-metal limits apply; Certificate of Analysis recommended.",
      vietnam: "Not available in source data - verify current import rules with the importer."
    },
    image: "https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&w=800&q=80",
    videoPlaceholder: "Pure Solar Evaporated Mineral Salt Refinery Corridor",
    keySpecs: [
      { label: "NaCl Content", value: "> 99.2%" },
      { label: "Anti-Caking Agent", value: "Food Grade E535/E536 as specified" },
      { label: "Heavy Metals", value: "< 2 ppm" }
    ]
  },
  {
    id: 31,
    name: "Sesame Seeds",
    hsCode: "120740",
    botanicalOrGrade: "SESAMUM INDICUM • AUTO-SORTEX HULLED & NATURAL",
    origin: "Gujarat, Rajasthan",
    moq: "26 MT (FCL)",
    certifications: "ISO, HACCP, FSSAI, APEDA, Organic available",
    description: "Hulled and natural sesame for bakery, tahini, oil and snack applications.",
    compliance: {
      eu: "Pesticide residue (MRL) and heavy-metal limits apply; Certificate of Analysis recommended.",
      vietnam: "Not available in source data - verify current import rules with the importer."
    },
    image: "https://images.unsplash.com/photo-1509358271058-acd22cc93898?auto=format&fit=crop&w=800&q=80",
    videoPlaceholder: "Auto-Sortex 99.99% Hulled Sesame Processing Line",
    keySpecs: [
      { label: "Purity", value: "99.95% - 99.99% Auto Sortex" },
      { label: "Oil Content", value: "> 48.0%" },
      { label: "Ethylene Oxide (ETO)", value: "Zero Tolerance (Absent)" }
    ]
  },
  {
    id: 32,
    name: "Star Anise",
    hsCode: "09096120",
    botanicalOrGrade: "ILLICIUM VERUM • AUTUMN CROP WHOLE STARS",
    origin: "North-East states (Arunachal Pradesh, Assam)",
    moq: "5-10 MT",
    certifications: "ISO, HACCP, FSSAI, APEDA, Organic",
    description: "Star-shaped pods with sweet, liquorice-like flavour; used in food, beverage and pharma extractives.",
    compliance: {
      eu: "Pesticide residue (MRL) and heavy-metal limits apply; Certificate of Analysis recommended.",
      vietnam: "Not available in source data - verify current import rules with the importer."
    },
    image: "https://images.unsplash.com/photo-1599940824399-b87987ceb72a?auto=format&fit=crop&w=800&q=80",
    videoPlaceholder: "Whole Star Anise Sorting & Anethole Testing",
    keySpecs: [
      { label: "Anethole Content", value: "> 85% in oil" },
      { label: "Whole Stars", value: "> 85% unbroken" },
      { label: "Moisture", value: "< 10.0%" }
    ]
  },
  {
    id: 33,
    name: "Tej Patta (Bay Leaves)",
    hsCode: "09109929",
    botanicalOrGrade: "CINNAMOMUM TAMALA • DRIED MALABATHRUM LEAF",
    origin: "Himalayan belt, Himachal Pradesh, Uttarakhand, Northeast",
    moq: "5-10 MT",
    certifications: "ISO, HACCP, FSSAI, APEDA, Organic",
    description: "Indian bay leaf with distinctive cinnamon-clove like aroma for cooking and herbal extracts.",
    compliance: {
      eu: "Pesticide residue (MRL) and heavy-metal limits apply; Certificate of Analysis recommended.",
      vietnam: "Not available in source data - verify current import rules with the importer."
    },
    image: "https://images.unsplash.com/photo-1509358740172-f77c168f6312?auto=format&fit=crop&w=800&q=80",
    videoPlaceholder: "Himalayan Foothills Wild Harvest & Shade Curing",
    keySpecs: [
      { label: "Leaf Size", value: "Large unbroken leaves" },
      { label: "Volatile Oil", value: "> 1.0%" },
      { label: "Foreign Matter", value: "< 1.0%" }
    ]
  },
  {
    id: 34,
    name: "Turmeric (Curcumin High)",
    hsCode: "091030",
    botanicalOrGrade: "CURCUMA LONGA L. • ALLEPPEY & NIZAMABAD",
    origin: "Andhra Pradesh, Telangana, Maharashtra, Tamil Nadu",
    moq: "15-26 MT",
    certifications: "FSSAI, ISO, APEDA (Optional)",
    description: "Golden spice rich in curcumin; whole, powdered and steam-sterilised forms.",
    compliance: {
      eu: "Aflatoxin below 10 ppb; Lead chromate absent; Salmonella absent in 25 g; Pesticide residue (MRL) and heavy-metal limits apply; Certificate of Analysis recommended.",
      vietnam: "Not available in source data - verify current import rules with the importer."
    },
    image: "https://images.unsplash.com/photo-1615485290382-441e4d049cb5?auto=format&fit=crop&w=800&q=80",
    videoPlaceholder: "Nizamabad Turmeric Finger Polishing & Curcumin Assay",
    keySpecs: [
      { label: "Curcumin Content", value: "3.5% - 5.5% High Assay" },
      { label: "Lead Chromate", value: "Strictly Absent" },
      { label: "Moisture", value: "< 9.5%" }
    ]
  },
  {
    id: 35,
    name: "Turmeric Finger",
    hsCode: "09103030",
    botanicalOrGrade: "CURCUMA LONGA • DOUBLE POLISHED WHOLE FINGERS",
    origin: "Andhra Pradesh, Tamil Nadu, Telangana, Maharashtra",
    moq: "10-25 MT",
    certifications: "ISO, HACCP, FSSAI, APEDA, Organic (for certified consignments)",
    description: "Whole dried turmeric fingers, polished or unpolished, for grinding and oleoresin extraction.",
    compliance: {
      eu: "Pesticide residue (MRL) and heavy-metal limits apply; Certificate of Analysis recommended.",
      vietnam: "Not available in source data - verify current import rules with the importer."
    },
    image: "https://images.unsplash.com/photo-1615485290382-441e4d049cb5?auto=format&fit=crop&w=800&q=80",
    videoPlaceholder: "Turmeric Finger Double-Polishing Drum Inspection",
    keySpecs: [
      { label: "Polish", value: "Double Polished Bulbs & Fingers" },
      { label: "Curcumin", value: "> 4.5%" },
      { label: "Defective Rhizomes", value: "< 2.0%" }
    ]
  },
  {
    id: 36,
    name: "White Pepper",
    hsCode: "090411 (whole) / 090412 (crushed/ground)",
    botanicalOrGrade: "PIPER NIGRUM • DECORTICATED WHOLE WHITE CORNS",
    origin: "Kerala, Karnataka",
    moq: "26 MT",
    certifications: "ISO, HACCP, FSSAI, APEDA",
    description: "Pepper berries with outer skin removed; milder and cleaner flavor profile, used in light-coloured sauces and fine dining.",
    compliance: {
      eu: "Pesticide residue (MRL) and heavy-metal limits apply; Certificate of Analysis recommended.",
      vietnam: "Not available in source data - verify current import rules with the importer."
    },
    image: "https://images.unsplash.com/photo-1509358271058-acd22cc93898?auto=format&fit=crop&w=800&q=80",
    videoPlaceholder: "Water Retting & Peeling of White Pepper Berries",
    keySpecs: [
      { label: "Bulk Density", value: "590 - 620 g/l" },
      { label: "Moisture", value: "< 12.0%" },
      { label: "Black Corns", value: "< 1.5% max" }
    ]
  },
  {
    id: 37,
    name: "White Pepper Powder",
    hsCode: "09041120",
    botanicalOrGrade: "FINELY GROUND DECORTICATED PIPER NIGRUM",
    origin: "Kerala, Karnataka",
    moq: "5-10 MT",
    certifications: "ISO, HACCP, FSSAI, APEDA, Organic",
    description: "Finely ground white pepper for culinary sauces, creamy soups, gravies and processed meats.",
    compliance: {
      eu: "Pesticide residue (MRL) and heavy-metal limits apply; Certificate of Analysis recommended.",
      vietnam: "Not available in source data - verify current import rules with the importer."
    },
    image: "https://images.unsplash.com/photo-1509358271058-acd22cc93898?auto=format&fit=crop&w=800&q=80",
    videoPlaceholder: "White Pepper Cryogenic Milling for Light Sauces",
    keySpecs: [
      { label: "Mesh", value: "70 - 90 Mesh" },
      { label: "Piperine", value: "> 4.0%" },
      { label: "Ash", value: "< 3.5%" }
    ]
  }
];

export interface TeamMember {
  id: number;
  name: string;
  role: string;
  bio: string;
  specialization: string;
  image: string;
}

export const TEAM_MEMBERS: TeamMember[] = [
  {
    id: 1,
    name: "Manohar MN",
    role: "Founder & Managing Director",
    bio: "Pioneering sovereign agricultural trade corridors between Indian smallholder farmer cooperatives and tier-1 European food conglomerates. Leading the company's core vision, commodity origin procurement, and multi-tier institutional governance.",
    specialization: "International Trade Governance & Sovereign Procurement",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 2,
    name: "Pareekshith M Kumar",
    role: "Head of Operations & Supply Chain",
    bio: "Directing multi-modal freight operations, container stuffing protocols at Cochin and JNPT ports, and managing port dwell time and real-time container telematics across global maritime transit lines.",
    specialization: "Maritime Transit Logistics & Port Telematics",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 3,
    name: "Rakshith Sindhe E",
    role: "Chief Technology & Platform Architecture Officer",
    bio: "Architecting the INVICTUS-CORE compliance automation engine, automated lab report extraction (Eurofins, SGS), and building end-to-end digital provenance workflows from farm gate to destination port.",
    specialization: "Compliance-as-a-Service (CaaS) & Automated Lab Verification",
    image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 4,
    name: "Sayed Abdul Rahman",
    role: "Director of Global Trade & International Relations",
    bio: "Managing institutional buyer relationships across the European Union, GCC, and North America. Overseeing trade contracts, multi-currency Letters of Credit, and bilateral trade compliance.",
    specialization: "Institutional Contracting & EU/GCC Corridors",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 5,
    name: "Trisha JM",
    role: "Lead Phytosanitary & Quality Assurance Specialist",
    bio: "Overseeing laboratory assay validation, ESA/EU pesticide limit testing (MRL), aflatoxin screening, and assuring zero-adulteration standards across all 37 commodity varieties.",
    specialization: "Laboratory Assay Testing (LC-MS/MS) & Phytosanitary Clearances",
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 6,
    name: "Sai Varsha",
    role: "Head of Regulatory Affairs & Customs Compliance",
    bio: "Liaising with Spices Board of India, APEDA, FSSAI, ICEGATE, and destination customs brokers in Rotterdam and Antwerp to guarantee seamless Let Export Orders and customs releases.",
    specialization: "Regulatory Governance & Destination Port Clearance",
    image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=600&q=80"
  }
];
