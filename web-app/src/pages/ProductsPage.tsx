import React, { useState, useRef, useEffect } from 'react';
import { 
  Search, 
  Filter, 
  ArrowRight, 
  Play, 
  Pause, 
  Volume2, 
  VolumeX, 
  ShieldAlert, 
  CheckCircle, 
  FileCheck, 
  Info, 
  Tag, 
  Box, 
  Globe2,
  Calendar,
  Download,
  Send,
  MessageCircle
} from 'lucide-react';
import { SPICES_DATA, SpiceProduct } from '../data';

interface ProductsPageProps {
  selectedSpice: SpiceProduct | null;
  onSelectSpice: (spice: SpiceProduct) => void;
  onNavigateToContact: () => void;
}

export const ProductsPage: React.FC<ProductsPageProps> = ({ 
  selectedSpice, 
  onSelectSpice,
  onNavigateToContact
}) => {
  const [activeSpice, setActiveSpice] = useState<SpiceProduct>(selectedSpice || SPICES_DATA[0]);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [isMuted, setIsMuted] = useState(true);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.volume = 0;
      videoRef.current.muted = true;
    }
  }, [activeSpice.id]);

  const detailsRef = useRef<HTMLDivElement>(null);

  // Sync if parent passes a different selected spice
  useEffect(() => {
    if (selectedSpice) {
      setActiveSpice(selectedSpice);
    }
  }, [selectedSpice]);

  // Handle clicking a spice card in order
  const handleSelectSpice = (spice: SpiceProduct) => {
    setActiveSpice(spice);
    onSelectSpice(spice);
    // Smooth scroll down to the side-by-side details
    if (detailsRef.current) {
      detailsRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Filter spices based on query
  const filteredSpices = SPICES_DATA.filter(spice => {
    const matchesSearch = spice.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          spice.hsCode.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          spice.origin.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesSearch;
  });

  return (
    <div className="min-h-screen bg-[#f6f9ff] pb-24">
      
      {/* 1. DYNAMIC SPICE HERO WITH VIDEO */}
      <section className="relative w-full bg-[#081d2c] text-white overflow-hidden">
        
        {/* Dynamic Video Showcase for the currently selected spice */}
        <div className="relative w-full h-[480px] lg:h-[560px] overflow-hidden bg-black">
          <video
            ref={videoRef}
            key={activeSpice.id}
            autoPlay
            loop
            muted={isMuted}
            playsInline
            className="absolute inset-0 w-full h-full object-cover opacity-100"
          >
            {/* Custom background video bg_intro with 100% opacity and zero volume */}
            <source src="/bg_intro.mp4" type="video/mp4" />
            <source src="bg_intro.mp4" type="video/mp4" />
            <source src="/bg_intro.webm" type="video/webm" />
            <source src="/bg_intro" type="video/mp4" />
            {/* Real high quality logistics/crop footage fallback */}
            <source 
              src="https://assets.mixkit.co/videos/preview/mixkit-hands-holding-and-showing-fresh-spices-42795-large.mp4" 
              type="video/mp4" 
            />
          </video>

          <div className="absolute inset-0 bg-gradient-to-r from-[#003525]/80 via-[#003525]/50 to-transparent pointer-events-none"></div>
          <div className="absolute inset-0 bg-gradient-to-t from-[#081d2c]/90 via-transparent to-black/30 pointer-events-none"></div>

          {/* Hero details for currently active spice */}
          <div className="relative z-10 max-w-7xl mx-auto h-full px-4 sm:px-6 lg:px-8 flex flex-col justify-center">
            <div className="max-w-2xl">
              
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-[#dbaa53] text-[#00281c] text-xs font-bold uppercase tracking-wider mb-4 shadow">
                <span>Commodity #{activeSpice.id} of {SPICES_DATA.length}</span> • <span>HS Code: {activeSpice.hsCode}</span>
              </div>

              <h1 className="text-3xl sm:text-5xl font-serif font-bold text-white mb-3">
                {activeSpice.name}
              </h1>

              <p className="text-emerald-200 text-xs sm:text-sm font-mono tracking-wider uppercase mb-4">
                {activeSpice.botanicalOrGrade}
              </p>

              <p className="text-gray-200 text-sm sm:text-base leading-relaxed mb-6 font-light">
                {activeSpice.description}
              </p>

              <div className="flex flex-wrap items-center gap-3">
                <button
                  onClick={() => {
                    if (detailsRef.current) {
                      detailsRef.current.scrollIntoView({ behavior: 'smooth' });
                    }
                  }}
                  className="px-6 py-3 bg-[#dbaa53] hover:bg-[#c99a45] text-[#00281c] font-semibold text-xs uppercase tracking-wider rounded-md transition-all shadow-lg flex items-center gap-2"
                >
                  View Full Specifications & Lab Compliance ↓
                </button>
                <button
                  onClick={onNavigateToContact}
                  className="px-6 py-3 bg-[#174d3a]/80 hover:bg-[#174d3a] border border-[#206a4f] text-white font-semibold text-xs uppercase tracking-wider rounded-md backdrop-blur-md transition-all"
                >
                  Request Bulk Quote (MOQ: {activeSpice.moq})
                </button>
              </div>

            </div>
          </div>

          {/* Video state tag & audio toggle */}
          <div className="absolute bottom-6 right-6 z-20 flex items-center gap-3">
            <span className="hidden sm:inline-flex items-center gap-2 bg-black/60 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-white/10 text-[11px] text-gray-200">
              <span className="w-2 h-2 rounded-full bg-emerald-400"></span>
              <span>Footage: {activeSpice.videoPlaceholder}</span>
            </span>
            <button
              onClick={() => setIsMuted(!isMuted)}
              className="p-2.5 bg-black/60 hover:bg-black/80 rounded-full text-white backdrop-blur-md border border-white/20 transition-colors"
            >
              {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
            </button>
          </div>

        </div>
      </section>


      {/* 2. SPICE SELECTION CAROUSEL / STRIP (In order in line) */}
      <section className="bg-white border-b border-[#c8dcf0] py-6 shadow-sm sticky top-20 z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-4">
            <div>
              <h2 className="text-lg font-serif font-bold text-[#081d2c] flex items-center gap-2">
                <span>Export Spice Commodities</span>
                <span className="text-xs font-sans font-normal text-gray-500 bg-[#e1f0ff] px-2 py-0.5 rounded-full">
                  All {SPICES_DATA.length} export varieties from official catalog
                </span>
              </h2>
              <p className="text-xs text-[#404944]">
                Click on any spice below to switch the hero video and inspect full laboratory compliance details.
              </p>
            </div>

            {/* Quick Search */}
            <div className="relative w-full md:w-72">
              <Search className="w-4 h-4 absolute left-3 top-2.5 text-gray-400" />
              <input 
                type="text"
                placeholder="Search spice name, HS code, origin..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-4 py-2 bg-[#f6f9ff] border border-[#c8dcf0] rounded-md text-xs text-[#081d2c] focus:outline-none focus:border-[#174d3a]"
              />
            </div>
          </div>

          {/* Horizontal Ordered Strip of Spices */}
          <div className="flex items-center gap-3 overflow-x-auto pb-2 scrollbar-thin scrollbar-thumb-[#174d3a] scrollbar-track-gray-100">
            {filteredSpices.map((spice) => {
              const isSelected = activeSpice.id === spice.id;
              return (
                <button
                  key={spice.id}
                  onClick={() => handleSelectSpice(spice)}
                  className={`flex-shrink-0 flex items-center gap-3 px-3 py-2 rounded-lg border text-left transition-all ${
                    isSelected 
                      ? 'bg-[#174d3a] text-white border-[#174d3a] shadow-md scale-102' 
                      : 'bg-[#f6f9ff] text-[#081d2c] border-[#c8dcf0] hover:bg-white hover:border-[#174d3a]'
                  }`}
                >
                  <img 
                    src={spice.image} 
                    alt={spice.name}
                    className="w-10 h-10 rounded-md object-cover border border-black/10"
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
                  <div>
                    <div className="flex items-center gap-1.5">
                      <span className={`text-[10px] font-mono px-1 rounded ${isSelected ? 'bg-emerald-900 text-emerald-200' : 'bg-gray-200 text-gray-700'}`}>
                        #{spice.id}
                      </span>
                      <h4 className="text-xs font-bold truncate max-w-[120px]">{spice.name}</h4>
                    </div>
                    <span className={`text-[10px] ${isSelected ? 'text-gray-300' : 'text-gray-500'}`}>
                      MOQ: {spice.moq.split('|')[0]}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>

        </div>
      </section>


      {/* 3. DEDICATED SIDE-BY-SIDE INSPECTION SECTION (Left Image, Right Details) */}
      <section ref={detailsRef} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12">
        
        {/* Section Header */}
        <div className="mb-8 border-b border-[#c8dcf0] pb-4 flex flex-col sm:flex-row sm:items-end justify-between gap-2">
          <div>
            <span className="text-xs uppercase font-bold tracking-widest text-[#206a4f] block mb-1">
              COMMODITY TECHNICAL DOSSIER
            </span>
            <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#081d2c]">
              {activeSpice.name} — Full Export Specifications
            </h2>
          </div>
          <div className="text-xs font-mono text-gray-500">
            Catalog Reference ID: <span className="font-bold text-[#174d3a]">IC-SPICE-{String(activeSpice.id).padStart(3, '0')}</span>
          </div>
        </div>

        {/* The Side-by-Side Layout Requested: Left side Image, Right side Details */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* LEFT SIDE: Attractive High-Res Image, Gallery & Packaging Badge */}
          <div className="lg:col-span-5 space-y-6">
            
            <div className="bg-white p-4 rounded-xl border border-[#c8dcf0] shadow-md relative overflow-hidden group">
              <div className="relative h-[380px] sm:h-[440px] rounded-lg overflow-hidden bg-[#f5f0e8]">
                <img 
                  key={activeSpice.id}
                  src={activeSpice.image} 
                  alt={activeSpice.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  onError={(e) => {
                    const target = e.currentTarget;
                    if (!target.dataset.triedNumberPng) {
                      target.dataset.triedNumberPng = "true";
                      target.src = `/spices/${activeSpice.id}.png`;
                    } else if (!target.dataset.triedJpg) {
                      target.dataset.triedJpg = "true";
                      target.src = `/spices/${activeSpice.id}.jpg`;
                    } else if (!target.dataset.triedFallback && activeSpice.fallbackImage) {
                      target.dataset.triedFallback = "true";
                      target.src = activeSpice.fallbackImage;
                    }
                  }}
                />
                
                {/* Floating Badge */}
                <div className="absolute top-4 left-4 bg-[#081d2c]/90 backdrop-blur-md text-white text-xs font-mono px-3 py-1.5 rounded-md border border-white/20">
                  HS: {activeSpice.hsCode}
                </div>

                <div className="absolute top-4 right-4 bg-[#dbaa53] text-[#00281c] text-xs font-bold uppercase px-3 py-1.5 rounded-md shadow">
                  Certified Export Lot
                </div>

                {/* Bottom Image Caption */}
                <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent p-4 text-white">
                  <p className="text-xs font-semibold uppercase tracking-wider text-emerald-300">
                    {activeSpice.origin}
                  </p>
                  <p className="text-sm font-serif">{activeSpice.name} (Direct Farm-Gate Procurement)</p>
                </div>
              </div>
            </div>

            {/* Quick Container Packaging Card */}
            <div className="bg-white p-5 rounded-lg border border-[#c8dcf0] text-xs text-[#404944] space-y-2.5">
              <div className="flex justify-between items-center pb-2 border-b border-gray-100">
                <span className="font-semibold text-[#081d2c]">Container Loading:</span>
                <span className="font-mono text-[#174d3a] font-bold">20ft / 40ft High-Cube FCL</span>
              </div>
              <div className="flex justify-between items-center pb-2 border-b border-gray-100">
                <span className="font-semibold text-[#081d2c]">Packaging Standard:</span>
                <span>25kg / 50kg Multi-Wall Paper or PP Bags</span>
              </div>
              <div className="flex justify-between items-center pb-2 border-b border-gray-100">
                <span className="font-semibold text-[#081d2c]">Container Desiccant:</span>
                <span className="text-emerald-700 font-medium">Installed (Active Moisture Absorption)</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="font-semibold text-[#081d2c]">Port Dispatch:</span>
                <span>Cochin (COK) / JNPT Nhava Sheva (BOM)</span>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="flex gap-3">
              <button
                onClick={onNavigateToContact}
                className="flex-1 py-3 bg-[#174d3a] hover:bg-[#206a4f] text-white font-semibold text-xs rounded-md flex items-center justify-center gap-2 shadow"
              >
                <Send className="w-3.5 h-3.5 text-[#dbaa53]" /> Request Container RFQ
              </button>
              <a
                href={`https://wa.me/919008567827?text=Inquiring%20about%20${encodeURIComponent(activeSpice.name)}%20(HS%20Code:%20${encodeURIComponent(activeSpice.hsCode)})`}
                target="_blank"
                rel="noopener noreferrer"
                className="py-3 px-4 bg-[#25D366] hover:bg-[#20ba5a] text-white font-semibold text-xs rounded-md flex items-center justify-center gap-1.5 shadow"
              >
                <MessageCircle className="w-4 h-4 fill-white" /> WhatsApp
              </a>
            </div>

          </div>


          {/* RIGHT SIDE: Complete Details as per the PDF */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* 1. Basic Commodity Card */}
            <div className="bg-white p-6 rounded-xl border border-[#c8dcf0] shadow-sm">
              <div className="flex justify-between items-start gap-4 mb-4">
                <div>
                  <span className="text-xs font-mono font-semibold text-[#206a4f] uppercase tracking-wider block">
                    {activeSpice.botanicalOrGrade}
                  </span>
                  <h3 className="text-2xl font-serif font-bold text-[#081d2c]">
                    {activeSpice.name}
                  </h3>
                </div>
                <div className="text-right">
                  <span className="text-xs text-gray-500 block">HS Tariff Code</span>
                  <span className="text-sm font-mono font-bold text-[#174d3a] bg-[#e1f0ff] px-2.5 py-1 rounded">
                    {activeSpice.hsCode}
                  </span>
                </div>
              </div>

              <div className="p-4 bg-[#f6f9ff] rounded-lg border border-[#c8dcf0] mb-6">
                <h4 className="text-xs font-bold text-[#081d2c] uppercase tracking-wider mb-1.5 flex items-center gap-1.5">
                  <Info className="w-3.5 h-3.5 text-[#206a4f]" /> Product Info & Commercial Application
                </h4>
                <p className="text-xs sm:text-sm text-[#404944] leading-relaxed">
                  {activeSpice.description}
                </p>
              </div>

              {/* Grid of Key Technical Specs */}
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mb-6">
                {activeSpice.keySpecs.map((spec, i) => (
                  <div key={i} className="p-3 bg-white border border-[#c8dcf0] rounded-lg">
                    <span className="text-[11px] text-gray-500 block">{spec.label}</span>
                    <span className="text-xs font-bold text-[#081d2c] mt-0.5 block">{spec.value}</span>
                  </div>
                ))}
              </div>

              {/* Origin, MOQ & Certifications */}
              <div className="space-y-3 text-xs border-t border-gray-100 pt-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between py-1 border-b border-gray-50">
                  <span className="font-semibold text-[#081d2c]">Cultivation Origin:</span>
                  <span className="text-[#404944] font-medium">{activeSpice.origin}</span>
                </div>
                <div className="flex flex-col sm:flex-row sm:items-center justify-between py-1 border-b border-gray-50">
                  <span className="font-semibold text-[#081d2c]">Minimum Order Quantity (MOQ):</span>
                  <span className="text-[#174d3a] font-bold font-mono">{activeSpice.moq}</span>
                </div>
                <div className="flex flex-col sm:flex-row sm:items-center justify-between py-1">
                  <span className="font-semibold text-[#081d2c]">Governing Certifications:</span>
                  <span className="text-[#404944]">{activeSpice.certifications}</span>
                </div>
              </div>

            </div>


            {/* 2. Compliance Section (Strictly from PDF) */}
            <div className="bg-white p-6 rounded-xl border border-[#c8dcf0] shadow-sm">
              <div className="flex items-center gap-2 mb-4 pb-3 border-b border-gray-100">
                <FileCheck className="w-5 h-5 text-[#206a4f]" />
                <h4 className="font-serif font-bold text-lg text-[#081d2c]">
                  International Import Compliance & Testing Standards
                </h4>
              </div>

              <div className="space-y-4">
                
                {/* European Union Compliance */}
                <div className="p-4 rounded-lg bg-[#f0fdf4] border border-emerald-200">
                  <div className="flex items-center gap-2 mb-1 text-emerald-900 font-bold text-xs uppercase tracking-wide">
                    <CheckCircle className="w-4 h-4 text-emerald-600" />
                    <span>European Union (EU) Requirements</span>
                  </div>
                  <p className="text-xs text-emerald-950 leading-relaxed font-sans pl-6">
                    {activeSpice.compliance.eu}
                  </p>
                </div>

                {/* Vietnam & Regional Market Rules */}
                {activeSpice.compliance.vietnam && (
                  <div className="p-4 rounded-lg bg-[#fffbeb] border border-amber-200">
                    <div className="flex items-center gap-2 mb-1 text-amber-900 font-bold text-xs uppercase tracking-wide">
                      <ShieldAlert className="w-4 h-4 text-amber-600" />
                      <span>Vietnam & ASEAN Destination Notice</span>
                    </div>
                    <p className="text-xs text-amber-950 leading-relaxed font-sans pl-6">
                      {activeSpice.compliance.vietnam}
                    </p>
                  </div>
                )}

              </div>

              {/* Audit Statement */}
              <div className="mt-5 p-3.5 bg-[#e1f0ff] rounded-lg text-[11px] text-[#081d2c] flex items-start gap-2.5">
                <CheckCircle className="w-4 h-4 text-[#174d3a] shrink-0 mt-0.5" />
                <span>
                  <strong>Independent Assay Guarantee:</strong> Every lot dispatched for {activeSpice.name} comes accompanied with a certified Certificate of Analysis (COA) issued by NABL/ISO accredited laboratories (e.g., Eurofins, SGS).
                </span>
              </div>

            </div>

          </div>

        </div>

      </section>

    </div>
  );
};
