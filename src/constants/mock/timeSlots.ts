export interface TimeSlot {
  id: string;
  time: string;
  period: 'morning' | 'afternoon' | 'evening' | 'night';
  available: boolean;
  price?: number;
}

export const TIME_SLOTS: TimeSlot[] = [
  // Morning
  { id: 'tm1', time: '08:00 AM', period: 'morning', available: true },
  { id: 'tm2', time: '09:00 AM', period: 'morning', available: true },
  { id: 'tm3', time: '10:00 AM', period: 'morning', available: false },
  { id: 'tm4', time: '11:00 AM', period: 'morning', available: true },

  // Afternoon
  { id: 'ta1', time: '12:00 PM', period: 'afternoon', available: true },
  { id: 'ta2', time: '01:00 PM', period: 'afternoon', available: true },
  { id: 'ta3', time: '02:00 PM', period: 'afternoon', available: false },
  { id: 'ta4', time: '03:00 PM', period: 'afternoon', available: true },

  // Evening
  { id: 'te1', time: '04:00 PM', period: 'evening', available: true },
  { id: 'te2', time: '05:00 PM', period: 'evening', available: true },
  { id: 'te3', time: '06:00 PM', period: 'evening', available: true },
  { id: 'te4', time: '07:00 PM', period: 'evening', available: false },

  // Night
  { id: 'tn1', time: '08:00 PM', period: 'night', available: true },
  { id: 'tn2', time: '09:00 PM', period: 'night', available: true },
];

export const PERIOD_INFO = {
  morning: { icon: '🌅', label: 'Morning', hours: '08:00 AM - 12:00 PM' },
  afternoon: { icon: '☀️', label: 'Afternoon', hours: '12:00 PM - 04:00 PM' },
  evening: { icon: '🌆', label: 'Evening', hours: '04:00 PM - 08:00 PM' },
  night: { icon: '🌙', label: 'Night', hours: '08:00 PM - 10:00 PM' },
};
