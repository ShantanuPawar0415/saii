export interface Product {
  id: string;
  name: string;
  category: 'Sofas' | 'Beds' | 'Wardrobes' | 'Dining Tables' | 'Office Furniture';
  price: number;
  image: string;
  description: string;
  rating: number;
  reviewsCount: number;
  features: string[];
  dimensions: string;
  materials: string[];
  colors: string[];
  isFeatured?: boolean;
}

export interface CategoryInfo {
  name: 'Sofas' | 'Beds' | 'Wardrobes' | 'Dining Tables' | 'Office Furniture';
  description: string;
  count: number;
  image: string;
  featuredProductIds: string[];
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  location: string;
  rating: number;
  comment: string;
  avatar: string;
  date: string;
}

export interface GalleryItem {
  id: string;
  image: string;
  title: string;
  subtitle: string;
  category: string;
}

export interface FeatureItem {
  id: string;
  title: string;
  description: string;
  iconName: string; // matches Lucide-react icon names
}
