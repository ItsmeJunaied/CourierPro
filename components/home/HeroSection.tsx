import React from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

const HeroSection: React.FC = () => {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-background via-background to-muted/30 py-12 lg:py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className="space-y-8">
            <div className="space-y-6">
              <Badge variant="secondary" className="bg-primary/10 text-primary border-primary/20">
                #1 Courier Service
              </Badge>
              
              <h1 className="text-4xl lg:text-6xl font-bold tracking-tight leading-tight">
                No.1 Courier
                <span className="block text-primary">Delivery Service</span>
                <span className="block text-2xl lg:text-3xl font-normal text-muted-foreground mt-2">
                  in Bangladesh
                </span>
              </h1>
              
              <p className="text-lg lg:text-xl text-muted-foreground max-w-lg leading-relaxed">
                Experience the fastest and most reliable courier service with 
                real-time tracking, secure handling, and nationwide coverage.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" className="text-lg px-8 py-6 bg-primary hover:bg-primary/90">
                Send Parcel
              </Button>
              <Button variant="outline" size="lg" className="text-lg px-8 py-6 border-primary text-primary hover:bg-primary/10">
                Track Your Order
              </Button>
            </div>

            {/* Statistics */}
            <div className="grid grid-cols-3 gap-6 pt-8">
              <div className="text-center">
                <p className="text-2xl lg:text-3xl font-bold text-primary">80,000+</p>
                <p className="text-sm text-muted-foreground">Deliveries</p>
              </div>
              <div className="text-center">
                <p className="text-2xl lg:text-3xl font-bold text-primary">20 Million+</p>
                <p className="text-sm text-muted-foreground">Customers</p>
              </div>
              <div className="text-center">
                <p className="text-2xl lg:text-3xl font-bold text-primary">64</p>
                <p className="text-sm text-muted-foreground">Districts</p>
              </div>
            </div>
          </div>

          {/* Hero Image */}
          <div className="relative flex justify-center lg:justify-end">
            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1605471000439-df8afa08a5d3?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTAwNDR8MHwxfHNlYXJjaHwyfHxkZWxpdmVyeSUyMGNvdXJpZXIlMjB1bmlmb3JtJTIwcGFja2FnZXxlbnwwfDF8fHJlZHwxNzU1NzE1NjI1fDA&ixlib=rb-4.1.0&q=85"
                alt="Professional delivery person in uniform holding package by Flo Regi on Unsplash"
                className="w-full max-w-md lg:max-w-lg h-auto rounded-2xl shadow-2xl"
                width={500}
                height={600}
              />
              
              {/* Floating Elements */}
              <div className="absolute -top-4 -right-4 w-20 h-20 bg-primary/20 rounded-full blur-xl animate-pulse"></div>
              <div className="absolute -bottom-4 -left-4 w-16 h-16 bg-accent/20 rounded-full blur-xl animate-pulse delay-1000"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;