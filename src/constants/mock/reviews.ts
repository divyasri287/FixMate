export interface Review {
  id: string;
  authorName: string;
  rating: number;
  title: string;
  description: string;
  date: string;
  verified: boolean;
  helpfulCount: number;
  icon: string;
}

export const REVIEWS: Review[] = [
  {
    id: 'r1',
    authorName: 'John Sharma',
    rating: 5,
    title: 'Excellent service and very professional',
    description: 'The electrician was very professional and completed the work quickly. Highly recommended!',
    date: '2 days ago',
    verified: true,
    helpfulCount: 45,
    icon: '👨‍💼',
  },
  {
    id: 'r2',
    authorName: 'Sarah Khan',
    rating: 4,
    title: 'Good service, fair pricing',
    description: 'The service was good and the pricing was reasonable. The technician explained everything clearly.',
    date: '1 week ago',
    verified: true,
    helpfulCount: 32,
    icon: '👩‍💼',
  },
  {
    id: 'r3',
    authorName: 'Rajesh Singh',
    rating: 5,
    title: 'Amazing work, highly satisfied',
    description: 'The quality of work was exceptional. The technician was punctual and very courteous.',
    date: '2 weeks ago',
    verified: true,
    helpfulCount: 67,
    icon: '👨‍💼',
  },
  {
    id: 'r4',
    authorName: 'Priya Verma',
    rating: 4,
    title: 'Professional and timely',
    description: 'Everything was done on time. The technician was very professional and friendly.',
    date: '3 weeks ago',
    verified: true,
    helpfulCount: 28,
    icon: '👩‍💼',
  },
  {
    id: 'r5',
    authorName: 'Amit Patel',
    rating: 5,
    title: 'Perfect service',
    description: 'Cannot ask for better service. Highly professional and would definitely book again.',
    date: '1 month ago',
    verified: true,
    helpfulCount: 54,
    icon: '👨‍💼',
  },
];
