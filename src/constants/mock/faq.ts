export interface FAQ {
  id: string;
  question: string;
  answer: string;
}

export const FAQ_DATA: FAQ[] = [
  {
    id: 'f1',
    question: 'How are technicians verified?',
    answer: 'All our technicians go through a rigorous verification process including background checks, skill assessments, and customer reviews. Look for the verified badge on their profile.',
  },
  {
    id: 'f2',
    question: 'What if I am not satisfied with the service?',
    answer: 'We offer a satisfaction guarantee. If you are not happy with the service, we will provide a free rework or full refund within 7 days of service completion.',
  },
  {
    id: 'f3',
    question: 'Are spare parts included in the service cost?',
    answer: 'No, spare parts are usually charged separately. The technician will provide an estimate for parts before starting work.',
  },
  {
    id: 'f4',
    question: 'Can I reschedule my booking?',
    answer: 'Yes, you can reschedule your booking up to 2 hours before the appointment time through the app without any penalty.',
  },
  {
    id: 'f5',
    question: 'What warranty do you provide?',
    answer: 'We provide a 30-day warranty on labor for most services. Extended warranties are available for selected services.',
  },
  {
    id: 'f6',
    question: 'How do I track my technician?',
    answer: 'Once the technician starts their journey, you will receive live tracking updates and can see their exact location on the map.',
  },
  {
    id: 'f7',
    question: 'What payment methods are accepted?',
    answer: 'We accept all major payment methods including UPI, debit cards, credit cards, and digital wallets.',
  },
  {
    id: 'f8',
    question: 'Can I request a specific technician?',
    answer: 'Yes, if your preferred technician is available, you can specifically request them during booking.',
  },
];
