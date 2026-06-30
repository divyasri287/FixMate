export interface Address {
  id: string;
  type: 'home' | 'office' | 'other';
  title: string;
  fullAddress: string;
  zipCode: string;
  landmark?: string;
  isDefault: boolean;
  icon: string;
}

export const ADDRESSES: Address[] = [
  {
    id: 'a1',
    type: 'home',
    title: 'Home',
    fullAddress: '123 Main Street, Apartment 4B, Downtown District',
    zipCode: '110001',
    landmark: 'Near Central Park',
    isDefault: true,
    icon: '🏠',
  },
  {
    id: 'a2',
    type: 'office',
    title: 'Office',
    fullAddress: '456 Business Avenue, Building A, Tech Park',
    zipCode: '110002',
    landmark: 'Next to Metro Station',
    isDefault: false,
    icon: '🏢',
  },
  {
    id: 'a3',
    type: 'other',
    title: 'Brother\'s Place',
    fullAddress: '789 Residential Lane, Tower 5, Green City',
    zipCode: '110003',
    landmark: 'Corner of Main & Oak Street',
    isDefault: false,
    icon: '📍',
  },
];
