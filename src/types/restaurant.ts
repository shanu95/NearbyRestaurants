export interface Coordinates {
  latitude: number;
  longitude: number;
}

export interface Restaurant {
  id: string;
  name: string;
  rating: number;
  address: string;
  cuisine: string;
  imageUrl: string;
  coordinates: Coordinates;
  discount?: string;
  priceRange: '$' | '$$' | '$$$' | '$$$$';
  isOpen: boolean;
  distance?: number;
}

export type SortMode = 'distance' | 'rating';

export type FilterCategory =
  | 'All'
  | 'Cuisines'
  | 'Caffe'
  | 'Restaurants'
  | 'Offers';
