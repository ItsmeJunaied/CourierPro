import React, { useState } from 'react';
import { MapPin, Package, CreditCard, FileText } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { BookingStep, PaymentType, ParcelSize } from '../../data/enums';

const BookParcelForm: React.FC = () => {
  const [currentStep, setCurrentStep] = useState<BookingStep>(BookingStep.PICKUP);
  const [formData, setFormData] = useState({
    pickupAddress: '',
    pickupPhone: '',
    deliveryAddress: '',
    deliveryPhone: '',
    parcelSize: '',
    parcelWeight: '',
    parcelDescription: '',
    paymentType: '',
    specialInstructions: ''
  });

  const steps = [
    { id: BookingStep.PICKUP, label: 'Pickup', icon: MapPin },
    { id: BookingStep.DELIVERY, label: 'Delivery', icon: MapPin },
    { id: BookingStep.PARCEL_DETAILS, label: 'Parcel Details', icon: Package },
    { id: BookingStep.PAYMENT_TYPE, label: 'Payment', icon: CreditCard },
    { id: BookingStep.SUMMARY, label: 'Summary', icon: FileText },
  ];

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleNext = () => {
    const stepOrder = Object.values(BookingStep);
    const currentIndex = stepOrder.indexOf(currentStep);
    if (currentIndex < stepOrder.length - 1) {
      setCurrentStep(stepOrder[currentIndex + 1]);
    }
  };

  const handlePrevious = () => {
    const stepOrder = Object.values(BookingStep);
    const currentIndex = stepOrder.indexOf(currentStep);
    if (currentIndex > 0) {
      setCurrentStep(stepOrder[currentIndex - 1]);
    }
  };

  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <Card className="max-w-4xl mx-auto">
        <CardHeader>
          <CardTitle className="text-2xl text-center">Book Your Parcel</CardTitle>
          
          {/* Progress Steps */}
          <div className="flex justify-center mt-6">
            <div className="flex items-center space-x-4 overflow-x-auto pb-2">
              {steps.map((step, index) => {
                const isActive = step.id === currentStep;
                const isCompleted = steps.findIndex(s => s.id === currentStep) > index;
                
                return (
                  <div key={step.id} className="flex items-center">
                    <div className={`flex items-center justify-center w-10 h-10 rounded-full border-2 ${
                      isActive ? 'border-primary bg-primary text-primary-foreground' :
                      isCompleted ? 'border-green-500 bg-green-500 text-white' :
                      'border-muted-foreground bg-background'
                    }`}>
                      <step.icon className="w-5 h-5" />
                    </div>
                    <span className={`ml-2 text-sm font-medium ${
                      isActive ? 'text-primary' : isCompleted ? 'text-green-500' : 'text-muted-foreground'
                    }`}>
                      {step.label}
                    </span>
                    {index < steps.length - 1 && (
                      <div className={`w-8 h-0.5 mx-4 ${
                        isCompleted ? 'bg-green-500' : 'bg-muted'
                      }`} />
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </CardHeader>

        <CardContent>
          <Tabs value={currentStep} className="w-full">
            {/* Pickup Tab */}
            <TabsContent value={BookingStep.PICKUP} className="space-y-6">
              <div className="space-y-4">
                <h3 className="text-lg font-semibold">Pickup Information</h3>
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="pickup-address">Pickup Address *</Label>
                    <Textarea
                      id="pickup-address"
                      placeholder="Enter complete pickup address"
                      value={formData.pickupAddress}
                      onChange={(e) => handleInputChange('pickupAddress', e.target.value)}
                      rows={3}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="pickup-phone">Contact Number *</Label>
                    <Input
                      id="pickup-phone"
                      type="tel"
                      placeholder="+91 9876543210"
                      value={formData.pickupPhone}
                      onChange={(e) => handleInputChange('pickupPhone', e.target.value)}
                    />
                  </div>
                </div>
              </div>
            </TabsContent>

            {/* Delivery Tab */}
            <TabsContent value={BookingStep.DELIVERY} className="space-y-6">
              <div className="space-y-4">
                <h3 className="text-lg font-semibold">Delivery Information</h3>
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="delivery-address">Delivery Address *</Label>
                    <Textarea
                      id="delivery-address"
                      placeholder="Enter complete delivery address"
                      value={formData.deliveryAddress}
                      onChange={(e) => handleInputChange('deliveryAddress', e.target.value)}
                      rows={3}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="delivery-phone">Contact Number *</Label>
                    <Input
                      id="delivery-phone"
                      type="tel"
                      placeholder="+91 9876543210"
                      value={formData.deliveryPhone}
                      onChange={(e) => handleInputChange('deliveryPhone', e.target.value)}
                    />
                  </div>
                </div>
              </div>
            </TabsContent>

            {/* Parcel Details Tab */}
            <TabsContent value={BookingStep.PARCEL_DETAILS} className="space-y-6">
              <div className="space-y-4">
                <h3 className="text-lg font-semibold">Parcel Details</h3>
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="parcel-size">Parcel Size *</Label>
                    <Select value={formData.parcelSize} onValueChange={(value) => handleInputChange('parcelSize', value)}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select parcel size" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value={ParcelSize.SMALL}>Small (up to 1kg)</SelectItem>
                        <SelectItem value={ParcelSize.MEDIUM}>Medium (1-5kg)</SelectItem>
                        <SelectItem value={ParcelSize.LARGE}>Large (5-10kg)</SelectItem>
                        <SelectItem value={ParcelSize.EXTRA_LARGE}>Extra Large (10kg+)</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="parcel-weight">Weight (kg) *</Label>
                    <Input
                      id="parcel-weight"
                      type="number"
                      placeholder="Enter weight"
                      value={formData.parcelWeight}
                      onChange={(e) => handleInputChange('parcelWeight', e.target.value)}
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="parcel-description">Description *</Label>
                  <Textarea
                    id="parcel-description"
                    placeholder="Describe the contents of your parcel"
                    value={formData.parcelDescription}
                    onChange={(e) => handleInputChange('parcelDescription', e.target.value)}
                    rows={3}
                  />
                </div>
              </div>
            </TabsContent>

            {/* Payment Tab */}
            <TabsContent value={BookingStep.PAYMENT_TYPE} className="space-y-6">
              <div className="space-y-4">
                <h3 className="text-lg font-semibold">Payment Method</h3>
                <RadioGroup value={formData.paymentType} onValueChange={(value) => handleInputChange('paymentType', value)}>
                  <div className="flex items-center space-x-2 p-4 border rounded-lg">
                    <RadioGroupItem value={PaymentType.PREPAID} id="prepaid" />
                    <Label htmlFor="prepaid" className="flex-1">
                      <div>
                        <p className="font-medium">Prepaid</p>
                        <p className="text-sm text-muted-foreground">Pay online now and get 10% discount</p>
                      </div>
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2 p-4 border rounded-lg">
                    <RadioGroupItem value={PaymentType.COD} id="cod" />
                    <Label htmlFor="cod" className="flex-1">
                      <div>
                        <p className="font-medium">Cash on Delivery (COD)</p>
                        <p className="text-sm text-muted-foreground">Pay when your parcel is delivered</p>
                      </div>
                    </Label>
                  </div>
                </RadioGroup>
                <div className="space-y-2">
                  <Label htmlFor="special-instructions">Special Instructions</Label>
                  <Textarea
                    id="special-instructions"
                    placeholder="Any special delivery instructions..."
                    value={formData.specialInstructions}
                    onChange={(e) => handleInputChange('specialInstructions', e.target.value)}
                    rows={2}
                  />
                </div>
              </div>
            </TabsContent>

            {/* Summary Tab */}
            <TabsContent value={BookingStep.SUMMARY} className="space-y-6">
              <div className="space-y-4">
                <h3 className="text-lg font-semibold">Booking Summary</h3>
                <div className="bg-muted/50 p-6 rounded-lg space-y-4">
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <p className="font-medium">From:</p>
                      <p className="text-sm text-muted-foreground">{formData.pickupAddress || 'Not specified'}</p>
                    </div>
                    <div>
                      <p className="font-medium">To:</p>
                      <p className="text-sm text-muted-foreground">{formData.deliveryAddress || 'Not specified'}</p>
                    </div>
                  </div>
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <p className="font-medium">Parcel Size:</p>
                      <p className="text-sm text-muted-foreground">{formData.parcelSize || 'Not specified'}</p>
                    </div>
                    <div>
                      <p className="font-medium">Payment:</p>
                      <p className="text-sm text-muted-foreground">{formData.paymentType || 'Not specified'}</p>
                    </div>
                  </div>
                  <div className="border-t pt-4">
                    <div className="flex justify-between items-center">
                      <span className="text-lg font-semibold">Total Amount:</span>
                      <span className="text-2xl font-bold text-primary">₹199</span>
                    </div>
                  </div>
                </div>
              </div>
            </TabsContent>
          </Tabs>

          {/* Navigation Buttons */}
          <div className="flex justify-between mt-8">
            <Button 
              variant="outline" 
              onClick={handlePrevious}
              disabled={currentStep === BookingStep.PICKUP}
            >
              Previous
            </Button>
            
            {currentStep === BookingStep.SUMMARY ? (
              <Button onClick={() => console.log('Confirm booking', formData)}>
                Confirm & Book Parcel
              </Button>
            ) : (
              <Button onClick={handleNext}>
                Next
              </Button>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default BookParcelForm;