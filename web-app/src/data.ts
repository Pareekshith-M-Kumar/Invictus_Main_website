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
  fallbackImage?: string;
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
      image: "/spices/1_black_cardamom.png",
      fallbackImage: "https://images.unsplash.com/photo-1599940824399-b87987ceb72a?auto=format&fit=crop&w=800&q=80",
      videoPlaceholder: "Black Cardamom Harvest & Steam Drying Process",
      keySpecs: [
        { label: "Moisture", value: "< 11.5%" },
        { label: "Volatile Oil", value: "> 1.5% min" },
        { label: "Total Ash", value: "< 8.0%" }
      ]
    },
  {
      id: 2,
      name: "Turmeric Powder",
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
      image: "/spices/2_turmeric_powder.png",
      fallbackImage: "https://images.unsplash.com/photo-1615485290382-441e4d049cb5?auto=format&fit=crop&w=800&q=80",
      videoPlaceholder: "Nizamabad Turmeric Finger Polishing & Curcumin Assay",
      keySpecs: [
        { label: "Curcumin Content", value: "3.5% - 5.5% High Assay" },
        { label: "Lead Chromate", value: "Strictly Absent" },
        { label: "Moisture", value: "< 9.5%" }
      ]
    },
  {
      id: 3,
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
      image: "/spices/3_turmeric_finger.png",
      fallbackImage: "https://images.unsplash.com/photo-1615485290382-441e4d049cb5?auto=format&fit=crop&w=800&q=80",
      videoPlaceholder: "Turmeric Finger Double-Polishing Drum Inspection",
      keySpecs: [
        { label: "Polish", value: "Double Polished Bulbs & Fingers" },
        { label: "Curcumin", value: "> 4.5%" },
        { label: "Defective Rhizomes", value: "< 2.0%" }
      ]
    },
  {
      id: 4,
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
      image: "/spices/4_black_pepper.png",
      fallbackImage: "https://images.unsplash.com/photo-1509358271058-acd22cc93898?auto=format&fit=crop&w=800&q=80",
      videoPlaceholder: "Malabar Black Pepper Processing, Grading & Density Sorting",
      keySpecs: [
        { label: "Bulk Density", value: "550 - 580 g/l" },
        { label: "Piperine", value: "4.5% - 5.5%" },
        { label: "Size Grade", value: "4.25mm+ Extra Bold" }
      ]
    },
  {
      id: 5,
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
      image: "/spices/5_chilli_flakes.png",
      fallbackImage: "https://images.unsplash.com/photo-1588252303782-cb80119abd6d?auto=format&fit=crop&w=800&q=80",
      videoPlaceholder: "Guntur Crushed Chilli Milling & Heat Standardization",
      keySpecs: [
        { label: "Heat Level", value: "30,000 - 45,000 SHU" },
        { label: "Sudan Dyes", value: "Zero Tolerance (Absent)" },
        { label: "Salmonella", value: "Absent in 25g" }
      ]
    },
  {
      id: 6,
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
      image: "/spices/6_cinnamon_bark.png",
      fallbackImage: "https://images.unsplash.com/photo-1509358740172-f77c168f6312?auto=format&fit=crop&w=800&q=80",
      videoPlaceholder: "Cinnamon Bark Harvesting, Peeling & Quill Rolling",
      keySpecs: [
        { label: "Volatile Oil", value: "> 1.2% min" },
        { label: "Coumarin", value: "Low / Monitored level" },
        { label: "Moisture", value: "< 12.0%" }
      ]
    },
  {
      id: 7,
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
      image: "/spices/7_cloves.png",
      fallbackImage: "https://images.unsplash.com/photo-1615485290382-441e4d049cb5?auto=format&fit=crop&w=800&q=80",
      videoPlaceholder: "Handpicked Cloves Sorting & Head-Integrity Testing",
      keySpecs: [
        { label: "Eugenol Content", value: "> 78% in oil" },
        { label: "Headless Cloves", value: "< 5.0% max" },
        { label: "Moisture", value: "< 11.0%" }
      ]
    },
  {
      id: 8,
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
      image: "/spices/8_coriander_powder.png",
      fallbackImage: "https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&w=800&q=80",
      videoPlaceholder: "Coriander Cold-Milling & Mesh Standardization",
      keySpecs: [
        { label: "Fineness", value: "60 - 80 Mesh" },
        { label: "Aflatoxin", value: "< 10 ppb" },
        { label: "Salmonella", value: "Absent in 25g" }
      ]
    },
  {
      id: 9,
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
      image: "/spices/9_coriander_seeds.png",
      fallbackImage: "https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&w=800&q=80",
      videoPlaceholder: "Sortex Green Coriander Grading Facility Tour",
      keySpecs: [
        { label: "Purity Grade", value: "99% Eagle / Scooter" },
        { label: "Split Seeds", value: "< 3.0%" },
        { label: "Moisture", value: "< 9.0%" }
      ]
    },
  {
      id: 10,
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
      image: "/spices/10_cumin_powder.png",
      fallbackImage: "https://images.unsplash.com/photo-1509358271058-acd22cc93898?auto=format&fit=crop&w=800&q=80",
      videoPlaceholder: "Cumin Powder Cryogenic Grinding Workflow",
      keySpecs: [
        { label: "Volatile Oil", value: "> 2.0% min" },
        { label: "Aflatoxin Total", value: "< 10 ppb" },
        { label: "Moisture", value: "< 8.0%" }
      ]
    },
  {
      id: 11,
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
      image: "/spices/11_cumin_seeds.png",
      fallbackImage: "https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&w=800&q=80",
      videoPlaceholder: "Optical Sortex Machine Cleaning Cumin Seeds",
      keySpecs: [
        { label: "Purity", value: "99.5% Europe Quality" },
        { label: "Volatile Oil", value: "2.5% - 3.5%" },
        { label: "Moisture", value: "< 8.5%" }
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
      image: "/spices/12_dried_red_chilli.png",
      fallbackImage: "https://images.unsplash.com/photo-1588252303782-cb80119abd6d?auto=format&fit=crop&w=800&q=80",
      videoPlaceholder: "Guntur Yard Red Chilli Sun-Curing & De-stemming",
      keySpecs: [
        { label: "Scoville Heat (SHU)", value: "40,000 - 85,000" },
        { label: "ASTA Color", value: "60 - 120 ASTA" },
        { label: "Moisture", value: "< 11.0%" }
      ]
    },
  {
      id: 13,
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
      image: "/spices/13_green_cardamom.png",
      fallbackImage: "https://images.unsplash.com/photo-1599940824399-b87987ceb72a?auto=format&fit=crop&w=800&q=80",
      videoPlaceholder: "Western Ghats High-Elevation Cardamom Curing Kilns",
      keySpecs: [
        { label: "Size Grade", value: "7.5mm - 8mm+ Extra Bold" },
        { label: "Volatile Oil", value: "> 6.5% min" },
        { label: "Colour", value: "Vibrant Deep Green" }
      ]
    },
  {
      id: 14,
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
      image: "/spices/14_mace.png",
      fallbackImage: "https://images.unsplash.com/photo-1509358740172-f77c168f6312?auto=format&fit=crop&w=800&q=80",
      videoPlaceholder: "Harvesting & Blade Drying of Fresh Crimson Mace",
      keySpecs: [
        { label: "Grade", value: "Golden Yellow / Red Flakes" },
        { label: "Volatile Oil", value: "> 7.0%" },
        { label: "Moisture", value: "< 10.0%" }
      ]
    },
  {
      id: 15,
      name: "Red Chilli Powder",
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
      image: "/spices/15_red_chilli_powder.png",
      fallbackImage: "https://images.unsplash.com/photo-1588252303782-cb80119abd6d?auto=format&fit=crop&w=800&q=80",
      videoPlaceholder: "Steam Sterilized Red Chilli Milling & Lab Testing",
      keySpecs: [
        { label: "Heat (SHU)", value: "30,000 - 80,000 SHU" },
        { label: "ASTA Colour", value: "50 - 90 ASTA" },
        { label: "Sudan Dyes", value: "Not Detected (LC-MS/MS)" }
      ]
    }
];

