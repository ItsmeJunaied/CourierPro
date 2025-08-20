import React from 'react';
import { MapPin, Phone, Clock, CheckCircle } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { DeliveryStatus } from '../../data/enums';
import { formatDeliveryStatus, formatDateTime } from '../../data/stringFormatters';

const TrackOrder: React.FC = () => {
  // Mock tracking data
  const trackingData = {
    parcelId: 'PCL002',
    currentStatus: DeliveryStatus.OUT_FOR_DELIVERY,
    eta: new Date('2024-01-16T17:00:00'),
    courierName: 'Raj Kumar',
    courierPhone: '+91 9876543210',
    timeline: [
      {
        status: DeliveryStatus.BOOKED,
        timestamp: new Date('2024-01-14T10:15:00'),
        location: 'Bangalore, KA',
        description: 'Parcel booking confirmed'
      },
      {
        status: DeliveryStatus.PICKED_UP,
        timestamp: new Date('2024-01-14T11:30:00'),
        location: 'Bangalore, KA',
        description: 'Parcel picked up from sender'
      },
      {
        status: DeliveryStatus.IN_TRANSIT,
        timestamp: new Date('2024-01-15T14:20:00'),
        location: 'Chennai, TN',
        description: 'Parcel in transit to destination'
      },
      {
        status: DeliveryStatus.OUT_FOR_DELIVERY,
        timestamp: new Date('2024-01-16T09:00:00'),
        location: 'Chennai, TN',
        description: 'Out for delivery'
      }
    ]
  };

  const getStatusIcon = (status: DeliveryStatus, isCompleted: boolean) => {
    if (isCompleted) {
      return <CheckCircle className="w-5 h-5 text-green-500" />;
    }
    return <div className="w-5 h-5 rounded-full border-2 border-muted-foreground bg-background" />;
  };

  const isStatusCompleted = (status: DeliveryStatus) => {
    const statusOrder = [
      DeliveryStatus.BOOKED,
      DeliveryStatus.PICKED_UP,
      DeliveryStatus.IN_TRANSIT,
      DeliveryStatus.OUT_FOR_DELIVERY,
      DeliveryStatus.DELIVERED
    ];
    const currentIndex = statusOrder.indexOf(trackingData.currentStatus);
    const statusIndex = statusOrder.indexOf(status);
    return statusIndex <= currentIndex;
  };

  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="grid lg:grid-cols-3 gap-8">
        {/* Map Section */}
        <div className="lg:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                <span>Track Parcel #{trackingData.parcelId}</span>
                <Badge className="status-in-transit">
                  {formatDeliveryStatus(trackingData.currentStatus)}
                </Badge>
              </CardTitle>
            </CardHeader>
            <CardContent>
              {/* Map Placeholder */}
              <div className="w-full h-96 bg-muted rounded-lg flex items-center justify-center mb-6">
                <div className="text-center">
                  <MapPin className="w-12 h-12 text-muted-foreground mx-auto mb-2" />
                  <p className="text-muted-foreground">Interactive map would be displayed here</p>
                  <p className="text-sm text-muted-foreground mt-1">
                    Showing route from Bangalore, KA to Chennai, TN
                  </p>
                </div>
              </div>

              {/* ETA and Courier Info */}
              <div className="grid md:grid-cols-2 gap-4">
                <Card className="bg-primary/5">
                  <CardContent className="p-4">
                    <div className="flex items-center space-x-3">
                      <Clock className="w-8 h-8 text-primary" />
                      <div>
                        <p className="font-semibold">Estimated Delivery</p>
                        <p className="text-sm text-muted-foreground">
                          {formatDateTime(trackingData.eta)}
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="bg-accent/5">
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <div className="w-8 h-8 bg-accent rounded-full flex items-center justify-center">
                          <span className="text-accent-foreground font-semibold text-sm">
                            {trackingData.courierName.charAt(0)}
                          </span>
                        </div>
                        <div>
                          <p className="font-semibold">{trackingData.courierName}</p>
                          <p className="text-sm text-muted-foreground">Delivery Partner</p>
                        </div>
                      </div>
                      <Button size="sm" variant="outline">
                        <Phone className="w-4 h-4 mr-2" />
                        Call
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Timeline Section */}
        <div>
          <Card>
            <CardHeader>
              <CardTitle>Delivery Timeline</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                {trackingData.timeline.map((event, index) => (
                  <div key={index} className="flex items-start space-x-4">
                    <div className="flex flex-col items-center">
                      {getStatusIcon(event.status, isStatusCompleted(event.status))}
                      {index < trackingData.timeline.length - 1 && (
                        <div className={`w-0.5 h-12 mt-2 ${
                          isStatusCompleted(event.status) ? 'bg-green-500' : 'bg-muted'
                        }`} />
                      )}
                    </div>
                    
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between mb-1">
                        <p className={`font-medium ${
                          isStatusCompleted(event.status) ? 'text-foreground' : 'text-muted-foreground'
                        }`}>
                          {formatDeliveryStatus(event.status)}
                        </p>
                        <span className="text-xs text-muted-foreground">
                          {formatDateTime(event.timestamp)}
                        </span>
                      </div>
                      <p className="text-sm text-muted-foreground mb-1">
                        {event.description}
                      </p>
                      <p className="text-xs text-muted-foreground flex items-center">
                        <MapPin className="w-3 h-3 mr-1" />
                        {event.location}
                      </p>
                    </div>
                  </div>
                ))}
                
                {/* Future Status */}
                {trackingData.currentStatus !== DeliveryStatus.DELIVERED && (
                  <div className="flex items-start space-x-4 opacity-50">
                    <div className="w-5 h-5 rounded-full border-2 border-dashed border-muted-foreground bg-background" />
                    <div className="flex-1">
                      <p className="font-medium text-muted-foreground">Delivered</p>
                      <p className="text-sm text-muted-foreground">Parcel will be delivered soon</p>
                    </div>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default TrackOrder;