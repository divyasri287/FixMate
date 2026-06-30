export interface Coupon {
  id: string;
  code: string;
  title: string;
  description: string;
  discount: number;
  discountType: 'percentage' | 'fixed';
  minOrder: number;
  maxDiscount?: number;
  validTill: string;
  icon: string;
  isApplied?: boolean;
}

export const COUPONS: Coupon[] = [
  {
    id: 'c1',
    code: 'WELCOME20',
    title: '20% Off on First Booking',
    description: 'Get 20% discount on your first service booking',
    discount: 20,
    discountType: 'percentage',
    minOrder: 299,
    maxDiscount: 500,
    validTill: '2026-12-31',
    icon: '🎉',
  },
  {
    id: 'c2',
    code: 'SAVE100',
    title: 'Flat ₹100 Off',
    description: 'Save ₹100 on bookings above ₹500',
    discount: 100,
    discountType: 'fixed',
    minOrder: 500,
    validTill: '2026-09-30',
    icon: '💰',
  },
  {
    id: 'c3',
    code: 'SUMMER50',
    title: '₹50 Off on Cleaning',
    description: 'Special offer on home cleaning services',
    discount: 50,
    discountType: 'fixed',
    minOrder: 299,
    validTill: '2026-08-31',
    icon: '🌞',
  },
  {
    id: 'c4',
    code: 'REFER15',
    title: 'Refer & Earn 15% Off',
    description: 'Get 15% discount by referring a friend',
    discount: 15,
    discountType: 'percentage',
    minOrder: 199,
    maxDiscount: 300,
    validTill: '2026-12-31',
    icon: '👥',
  },
  {
    id: 'c5',
    code: 'TECH200',
    title: 'Tech Services Bonus',
    description: 'Extra ₹200 off on CCTV and tech services',
    discount: 200,
    discountType: 'fixed',
    minOrder: 1999,
    validTill: '2026-10-31',
    icon: '🔧',
  },
];
