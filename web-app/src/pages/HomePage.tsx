import React, { useState, useRef, useEffect } from 'react';
import { 
  ShieldCheck, 
  ArrowRight, 
  Play, 
  Pause,
  Volume2, 
  VolumeX,
  FileCheck2, 
  Anchor, 
  Layers, 
  CheckCircle, 
  Clock, 
  Scale, 
  Ship,
  Microscope,
  FileText,
  BadgeCheck,
  Building
} from 'lucide-react';
import { SPICES_DATA, SpiceProduct } from '../data';

interface HomePageProps {
  onNavigate: (page: string) => void;
  onSelectSpice: (spice: SpiceProduct) => void;
}

export const HomePage: React.FC<HomePageProps> = ({ onNavigate, onSelectSpice }) => {
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(true);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.volume = 0;
      videoRef.current.muted = true;
    }
  }, []);

  // Key sample commodities to showcase on home matching the design screenshot
  const featuredSpices = SPICES_DATA.slice(0, 6);

  return (
    <div className="min-h-screen w-full bg-[#f6f9ff]">
      
      {/* 1. HERO SECTION WITH VIDEO CONTAINER & CINEMATIC OVERLAY */}
      <section className="relative w-full overflow-hidden bg-[#081d2c] text-white">
        
        {/* Video Canvas Container (user requested dedicated video space) */}
        <div className="relative w-full min-h-[560px] h-[580px] lg:h-[650px] overflow-hidden bg-black">
          {/* Background video bg_intro with 100% opacity and zero volume */}
          <video
            ref={videoRef}
            autoPlay
            loop
            muted={isMuted}
            playsInline
            className="absolute inset-0 w-full h-full object-cover opacity-100 scale-105 transition-transform duration-1000"
            poster="/screen.png"
          >
            {/* Primary custom video bg_intro */}
            <source src="/bg_intro.mp4" type="video/mp4" />
            <source src="bg_intro.mp4" type="video/mp4" />
            <source src="/bg_intro.webm" type="video/webm" />
            <source src="/bg_intro" type="video/mp4" />
            {/* Fallback maritime cargo logistics video */}
            <source 
              src="https://assets.mixkit.co/videos/preview/mixkit-cargo-ship-sailing-in-the-sea-41584-large.mp4" 
              type="video/mp4" 
            />
          </video>

          {/* Deep Forest Green Gradient Overlay for clear text contrast over 100% video */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#003525]/80 via-[#003525]/50 to-transparent pointer-events-none"></div>
          <div className="absolute inset-0 bg-gradient-to-t from-[#081d2c]/90 via-transparent to-black/30 pointer-events-none"></div>

          {/* Hero Content Overlay */}
          <div className="relative z-10 max-w-7xl mx-auto h-full px-4 sm:px-6 lg:px-8 flex flex-col justify-center">
            <div className="max-w-3xl">
              
              {/* Badge */}
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/40 border border-[#dbaa53]/60 text-[#dbaa53] text-[11px] font-semibold tracking-wider uppercase mb-6 backdrop-blur-sm">
                <span className="w-2 h-2 rounded-full bg-[#dbaa53] animate-pulse"></span>
                <span>INDIAN ORIGIN • GLOBAL MARKETS • QUALITY-FOCUSED EXPORTS</span>
              </div>

              {/* Headline (Playfair Display) */}
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-serif font-bold text-white tracking-tight leading-[1.15] mb-6">
                Bringing India's Finest <br />
                <span className="text-[#dbaa53] italic font-normal">Spices to the World</span>
              </h1>

              {/* Subheading */}
              <p className="text-gray-200 text-base sm:text-lg leading-relaxed mb-8 max-w-2xl font-light">
                Connecting the sovereign agricultural wealth of India with global institutional markets through structured origin-sourcing, rigorous multi-tier laboratory assays, and transparent international trade partnerships.
              </p>

              {/* Buttons */}
              <div className="flex flex-wrap items-center gap-4">
                <button
                  onClick={() => onNavigate('Products')}
                  className="px-7 py-3.5 bg-[#dbaa53] hover:bg-[#c99a45] text-[#00281c] font-semibold text-sm rounded-md transition-all duration-200 flex items-center gap-2 shadow-xl hover:shadow-2xl"
                >
                  Explore Our Products <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  onClick={() => onNavigate('Contact Us')}
                  className="px-7 py-3.5 bg-[#174d3a]/80 hover:bg-[#174d3a] border border-[#206a4f] text-white font-semibold text-sm rounded-md backdrop-blur-md transition-all duration-200"
                >
                  Contact Export Desk
                </button>
              </div>

            </div>
          </div>

          {/* Bottom Floating Video Control & Maritime Notice */}
          <div className="absolute bottom-6 right-6 z-20 flex items-center gap-3">
            <div className="hidden sm:inline-flex items-center gap-2 bg-black/60 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-white/10 text-[11px] text-gray-200">
              <span className="w-2 h-2 rounded-full bg-emerald-400"></span>
              <span>Cinematic Transit: High-Seas Maritime Transit • FCL Bulk Ready</span>
            </div>
            <button
              onClick={() => setIsMuted(!isMuted)}
              className="p-2.5 bg-black/60 hover:bg-black/80 rounded-full text-white backdrop-blur-md border border-white/20 transition-colors"
              title={isMuted ? "Unmute" : "Mute"}
            >
              {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
            </button>
          </div>

        </div>

      </section>


      {/* 2. INSTITUTIONAL TRADE GOVERNANCE & 3 CORE PILLARS */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-16">
          <div className="lg:col-span-6">
            <span className="text-xs uppercase font-bold tracking-widest text-[#206a4f] block mb-2">
              INSTITUTIONAL TRADE GOVERNANCE
            </span>
            <h2 className="text-3xl sm:text-4xl font-serif font-bold text-[#081d2c] leading-tight">
              Connecting Indian Agriculture with Global Markets
            </h2>
          </div>
          <div className="lg:col-span-6">
            <p className="text-[#404944] text-sm sm:text-base leading-relaxed">
              INVICTUS-CORE establishes direct, audited supply corridors between India's sovereign farming cooperatives and multinational food manufacturers, spice grinding conglomerates, and global trading houses.
            </p>
          </div>
        </div>

        {/* 3 Governance Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          {/* Card 1 */}
          <div className="bg-white p-8 rounded-lg border border-[#c8dcf0] shadow-sm hover:shadow-md transition-shadow">
            <div className="w-12 h-12 rounded-lg bg-[#e1f0ff] flex items-center justify-center text-[#174d3a] mb-6">
              <Scale className="w-6 h-6" />
            </div>
            <h3 className="font-serif font-bold text-xl text-[#081d2c] mb-3">
              Trusted Direct Sourcing
            </h3>
            <p className="text-sm text-[#404944] leading-relaxed mb-6">
              Direct institutional partnerships with certified agricultural cooperatives across Kerala's Western Ghats, Andhra Pradesh chili tracts, and Karnataka spice estates eliminate redundant intermediaries and preserve farm-to-dock provenance.
            </p>
            <button 
              onClick={() => onNavigate('How We Work')}
              className="text-xs font-bold text-[#206a4f] hover:text-[#003525] inline-flex items-center gap-1 group"
            >
              Direct Origin Cooperatives <span className="group-hover:translate-x-1 transition-transform">↗</span>
            </button>
          </div>

          {/* Card 2 */}
          <div className="bg-white p-8 rounded-lg border border-[#c8dcf0] shadow-sm hover:shadow-md transition-shadow">
            <div className="w-12 h-12 rounded-lg bg-[#e1f0ff] flex items-center justify-center text-[#174d3a] mb-6">
              <Microscope className="w-6 h-6" />
            </div>
            <h3 className="font-serif font-bold text-xl text-[#081d2c] mb-3">
              Quality-Focused Exports
            </h3>
            <p className="text-sm text-[#404944] leading-relaxed mb-6">
              Multi-stage mechanical cleaning, gravity grading, micro-biological steam sterilization, and full-spectrum LC/GC-MS testing ensure strict compliance with EU, US-FDA, and GCC pesticide and chemical limits.
            </p>
            <button 
              onClick={() => onNavigate('How We Work')}
              className="text-xs font-bold text-[#206a4f] hover:text-[#003525] inline-flex items-center gap-1 group"
            >
              ISO 22000 & Spices Board Assured <span className="group-hover:translate-x-1 transition-transform">↗</span>
            </button>
          </div>

          {/* Card 3 */}
          <div className="bg-white p-8 rounded-lg border border-[#c8dcf0] shadow-sm hover:shadow-md transition-shadow">
            <div className="w-12 h-12 rounded-lg bg-[#e1f0ff] flex items-center justify-center text-[#174d3a] mb-6">
              <Ship className="w-6 h-6" />
            </div>
            <h3 className="font-serif font-bold text-xl text-[#081d2c] mb-3">
              Global Trade Connectivity
            </h3>
            <p className="text-sm text-[#404944] leading-relaxed mb-6">
              Multi-modal maritime export operations leveraging primary deepwater terminals at Cochin (COK), JNPT Nhava Sheva, and Chennai Port with locked ocean carrier contracts, real-time container telematics, and structured Incoterms execution.
            </p>
            <button 
              onClick={() => onNavigate('How We Work')}
              className="text-xs font-bold text-[#206a4f] hover:text-[#003525] inline-flex items-center gap-1 group"
            >
              FCL & Break-Bulk Schedules <span className="group-hover:translate-x-1 transition-transform">↗</span>
            </button>
          </div>

        </div>

      </section>


      {/* 3. COMMODITY PORTFOLIO PREVIEW */}
      <section className="py-16 bg-[#e1f0ff]/50 border-y border-[#c8dcf0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
            <div>
              <span className="text-xs uppercase font-bold tracking-widest text-[#206a4f] block mb-1">
                COMMODITY PORTFOLIO
              </span>
              <h2 className="text-3xl sm:text-4xl font-serif font-bold text-[#081d2c]">
                Our Export Commodities
              </h2>
              <p className="text-[#404944] text-sm mt-2">
                Sovereign-grade agricultural staples curated for international food processors, extraction houses, and industrial spice millers.
              </p>
            </div>
            <div className="flex flex-col items-start md:items-end text-xs text-[#404944] font-medium">
              <span>CONTAINER PACKAGING: 25kg PP / Multi-wall Paper</span>
              <span className="text-[#206a4f] font-semibold">20ft / 40ft FCL Standard</span>
            </div>
          </div>

          {/* Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredSpices.map((spice) => (
              <div 
                key={spice.id}
                className="bg-white rounded-lg border border-[#c8dcf0] overflow-hidden flex flex-col hover:border-[#174d3a] transition-all group shadow-sm hover:shadow-lg"
              >
                {/* Image & Tags */}
                <div className="relative h-56 overflow-hidden bg-gray-100">
                  <img 
                    src={spice.image} 
                    alt={spice.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    onError={(e) => {
                      const target = e.currentTarget;
                      if (!target.dataset.triedNumber) {
                        target.dataset.triedNumber = "true";
                        target.src = `/spices/${spice.id}.jpg`;
                      } else if (!target.dataset.triedPng) {
                        target.dataset.triedPng = "true";
                        target.src = `/spices/${spice.id}.png`;
                      } else if (!target.dataset.triedNamePng) {
                        target.dataset.triedNamePng = "true";
                        target.src = spice.image.replace('.jpg', '.png');
                      } else if (!target.dataset.triedFallback && spice.fallbackImage) {
                        target.dataset.triedFallback = "true";
                        target.src = spice.fallbackImage;
                      }
                    }}
                  />
                  <div className="absolute top-3 left-3 bg-[#081d2c]/90 text-white text-[10px] font-mono px-2.5 py-1 rounded">
                    HS {spice.hsCode.split(' ')[0]}
                  </div>
                  <div className="absolute top-3 right-3 bg-[#dbaa53] text-[#00281c] text-[10px] font-bold px-2.5 py-1 rounded uppercase">
                    Origin: India
                  </div>
                </div>

                {/* Content */}
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <span className="text-[11px] font-semibold text-[#64748b] tracking-wider uppercase block mb-1">
                      {spice.botanicalOrGrade}
                    </span>
                    <h3 className="font-serif font-bold text-xl text-[#081d2c] mb-3 group-hover:text-[#174d3a] transition-colors">
                      {spice.name}
                    </h3>
                    <p className="text-xs text-[#404944] line-clamp-2 leading-relaxed mb-4">
                      {spice.description}
                    </p>

                    {/* Quick Specs Badges */}
                    <div className="flex flex-wrap gap-2 mb-6">
                      {spice.keySpecs.map((spec, i) => (
                        <div key={i} className="text-[11px] bg-[#f6f9ff] border border-[#c8dcf0] px-2.5 py-1 rounded text-[#081d2c]">
                          <span className="text-gray-500">{spec.label}: </span>
                          <span className="font-semibold">{spec.value}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="pt-4 border-t border-gray-100 flex items-center justify-between text-xs">
                    <button
                      onClick={() => {
                        onSelectSpice(spice);
                        onNavigate('Products');
                      }}
                      className="font-bold text-[#174d3a] hover:text-[#206a4f] flex items-center gap-1"
                    >
                      View Product Dossier →
                    </button>
                    <span className="text-gray-400 font-mono text-[11px]">
                      MOQ: {spice.moq}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* View All Button */}
          <div className="text-center mt-12">
            <button
              onClick={() => onNavigate('Products')}
              className="inline-flex items-center gap-2 px-8 py-3.5 bg-[#003525] hover:bg-[#174d3a] text-white font-semibold text-sm rounded-md shadow-md transition-all"
            >
              Browse All {SPICES_DATA.length} Spices in Product Dossier <ArrowRight className="w-4 h-4 text-[#dbaa53]" />
            </button>
          </div>

        </div>
      </section>


      {/* 4. WHY INSTITUTIONAL BUYERS PARTNER WITH INVICTUS-CORE */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs uppercase font-bold tracking-widest text-[#206a4f] block mb-2">
            INSTITUTIONAL RELIABILITY
          </span>
          <h2 className="text-3xl sm:text-4xl font-serif font-bold text-[#081d2c] mb-4">
            Why Institutional Buyers Partner with INVICTUS-CORE
          </h2>
          <p className="text-sm sm:text-base text-[#404944] leading-relaxed">
            International spice procurement demands absolute certainty in chemical limits, container stuffing integrity, and compliance documentation. We engineer that certainty into every corridor.
          </p>
        </div>

        {/* 4 Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          
          <div className="bg-white p-6 rounded-lg border border-[#c8dcf0] relative shadow-sm">
            <div className="text-xs font-mono text-[#dbaa53] uppercase font-bold mb-4">PILLAR 01</div>
            <h3 className="font-serif font-bold text-lg text-[#081d2c] mb-3">
              Indian Origin Mastery
            </h3>
            <p className="text-xs text-[#404944] leading-relaxed">
              Direct ground procurement nodes located inside key cultivation geography — Wayanad, Guntur, Nizamabad, and Hassan — assuring unblended access to prime seasonal harvests.
            </p>
          </div>

          <div className="bg-white p-6 rounded-lg border border-[#c8dcf0] relative shadow-sm">
            <div className="text-xs font-mono text-[#dbaa53] uppercase font-bold mb-4">PILLAR 02</div>
            <h3 className="font-serif font-bold text-lg text-[#081d2c] mb-3">
              Structured Quality Verification
            </h3>
            <p className="text-xs text-[#404944] leading-relaxed">
              Independent pre-shipment inspection (Eurofins, SGS, Geo-Chem). Moisture control, microbiological screening, and zero-pesticide verification prior to container seal issuance.
            </p>
          </div>

          <div className="bg-white p-6 rounded-lg border border-[#c8dcf0] relative shadow-sm">
            <div className="text-xs font-mono text-[#dbaa53] uppercase font-bold mb-4">PILLAR 03</div>
            <h3 className="font-serif font-bold text-lg text-[#081d2c] mb-3">
              Export Documentation Discipline
            </h3>
            <p className="text-xs text-[#404944] leading-relaxed">
              Flawless execution of non-negotiable maritime paperwork: Phytosanitary Certificates, Certificate of Origin, Fumigation (Methyl Bromide), and strict filing.
            </p>
          </div>

          <div className="bg-white p-6 rounded-lg border border-[#c8dcf0] relative shadow-sm">
            <div className="text-xs font-mono text-[#dbaa53] uppercase font-bold mb-4">PILLAR 04</div>
            <h3 className="font-serif font-bold text-lg text-[#081d2c] mb-3">
              Buyer Centric Contracting
            </h3>
            <p className="text-xs text-[#404944] leading-relaxed">
              Transparent institutional trade structures supporting FOB, CIF, and CFR terms with multi-currency documentary Letters of Credit (LC) at sight and escrow compatibility.
            </p>
          </div>

        </div>
      </section>


      {/* 5. MARITIME CORRIDORS & TRANSIT SCHEDULES (Dark Forest Section) */}
      <section className="bg-[#003525] text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            
            <div className="lg:col-span-5">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-[#174d3a] border border-[#206a4f] text-xs font-semibold text-[#dbaa53] uppercase mb-4">
                <Ship className="w-3.5 h-3.5" /> MARITIME CORRIDORS
              </div>
              <h2 className="text-3xl sm:text-4xl font-serif font-bold mb-4 leading-tight">
                India to Global Ports Transit Architecture
              </h2>
              <p className="text-gray-300 text-sm leading-relaxed mb-6 font-light">
                Operating from premier deep-water container transshipment ports in South and West India. Real-time slot allocation with tier-one shipping lines ensures predictable transit schedules.
              </p>

              <div className="space-y-3 text-xs">
                <div className="flex items-start gap-2">
                  <span className="w-2 h-2 rounded-full bg-[#dbaa53] mt-1 shrink-0"></span>
                  <p><strong className="text-white">Origin Ports:</strong> Cochin (COK) • JNPT Mumbai (BOM) • Chennai Port (MAA)</p>
                </div>
                <div className="flex items-start gap-2">
                  <span className="w-2 h-2 rounded-full bg-[#dbaa53] mt-1 shrink-0"></span>
                  <p><strong className="text-white">Stuffing Modes:</strong> 20ft Dry Box • 40ft High Cube • Active Ventilation • Reefer Preservation</p>
                </div>
              </div>
            </div>

            {/* Schedule Table Card */}
            <div className="lg:col-span-7">
              <div className="bg-white text-[#081d2c] rounded-xl p-6 sm:p-8 shadow-2xl">
                <div className="flex justify-between items-center pb-4 mb-4 border-b border-[#c8dcf0]">
                  <span className="font-serif font-bold text-base text-[#003525]">Standard Export Corridors</span>
                  <span className="text-[11px] font-mono text-[#206a4f] uppercase font-semibold">Active Schedules</span>
                </div>

                <div className="space-y-4">
                  <div className="p-3 rounded-lg bg-[#f6f9ff] border border-[#c8dcf0] flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <div>
                      <p className="font-semibold text-xs text-[#081d2c]">Cochin / JNPT → Rotterdam & Antwerp</p>
                      <p className="text-[11px] text-gray-500">North European Grinding Mills</p>
                    </div>
                    <div className="text-right">
                      <span className="text-xs font-bold text-[#003525]">22 - 26 Days</span>
                      <p className="text-[10px] text-[#206a4f] font-medium">Weekly Direct</p>
                    </div>
                  </div>

                  <div className="p-3 rounded-lg bg-[#f6f9ff] border border-[#c8dcf0] flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <div>
                      <p className="font-semibold text-xs text-[#081d2c]">JNPT / Cochin → Jebel Ali, UAE</p>
                      <p className="text-[11px] text-gray-500">GCC & Middle East Re-export Hub</p>
                    </div>
                    <div className="text-right">
                      <span className="text-xs font-bold text-[#003525]">4 - 6 Days</span>
                      <p className="text-[10px] text-[#206a4f] font-medium">3x Weekly</p>
                    </div>
                  </div>

                  <div className="p-3 rounded-lg bg-[#f6f9ff] border border-[#c8dcf0] flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <div>
                      <p className="font-semibold text-xs text-[#081d2c]">Chennai / Cochin → Port of Singapore</p>
                      <p className="text-[11px] text-gray-500">Southeast Asia Transshipment</p>
                    </div>
                    <div className="text-right">
                      <span className="text-xs font-bold text-[#003525]">7 - 9 Days</span>
                      <p className="text-[10px] text-[#206a4f] font-medium">Direct Express</p>
                    </div>
                  </div>

                  <div className="p-3 rounded-lg bg-[#f6f9ff] border border-[#c8dcf0] flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <div>
                      <p className="font-semibold text-xs text-[#081d2c]">JNPT → New York / Savannah / Houston</p>
                      <p className="text-[11px] text-gray-500">North America US East Coast</p>
                    </div>
                    <div className="text-right">
                      <span className="text-xs font-bold text-[#003525]">28 - 32 Days</span>
                      <p className="text-[10px] text-[#206a4f] font-medium">Bi-Weekly FCL</p>
                    </div>
                  </div>
                </div>

                <div className="mt-4 pt-4 border-t border-gray-100 flex justify-between text-[11px] text-gray-500">
                  <span>Container: Kraft-Desiccant Liners Installed</span>
                  <span className="text-[#206a4f] font-semibold">100% Moisture Guarantee</span>
                </div>
              </div>
            </div>

          </div>

        </div>
      </section>


      {/* 6. LABORATORY & PHYTOSANITARY STANDARDS */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs uppercase font-bold tracking-widest text-[#206a4f] block mb-2">
            LABORATORY & PHYTOSANITARY DISCIPLINE
          </span>
          <h2 className="text-3xl sm:text-4xl font-serif font-bold text-[#081d2c] mb-4">
            Quality Is at the Core of Every Shipment
          </h2>
          <p className="text-sm sm:text-base text-[#404944] leading-relaxed">
            Every container dispatched through our network undergoes rigorous multi-stage laboratory assays to satisfy sovereign import requirements and buyer contracts.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          
          <div className="bg-white p-6 rounded-lg border border-[#c8dcf0]">
            <div className="w-10 h-10 rounded-md bg-[#e1f0ff] flex items-center justify-center text-[#174d3a] mb-4">
              <Microscope className="w-5 h-5" />
            </div>
            <h4 className="font-bold text-sm text-[#081d2c] mb-2">Laboratory Certificate Verification</h4>
            <p className="text-xs text-[#404944] leading-relaxed mb-4">
              Assays for moisture content, total ash, volatile oil, piperine, curcumin, pesticide residue screening (over 450 compounds), and aflatoxin limits.
            </p>
            <span className="text-[11px] font-mono text-[#206a4f] font-semibold block">NABL Accredited Labs</span>
          </div>

          <div className="bg-white p-6 rounded-lg border border-[#c8dcf0]">
            <div className="w-10 h-10 rounded-md bg-[#e1f0ff] flex items-center justify-center text-[#174d3a] mb-4">
              <FileCheck2 className="w-5 h-5" />
            </div>
            <h4 className="font-bold text-sm text-[#081d2c] mb-2">Pre-Shipment Lot Sampling</h4>
            <p className="text-xs text-[#404944] leading-relaxed mb-4">
              Random square-root sampling protocol of stacked bags. Gravity separation, spiral separator grading, and multi-stage sieve earth magnet screening.
            </p>
            <span className="text-[11px] font-mono text-[#206a4f] font-semibold block">SGS / Eurofins Option</span>
          </div>

          <div className="bg-white p-6 rounded-lg border border-[#c8dcf0]">
            <div className="w-10 h-10 rounded-md bg-[#e1f0ff] flex items-center justify-center text-[#174d3a] mb-4">
              <Layers className="w-5 h-5" />
            </div>
            <h4 className="font-bold text-sm text-[#081d2c] mb-2">Product Spec Alignment</h4>
            <p className="text-xs text-[#404944] leading-relaxed mb-4">
              Pre-alignment with international standards including ASTA, ESA (European Spice Association), Codex Alimentarius, and US FDA Bacteriological Analytical Manual.
            </p>
            <span className="text-[11px] font-mono text-[#206a4f] font-semibold block">ESA / ASTA Compliant</span>
          </div>

          <div className="bg-white p-6 rounded-lg border border-[#c8dcf0]">
            <div className="w-10 h-10 rounded-md bg-[#e1f0ff] flex items-center justify-center text-[#174d3a] mb-4">
              <FileText className="w-5 h-5" />
            </div>
            <h4 className="font-bold text-sm text-[#081d2c] mb-2">Traceability & Records</h4>
            <p className="text-xs text-[#404944] leading-relaxed mb-4">
              Batch identification tracking back to regional drying yards and harvest weeks; integrated with telematics records and digital phytosanitary documents.
            </p>
            <span className="text-[11px] font-mono text-[#206a4f] font-semibold block">Lot-Level Provenance</span>
          </div>

        </div>

        {/* Regulatory Certification Pills */}
        <div className="bg-white p-6 rounded-xl border border-[#c8dcf0] flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <BadgeCheck className="w-5 h-5 text-[#206a4f]" />
            <span className="text-xs font-bold text-[#081d2c]">
              Certified Regulatory Export Standards: Approved exporter under Spices Board of India, Ministry of Commerce & Industry
            </span>
          </div>
          <div className="flex flex-wrap gap-2 text-[11px]">
            {['FSSAI Certified', 'Spices Board Registered', 'ISO 22000 Processes', 'HACCP Assured', 'Phytosanitary Certified'].map((cert) => (
              <span key={cert} className="px-3 py-1 bg-[#f6f9ff] border border-[#c8dcf0] rounded-full text-[#174d3a] font-medium">
                {cert}
              </span>
            ))}
          </div>
        </div>

      </section>

    </div>
  );
};
