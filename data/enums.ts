// Enums for courier booking application

export enum DeliveryStatus {
  BOOKED = 'booked',
  PICKED_UP = 'picked_up', 
  IN_TRANSIT = 'in_transit',
  OUT_FOR_DELIVERY = 'out_for_delivery',
  DELIVERED = 'delivered'
}

export enum ServiceType {
  STANDARD = 'standard',
  EXPRESS = 'express',
  FRAGILE_HANDLING = 'fragile_handling'
}

export enum PaymentType {
  COD = 'cod',
  PREPAID = 'prepaid'
}

export enum ParcelSize {
  SMALL = 'small',
  MEDIUM = 'medium', 
  LARGE = 'large',
  EXTRA_LARGE = 'extra_large'
}

export enum BookingStep {
  PICKUP = 'pickup',
  DELIVERY = 'delivery',
  PARCEL_DETAILS = 'parcel_details',
  PAYMENT_TYPE = 'payment_type',
  SUMMARY = 'summary'
}