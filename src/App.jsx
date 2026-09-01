import React, { useState } from 'react';
import CustomCursor from './components/CustomCursor';
import Navbar from './components/Navbar';
import Hero3DScene from './components/Hero3DScene';
import LegacyStatsSection from './components/LegacyStatsSection';
import PrinciplesSection from './components/PrinciplesSection';
import CollectionViewer3D from './components/CollectionViewer3D';
import SustainabilitySection from './components/SustainabilitySection';
import PartnersSection from './components/PartnersSection';
import Footer from './components/Footer';
import InquiryModal from './components/InquiryModal';

export default function App() {
  const [isInquiryOpen, setIsInquiryOpen] = useState(false);

  const handleOpenInquiry = () => {
    setIsInquiryOpen(true);
  };

  const handleCloseInquiry = () => {
    setIsInquiryOpen(false);
  };

  return (
    <div className="min-h-screen bg-[#070708] text-[#f5f5f7] selection:bg-[#c5a059] selection:text-black font-sans relative">
      <CustomCursor />

      <Navbar onOpenInquiry={handleOpenInquiry} />

      <main>
        <Hero3DScene onOpenInquiry={handleOpenInquiry} />
        <LegacyStatsSection onOpenInquiry={handleOpenInquiry} />
        <PrinciplesSection onOpenInquiry={handleOpenInquiry} />
        <CollectionViewer3D onOpenInquiry={handleOpenInquiry} />
        <SustainabilitySection onOpenInquiry={handleOpenInquiry} />
        <PartnersSection onOpenInquiry={handleOpenInquiry} />
      </main>

      <Footer onOpenInquiry={handleOpenInquiry} />

      <InquiryModal isOpen={isInquiryOpen} onClose={handleCloseInquiry} />
    </div>
  );
}
