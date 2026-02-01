export interface Listing {
  id: string;
  title: string;
  rent: number;
  deposit: number;
  location: string;
  city: string;
  area: string;
  image: string;
  roomType: 'single' | 'shared' | '1bhk' | '2bhk';
  furnished: boolean;
  allowedFor: string[];
  availableFrom: string;
  description: string;
  amenities: string[];
  rules: string[];
  ownerName: string;
  ownerContact: string;
  posted: string;
}

export const mockListings: Listing[] = [
  {
    id: '1',
    title: 'Spacious Single Room in Koramangala',
    rent: 12000,
    deposit: 24000,
    location: 'Koramangala 5th Block',
    city: 'Bangalore',
    area: 'Koramangala',
    image: 'https://images.unsplash.com/photo-1662454419736-de132ff75638?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBhcGFydG1lbnQlMjBiZWRyb29tfGVufDF8fHx8MTc2Njk5NDY1Nnww&ixlib=rb-4.1.0&q=80&w=1080',
    roomType: 'single',
    furnished: true,
    allowedFor: ['Students', 'Working Professionals'],
    availableFrom: '2025-02-01',
    description: 'Well-maintained single room with attached bathroom in a premium locality. Close to IT parks and metro station.',
    amenities: ['WiFi', 'AC', 'Washing Machine', 'Parking', 'Security', 'Kitchen'],
    rules: ['No smoking', 'No pets', 'Visitors allowed till 10 PM'],
    ownerName: 'Rajesh Kumar',
    ownerContact: '+91 98765 43210',
    posted: '2 days ago',
  },
  {
    id: '2',
    title: 'Affordable Shared Room near Andheri',
    rent: 8000,
    deposit: 16000,
    location: 'Andheri West',
    city: 'Mumbai',
    area: 'Andheri',
    image: 'https://images.unsplash.com/photo-1630233792725-5d6a2413e3c8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyZW50YWwlMjByb29tJTIwaW50ZXJpb3J8ZW58MXx8fHwxNzY3MDExNjYzfDA&ixlib=rb-4.1.0&q=80&w=1080',
    roomType: 'shared',
    furnished: true,
    allowedFor: ['Students', 'Working Professionals'],
    availableFrom: '2025-01-15',
    description: 'Clean and comfortable shared accommodation with all basic amenities. Perfect for budget-conscious individuals.',
    amenities: ['WiFi', 'Cooler', 'Kitchen', 'Security'],
    rules: ['No smoking', 'Guests by prior notice only'],
    ownerName: 'Priya Sharma',
    ownerContact: '+91 98123 45678',
    posted: '5 days ago',
  },
  {
    id: '3',
    title: 'Luxury 1BHK for Couples in Gurgaon',
    rent: 18000,
    deposit: 36000,
    location: 'DLF Phase 2',
    city: 'Delhi NCR',
    area: 'Gurgaon',
    image: 'https://images.unsplash.com/photo-1662454419736-de132ff75638?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBhcGFydG1lbnQlMjBiZWRyb29tfGVufDF8fHx8MTc2Njk5NDY1Nnww&ixlib=rb-4.1.0&q=80&w=1080',
    roomType: '1bhk',
    furnished: true,
    allowedFor: ['Couples', 'Working Professionals'],
    availableFrom: '2025-02-10',
    description: 'Premium 1BHK apartment with modern amenities in a gated community. Ideal for couples and small families.',
    amenities: ['WiFi', 'AC', 'Washing Machine', 'Parking', 'Gym', 'Security', 'Power Backup'],
    rules: ['No smoking', 'Pets allowed with approval', 'Maintenance charges extra'],
    ownerName: 'Amit Singh',
    ownerContact: '+91 91234 56789',
    posted: '1 week ago',
  },
  {
    id: '4',
    title: 'Modern Single Room in Whitefield',
    rent: 10000,
    deposit: 20000,
    location: 'Whitefield Main Road',
    city: 'Bangalore',
    area: 'Whitefield',
    image: 'https://images.unsplash.com/photo-1630233792725-5d6a2413e3c8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyZW50YWwlMjByb29tJTIwaW50ZXJpb3J8ZW58MXx8fHwxNzY3MDExNjYzfDA&ixlib=rb-4.1.0&q=80&w=1080',
    roomType: 'single',
    furnished: true,
    allowedFor: ['Working Professionals'],
    availableFrom: '2025-01-20',
    description: 'Well-ventilated room with separate entrance. Walking distance to tech parks.',
    amenities: ['WiFi', 'AC', 'Kitchen', 'Parking', 'Security'],
    rules: ['No smoking', 'No pets', 'Visitors allowed till 11 PM'],
    ownerName: 'Sunita Reddy',
    ownerContact: '+91 99876 54321',
    posted: '3 days ago',
  },
  {
    id: '5',
    title: 'Budget Shared Room for Students',
    rent: 6000,
    deposit: 12000,
    location: 'Powai',
    city: 'Mumbai',
    area: 'Powai',
    image: 'https://images.unsplash.com/photo-1662454419736-de132ff75638?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBhcGFydG1lbnQlMjBiZWRyb29tfGVufDF8fHx8MTc2Njk5NDY1Nnww&ixlib=rb-4.1.0&q=80&w=1080',
    roomType: 'shared',
    furnished: true,
    allowedFor: ['Students'],
    availableFrom: '2025-01-25',
    description: 'Student-friendly accommodation near colleges and universities. Safe and secure environment.',
    amenities: ['WiFi', 'Study Table', 'Kitchen', 'Security'],
    rules: ['No smoking', 'Quiet hours after 11 PM'],
    ownerName: 'Meena Patel',
    ownerContact: '+91 98234 56789',
    posted: '4 days ago',
  },
  {
    id: '6',
    title: 'Spacious 2BHK for Family',
    rent: 25000,
    deposit: 50000,
    location: 'Indiranagar',
    city: 'Bangalore',
    area: 'Indiranagar',
    image: 'https://images.unsplash.com/photo-1630233792725-5d6a2413e3c8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyZW50YWwlMjByb29tJTIwaW50ZXJpb3J8ZW58MXx8fHwxNzY3MDExNjYzfDA&ixlib=rb-4.1.0&q=80&w=1080',
    roomType: '2bhk',
    furnished: true,
    allowedFor: ['Couples', 'Families'],
    availableFrom: '2025-02-15',
    description: 'Large 2BHK with balcony and all modern amenities. Perfect for families.',
    amenities: ['WiFi', 'AC', 'Washing Machine', 'Parking', 'Gym', 'Security', 'Kids Play Area'],
    rules: ['No smoking in common areas', 'Pets welcome', 'Maintenance charges included'],
    ownerName: 'Vikram Mehta',
    ownerContact: '+91 97654 32109',
    posted: '1 day ago',
  },
];

