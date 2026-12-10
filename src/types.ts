export interface Product {
  id: string;
  name: string;
  badge?: string;
  subtitle?: string;
  description: string;
  image: string;
  availability: string;
  popular?: boolean;
}

export interface Review {
  id: string;
  author: string;
  reviewsCount: number;
  stars: number;
  date: string;
  comment: string;
  avatarUrl?: string;
}

export interface FAQ {
  id: string;
  question: string;
  answer: string;
}

export interface ServiceArea {
  id: string;
  name: string;
}

export interface PaymentMethod {
  id: string;
  name: string;
  iconType: 'pix' | 'money' | 'card' | 'social_gas' | 'brb_gas';
  badgeText?: string;
}

export interface DepotLocation {
  id: string;
  unitLabel: string;
  shortLabel: string;
  name: string;
  region: string;
  category?: string;
  rating?: string;
  ratingCount?: number;
  address?: string;
  hours: string;
  phone: string;
  phoneTel: string;
  whatsapp?: string;
  whatsappLink?: string;
  extraPhone?: string;
  extraPhoneTel?: string;
  isMain?: boolean;
  mapQuery: string;
  mapsUrl: string;
}
