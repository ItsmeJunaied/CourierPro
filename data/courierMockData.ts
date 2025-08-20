import { DeliveryStatus, ServiceType, PaymentType, ParcelSize } from './enums';

// Data for global state store
export const mockStore = {
  user: {
    id: 'user-123',
    name: 'John Doe',
    email: 'john.doe@example.com',
    phone: '+91 9876543210',
    avatar: 'https://i.pravatar.cc/150?img=1',
    bookedParcels: 12,
    activeDeliveries: 3
  },
  notifications: [
    {
      id: 'notif-1',
      message: 'Your parcel #PCL001 has been delivered',
      timestamp: new Date('2024-01-15T10:30:00'),
      read: false
    },
    {
      id: 'notif-2', 
      message: 'Parcel #PCL002 is out for delivery',
      timestamp: new Date('2024-01-15T09:15:00'),
      read: true
    }
  ]
};

// Data returned by API queries
export const mockQuery = {
  servicePackages: [
    {
      id: 'service-1',
      type: ServiceType.STANDARD as const,
      name: 'Standard Delivery',
      description: 'Reliable delivery within 3-5 business days',
      price: 99,
      features: ['Free pickup', 'SMS updates', 'Basic insurance'],
      estimatedDays: '3-5 days'
    },
    {
      id: 'service-2',
      type: ServiceType.EXPRESS as const,
      name: 'Express Delivery',
      description: 'Fast delivery within 24-48 hours',
      price: 199,
      features: ['Priority pickup', 'Real-time tracking', 'Enhanced insurance'],
      estimatedDays: '1-2 days'
    },
    {
      id: 'service-3',
      type: ServiceType.FRAGILE_HANDLING as const,
      name: 'Fragile Handling',
      description: 'Special care for delicate items',
      price: 299,
      features: ['Bubble wrap packaging', 'Careful handling', 'Full insurance'],
      estimatedDays: '2-4 days'
    }
  ],
  bookings: [
    {
      id: 'PCL001',
      fromAddress: 'Mumbai, MH',
      toAddress: 'Delhi, DL',
      status: DeliveryStatus.DELIVERED as const,
      createdAt: new Date('2024-01-10T14:30:00'),
      estimatedDelivery: new Date('2024-01-13T18:00:00'),
      actualDelivery: new Date('2024-01-13T16:45:00'),
      serviceType: ServiceType.EXPRESS as const,
      paymentType: PaymentType.PREPAID as const,
      amount: 199
    },
    {
      id: 'PCL002',
      fromAddress: 'Bangalore, KA',
      toAddress: 'Chennai, TN', 
      status: DeliveryStatus.OUT_FOR_DELIVERY as const,
      createdAt: new Date('2024-01-14T10:15:00'),
      estimatedDelivery: new Date('2024-01-16T17:00:00'),
      serviceType: ServiceType.STANDARD as const,
      paymentType: PaymentType.COD as const,
      amount: 99
    },
    {
      id: 'PCL003',
      fromAddress: 'Pune, MH',
      toAddress: 'Hyderabad, TS',
      status: DeliveryStatus.IN_TRANSIT as const,
      createdAt: new Date('2024-01-15T09:00:00'),
      estimatedDelivery: new Date('2024-01-18T15:00:00'),
      serviceType: ServiceType.FRAGILE_HANDLING as const,
      paymentType: PaymentType.PREPAID as const,
      amount: 299
    }
  ],
  trackingData: {
    parcelId: 'PCL002',
    currentLocation: { lat: 13.0827, lng: 80.2707 },
    route: [
      { lat: 12.9716, lng: 77.5946, timestamp: new Date('2024-01-14T10:15:00'), status: 'Booked' },
      { lat: 12.9716, lng: 77.5946, timestamp: new Date('2024-01-14T11:30:00'), status: 'Picked Up' },
      { lat: 13.0827, lng: 80.2707, timestamp: new Date('2024-01-15T14:20:00'), status: 'In Transit' }
    ],
    eta: new Date('2024-01-16T17:00:00'),
    courierName: 'Raj Kumar',
    courierPhone: '+91 9876543210'
  }
};

// Data passed as props to the root component
export const mockRootProps = {
  initialPage: 'home' as const,
  isAuthenticated: true
};