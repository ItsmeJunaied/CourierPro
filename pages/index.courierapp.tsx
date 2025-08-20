import React, { useState } from 'react';
import Head from 'next/head';
import Header from '../components/layout/Header';
import MobileNavigation from '../components/layout/MobileNavigation';
import HeroSection from '../components/home/HeroSection';
import QuickBookForm from '../components/home/QuickBookForm';
import FeatureCategories from '../components/home/FeatureCategories';
import ServicePackages from '../components/home/ServicePackages';
import PricingPlans from '../components/home/PricingPlans';
import MerchantSection from '../components/home/MerchantSection';
import BusinessPartners from '../components/home/BusinessPartners';
import ContactSection from '../components/home/ContactSection';
import FAQSection from '../components/home/FAQSection';
import BookParcelForm from '../components/booking/BookParcelForm';
import BookingsList from '../components/bookings/BookingsList';
import TrackOrder from '../components/tracking/TrackOrder';
import ProfilePage from '../components/profile/ProfilePage';

const CourierApp: React.FC = () => {
  const [activeTab, setActiveTab] = useState('home');

  const renderContent = () => {
    switch (activeTab) {
      case 'home':
        return (
          <>
            <HeroSection />
            <FeatureCategories />
            <QuickBookForm />
            <ServicePackages />
            <PricingPlans />
            <MerchantSection />
            <BusinessPartners />
            <ContactSection />
            <FAQSection />
          </>
        );
      case 'book':
        return <BookParcelForm />;
      case 'track':
        return <TrackOrder />;
      case 'orders':
        return <BookingsList />;
      case 'profile':
        return <ProfilePage />;
      default:
        return (
          <>
            <HeroSection />
            <FeatureCategories />
            <QuickBookForm />
            <ServicePackages />
            <PricingPlans />
            <MerchantSection />
            <BusinessPartners />
            <ContactSection />
            <FAQSection />
          </>
        );
    }
  };

  return (
    <>
      <Head>
        <title>CourierPro - Fast & Reliable Courier Service</title>
        <meta name="description" content="Experience seamless parcel delivery with real-time tracking, secure handling, and nationwide coverage." />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <div className="min-h-screen bg-background">
        <Header onTabChange={setActiveTab} />
        
        <main className="pb-16 md:pb-0">
          {renderContent()}
        </main>

        <MobileNavigation activeTab={activeTab} onTabChange={setActiveTab} />
      </div>
    </>
  );
};

export default CourierApp;