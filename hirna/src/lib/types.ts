export type OfferType = 'Internship' | 'Apprenticeship' | 'Full-time' | 'Part-time';

export interface Company {
  id: string;
  name: string;
  logoUrl?: string;
  location: string;
}

export interface Offer {
  id: string;
  title: string;
  company: Company;
  type: OfferType;
  location: string;
  tags: string[];
  postedAt: string; // ISO date
  stipend?: number; // monthly or salary min
  description: string;
}

