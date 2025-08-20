import React from 'react';
import { Card } from '@/components/ui/card';

const BusinessPartners: React.FC = () => {
  const partners = [
    { name: 'TechCorp', logo: 'TC' },
    { name: 'GlobalTrade', logo: 'GT' },
    { name: 'FastCommerce', logo: 'FC' },
    { name: 'ShopEasy', logo: 'SE' },
    { name: 'MegaStore', logo: 'MS' },
    { name: 'QuickBuy', logo: 'QB' },
    { name: 'TradePlus', logo: 'TP' },
    { name: 'BusinessHub', logo: 'BH' },
  ];

  return (
    <section className="py-16 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-2xl lg:text-3xl font-bold mb-4">
            Powering growth for amazing businesses
          </h2>
          <p className="text-muted-foreground">
            Trusted by leading companies across Bangladesh
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-6 max-w-6xl mx-auto">
          {partners.map((partner, index) => (
            <Card 
              key={index} 
              className="p-6 flex items-center justify-center hover:shadow-lg transition-shadow bg-background/80 backdrop-blur-sm"
            >
              <div className="text-center">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-2 mx-auto">
                  <span className="text-primary font-bold text-sm">{partner.logo}</span>
                </div>
                <span className="text-xs text-muted-foreground">{partner.name}</span>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BusinessPartners;