export const cities = [
  { name: 'Bangalore', image: 'https://images.unsplash.com/photo-1697130383976-38f28c444292?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiYW5nYWxvcmUlMjBjaXR5fGVufDF8fHx8MTc2Njk4OTcwMHww&ixlib=rb-4.1.0&q=80&w=1080', properties: 1250 },
  { name: 'Mumbai', image: 'https://images.unsplash.com/photo-1601961405399-801fb1f34581?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtdW1iYWklMjBjaXR5fGVufDF8fHx8MTc2NzAxMTY2M3ww&ixlib=rb-4.1.0&q=80&w=1080', properties: 980 },
  { name: 'Delhi NCR', image: 'https://images.unsplash.com/photo-1587474260584-136574528ed5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkZWxoaSUyMGNpdHl8ZW58MXx8fHwxNzY3MDExNjY0fDA&ixlib=rb-4.1.0&q=80&w=1080', properties: 870 },
  { name: 'Pune', image: 'https://images.unsplash.com/photo-1641122098360-13e4442bb539?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjBjaXR5JTIwc2t5bGluZXxlbnwxfHx8fDE3NjcwMDQ4MjR8MA&ixlib=rb-4.1.0&q=80&w=1080', properties: 650 },
  { name: 'Hyderabad', image: 'https://images.unsplash.com/photo-1641122098360-13e4442bb539?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjBjaXR5JTIwc2t5bGluZXxlbnwxfHx8fDE3NjcwMDQ4MjR8MA&ixlib=rb-4.1.0&q=80&w=1080', properties: 540 },
  { name: 'Chennai', image: 'https://images.unsplash.com/photo-1641122098360-13e4442bb539?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjBjaXR5JTIwc2t5bGluZXxlbnwxfHx8fDE3NjcwMDQ4MjR8MA&ixlib=rb-4.1.0&q=80&w=1080', properties: 420 },
];
