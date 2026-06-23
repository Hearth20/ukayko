export type ProductCondition = 'Brandnew' | 'Ukay Good' | 'Ukay Fair';

export type ProductCategory =
  | 'Tops'
  | 'Bottoms'
  | 'Dresses'
  | 'Outerwear'
  | 'Shoes'
  | 'Bags'
  | 'Accessories';

export type ProductSize = 'XS' | 'S' | 'M' | 'L' | 'XL' | 'XXL' | 'Free Size' | '5' | '6' | '7' | '8' | '9' | '10';

export interface Product {
  id: string;
  name: string;
  brand: string;
  category: ProductCategory;
  condition: ProductCondition;
  price: number;
  originalPrice?: number;
  sizes: ProductSize[];
  images: string[];
  description: string;
  tags: string[];
  isNew?: boolean;
  isFeatured?: boolean;
  soldCount: number;
}

export interface CartItem {
  product: Product;
  quantity: number;
  selectedSize: ProductSize;
}

export interface FilterState {
  category: ProductCategory | 'All';
  condition: ProductCondition | 'All';
  size: ProductSize | 'All';
  minPrice: number;
  maxPrice: number;
  searchQuery: string;
  sortBy: 'newest' | 'price-asc' | 'price-desc' | 'popular';
}

export interface CheckoutForm {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  address: string;
  barangay: string;
  city: string;
  province: string;
  zipCode: string;
  paymentMethod: 'gcash' | 'cod' | 'maya';
  notes: string;
}
