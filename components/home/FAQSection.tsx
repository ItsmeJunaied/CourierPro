import React from 'react';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

const FAQSection: React.FC = () => {
  const faqs = [
    {
      question: 'How fast is Pathao Courier Service?',
      answer: 'We offer multiple delivery options: Same day delivery within city limits, Express delivery within 24-48 hours, and Standard delivery within 3-5 business days across Bangladesh.'
    },
    {
      question: 'What are your delivery charges?',
      answer: 'Our charges are based on weight: Standard delivery starts at ৳15 per kg, Express delivery at ৳25 per kg, and Same day delivery at ৳40 per kg. No hidden charges.'
    },
    {
      question: 'How can I track my parcel?',
      answer: 'You can track your parcel in real-time using our tracking system. Simply enter your tracking number on our website or mobile app to get live updates on your delivery status.'
    },
    {
      question: 'What is the COD (Cash on Delivery) service?',
      answer: 'COD allows your customers to pay for their orders upon delivery. We collect the payment and transfer it to your account, making it easier for you to sell online.'
    },
    {
      question: 'How can I become a Pathao Merchant?',
      answer: 'Simply click on "Become a Merchant" button, fill out the registration form, and our team will contact you within 24 hours to set up your account and start delivering.'
    },
    {
      question: 'What areas do you cover?',
      answer: 'We provide delivery services across all 64 districts of Bangladesh, covering both urban and rural areas with our extensive network of delivery partners.'
    }
  ];

  return (
    <section className="py-16 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <Card className="max-w-4xl mx-auto">
          <CardHeader className="text-center">
            <CardTitle className="text-3xl lg:text-4xl font-bold">
              Frequently Asked Questions
            </CardTitle>
            <p className="text-muted-foreground mt-4">
              Find answers to common questions about our courier services
            </p>
          </CardHeader>
          <CardContent>
            <Accordion type="single" collapsible className="w-full">
              {faqs.map((faq, index) => (
                <AccordionItem key={index} value={`item-${index}`}>
                  <AccordionTrigger className="text-left font-medium">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground leading-relaxed">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </CardContent>
        </Card>
      </div>
    </section>
  );
};

export default FAQSection;