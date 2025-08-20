import React, { useState } from 'react';
import { MapPin, ArrowRight } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';

const QuickBookForm: React.FC = () => {
  const [fromAddress, setFromAddress] = useState('');
  const [toAddress, setToAddress] = useState('');

  const handleQuickBook = () => {
    console.log('Quick book:', { fromAddress, toAddress });
  };

  return (
    <section className="py-12 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <Card className="max-w-4xl mx-auto glassmorphism">
          <CardContent className="p-6 lg:p-8">
            <div className="text-center mb-6">
              <h2 className="text-2xl lg:text-3xl font-bold mb-2">Quick Book Your Parcel</h2>
              <p className="text-muted-foreground">Get instant pricing and book your delivery in seconds</p>
            </div>

            <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
              {/* From Address */}
              <div className="space-y-2">
                <Label htmlFor="from-address" className="text-sm font-medium flex items-center">
                  <MapPin className="w-4 h-4 mr-2 text-primary" />
                  Pickup Address
                </Label>
                <Input
                  id="from-address"
                  placeholder="Enter pickup location"
                  value={fromAddress}
                  onChange={(e) => setFromAddress(e.target.value)}
                  className="h-12"
                />
              </div>

              {/* To Address */}
              <div className="space-y-2">
                <Label htmlFor="to-address" className="text-sm font-medium flex items-center">
                  <MapPin className="w-4 h-4 mr-2 text-accent" />
                  Delivery Address
                </Label>
                <Input
                  id="to-address"
                  placeholder="Enter delivery location"
                  value={toAddress}
                  onChange={(e) => setToAddress(e.target.value)}
                  className="h-12"
                />
              </div>
            </div>

            <div className="flex justify-center mt-8">
              <Button 
                size="lg" 
                className="px-8 py-6 text-lg"
                onClick={handleQuickBook}
                disabled={!fromAddress || !toAddress}
              >
                Get Quote & Book
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
            </div>

            <div className="text-center mt-4">
              <p className="text-sm text-muted-foreground">
                Free pickup • Real-time tracking • Secure delivery
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
};

export default QuickBookForm;