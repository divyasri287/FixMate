export interface Booking {
  id: string;
  serviceId: string;
  serviceName: string;
  icon: string;
  technicianId: string;
  technicianName: string;
  price: number;
  duration: string;
  date: string;
  time: string;
  address: string;
  status: 'upcoming' | 'completed' | 'cancelled';
  rating?: number;
  feedback?: string;
  bookingDate: string;
  paymentMethod: string;
  subtotal: number;
  platformFee: number;
  gst: number;
  couponCode?: string;
  discount: number;
  grandTotal: number;
  invoiceId: string;
}

export const BOOKINGS: Booking[] = [
  {
    id: 'b1',
    serviceId: 'e1',
    serviceName: 'Switch Repair',
    icon: '⚡',
    technicianId: 't1',
    technicianName: 'Raj Kumar',
    price: 199,
    duration: '30 mins',
    date: '2026-07-05',
    time: '10:00 AM',
    address: '123 Main Street, Apartment 4B',
    status: 'upcoming',
    bookingDate: '2026-06-29',
    paymentMethod: 'UPI',
    subtotal: 199,
    platformFee: 20,
    gst: 39.42,
    couponCode: 'WELCOME20',
    discount: 39.8,
    grandTotal: 218.62,
    invoiceId: 'INV-2026-00001',
  },
  {
    id: 'b2',
    serviceId: 'p1',
    serviceName: 'Pipe Leak Repair',
    icon: '💧',
    technicianId: 't2',
    technicianName: 'Priya Singh',
    price: 249,
    duration: '45 mins',
    date: '2026-07-10',
    time: '02:00 PM',
    address: '456 Business Avenue, Building A',
    status: 'upcoming',
    bookingDate: '2026-06-28',
    paymentMethod: 'Credit Card',
    subtotal: 249,
    platformFee: 25,
    gst: 49.32,
    discount: 0,
    grandTotal: 323.32,
    invoiceId: 'INV-2026-00002',
  },
  {
    id: 'b3',
    serviceId: 'a1',
    serviceName: 'AC Repair',
    icon: '❄️',
    technicianId: 't3',
    technicianName: 'Amit Patel',
    price: 399,
    duration: '1 hour',
    date: '2026-06-15',
    time: '03:00 PM',
    address: '123 Main Street, Apartment 4B',
    status: 'completed',
    rating: 5,
    feedback: 'Excellent service! Very professional.',
    bookingDate: '2026-06-10',
    paymentMethod: 'Wallet',
    subtotal: 399,
    platformFee: 40,
    gst: 79.02,
    discount: 40,
    grandTotal: 478.02,
    invoiceId: 'INV-2026-00003',
  },
  {
    id: 'b4',
    serviceId: 'c1',
    serviceName: 'Deep Cleaning',
    icon: '🧹',
    technicianId: 't4',
    technicianName: 'Neha Gupta',
    price: 399,
    duration: '2-3 hours',
    date: '2026-06-20',
    time: '10:00 AM',
    address: '789 Residential Lane, Tower 5',
    status: 'completed',
    rating: 4,
    feedback: 'Good service, on time.',
    bookingDate: '2026-06-15',
    paymentMethod: 'Card',
    subtotal: 399,
    platformFee: 40,
    gst: 79.02,
    discount: 0,
    grandTotal: 518.02,
    invoiceId: 'INV-2026-00004',
  },
  {
    id: 'b5',
    serviceId: 'pt1',
    serviceName: 'Wall Painting',
    icon: '🎨',
    technicianId: 't5',
    technicianName: 'Suresh Sharma',
    price: 299,
    duration: '3-4 hours',
    date: '2026-06-01',
    time: '09:00 AM',
    address: '123 Main Street, Apartment 4B',
    status: 'cancelled',
    bookingDate: '2026-05-25',
    paymentMethod: 'UPI',
    subtotal: 299,
    platformFee: 30,
    gst: 59.22,
    discount: 0,
    grandTotal: 388.22,
    invoiceId: 'INV-2026-00005',
  },
];
