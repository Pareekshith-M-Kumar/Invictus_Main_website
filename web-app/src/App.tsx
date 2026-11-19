import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { ProductsPage } from './pages/ProductsPage';
import { HowWeWorkPage } from './pages/HowWeWorkPage';
import { OurTeamPage } from './pages/OurTeamPage';
import { ContactUsPage } from './pages/ContactUsPage';
import { SPICES_DATA, SpiceProduct } from './data';

export function App() {
  const [currentPage, setCurrentPage] = useState<string>('Home');
  const [selectedSpice, setSelectedSpice] = useState<SpiceProduct | null>(SPICES_DATA[0]);

  const handleNavigate = (page: string) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectSpice = (spice: SpiceProduct) => {
    setSelectedSpice(spice);
  };

  return (
    <div className="min-h-screen w-full flex flex-col bg-[#f6f9ff] text-[#081d2c] font-sans selection:bg-[#dbaa53] selection:text-[#00281c]">
      
      {/* 1. Global Navigation Bar */}
      <Navbar 
        currentPage={currentPage} 
        onNavigate={handleNavigate} 
      />

      {/* 2. Main Page Render Based on Current Route */}
      <main className="flex-1 w-full">
        {currentPage === 'Home' && (
          <HomePage 
            onNavigate={handleNavigate} 
            onSelectSpice={handleSelectSpice} 
          />
        )}

        {currentPage === 'Products' && (
          <ProductsPage 
            selectedSpice={selectedSpice}
            onSelectSpice={handleSelectSpice}
            onNavigateToContact={() => handleNavigate('Contact Us')}
          />
        )}

        {currentPage === 'How We Work' && (
          <HowWeWorkPage 
            onNavigateToContact={() => handleNavigate('Contact Us')} 
          />
        )}

        {currentPage === 'Our Team' && (
          <OurTeamPage 
            onNavigateToContact={() => handleNavigate('Contact Us')} 
          />
        )}

        {currentPage === 'Contact Us' && (
          <ContactUsPage />
        )}
      </main>

      {/* 3. Global Institutional Footer (Includes Contact Details & Whatsapp on Every Page) */}
      <Footer onNavigate={handleNavigate} />

    </div>
  );
}

export default App;
