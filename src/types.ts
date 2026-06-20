export interface Property {
  id: number;
  title: string;
  description: string;
  price: string;
  address: string;
  city: string;
  state: string;
  zipCode: string;
  bedrooms: number;
  bathrooms: number;
  squareFeet: number;
  imageUrl: string;
  type: 'sale' | 'rent';
  propertyType: string;
  status: string;
  createdAt: string;
}

export interface Inquiry {
  id: number;
  propertyId: number;
  userId: number;
  message: string;
  createdAt: string;
}

export interface User {
  id: number;
  uid: string;
  email: string;
  displayName: string | null;
  photoURL: string | null;
  createdAt: string;
}
