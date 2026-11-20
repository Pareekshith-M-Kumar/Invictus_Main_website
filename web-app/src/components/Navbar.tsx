import React, { useState } from 'react';
import { 
  Building2, 
  Menu, 
  X, 
  PhoneCall, 
  FileText, 
  ShieldCheck,
  Send,
  MessageCircle
} from 'lucide-react';

interface NavbarProps {
  currentPage: string;
  onNavigate: (page: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ currentPage, onNavigate }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pages = ['Home', 'Products', 'How We Work', 'Our Team', 'Contact Us'];
  const phoneNumber = "9008567827";

  return (
    <header className="sticky top-0 z-50 bg-[#f6f9ff]/95 backdrop-blur-md border-b border-[#c8dcf0] transition-all">
      {/* Top micro-bar */}
      <div className="bg-[#003525] text-white text-[11px] py-1 px-4 sm:px-8 flex justify-between items-center">
        <div className="flex items-center gap-3">
          <span className="flex items-center gap-1 text-[#dbaa53] font-semibold">
            <ShieldCheck className="w-3.5 h-3.5" /> SOVEREIGN SPICE TRADE
          </span>
          <span className="hidden sm:inline text-gray-300">|</span>
          <span className="hidden sm:inline text-gray-300">Bangalore Trade Desk: +91 {phoneNumber}</span>
        </div>
        <div className="flex items-center gap-4">
          <span className="text-gray-300 hidden md:inline">Spices Board India Certified</span>
          <a 
            href={`https://wa.me/91${phoneNumber}?text=Hello%20INVICTUS-CORE%20Trade%20Desk`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1 text-emerald-300 hover:text-white transition-colors"
          >
            <MessageCircle className="w-3 h-3 fill-emerald-300" /> WhatsApp
          </a>
        </div>
      </div>

      {/* Main Navbar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Brand Logo Lockup */}
          <div 
            onClick={() => onNavigate('Home')}
            className="flex items-center gap-3 cursor-pointer group"
          >
            <div className="w-12 h-12 rounded-full bg-[#003525] flex items-center justify-center overflow-hidden text-[#dbaa53] font-serif font-extrabold text-xl shadow-md border-2 border-[#174d3a] group-hover:border-[#dbaa53] transition-all">
              <img 
                src="/logo.jpeg" 
                alt="Logo" 
                className="w-full h-full object-contain p-1 rounded-full"
                onError={(e) => {
                  const target = e.currentTarget;
                  if (!target.dataset.triedJpg) {
                    target.dataset.triedJpg = "true";
                    target.src = "/logo.jpg";
                  } else if (!target.dataset.triedIcon) {
                    target.dataset.triedIcon = "true";
                    target.src = "/icon.jpeg";
                  } else {
                    target.style.display = "none";
                    const emblem = target.nextElementSibling as HTMLElement;
                    if (emblem) emblem.style.display = "flex";
                  }
                }}
              />
              <span className="hidden w-full h-full items-center justify-center font-serif text-[#dbaa53] text-lg font-bold">
                IC
              </span>
            </div>
            <div className="flex flex-col">
              <span className="font-serif font-bold text-xl tracking-tight text-[#081d2c] flex items-center gap-2">
                INVICTUS-GLOBAL
              </span>
              <span className="text-[10px] tracking-widest font-semibold uppercase text-[#206a4f]">
                INDIAN SPICES & GLOBAL TRADE
              </span>
            </div>
          </div>

          {/* Desktop Nav Links - Oval Pill Bar & Oval Buttons */}
          <nav className="hidden md:flex items-center p-1.5 rounded-full bg-[#eef5fc] border border-[#c8dcf0] shadow-inner space-x-1">
            {pages.map((page) => {
              const isActive = currentPage === page;
              return (
                <button
                  key={page}
                  onClick={() => onNavigate(page)}
                  className={`px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider transition-all duration-300 ${
                    isActive 
                      ? 'text-[#003525] bg-white shadow-sm border border-[#c8dcf0]' 
                      : 'text-[#404944] hover:text-[#003525] hover:bg-white/60'
                  }`}
                >
                  {page}
                </button>
              );
            })}
          </nav>

          {/* Header Action Buttons */}
          <div className="hidden lg:flex items-center gap-3">
            <button
              onClick={() => onNavigate('Contact Us')}
              className="flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#174d3a] hover:bg-[#206a4f] text-white text-xs font-semibold tracking-wide shadow transition-all duration-200"
            >
              <Send className="w-3.5 h-3.5 text-[#dbaa53]" />
              <span>Request Export Enquiry</span>
            </button>
          </div>

          {/* Mobile menu button */}
          <div className="flex md:hidden items-center gap-2">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-full text-[#081d2c] hover:bg-[#e1f0ff] focus:outline-none"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-b border-[#c8dcf0] px-4 pt-2 pb-6 space-y-2 shadow-xl animate-fadeIn">
          {pages.map((page) => (
            <button
              key={page}
              onClick={() => {
                onNavigate(page);
                setMobileMenuOpen(false);
              }}
              className={`w-full text-left px-5 py-3 rounded-full text-sm font-semibold tracking-wide transition-all ${
                currentPage === page 
                  ? 'bg-[#174d3a] text-white shadow' 
                  : 'text-[#081d2c] hover:bg-[#e1f0ff]'
              }`}
            >
              {page}
            </button>
          ))}
          <div className="pt-4 border-t border-gray-100 flex flex-col gap-2">
            <button
              onClick={() => {
                onNavigate('Contact Us');
                setMobileMenuOpen(false);
              }}
              className="w-full flex items-center justify-center gap-2 py-3 bg-[#dbaa53] text-[#00281c] font-semibold text-sm rounded-md"
            >
              <Send className="w-4 h-4" /> Request Export Enquiry
            </button>
            <a
              href={`https://wa.me/91${phoneNumber}`}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full flex items-center justify-center gap-2 py-2.5 bg-[#25D366] text-white font-semibold text-sm rounded-md"
            >
              <MessageCircle className="w-4 h-4 fill-white" /> WhatsApp Trade Desk
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
