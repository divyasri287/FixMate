export interface PaymentMethod {
  id: string;
  name: string;
  type: 'upi' | 'card' | 'wallet' | 'cash' | 'bank_transfer';
  icon: string;
  description: string;
  enabled: boolean;
}

export const PAYMENT_METHODS: PaymentMethod[] = [
  {
    id: 'pm1',
    name: 'Razorpay',
    type: 'upi',
    icon: '💳',
    description: 'Pay securely with Razorpay',
    enabled: true,
  },
  {
    id: 'pm2',
    name: 'UPI',
    type: 'upi',
    icon: '📱',
    description: 'All UPI Apps - Google Pay, PhonePe, Paytm',
    enabled: true,
  },
  {
    id: 'pm3',
    name: 'Credit Card',
    type: 'card',
    icon: '💳',
    description: 'Visa, Mastercard, Amex',
    enabled: true,
  },
  {
    id: 'pm4',
    name: 'Debit Card',
    type: 'card',
    icon: '🏦',
    description: 'Direct debit card payment',
    enabled: true,
  },
  {
    id: 'pm5',
    name: 'Wallet',
    type: 'wallet',
    icon: '👛',
    description: 'Use FixMate wallet balance',
    enabled: true,
  },
  {
    id: 'pm6',
    name: 'Cash on Service',
    type: 'cash',
    icon: '💵',
    description: 'Pay cash to technician after service',
    enabled: true,
  },
];
