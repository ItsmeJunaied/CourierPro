import React from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

const MerchantSection: React.FC = () => {
  return (
    <section className="py-16 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center max-w-7xl mx-auto">
          {/* Content */}
          <div className="space-y-8">
            <div className="space-y-6">
              <Badge variant="secondary" className="bg-primary/10 text-primary border-primary/20">
                For Businesses
              </Badge>
              
              <h2 className="text-3xl lg:text-5xl font-bold tracking-tight leading-tight">
                Merchant and Customer
                <span className="block text-primary">Satisfaction is Our First</span>
                <span className="block">Priority</span>
              </h2>
              
              <p className="text-lg text-muted-foreground leading-relaxed">
                Join thousands of businesses who trust us with their delivery needs. 
                Our merchant-focused solutions help you grow your business with 
                reliable, fast, and cost-effective delivery services.
              </p>
            </div>

            <div className="space-y-4">
              <div className="flex items-center space-x-3">
                <div className="w-2 h-2 bg-primary rounded-full"></div>
                <span className="text-muted-foreground">Dedicated merchant support team</span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-2 h-2 bg-primary rounded-full"></div>
                <span className="text-muted-foreground">Bulk delivery discounts</span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-2 h-2 bg-primary rounded-full"></div>
                <span className="text-muted-foreground">API integration for seamless operations</span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-2 h-2 bg-primary rounded-full"></div>
                <span className="text-muted-foreground">Real-time analytics and reporting</span>
              </div>
            </div>

            <Button size="lg" className="text-lg px-8 py-6 bg-primary hover:bg-primary/90">
              Become a Merchant
            </Button>
          </div>

          {/* Image */}
          <div className="relative flex justify-center lg:justify-end">
            <Card className="overflow-hidden shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1752159684779-0639174cdfac?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTAwNDR8MHwxfHNlYXJjaHwzfHxidXNpbmVzcyUyMGRlbGl2ZXJ5JTIwaGFuZHNoYWtlJTIwcHJvZmVzc2lvbmFsfGVufDB8MHx8fDE3NTU3MTU2MjV8MA&ixlib=rb-4.1.0&q=85"
                alt="Professional delivery person with merchant, business handshake, partnership by Ambre Estève on Unsplash"
                className="w-full h-auto"
                width={600}
                height={400}
              />
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

export default MerchantSection;