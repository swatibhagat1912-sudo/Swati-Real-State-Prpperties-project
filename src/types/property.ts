export type Language = 'en' | 'hi';

export type ListingStatus = 'For Sale' | 'For Rent';

export type PropertyCategoryId =
  | 'single-family'
  | 'luxury-villas'
  | 'apartments-condos'
  | 'townhouses'
  | 'residential-land'
  | 'commercial'
  | 'office-spaces'
  | 'multi-family'
  | 'vacation-homes'
  | 'new-construction';

export type PropertyFeature =
  | 'Swimming Pool'
  | 'Garden'
  | 'Smart Home'
  | 'Waterfront'
  | 'Mountain View'
  | 'Furnished'
  | 'Pet Friendly'
  | 'Parking'
  | 'New Construction';

export type SortOption = 'popular' | 'price-asc' | 'price-desc' | 'newest';

export type ActivePage =
  | 'home'
  | 'buy'
  | 'rent'
  | 'sell'
  | 'commercial'
  | 'luxury'
  | 'developments'
  | 'about'
  | 'contact'
  | 'property-detail';

export interface Property {
  id: string;
  title: string;
  titleHi: string;
  city: string;
  state: string;
  zip: string;
  address: string;
  price: number;
  status: ListingStatus;
  category: PropertyCategoryId;
  categoryLabel: string;
  categoryLabelHi: string;
  beds: number;
  baths: number;
  sqft: number;
  garage: number;
  yearBuilt: number;
  popularityScore: number;
  isLuxury?: boolean;
  isNewDevelopment?: boolean;
  isCommercial?: boolean;
  commercialSubType?: string;
  commercialSubTypeHi?: string;
  images: string[];
  description: string;
  descriptionHi: string;
  features: PropertyFeature[];
  amenities: string[];
  amenitiesHi: string[];
  coordinates: { lat: number; lng: number };
  architecturalStyle: string;
  architecturalStyleHi: string;
  lotSize: string;
  agentId: string;
}

export interface PropertyCategory {
  id: PropertyCategoryId;
  nameEn: string;
  nameHi: string;
  descriptionEn: string;
  descriptionHi: string;
  image: string;
  count: number;
}

export interface CommercialCategory {
  id: string;
  nameEn: string;
  nameHi: string;
  descriptionEn: string;
  descriptionHi: string;
  capRate: string;
}

export interface Agent {
  id: string;
  name: string;
  initials: string;
  titleEn: string;
  titleHi: string;
  phone: string;
  email: string;
  areasEn: string;
  areasHi: string;
  experienceYears: number;
  volumeClosed: string;
  bioEn: string;
  bioHi: string;
  languages: string;
  accentColor: string;
}

export interface Testimonial {
  id: string;
  name: string;
  initials: string;
  location: string;
  roleEn: string;
  roleHi: string;
  rating: number;
  reviewEn: string;
  reviewHi: string;
}

export interface FilterState {
  query: string;
  status: 'All' | ListingStatus;
  category: 'All' | PropertyCategoryId;
  minPrice: string;
  maxPrice: string;
  minBeds: string;
  minBaths: string;
  minSqft: string;
  minGarage: string;
  minYear: string;
  features: PropertyFeature[];
  sortBy: SortOption;
}
