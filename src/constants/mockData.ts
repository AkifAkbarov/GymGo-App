export interface Gym {
  id: string;
  name: string;
  address: string;
  latitude: number;
  longitude: number;
  pricePerMinute: number; // in AZN
  imageURL: string;
  amenities: string[];
  openingHours: string;
  description: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  balance: number; // in AZN
}

export const GYMS: Gym[] = [
  {
    id: '1',
    name: 'Baku Fit',
    address: 'Nizami St, Baku',
    latitude: 40.3772,
    longitude: 49.8452,
    pricePerMinute: 0.10,
    imageURL: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=1470&auto=format&fit=crop',
    amenities: ['Wi-Fi', 'Showers', 'Lockers'],
    openingHours: '08:00 - 22:00',
    description: 'A great place for beginners with all essential equipment.',
  },
  {
    id: '2',
    name: 'Caspian Power Gym',
    address: 'Neftchilar Ave, Baku',
    latitude: 40.3685,
    longitude: 49.8350,
    pricePerMinute: 0.15,
    imageURL: 'https://images.unsplash.com/photo-1571902943202-507ec2618e8f?q=80&w=1375&auto=format&fit=crop',
    amenities: ['Pool', 'Sauna', 'Wi-Fi', 'Parking'],
    openingHours: '07:00 - 23:00',
    description: 'Premium gym with swimming pool and sauna facilities.',
  },
  {
    id: '3',
    name: 'Flame Towers Fitness',
    address: 'Mehdi Huseyn St, Baku',
    latitude: 40.3594,
    longitude: 49.8265,
    pricePerMinute: 0.25,
    imageURL: 'https://images.unsplash.com/photo-1576678927484-cc907957088c?q=80&w=1374&auto=format&fit=crop',
    amenities: ['Pool', 'Spa', 'Personal Training', 'Cafe'],
    openingHours: '24/7',
    description: 'Luxury fitness center with panoramic views of the city.',
  },
  {
    id: '4',
    name: 'Ganjlik Mall Gym',
    address: 'Fatali Khan Khoyski, Baku',
    latitude: 40.3995,
    longitude: 49.8530,
    pricePerMinute: 0.12,
    imageURL: 'https://images.unsplash.com/photo-1593079831268-3381b0db4a77?q=80&w=1469&auto=format&fit=crop',
    amenities: ['Crossfit Zone', 'Showers', 'Juice Bar'],
    openingHours: '09:00 - 22:00',
    description: 'Spacious gym located inside the mall with modern equipment.',
  },
  {
    id: '5',
    name: 'Port Baku Health Club',
    address: 'Neftchilar Ave, Baku',
    latitude: 40.3755,
    longitude: 49.8630,
    pricePerMinute: 0.30,
    imageURL: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=1470&auto=format&fit=crop',
    amenities: ['Pool', 'Spa', 'Tennis Court', 'Yoga Studio'],
    openingHours: '06:00 - 00:00',
    description: 'Exclusive health club offering top-tier amenities and classes.',
  },
];

export const MOCK_USER: User = {
  id: 'u1',
  name: 'Akif Akbarov',
  email: 'akif@example.com',
  balance: 50.00,
};
