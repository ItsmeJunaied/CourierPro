import { DeliveryStatus, ServiceType, PaymentType, ParcelSize } from './enums';

export const formatDeliveryStatus = (status: DeliveryStatus): string => {
  const statusMap = {
    [DeliveryStatus.BOOKED]: 'Booked',
    [DeliveryStatus.PICKED_UP]: 'Picked Up',
    [DeliveryStatus.IN_TRANSIT]: 'In Transit', 
    [DeliveryStatus.OUT_FOR_DELIVERY]: 'Out for Delivery',
    [DeliveryStatus.DELIVERED]: 'Delivered'
  };
  return statusMap[status];
};

export const formatServiceType = (service: ServiceType): string => {
  const serviceMap = {
    [ServiceType.STANDARD]: 'Standard',
    [ServiceType.EXPRESS]: 'Express',
    [ServiceType.FRAGILE_HANDLING]: 'Fragile Handling'
  };
  return serviceMap[service];
};

export const formatPaymentType = (payment: PaymentType): string => {
  const paymentMap = {
    [PaymentType.COD]: 'Cash on Delivery',
    [PaymentType.PREPAID]: 'Prepaid'
  };
  return paymentMap[payment];
};

export const formatParcelSize = (size: ParcelSize): string => {
  const sizeMap = {
    [ParcelSize.SMALL]: 'Small (up to 1kg)',
    [ParcelSize.MEDIUM]: 'Medium (1-5kg)',
    [ParcelSize.LARGE]: 'Large (5-10kg)',
    [ParcelSize.EXTRA_LARGE]: 'Extra Large (10kg+)'
  };
  return sizeMap[size];
};

export const formatPrice = (amount: number): string => {
  return `₹${amount.toFixed(2)}`;
};

export const formatDate = (date: Date): string => {
  return date.toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric'
  });
};

export const formatDateTime = (date: Date): string => {
  return date.toLocaleString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  });
};