export interface TeamMember {
  id: number;
  name: string;
  role: string;
  bio: string;
  specialization: string;
  architectureContribution: string;
  linkedin?: string;
  image: string;
  fallbackImage?: string;
}

export const TEAM_MEMBERS: TeamMember[] = [
  {
    id: 1,
    name: "Manohar MN",
    role: "Founder & Principal Architect",
    bio: "Pioneering sovereign agricultural trade corridors between Indian smallholder farmer cooperatives and tier-1 global food conglomerates. Leading enterprise vision, commodity origin procurement, and multi-tier institutional governance.",
    specialization: "International Trade Governance & Sovereign Procurement",
    architectureContribution: "Founding enterprise architecture, sovereign origin supply chain corridors, institutional buyer governance, and multi-currency international contracting framework.",
    image: "/team/1_manohar_mn.jpeg",
    fallbackImage: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 2,
    name: "Pareekshith M Kumar",
    role: "DataOps & Semantic Memory Lead",
    bio: "Directing high-precision discovery pipelines, deterministic entity deduplication, and regulatory KYB enrichment across global agricultural trade registries and institutional directories.",
    specialization: "DataOps & Semantic Retrieval Systems",
    architectureContribution: "Engineers high-precision discovery pipelines, deterministic SHA-256 entity deduplication, regulatory KYB enrichment, and scoped ChromaDB retrieval systems.",
    linkedin: "https://www.linkedin.com/in/pareekshith-m-kumar-380181391/",
    image: "/team/2_pareekshith_m_kumar.jpeg",
    fallbackImage: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 3,
    name: "Sayed Abdul Rahman",
    role: "Financial & Customs Telemetry Lead",
    bio: "Managing documentary credit telemetry, trade finance execution, and Indian Port AD Code/ICEGATE customs tracking for high-volume containerized agricultural consignments.",
    specialization: "Documentary Credit & Customs Milestone Tracking",
    architectureContribution: "Engineers SWIFT MT700/MT707 UCP 600 documentary credit telemetry, Indian Port AD Code / ICEGATE milestone tracking, and fixed-decimal settlement guardrails.",
    linkedin: "https://www.linkedin.com/in/sayed-abdul-rahman-b726a628a/",
    image: "/team/3_sayed_abdul_rahman.jpeg",
    fallbackImage: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 4,
    name: "Rakshith Sindhe E",
    role: "Scientific Proof & Deal Graph Lead",
    bio: "Leading laboratory authenticity verification, immutable evidence vaults, and international pesticide maximum residue limit (MRL) evaluation for export shipments.",
    specialization: "Compliance-as-a-Service (CaaS) & Deal Graphs",
    architectureContribution: "Builds the Gate 3 ISO/IEC 17025 lab authenticity engine, immutable S3 Object-Lock WORM evidence vault, deterministic GB/EU/NI MRL evaluator, and public buyer verification graph.",
    linkedin: "https://www.linkedin.com/in/rakshith-sindhe-e-56b8492bb/",
    image: "/team/4_rakshith_sindhe_e.jpeg",
    fallbackImage: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 5,
    name: "Trisha JM",
    role: "Validation Gateway & Governance Lead",
    bio: "Overseeing zero-trust perimeter defense, data contract enforcement, and cryptographic audit hash-chaining across all export documentation and phytosanitary clearance workflows.",
    specialization: "Validation Gateways & Cryptographic Governance",
    architectureContribution: "Owns the zero-trust ingress perimeter, Pydantic v2 contract enforcement, composite-key idempotency locks, and cryptographic governance audit hash-chaining.",
    linkedin: "https://www.linkedin.com/in/trisha-jm/",
    image: "/team/5_trisha_jm.jpeg",
    fallbackImage: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 6,
    name: "Thanushree M N",
    role: "Lead Directory & Provenance Engineer",
    bio: "Architecting pan-European and Indian trade registry extraction pipelines, guaranteeing verifiable source citations and commercial data provenance from farm gate to international ports.",
    specialization: "Trade Registry Extraction & Provenance Integrity",
    architectureContribution: "Architects pan-European and Indian trade registry extraction pipelines, enforcing cryptographic SHA-256 DOM snapshots, verbatim source citations, and commercial data quarantine.",
    linkedin: "https://www.linkedin.com/in/thanushree-m-n-a6b8482bb?utm_source=share_via&utm_content=profile&utm_medium=member_android",
    image: "/team/6_thanushree_m_n.jpeg",
    fallbackImage: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 7,
    name: "Bhavana S Yadgir",
    role: "Founding Export & Commercial Operations Lead",
    bio: "Node 0-L / Ops (Non-Technical Commercial Co-Pilot). Driving origin procurement logistics, international shipment dispatch coordination, and commercial operations for containerized spice consignments.",
    specialization: "Export Operations & Commercial Co-Pilot",
    architectureContribution: "Node 0-L / Ops (Non-Technical Commercial Co-Pilot): Operational trade workflows, cross-border commercial co-piloting, farmer cooperative dispatch synchronisation, and trade fulfillment guardrails.",
    linkedin: "https://www.linkedin.com/in/bhavana-s-yadgir-38a8472bb?utm_source=share_via&utm_content=profile&utm_medium=member_android",
    image: "/team/7_bhavana_s_yadgir.jpeg",
    fallbackImage: "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?auto=format&fit=crop&w=600&q=80"
  }
];
