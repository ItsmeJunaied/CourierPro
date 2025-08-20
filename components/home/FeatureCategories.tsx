import React from 'react';
import { MapPinned, ShieldCheck, Phone } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

const FeatureCategories: React.FC = () => {
  const features = [
    {
      icon: MapPinned,
      title: 'Live Parcel Tracking',
      description: 'Track your parcel in real-time with our advanced GPS tracking system',
      color: 'text-blue-500',
      bgColor: 'bg-blue-500/10',
    },
    {
      icon: ShieldCheck,
      title: '100% Safe Delivery',
      description: 'Your parcels are fully insured and handled with maximum care',
      color: 'text-green-500',
      bgColor: 'bg-green-500/10',
    },
    {
      icon: Phone,
      title: '24/7 Call Center Support',
      description: 'Round-the-clock customer support for all your delivery needs',
      color: 'text-primary',
      bgColor: 'bg-primary/10',
    },
  ];

  return (
    <section className="py-16 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {features.map((feature, index) => (
            <Card 
              key={index} 
              className="group hover:shadow-xl transition-all duration-300 hover:-translate-y-2 border-0 bg-background/80 backdrop-blur-sm"
            >
              <CardContent className="p-8 text-center">
                <div className={`w-20 h-20 mx-auto mb-6 rounded-2xl ${feature.bgColor} flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}>
                  <feature.icon className={`w-10 h-10 ${feature.color}`} />
                </div>
                <h3 className="text-xl font-bold mb-4">{feature.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeatureCategories;