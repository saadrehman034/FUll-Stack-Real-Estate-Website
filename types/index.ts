export interface Property {
  id: string;
  title: string;
  slug: string;
  price: number;
  pricePerSqft?: number;
  location: string;
  city: string;
  state: string;
  bedrooms: number;
  bathrooms: number;
  areaSqft: number;
  lotSizeSqft?: number;
  propertyType: "villa" | "penthouse" | "mansion" | "estate" | "apartment";
  status: "for-sale" | "for-rent" | "sold";
  images: string[];
  description: string;
  features: string[];
  coordinates: { lat: number; lng: number };
  agent: Agent;
  yearBuilt?: number;
  garage?: number;
  pool?: boolean;
  createdAt: string;
  isNew?: boolean;
  isFeatured?: boolean;
}

export interface Agent {
  id: string;
  name: string;
  title: string;
  photo: string;
  phone: string;
  email: string;
  bio: string;
  salesCount: number;
  listings: number;
  specialties?: string[];
}

export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content?: string;
  coverImage: string;
  author: string;
  authorPhoto?: string;
  publishedAt: string;
  category: string;
  readTime: string;
  tags?: string[];
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  avatar: string;
  content: string;
  rating: number;
  property: string;
}

export interface SearchFilters {
  location: string;
  minPrice: number;
  maxPrice: number;
  bedrooms: number | null;
  propertyType: string;
  status: "for-sale" | "for-rent" | "all";
}

export interface MapProperty {
  id: string;
  title: string;
  price: number;
  coordinates: { lat: number; lng: number };
  image: string;
  city: string;
}
