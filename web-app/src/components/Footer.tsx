import React from 'react';
import { 
  Mail, 
  Phone, 
  MapPin, 
  CheckCircle2, 
  MessageCircle, 
  ShieldCheck, 
  ChevronRight,
  Globe
} from 'lucide-react';

interface FooterProps {
  onNavigate?: (page: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const phoneNumber = "9008567827";
  const whatsappUrl = `https://wa.me/91${phoneNumber}?text=Hello%20INVICTUS-CORE%20Trade%20Desk,%20I%20would%20like%20to%20inquire%20about%20spice%20export%20commodities.`;

  return (
    <footer className="bg-[#00281c] text-white border-t border-[#174d3a] pt-16 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top Banner / Call to Action Box */}
        <div className="bg-[#174d3a] rounded-xl p-8 mb-16 border border-[#206a4f] shadow-2xl relative overflow-hidden">
          <div className="absolute -right-16 -top-16 w-64 h-64 bg-[#206a4f] rounded-full opacity-20 blur-3xl pointer-events-none"></div>
          <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-8">
            <div className="max-w-2xl">
              <span className="text-xs font-semibold uppercase tracking-widest text-[#dbaa53] inline-block mb-2">
                COMMERCIAL TRADE DESK
              </span>
              <h3 className="text-2xl md:text-3xl font-serif font-bold text-white mb-3">
                Looking for a Reliable Indian Spice Export Partner?
              </h3>
              <p className="text-gray-200 text-sm leading-relaxed mb-4">
                Connect directly with our export team to discuss commodity availability, crop forecasts, full container load (FCL) freight schedules, and formal Requests for Quotation (RFQ).
              </p>
              <div className="flex flex-wrap gap-4 text-xs font-medium text-emerald-100">
                <span className="flex items-center gap-1.5 bg-[#003525] px-3 py-1 rounded-full border border-emerald-700/50">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#dbaa53]" /> 24h Formal Quotation Turnaround
                </span>
                <span className="flex items-center gap-1.5 bg-[#003525] px-3 py-1 rounded-full border border-emerald-700/50">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#dbaa53]" /> Sample Testing Kits Available
                </span>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 w-full lg:w-auto">
              <button 
                onClick={() => onNavigate && onNavigate('Contact Us')}
                className="px-6 py-3.5 bg-[#dbaa53] hover:bg-[#c99a45] text-[#00281c] font-semibold text-sm rounded-md transition-all duration-200 text-center shadow-lg hover:shadow-xl flex items-center justify-center gap-2"
              >
                <Mail className="w-4 h-4" /> Contact Our Export Desk
              </button>
              
              <a 
                href={whatsappUrl} 
                target="_blank" 
                rel="noopener noreferrer" 
                className="px-6 py-3.5 bg-[#25D366] hover:bg-[#20ba5a] text-white font-semibold text-sm rounded-md transition-all duration-200 flex items-center justify-center gap-2 shadow-lg"
              >
                <MessageCircle className="w-4 h-4 fill-white" /> WhatsApp Us
              </a>
            </div>
          </div>
        </div>

        {/* 4 Column Institutional Directory */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          
          {/* Col 1: Identity */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-full bg-[#003525] border border-[#dbaa53]/40 flex items-center justify-center overflow-hidden text-[#dbaa53] font-serif font-bold text-lg">
                <img 
                  src="/logo.jpeg" 
                  alt="INVICTUS-CORE Logo" 
                  className="w-full h-full object-contain p-0.5"
                  onError={(e) => {
                    const target = e.currentTarget;
                    if (!target.dataset.triedJpg) {
                      target.dataset.triedJpg = "true";
                      target.src = "/logo.jpg";
                    } else {
                      target.style.display = 'none';
                    }
                  }}
                />
                <span className="logo-fallback">IC</span>
              </div>
              <div>
                <h4 className="font-serif font-bold text-white tracking-wide text-lg">INVICTUS-GLOBAL</h4>
                <p className="text-[10px] text-gray-400 tracking-wider uppercase font-semibold">Indian Spices & Global Trade</p>
              </div>
            </div>
            <p className="text-gray-300 text-xs leading-relaxed mb-4">
              INVICTUS-GLOBAL is a sovereign-grade agricultural trade enterprise connecting sovereign Indian cooperatives with international food manufacturers, blenders, and global processing conglomerates.
            </p>
            <div className="inline-flex items-center gap-2 bg-[#003525] border border-emerald-800/80 px-3 py-1.5 rounded text-[11px] text-emerald-200">
              <ShieldCheck className="w-3.5 h-3.5 text-[#dbaa53]" /> Spices Board Reg: IND-EX-99201
            </div>
          </div>

          {/* Col 2: Navigation Links */}
          <div>
            <h5 className="font-serif font-bold text-white text-sm mb-4 pb-1 border-b border-emerald-900 inline-block">
              Quick Navigation
            </h5>
            <ul className="space-y-2.5 text-xs text-gray-300">
              {['Home', 'Products', 'How We Work', 'Our Team', 'Contact Us'].map((item) => (
                <li key={item}>
                  <button 
                    onClick={() => onNavigate && onNavigate(item)}
                    className="hover:text-[#dbaa53] transition-colors flex items-center gap-1.5"
                  >
                    <ChevronRight className="w-3 h-3 text-emerald-500" />
                    {item}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Key Commodity Lines */}
          <div>
            <h5 className="font-serif font-bold text-white text-sm mb-4 pb-1 border-b border-emerald-900 inline-block">
              Featured Export Spices
            </h5>
            <ul className="space-y-2.5 text-xs text-gray-300">
              <li className="flex justify-between items-center pr-4">
                <span>Alleppey Green Cardamom</span>
                <span className="text-[#dbaa53] text-[10px] font-mono">HS 090830</span>
              </li>
              <li className="flex justify-between items-center pr-4">
                <span>Tellicherry Black Pepper MG-1</span>
                <span className="text-[#dbaa53] text-[10px] font-mono">HS 090411</span>
              </li>
              <li className="flex justify-between items-center pr-4">
                <span>High-Curcumin Turmeric Finger</span>
                <span className="text-[#dbaa53] text-[10px] font-mono">HS 091030</span>
              </li>
              <li className="flex justify-between items-center pr-4">
                <span>Guntur Dried Red Chilli (Teja/S4)</span>
                <span className="text-[#dbaa53] text-[10px] font-mono">HS 090422</span>
              </li>
              <li className="flex justify-between items-center pr-4">
                <span>Sortex Cumin & Coriander Seeds</span>
                <span className="text-[#dbaa53] text-[10px] font-mono">HS 090931</span>
              </li>
              <li className="flex justify-between items-center pr-4">
                <span>Kashmir GI Pure Saffron (Kesar)</span>
                <span className="text-[#dbaa53] text-[10px] font-mono">HS 091020</span>
              </li>
            </ul>
          </div>

          {/* Col 4: Official Contact Details */}
          <div>
            <h5 className="font-serif font-bold text-white text-sm mb-4 pb-1 border-b border-emerald-900 inline-block">
              Official Trade Desk
            </h5>
            <div className="space-y-3 text-xs text-gray-300">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#dbaa53] shrink-0 mt-0.5" />
                <span>Bangalore, Karnataka, India (HQ & Global Trade Coordination)</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#dbaa53] shrink-0" />
                <a href={`tel:+91${phoneNumber}`} className="hover:text-white transition-colors">
                  +91 {phoneNumber}
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#dbaa53] shrink-0" />
                <a href="mailto:manohar.mn@invictus-global.in" className="hover:text-white transition-colors">
                  manohar.mn@invictus-global.in
                </a>
              </div>
              
              {/* WhatsApp & LinkedIn Links */}
              <div className="pt-2 flex items-center gap-3">
                <a 
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 bg-[#25D366] hover:bg-[#1eb855] text-white px-3 py-1.5 rounded text-xs font-semibold transition-all shadow"
                >
                  <MessageCircle className="w-4 h-4 fill-white" />
                  Chat on WhatsApp
                </a>
                <a 
                  href="https://linkedin.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-1.5 bg-[#174d3a] hover:bg-[#206a4f] text-white rounded transition-colors"
                  title="Global Trade Network"
                >
                  <Globe className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Disclaimer & Copyright */}
        <div className="pt-8 border-t border-emerald-900/60 flex flex-col md:flex-row items-center justify-between gap-4 text-[11px] text-gray-400">
          <div>
            © {new Date().getFullYear()} INVICTUS-CORE Global Trade. All rights reserved. Indian Origin Export Regulated.
          </div>
          <div className="text-gray-400 text-center md:text-right">
            Disclaimer: Pure Institutional B2B wholesale commodities & FCL containers; no consumer retail transactions.
          </div>
        </div>

      </div>
    </footer>
  );
};
