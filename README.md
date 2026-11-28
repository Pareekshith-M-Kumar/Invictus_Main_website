# INVICTUS-GLOBAL | Sovereign Agricultural Trade & Spice Export Platform

[![Vite](https://img.shields.io/badge/Vite-8.3-646CFF?logo=vite&logoColor=white)](https://vitejs.dev/)
[![React](https://img.shields.io/badge/React-19.0-61DAFB?logo=react&logoColor=black)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-6.0-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/TailwindCSS-CDN-38B2AC?logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
[![Spices Board India](https://img.shields.io/badge/Reg-IND--EX--99201-003525?style=flat)]()

**INVICTUS-GLOBAL** is a modern, enterprise-grade digital trade platform engineered for sovereign Indian agricultural commodity export. The platform connects institutional overseas buyers, global grinding mills, and food processing conglomerates directly with audited Indian farmer producer organizations (FPOs) and certified export infrastructure.

---

## 🌟 Key Highlights & Features

### 1. 15-Commodity Verified Catalog
A specialized catalog featuring full technical dossiers, HS Tariff codes, chemical assay profiles (curcumin %, piperine, essential oil content), maximum residue limits (MRL), moisture standards, and Minimum Order Quantities (MOQ):
1. **Black Cardamom** (HS 090831)
2. **Turmeric Powder** (HS 091030)
3. **Turmeric Finger** (HS 091030)
4. **Black Pepper** (HS 090411)
5. **Chilli Flakes** (HS 090422)
6. **Cinnamon Bark** (HS 090611)
7. **Cloves** (HS 090710)
8. **Coriander Powder** (HS 090922)
9. **Coriander Seeds** (HS 090921)
10. **Cumin Powder** (HS 090932)
11. **Cumin Seeds** (HS 090931)
12. **Dried Red Chilli** (HS 090421)
13. **Green Cardamom** (HS 090831)
14. **Mace** (HS 090821)
15. **Red Chilli Powder** (HS 090422)

### 2. High-Precision Technical Dossier Engine
- Real-time catalog navigation with dynamic commodity specs, packaging options, and lab parameters.
- Container stuffing configurations (20ft Dry Box, 40ft High Cube, Active Ventilation, Reefer Preservation).

### 3. Verification & Governance Architecture ("How We Work")
- **Gate 1**: Zero-Trust Origin & KYB Verification.
- **Gate 2**: Chemical & Multi-Residue Testing (ISO/IEC 17025 accredited assays: ETO, Sudan I-IV, Aflatoxins, Salmonella).
- **Gate 3**: Transparent Decision Outcomes (`OUTCOME: PASS`, `OUTCOME: QUARANTINE`, `OUTCOME: BLOCKED`).
- **Gate 4**: Port AD Code / ICEGATE Milestone Telemetry & CHA logistics tracking.

### 4. Leadership & Engineering Governance ("Our Team")
Profiles the multi-disciplinary team driving agricultural telemetry, semantic retrieval pipelines, documentary credit guardrails, and cryptographic provenance:
- **Manohar MN** — Founder & Principal Architect
- **Pareekshith M Kumar** — DataOps & Semantic Memory Lead
- **Sayed Abdul Rahman** — Financial & Customs Telemetry Lead
- **Rakshith Sindhe E** — Scientific Proof & Deal Graph Lead
- **Trisha JM** — Validation Gateway & Governance Lead
- **Thanushree M N** — Lead Directory & Provenance Engineer
- **Bhavana S Yadgir** — Founding Export & Commercial Operations Lead

### 5. Interactive RFQ & Contact Desk
- Direct Request For Quotation (RFQ) generator.
- Integrated with asynchronous backend email dispatch (`manohar.mn@invictus-global.in`).
- Mandatory **UK/EU GDPR and India DPDP Act** compliance acceptance before submission.
- Real-time WhatsApp trade desk routing (`+91 9008567827`).

---

## 🛠️ Technology Stack

| Layer | Technologies |
| :--- | :--- |
| **Framework** | [React 19](https://react.dev/) + [Vite 8](https://vitejs.dev/) |
| **Language** | [TypeScript 6](https://www.typescriptlang.org/) (Strict typing) |
| **Styling** | [Tailwind CSS](https://tailwindcss.com/) with custom sovereign color tokens (`#003525`, `#174d3a`, `#dbaa53`) |
| **Icons** | [Lucide React](https://lucide.dev/) + Custom vector emblems |
| **Fonts** | Playfair Display & Plus Jakarta Sans |
| **Media** | High-definition spice imagery & H.264 ambient hero background video |

---

## 🚀 How to Run the Website Locally

### Prerequisites
Make sure you have installed:
- [Node.js](https://nodejs.org/) (v18.x or newer recommended)
- `npm` (comes bundled with Node.js) or `pnpm` / `yarn`
- [Git](https://git-scm.com/)

---

### Step-by-Step Installation

#### 1. Clone the Repository
```bash
git clone https://github.com/Pareekshith-M-Kumar/Invictus_Main_website.git
cd Invictus_Main_website
```

#### 2. Navigate to the Frontend Application
```bash
cd web-app
```

#### 3. Install Dependencies
```bash
npm install
```

#### 4. Start the Development Server
```bash
npm run dev
```

After running the command, open your browser and navigate to:
```
http://localhost:5173/
```
Hot-Module Replacement (HMR) is active — any code changes will immediately reflect in your browser.

---

### Additional Commands

#### Build for Production
To create an optimized production build:
```bash
npm run build
```
This runs TypeScript checking (`tsc -b`) and bundles production assets into `web-app/dist/`.

#### Preview Production Build
To preview the production bundle locally:
```bash
npm run preview
```

---

## 📁 Project Directory Structure

```text
Invictus_Main_website/
├── .gitignore
├── README.md                      <-- Project documentation
└── web-app/
    ├── index.html                 <-- Root HTML, fonts, custom favicon & Tailwind config
    ├── package.json               <-- Project scripts & dependencies
    ├── tsconfig.json              <-- TypeScript configuration
    ├── vite.config.ts             <-- Vite build setup
    ├── public/                    <-- Static media assets
    │   ├── bg_intro.mp4           <-- Hero background video
    │   ├── logo.jpeg              <-- Official company logo
    │   ├── icon.jpeg              <-- Brand icon
    │   ├── favicon.svg            <-- Vector browser tab favicon
    │   ├── favicon.ico            <-- Fallback favicon
    │   ├── spices/                <-- 15 high-res spice commodity images
    │   └── team/                  <-- Executive team member portraits
    └── src/
        ├── App.tsx                <-- Main shell & single-page view router
        ├── main.tsx               <-- React entry point
        ├── index.css              <-- Global typography & full-width layout styles
        ├── data.ts                <-- 15-commodity catalog specifications & team dataset
        ├── components/
        │   ├── Navbar.tsx         <-- Oval pill navigation, trade micro-bar & logo lockup
        │   └── Footer.tsx         <-- Corporate trade details, certifications & quick links
        └── pages/
            ├── HomePage.tsx       <-- Hero video, 15 spices carousel & maritime corridors
            ├── ProductsPage.tsx   <-- Interactive commodity catalog & technical dossiers
            ├── HowWeWorkPage.tsx  <-- 4-stage laboratory verification & audit pipeline
            ├── OurTeamPage.tsx    <-- Trade leadership & technical specialists with LinkedIn links
            └── ContactUsPage.tsx  <-- RFQ commercial inquiry form with GDPR/DPDP consent
```

---

## 📜 Regulatory & Trade Compliance

- **Spices Board of India**: Registration reference `IND-EX-99201`.
- **Standards & Assays**: ISO/IEC 17025 accredited laboratory validation, ASTA specifications, EU/UK MRL compliance.
- **Data Protection**: UK/EU GDPR and India DPDP Act compliant inquiry processing.

---

## 📬 Trade Inquiries & Commercial Desk

- **Official Email**: [manohar.mn@invictus-global.in](mailto:manohar.mn@invictus-global.in)
- **Trade Desk Phone / WhatsApp**: `+91 9008567827`
- **Location**: Bangalore Trade Corridor, Karnataka, India
