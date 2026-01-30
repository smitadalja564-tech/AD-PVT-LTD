
export enum MovementType {
  IN = 'IN',
  OUT = 'OUT',
  ADJUSTMENT = 'ADJUSTMENT'
}

export enum ProductStatus {
  ACTIVE = 'Active',
  INACTIVE = 'Inactive'
}

export interface Category {
  id: string;
  name: string;
}

export interface Product {
  id: string;
  name: string;
  sku: string;
  categoryId: string;
  price: number;
  stockQuantity: number;
  reorderLevel: number;
  status: ProductStatus;
  createdAt: string;
  updatedAt: string;
}

export interface Movement {
  id: string;
  productId: string;
  quantity: number;
  type: MovementType;
  reason: string;
  timestamp: string;
}

export interface User {
  name: string;
  isAuthenticated: boolean;
}

export interface AppSettings {
  companyName: string;
  darkMode: boolean;
}
