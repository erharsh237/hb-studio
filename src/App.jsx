import React, { useState } from 'react';
import CustomCursor from './components/CustomCursor';
import Header from './components/Header';
import Hero from './components/Hero';
import Transformations from './components/Transformations';
import Services from './components/Services';
import Stylists from './components/Stylists';
import Amenities from './components/Amenities';
import Gallery from './components/Gallery';
import Location from './components/Location';
import BookingModal from './components/BookingModal';
import Footer from './components/Footer';

export default function App() {
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [selectedServiceForBooking, setSelectedServiceForBooking] = useState(null);
  const [selectedStylistForBooking, setSelectedStylistForBooking] = useState(null);

  const handleOpenBooking = () => {
    setIsBookingOpen(true);
  };

  const handleCloseBooking = () => {
    setIsBookingOpen(false);
    setSelectedServiceForBooking(null);
    setSelectedStylistForBooking(null);
  };

  const handleSelectService = (service) => {
    setSelectedServiceForBooking(service);
    setIsBookingOpen(true);
  };

  const handleSelectStylist = (stylist) => {
    setSelectedStylistForBooking(stylist);
    setIsBookingOpen(true);
  };

  return (
    <div className="bg-black text-neutral-100 min-h-screen relative font-jakarta antialiased selection:bg-white selection:text-black">
      {/* Custom Monochromatic Magnetic Cursor */}
      <CustomCursor />

      {/* Header */}
      <Header onOpenBooking={handleOpenBooking} />

      {/* Main Content */}
      <main>
        {/* Modern High-Impact B&W Hero (No 3D Canvas) */}
        <Hero onOpenBooking={handleOpenBooking} />

        {/* Interactive Before & After Transformations Slider */}
        <Transformations onOpenBooking={handleOpenBooking} />

        {/* Couture Services Catalog & Pricing */}
        <Services onSelectService={handleSelectService} />

        {/* Master Artisans & Sculptors Roster */}
        <Stylists onSelectStylist={handleSelectStylist} />

        {/* VIP Suite Amenities */}
        <Amenities />

        {/* Portfolio Lookbook Gallery */}
        <Gallery />

        {/* Studio Location & Access Protocols */}
        <Location />
      </main>

      {/* Modern B&W Footer */}
      <Footer onOpenBooking={handleOpenBooking} />

      {/* Multi-step Suite Reservation Drawer */}
      <BookingModal
        isOpen={isBookingOpen}
        onClose={handleCloseBooking}
        initialService={selectedServiceForBooking}
        initialStylist={selectedStylistForBooking}
      />
    </div>
  );
}
