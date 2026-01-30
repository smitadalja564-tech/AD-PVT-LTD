
import { MovementType, ProductStatus, Category, Product, Movement } from './types';

export const INITIAL_CATEGORIES: Category[] = [
  { id: '1', name: 'Electronics' },
  { id: '2', name: 'Furniture' },
  { id: '3', name: 'Office Supplies' },
];

export const INITIAL_PRODUCTS: Product[] = [
  {
    id: 'p1',
    name: 'MacBook Pro 14"',
    sku: 'AAPL-MBP-14',
    categoryId: '1',
    price: 1999,
    stockQuantity: 15,
    reorderLevel: 5,
    status: ProductStatus.ACTIVE,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: 'p2',
    name: 'Ergonomic Desk Chair',
    sku: 'FUR-CHR-01',
    categoryId: '2',
    price: 299,
    stockQuantity: 4,
    reorderLevel: 5,
    status: ProductStatus.ACTIVE,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  }
];

export const INITIAL_MOVEMENTS: Movement[] = [
  {
    id: 'm1',
    productId: 'p1',
    quantity: 15,
    type: MovementType.IN,
    reason: 'Initial Stock',
    timestamp: new Date().toISOString(),
  },
  {
    id: 'm2',
    productId: 'p2',
    quantity: 4,
    type: MovementType.IN,
    reason: 'Initial Stock',
    timestamp: new Date().toISOString(),
  }
];

export const REASONS = [
  'Restock',
  'Sale',
  'Return',
  'Damaged',
  'Correction',
  'Initial Stock',
  'Promotion'
];
