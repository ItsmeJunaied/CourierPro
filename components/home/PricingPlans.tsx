import React from 'react';
import { Check } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

const PricingPlans: React.FC = () => {
  const plans = [
    {
      name: 'Standard',
      price: '৳15',
      period: 'per kg',
      description: 'Perfect for regular deliveries',
      features: [
        'Delivery within 3-5 days',
        'Basic tracking',
        'SMS notifications',
        'Standard packaging',
        'Basic insurance coverage'
      ],
      popular: false
    },
    {
      name: 'Express',
      price: '৳25',
      period: 'per kg',
      description: 'Fast delivery for urgent parcels',
      features: [
        'Delivery within 24-48 hours',
        'Real-time tracking',
        'SMS & email notifications',
        'Priority handling',
        'Enhanced insurance coverage',
        'Dedicated support'
      ],
      popular: true
    },
    {
      name: 'Same Day',
      price: '৳40',
      period: 'per kg',
      description: 'Ultra-fast same day delivery',
      features: [
        'Same day delivery',
        'Live GPS tracking',
        'Instant notifications',
        'Premium packaging',
        'Full insurance coverage',
        '24/7 priority support',
        'Photo confirmation'
      ],
      popular: false
    }
  ];

  return (
    <section className="py-16 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold mb-4">Courier Charge Plans</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Transparent pricing based on weight with no hidden charges
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {plans.map((plan, index) => (
            <Card 
              key={index} 
              className={`relative hover:shadow-xl transition-all duration-300 hover:-translate-y-2 ${
                plan.popular ? 'ring-2 ring-primary scale-105' : ''
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                  <Badge className="bg-primary text-primary-foreground px-4 py-1">
                    Most Popular
                  </Badge>
                </div>
              )}
              
              <CardHeader className="text-center pb-6">
                <CardTitle className="text-2xl mb-2">{plan.name}</CardTitle>
                <p className="text-muted-foreground mb-4">{plan.description}</p>
                <div className="flex items-baseline justify-center">
                  <span className="text-4xl font-bold text-primary">{plan.price}</span>
                  <span className="text-muted-foreground ml-2">{plan.period}</span>
                </div>
              </CardHeader>

              <CardContent className="space-y-6">
                <div className="space-y-3">
                  {plan.features.map((feature, featureIndex) => (
                    <div key={featureIndex} className="flex items-center space-x-3">
                      <Check className="w-5 h-5 text-green-500 flex-shrink-0" />
                      <span className="text-sm">{feature}</span>
                    </div>
                  ))}
                </div>

                <Button 
                  className={`w-full ${
                    plan.popular 
                      ? 'bg-primary hover:bg-primary/90' 
                      : 'bg-background border border-primary text-primary hover:bg-primary hover:text-primary-foreground'
                  }`}
                >
                  Choose Plan
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PricingPlans;