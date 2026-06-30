export const mockServices = [
  {
    id: '1',
    title: 'AC Repair',
    description: 'Cooling issues fixed',
    rating: 4.8,
    reviews: 1243,
    startingPrice: 299,
    icon: '❄️',
  },
  {
    id: '2',
    title: 'Plumbing',
    description: 'Leak fixes & pipes',
    rating: 4.7,
    reviews: 956,
    startingPrice: 249,
    icon: '🔧',
  },
  {
    id: '3',
    title: 'Electrician',
    description: 'Wiring & repairs',
    rating: 4.9,
    reviews: 2104,
    startingPrice: 199,
    icon: '⚡',
  },
  {
    id: '4',
    title: 'Home Cleaning',
    description: 'Deep clean service',
    rating: 4.6,
    reviews: 834,
    startingPrice: 399,
    icon: '🧹',
  },
];

export const mockProfessionals = [
  {
    id: '1',
    name: 'Raj Kumar',
    experience: '8 years experience',
    rating: 4.9,
    reviews: 287,
    distance: '2.3 km',
    available: true,
    icon: '👨‍🔧',
  },
  {
    id: '2',
    name: 'Priya Singh',
    experience: '5 years experience',
    rating: 4.8,
    reviews: 156,
    distance: '3.1 km',
    available: true,
    icon: '👩‍🔧',
  },
  {
    id: '3',
    name: 'Amit Patel',
    experience: '12 years experience',
    rating: 5.0,
    reviews: 412,
    distance: '1.8 km',
    available: false,
    icon: '👨‍🔧',
  },
  {
    id: '4',
    name: 'Neha Gupta',
    experience: '6 years experience',
    rating: 4.7,
    reviews: 198,
    distance: '2.9 km',
    available: true,
    icon: '👩‍🔧',
  },
];

export const mockOffers = [
  {
    id: '1',
    code: 'SAVE50',
    discount: '50%',
    description: 'On first service booking',
    expiryDays: 7,
  },
  {
    id: '2',
    code: 'REFER100',
    discount: '₹100',
    description: 'Referral bonus per friend',
    expiryDays: 30,
  },
  {
    id: '3',
    code: 'SUMMER30',
    discount: '30%',
    description: 'On AC services only',
    expiryDays: 15,
  },
];

export const mockBookings = [
  {
    id: '1',
    service: 'AC Repair Service',
    date: 'Tomorrow, 2:00 PM',
    status: 'upcoming' as const,
    amount: 249,
    professional: 'Raj Kumar',
  },
  {
    id: '2',
    service: 'Plumbing Fix',
    date: 'Dec 15, 2024',
    status: 'completed' as const,
    amount: 199,
    professional: 'Priya Singh',
  },
  {
    id: '3',
    service: 'Electrical Wiring',
    date: 'Dec 10, 2024',
    status: 'completed' as const,
    amount: 449,
    professional: 'Amit Patel',
  },
];

export const mockReminders = [
  {
    id: '1',
    title: 'AC Maintenance Due',
    description: 'Your AC needs seasonal servicing',
    icon: '❄️',
  },
  {
    id: '2',
    title: 'Pest Control Reminder',
    description: 'Schedule regular pest control',
    icon: '🐛',
  },
  {
    id: '3',
    title: 'Plumbing Check',
    description: 'Check for water leaks',
    icon: '💧',
  },
];

export const mockPromos = [
  { title: '50% OFF', subtitle: 'On AC Repair Services', icon: '❄️' },
  { title: 'FREE INSTALL', subtitle: 'Kitchen Appliances', icon: '🍳' },
  { title: 'REFERRAL BONUS', subtitle: 'Get ₹500 credits', icon: '🎁' },
];
