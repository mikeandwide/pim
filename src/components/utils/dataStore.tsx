import { useState, useEffect } from 'react';

// Core data interfaces
export interface ProductVariant {
  id: string;
  sku: string;
  colorName: string;
  colorCode: string;
  size: string;
  material?: string;
  stock: number;
  price: number;
  costPrice: number;
  weight?: number;
  dimensions?: {
    length: number;
    width: number;
    height: number;
  };
  barcode?: string;
  supplier?: string;
  lastRestocked?: string;
  minStockLevel: number;
  maxStockLevel: number;
}

export interface Product {
  id: string;
  name: string;
  description: string;
  category: 'SHIRT' | 'TROUSER' | 'BLAZER' | 'BOWTIE' | 'ACCESSORIES';
  brand?: string;
  basePrice: number;
  baseCostPrice: number;
  images: string[];
  variants: ProductVariant[];
  tags: string[];
  status: 'active' | 'inactive' | 'discontinued';
  createdAt: string;
  updatedAt: string;
  totalStock: number;
  totalValue: number;
  lowStockVariants: ProductVariant[];
  seasonality?: 'spring' | 'summer' | 'autumn' | 'winter' | 'all-season';
  care_instructions?: string;
  sizing_chart?: string;
  return_policy?: string;
  warranty?: string;
}

export interface Order {
  id: string;
  orderNumber: string;
  customer: {
    id: string;
    name: string;
    email: string;
    phone: string;
    address: {
      street: string;
      city: string;
      state: string;
      postalCode: string;
      country: string;
    };
  };
  items: Array<{
    productId: string;
    variantId: string;
    productName: string;
    variantSku: string;
    colorName: string;
    size: string;
    quantity: number;
    unitPrice: number;
    totalPrice: number;
  }>;
  subtotal: number;
  tax: number;
  shipping: number;
  discount: number;
  total: number;
  status: 'pending' | 'confirmed' | 'processing' | 'shipped' | 'delivered' | 'cancelled' | 'returned';
  paymentStatus: 'pending' | 'paid' | 'failed' | 'refunded' | 'partial';
  paymentMethod: 'credit_card' | 'debit_card' | 'upi' | 'net_banking' | 'cod' | 'wallet';
  shippingMethod: 'standard' | 'express' | 'overnight';
  trackingNumber?: string;
  estimatedDelivery?: string;
  actualDelivery?: string;
  createdAt: string;
  updatedAt: string;
  notes?: string;
}

export interface Customer {
  id: string;
  name: string;
  email: string;
  phone: string;
  address: {
    street: string;
    city: string;
    state: string;
    postalCode: string;
    country: string;
  };
  preferences?: {
    preferredCategories: string[];
    sizes: Record<string, string>;
    communicationPrefs: {
      email: boolean;
      sms: boolean;
      whatsapp: boolean;
    };
  };
  stats: {
    totalOrders: number;
    totalSpent: number;
    averageOrderValue: number;
    lastOrderDate?: string;
    lifetimeValue: number;
  };
  status: 'active' | 'inactive' | 'vip';
  createdAt: string;
  updatedAt: string;
  tags: string[];
}

export interface InventoryAlert {
  id: string;
  type: 'low_stock' | 'out_of_stock' | 'overstock' | 'expiry_warning';
  severity: 'low' | 'medium' | 'high' | 'critical';
  productId: string;
  variantId?: string;
  message: string;
  threshold?: number;
  currentValue?: number;
  createdAt: string;
  resolved: boolean;
  resolvedAt?: string;
}

export interface BusinessMetrics {
  totalProducts: number;
  totalVariants: number;
  totalValue: number;
  lowStockCount: number;
  outOfStockCount: number;
  totalOrders: number;
  pendingOrders: number;
  totalRevenue: number;
  monthlyRevenue: number;
  totalCustomers: number;
  activeCustomers: number;
  averageOrderValue: number;
  topSellingProducts: Array<{
    productId: string;
    productName: string;
    unitsSold: number;
    revenue: number;
  }>;
  topCategories: Array<{
    category: string;
    productCount: number;
    revenue: number;
  }>;
  recentActivity: Array<{
    type: 'order' | 'product' | 'inventory' | 'customer';
    message: string;
    timestamp: string;
    id: string;
  }>;
}

// Sample data with comprehensive structure - 40 menswear products
const initialProducts: Product[] = [
  // SHIRTS (10 products)
  {
    id: '1',
    name: 'Classic White Oxford Shirt',
    description: 'Premium quality white oxford shirt made from 100% cotton. Perfect for formal and business casual occasions.',
    category: 'SHIRT',
    brand: 'Premium Menswear',
    basePrice: 89.99,
    baseCostPrice: 45.00,
    images: [
      'https://images.unsplash.com/photo-1628263516427-a82107586790?w=400',
      'https://images.unsplash.com/photo-1602470520998-f4a52199a3d6?w=400'
    ],
    variants: [
      { id: 'v1', sku: 'SHR-WHT-S-001', colorName: 'White', colorCode: '#FFFFFF', size: 'S', material: '100% Cotton Oxford', stock: 15, price: 89.99, costPrice: 45.00, weight: 0.3, minStockLevel: 5, maxStockLevel: 50, lastRestocked: '2024-01-15' },
      { id: 'v2', sku: 'SHR-WHT-M-001', colorName: 'White', colorCode: '#FFFFFF', size: 'M', material: '100% Cotton Oxford', stock: 25, price: 89.99, costPrice: 45.00, weight: 0.3, minStockLevel: 5, maxStockLevel: 50, lastRestocked: '2024-01-15' },
      { id: 'v3', sku: 'SHR-WHT-L-001', colorName: 'White', colorCode: '#FFFFFF', size: 'L', material: '100% Cotton Oxford', stock: 30, price: 89.99, costPrice: 45.00, weight: 0.3, minStockLevel: 5, maxStockLevel: 50, lastRestocked: '2024-01-15' },
      { id: 'v4', sku: 'SHR-WHT-XL-001', colorName: 'White', colorCode: '#FFFFFF', size: 'XL', material: '100% Cotton Oxford', stock: 20, price: 89.99, costPrice: 45.00, weight: 0.3, minStockLevel: 5, maxStockLevel: 50, lastRestocked: '2024-01-15' }
    ],
    tags: ['formal', 'business', 'cotton', 'classic'],
    status: 'active',
    createdAt: '2024-01-01T00:00:00Z',
    updatedAt: '2024-01-15T10:30:00Z',
    totalStock: 90,
    totalValue: 8099.10,
    lowStockVariants: [],
    seasonality: 'all-season',
    care_instructions: 'Machine wash cold, tumble dry low, iron on medium heat',
    return_policy: '30-day return policy',
    warranty: '6 months against manufacturing defects'
  },
  {
    id: '2',
    name: 'Navy Blue Dress Shirt',
    description: 'Elegant navy blue dress shirt with French cuffs. Made from premium Egyptian cotton for ultimate comfort.',
    category: 'SHIRT',
    brand: 'Royal Collection',
    basePrice: 109.99,
    baseCostPrice: 55.00,
    images: [
      'https://images.unsplash.com/photo-1602810319428-019690571b5b?w=400',
      'https://images.unsplash.com/photo-1621072156002-e2fccdc0b176?w=400'
    ],
    variants: [
      { id: 'v5', sku: 'SHR-NVY-S-002', colorName: 'Navy Blue', colorCode: '#1B2951', size: 'S', material: '100% Egyptian Cotton', stock: 12, price: 109.99, costPrice: 55.00, weight: 0.35, minStockLevel: 5, maxStockLevel: 40, lastRestocked: '2024-01-20' },
      { id: 'v6', sku: 'SHR-NVY-M-002', colorName: 'Navy Blue', colorCode: '#1B2951', size: 'M', material: '100% Egyptian Cotton', stock: 22, price: 109.99, costPrice: 55.00, weight: 0.35, minStockLevel: 5, maxStockLevel: 40, lastRestocked: '2024-01-20' },
      { id: 'v7', sku: 'SHR-NVY-L-002', colorName: 'Navy Blue', colorCode: '#1B2951', size: 'L', material: '100% Egyptian Cotton', stock: 18, price: 109.99, costPrice: 55.00, weight: 0.35, minStockLevel: 5, maxStockLevel: 40, lastRestocked: '2024-01-20' },
      { id: 'v8', sku: 'SHR-NVY-XL-002', colorName: 'Navy Blue', colorCode: '#1B2951', size: 'XL', material: '100% Egyptian Cotton', stock: 15, price: 109.99, costPrice: 55.00, weight: 0.35, minStockLevel: 5, maxStockLevel: 40, lastRestocked: '2024-01-20' }
    ],
    tags: ['formal', 'egyptian-cotton', 'french-cuffs', 'premium'],
    status: 'active',
    createdAt: '2024-01-02T00:00:00Z',
    updatedAt: '2024-01-22T11:45:00Z',
    totalStock: 67,
    totalValue: 7369.33,
    lowStockVariants: [],
    seasonality: 'all-season',
    care_instructions: 'Machine wash cold, hang dry, iron on medium heat',
    return_policy: '30-day return policy',
    warranty: '6 months against manufacturing defects'
  },
  {
    id: '3',
    name: 'Striped Business Shirt',
    description: 'Professional striped shirt with classic fit. Perfect for office wear and business meetings.',
    category: 'SHIRT',
    brand: 'Business Elite',
    basePrice: 79.99,
    baseCostPrice: 40.00,
    images: [
      'https://images.unsplash.com/photo-1555274175-6cbf6f3b137b?w=400',
      'https://images.unsplash.com/photo-1618354691373-d851c5c3a990?w=400'
    ],
    variants: [
      { id: 'v9', sku: 'SHR-STR-S-003', colorName: 'White/Blue Stripe', colorCode: '#F8F9FA', size: 'S', material: '65% Cotton, 35% Polyester', stock: 8, price: 79.99, costPrice: 40.00, weight: 0.28, minStockLevel: 10, maxStockLevel: 45, lastRestocked: '2024-01-18' },
      { id: 'v10', sku: 'SHR-STR-M-003', colorName: 'White/Blue Stripe', colorCode: '#F8F9FA', size: 'M', material: '65% Cotton, 35% Polyester', stock: 16, price: 79.99, costPrice: 40.00, weight: 0.28, minStockLevel: 10, maxStockLevel: 45, lastRestocked: '2024-01-18' },
      { id: 'v11', sku: 'SHR-STR-L-003', colorName: 'White/Blue Stripe', colorCode: '#F8F9FA', size: 'L', material: '65% Cotton, 35% Polyester', stock: 20, price: 79.99, costPrice: 40.00, weight: 0.28, minStockLevel: 10, maxStockLevel: 45, lastRestocked: '2024-01-18' },
      { id: 'v12', sku: 'SHR-STR-XL-003', colorName: 'White/Blue Stripe', colorCode: '#F8F9FA', size: 'XL', material: '65% Cotton, 35% Polyester', stock: 12, price: 79.99, costPrice: 40.00, weight: 0.28, minStockLevel: 10, maxStockLevel: 45, lastRestocked: '2024-01-18' }
    ],
    tags: ['business', 'striped', 'office-wear', 'classic-fit'],
    status: 'active',
    createdAt: '2024-01-03T00:00:00Z',
    updatedAt: '2024-01-19T14:30:00Z',
    totalStock: 56,
    totalValue: 4479.44,
    lowStockVariants: [
      { id: 'v9', sku: 'SHR-STR-S-003', colorName: 'White/Blue Stripe', colorCode: '#F8F9FA', size: 'S', material: '65% Cotton, 35% Polyester', stock: 8, price: 79.99, costPrice: 40.00, weight: 0.28, minStockLevel: 10, maxStockLevel: 45, lastRestocked: '2024-01-18' }
    ],
    seasonality: 'all-season',
    care_instructions: 'Machine wash warm, tumble dry low, iron on low heat',
    return_policy: '30-day return policy',
    warranty: '6 months against manufacturing defects'
  },
  {
    id: '4',
    name: 'Casual Linen Shirt',
    description: 'Breathable linen shirt perfect for casual occasions and warm weather. Relaxed fit with natural texture.',
    category: 'SHIRT',
    brand: 'Summer Breeze',
    basePrice: 69.99,
    baseCostPrice: 35.00,
    images: [
      'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=400',
      'https://images.unsplash.com/photo-1614676471928-2ed0ad1061a4?w=400'
    ],
    variants: [
      { id: 'v13', sku: 'SHR-LIN-S-004', colorName: 'Natural Beige', colorCode: '#F5F5DC', size: 'S', material: '100% Linen', stock: 14, price: 69.99, costPrice: 35.00, weight: 0.25, minStockLevel: 8, maxStockLevel: 35, lastRestocked: '2024-01-25' },
      { id: 'v14', sku: 'SHR-LIN-M-004', colorName: 'Natural Beige', colorCode: '#F5F5DC', size: 'M', material: '100% Linen', stock: 21, price: 69.99, costPrice: 35.00, weight: 0.25, minStockLevel: 8, maxStockLevel: 35, lastRestocked: '2024-01-25' },
      { id: 'v15', sku: 'SHR-LIN-L-004', colorName: 'Natural Beige', colorCode: '#F5F5DC', size: 'L', material: '100% Linen', stock: 18, price: 69.99, costPrice: 35.00, weight: 0.25, minStockLevel: 8, maxStockLevel: 35, lastRestocked: '2024-01-25' },
      { id: 'v16', sku: 'SHR-LIN-XL-004', colorName: 'Natural Beige', colorCode: '#F5F5DC', size: 'XL', material: '100% Linen', stock: 13, price: 69.99, costPrice: 35.00, weight: 0.25, minStockLevel: 8, maxStockLevel: 35, lastRestocked: '2024-01-25' }
    ],
    tags: ['casual', 'linen', 'summer', 'breathable'],
    status: 'active',
    createdAt: '2024-01-04T00:00:00Z',
    updatedAt: '2024-01-26T09:20:00Z',
    totalStock: 66,
    totalValue: 4619.34,
    lowStockVariants: [],
    seasonality: 'summer',
    care_instructions: 'Machine wash cold, hang dry, iron while slightly damp',
    return_policy: '30-day return policy',
    warranty: '6 months against manufacturing defects'
  },
  {
    id: '5',
    name: 'Black Formal Shirt',
    description: 'Sophisticated black formal shirt with slim fit. Ideal for evening events and formal occasions.',
    category: 'SHIRT',
    brand: 'Evening Collection',
    basePrice: 94.99,
    baseCostPrice: 47.50,
    images: [
      'https://images.unsplash.com/photo-1594938328870-28aadb5452eb?w=400',
      'https://images.unsplash.com/photo-1618886487302-82fea1e5e63a?w=400'
    ],
    variants: [
      { id: 'v17', sku: 'SHR-BLK-S-005', colorName: 'Black', colorCode: '#000000', size: 'S', material: '95% Cotton, 5% Elastane', stock: 10, price: 94.99, costPrice: 47.50, weight: 0.32, minStockLevel: 6, maxStockLevel: 30, lastRestocked: '2024-01-22' },
      { id: 'v18', sku: 'SHR-BLK-M-005', colorName: 'Black', colorCode: '#000000', size: 'M', material: '95% Cotton, 5% Elastane', stock: 18, price: 94.99, costPrice: 47.50, weight: 0.32, minStockLevel: 6, maxStockLevel: 30, lastRestocked: '2024-01-22' },
      { id: 'v19', sku: 'SHR-BLK-L-005', colorName: 'Black', colorCode: '#000000', size: 'L', material: '95% Cotton, 5% Elastane', stock: 15, price: 94.99, costPrice: 47.50, weight: 0.32, minStockLevel: 6, maxStockLevel: 30, lastRestocked: '2024-01-22' },
      { id: 'v20', sku: 'SHR-BLK-XL-005', colorName: 'Black', colorCode: '#000000', size: 'XL', material: '95% Cotton, 5% Elastane', stock: 12, price: 94.99, costPrice: 47.50, weight: 0.32, minStockLevel: 6, maxStockLevel: 30, lastRestocked: '2024-01-22' }
    ],
    tags: ['formal', 'evening', 'slim-fit', 'stretch'],
    status: 'active',
    createdAt: '2024-01-05T00:00:00Z',
    updatedAt: '2024-01-23T16:45:00Z',
    totalStock: 55,
    totalValue: 5224.45,
    lowStockVariants: [],
    seasonality: 'all-season',
    care_instructions: 'Machine wash cold, hang dry, iron on low heat',
    return_policy: '30-day return policy',
    warranty: '6 months against manufacturing defects'
  },
  {
    id: '6',
    name: 'Checkered Casual Shirt',
    description: 'Smart casual checkered shirt with modern fit. Perfect for weekend outings and casual Fridays.',
    category: 'SHIRT',
    brand: 'Urban Style',
    basePrice: 64.99,
    baseCostPrice: 32.50,
    images: [
      'https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?w=400',
      'https://images.unsplash.com/photo-1621072156002-e2fccdc0b176?w=400'
    ],
    variants: [
      { id: 'v21', sku: 'SHR-CHK-S-006', colorName: 'Blue Check', colorCode: '#4169E1', size: 'S', material: '100% Cotton Flannel', stock: 9, price: 64.99, costPrice: 32.50, weight: 0.35, minStockLevel: 12, maxStockLevel: 40, lastRestocked: '2024-01-20' },
      { id: 'v22', sku: 'SHR-CHK-M-006', colorName: 'Blue Check', colorCode: '#4169E1', size: 'M', material: '100% Cotton Flannel', stock: 19, price: 64.99, costPrice: 32.50, weight: 0.35, minStockLevel: 12, maxStockLevel: 40, lastRestocked: '2024-01-20' },
      { id: 'v23', sku: 'SHR-CHK-L-006', colorName: 'Blue Check', colorCode: '#4169E1', size: 'L', material: '100% Cotton Flannel', stock: 16, price: 64.99, costPrice: 32.50, weight: 0.35, minStockLevel: 12, maxStockLevel: 40, lastRestocked: '2024-01-20' },
      { id: 'v24', sku: 'SHR-CHK-XL-006', colorName: 'Blue Check', colorCode: '#4169E1', size: 'XL', material: '100% Cotton Flannel', stock: 14, price: 64.99, costPrice: 32.50, weight: 0.35, minStockLevel: 12, maxStockLevel: 40, lastRestocked: '2024-01-20' }
    ],
    tags: ['casual', 'checkered', 'flannel', 'weekend'],
    status: 'active',
    createdAt: '2024-01-06T00:00:00Z',
    updatedAt: '2024-01-21T12:30:00Z',
    totalStock: 58,
    totalValue: 3769.42,
    lowStockVariants: [
      { id: 'v21', sku: 'SHR-CHK-S-006', colorName: 'Blue Check', colorCode: '#4169E1', size: 'S', material: '100% Cotton Flannel', stock: 9, price: 64.99, costPrice: 32.50, weight: 0.35, minStockLevel: 12, maxStockLevel: 40, lastRestocked: '2024-01-20' }
    ],
    seasonality: 'autumn',
    care_instructions: 'Machine wash warm, tumble dry low, iron on medium heat',
    return_policy: '30-day return policy',
    warranty: '6 months against manufacturing defects'
  },
  {
    id: '7',
    name: 'Denim Chambray Shirt',
    description: 'Classic denim chambray shirt with vintage appeal. Durable construction with authentic washed finish.',
    category: 'SHIRT',
    brand: 'Vintage Collection',
    basePrice: 74.99,
    baseCostPrice: 37.50,
    images: [
      'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=400',
      'https://images.unsplash.com/photo-1588359348347-9bc6cbbb689e?w=400'
    ],
    variants: [
      { id: 'v25', sku: 'SHR-DEN-S-007', colorName: 'Light Denim', colorCode: '#6F8FAF', size: 'S', material: '100% Cotton Denim', stock: 11, price: 74.99, costPrice: 37.50, weight: 0.4, minStockLevel: 8, maxStockLevel: 35, lastRestocked: '2024-01-24' },
      { id: 'v26', sku: 'SHR-DEN-M-007', colorName: 'Light Denim', colorCode: '#6F8FAF', size: 'M', material: '100% Cotton Denim', stock: 17, price: 74.99, costPrice: 37.50, weight: 0.4, minStockLevel: 8, maxStockLevel: 35, lastRestocked: '2024-01-24' },
      { id: 'v27', sku: 'SHR-DEN-L-007', colorName: 'Light Denim', colorCode: '#6F8FAF', size: 'L', material: '100% Cotton Denim', stock: 20, price: 74.99, costPrice: 37.50, weight: 0.4, minStockLevel: 8, maxStockLevel: 35, lastRestocked: '2024-01-24' },
      { id: 'v28', sku: 'SHR-DEN-XL-007', colorName: 'Light Denim', colorCode: '#6F8FAF', size: 'XL', material: '100% Cotton Denim', stock: 15, price: 74.99, costPrice: 37.50, weight: 0.4, minStockLevel: 8, maxStockLevel: 35, lastRestocked: '2024-01-24' }
    ],
    tags: ['casual', 'denim', 'vintage', 'chambray'],
    status: 'active',
    createdAt: '2024-01-07T00:00:00Z',
    updatedAt: '2024-01-25T08:15:00Z',
    totalStock: 63,
    totalValue: 4724.37,
    lowStockVariants: [],
    seasonality: 'spring',
    care_instructions: 'Machine wash cold, tumble dry low, iron on medium heat',
    return_policy: '30-day return policy',
    warranty: '6 months against manufacturing defects'
  },
  {
    id: '8',
    name: 'Polo Shirt Classic',
    description: 'Essential polo shirt with ribbed collar and cuffs. Made from soft pique cotton for comfortable all-day wear.',
    category: 'SHIRT',
    brand: 'Sport Elegance',
    basePrice: 54.99,
    baseCostPrice: 27.50,
    images: [
      'https://images.unsplash.com/photo-1586790170083-2f9ceadc732d?w=400',
      'https://images.unsplash.com/photo-1594938328870-28aadb5452eb?w=400'
    ],
    variants: [
      { id: 'v29', sku: 'SHR-POL-S-008', colorName: 'Navy', colorCode: '#1B2951', size: 'S', material: '100% Cotton Pique', stock: 22, price: 54.99, costPrice: 27.50, weight: 0.22, minStockLevel: 15, maxStockLevel: 60, lastRestocked: '2024-01-26' },
      { id: 'v30', sku: 'SHR-POL-M-008', colorName: 'Navy', colorCode: '#1B2951', size: 'M', material: '100% Cotton Pique', stock: 28, price: 54.99, costPrice: 27.50, weight: 0.22, minStockLevel: 15, maxStockLevel: 60, lastRestocked: '2024-01-26' },
      { id: 'v31', sku: 'SHR-POL-L-008', colorName: 'Navy', colorCode: '#1B2951', size: 'L', material: '100% Cotton Pique', stock: 32, price: 54.99, costPrice: 27.50, weight: 0.22, minStockLevel: 15, maxStockLevel: 60, lastRestocked: '2024-01-26' },
      { id: 'v32', sku: 'SHR-POL-XL-008', colorName: 'Navy', colorCode: '#1B2951', size: 'XL', material: '100% Cotton Pique', stock: 25, price: 54.99, costPrice: 27.50, weight: 0.22, minStockLevel: 15, maxStockLevel: 60, lastRestocked: '2024-01-26' }
    ],
    tags: ['polo', 'casual', 'sport', 'cotton-pique'],
    status: 'active',
    createdAt: '2024-01-08T00:00:00Z',
    updatedAt: '2024-01-27T10:45:00Z',
    totalStock: 107,
    totalValue: 5883.93,
    lowStockVariants: [],
    seasonality: 'all-season',
    care_instructions: 'Machine wash warm, tumble dry low, do not iron logo',
    return_policy: '30-day return policy',
    warranty: '6 months against manufacturing defects'
  },
  {
    id: '9',
    name: 'Performance Dress Shirt',
    description: 'Innovative performance dress shirt with moisture-wicking technology. Wrinkle-resistant and odor-free.',
    category: 'SHIRT',
    brand: 'Tech Wear',
    basePrice: 119.99,
    baseCostPrice: 60.00,
    images: [
      'https://images.unsplash.com/photo-1602810319428-019690571b5b?w=400',
      'https://images.unsplash.com/photo-1555274175-6cbf6f3b137b?w=400'
    ],
    variants: [
      { id: 'v33', sku: 'SHR-PER-S-009', colorName: 'Light Blue', colorCode: '#ADD8E6', size: 'S', material: '65% Cotton, 35% Performance Polyester', stock: 13, price: 119.99, costPrice: 60.00, weight: 0.28, minStockLevel: 8, maxStockLevel: 35, lastRestocked: '2024-01-23' },
      { id: 'v34', sku: 'SHR-PER-M-009', colorName: 'Light Blue', colorCode: '#ADD8E6', size: 'M', material: '65% Cotton, 35% Performance Polyester', stock: 19, price: 119.99, costPrice: 60.00, weight: 0.28, minStockLevel: 8, maxStockLevel: 35, lastRestocked: '2024-01-23' },
      { id: 'v35', sku: 'SHR-PER-L-009', colorName: 'Light Blue', colorCode: '#ADD8E6', size: 'L', material: '65% Cotton, 35% Performance Polyester', stock: 16, price: 119.99, costPrice: 60.00, weight: 0.28, minStockLevel: 8, maxStockLevel: 35, lastRestocked: '2024-01-23' },
      { id: 'v36', sku: 'SHR-PER-XL-009', colorName: 'Light Blue', colorCode: '#ADD8E6', size: 'XL', material: '65% Cotton, 35% Performance Polyester', stock: 14, price: 119.99, costPrice: 60.00, weight: 0.28, minStockLevel: 8, maxStockLevel: 35, lastRestocked: '2024-01-23' }
    ],
    tags: ['performance', 'moisture-wicking', 'wrinkle-resistant', 'tech'],
    status: 'active',
    createdAt: '2024-01-09T00:00:00Z',
    updatedAt: '2024-01-24T14:20:00Z',
    totalStock: 62,
    totalValue: 7439.38,
    lowStockVariants: [],
    seasonality: 'all-season',
    care_instructions: 'Machine wash cold, hang dry, no ironing needed',
    return_policy: '30-day return policy',
    warranty: '1 year against manufacturing defects'
  },
  {
    id: '10',
    name: 'Henley Long Sleeve',
    description: 'Comfortable henley shirt with button placket. Perfect for layering and casual weekend wear.',
    category: 'SHIRT',
    brand: 'Casual Comfort',
    basePrice: 49.99,
    baseCostPrice: 25.00,
    images: [
      'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=400',
      'https://images.unsplash.com/photo-1586790170083-2f9ceadc732d?w=400'
    ],
    variants: [
      { id: 'v37', sku: 'SHR-HEN-S-010', colorName: 'Heather Gray', colorCode: '#D3D3D3', size: 'S', material: '60% Cotton, 40% Polyester', stock: 16, price: 49.99, costPrice: 25.00, weight: 0.25, minStockLevel: 12, maxStockLevel: 50, lastRestocked: '2024-01-28' },
      { id: 'v38', sku: 'SHR-HEN-M-010', colorName: 'Heather Gray', colorCode: '#D3D3D3', size: 'M', material: '60% Cotton, 40% Polyester', stock: 24, price: 49.99, costPrice: 25.00, weight: 0.25, minStockLevel: 12, maxStockLevel: 50, lastRestocked: '2024-01-28' },
      { id: 'v39', sku: 'SHR-HEN-L-010', colorName: 'Heather Gray', colorCode: '#D3D3D3', size: 'L', material: '60% Cotton, 40% Polyester', stock: 21, price: 49.99, costPrice: 25.00, weight: 0.25, minStockLevel: 12, maxStockLevel: 50, lastRestocked: '2024-01-28' },
      { id: 'v40', sku: 'SHR-HEN-XL-010', colorName: 'Heather Gray', colorCode: '#D3D3D3', size: 'XL', material: '60% Cotton, 40% Polyester', stock: 18, price: 49.99, costPrice: 25.00, weight: 0.25, minStockLevel: 12, maxStockLevel: 50, lastRestocked: '2024-01-28' }
    ],
    tags: ['henley', 'casual', 'layering', 'weekend'],
    status: 'active',
    createdAt: '2024-01-10T00:00:00Z',
    updatedAt: '2024-01-29T11:30:00Z',
    totalStock: 79,
    totalValue: 3949.21,
    lowStockVariants: [],
    seasonality: 'all-season',
    care_instructions: 'Machine wash warm, tumble dry low, iron on low heat',
    return_policy: '30-day return policy',
    warranty: '6 months against manufacturing defects'
  },

  // TROUSERS (8 products)
  {
    id: '11',
    name: 'Navy Formal Trousers',
    description: 'Elegant navy formal trousers crafted from premium wool blend. Tailored fit with classic styling.',
    category: 'TROUSER',
    brand: 'Premium Menswear',
    basePrice: 119.99,
    baseCostPrice: 60.00,
    images: [
      'https://images.unsplash.com/photo-1729980634132-9ea41ebd77aa?w=400',
      'https://images.unsplash.com/photo-1506629905920-10e3a97f4645?w=400'
    ],
    variants: [
      { id: 'v41', sku: 'TRS-NVY-30-001', colorName: 'Navy', colorCode: '#1B2951', size: '30', material: '70% Wool, 30% Polyester', stock: 12, price: 119.99, costPrice: 60.00, weight: 0.8, minStockLevel: 3, maxStockLevel: 30, lastRestocked: '2024-01-10' },
      { id: 'v42', sku: 'TRS-NVY-32-001', colorName: 'Navy', colorCode: '#1B2951', size: '32', material: '70% Wool, 30% Polyester', stock: 18, price: 119.99, costPrice: 60.00, weight: 0.8, minStockLevel: 3, maxStockLevel: 30, lastRestocked: '2024-01-10' },
      { id: 'v43', sku: 'TRS-NVY-34-001', colorName: 'Navy', colorCode: '#1B2951', size: '34', material: '70% Wool, 30% Polyester', stock: 22, price: 119.99, costPrice: 60.00, weight: 0.8, minStockLevel: 3, maxStockLevel: 30, lastRestocked: '2024-01-10' },
      { id: 'v44', sku: 'TRS-NVY-36-001', colorName: 'Navy', colorCode: '#1B2951', size: '36', material: '70% Wool, 30% Polyester', stock: 15, price: 119.99, costPrice: 60.00, weight: 0.8, minStockLevel: 3, maxStockLevel: 30, lastRestocked: '2024-01-10' }
    ],
    tags: ['formal', 'business', 'wool', 'navy'],
    status: 'active',
    createdAt: '2024-01-11T00:00:00Z',
    updatedAt: '2024-01-12T14:20:00Z',
    totalStock: 67,
    totalValue: 8039.33,
    lowStockVariants: [],
    seasonality: 'all-season',
    care_instructions: 'Dry clean only',
    return_policy: '30-day return policy',
    warranty: '1 year against manufacturing defects'
  },
  {
    id: '12',
    name: 'Charcoal Gray Dress Pants',
    description: 'Professional charcoal gray dress pants with flat front design. Perfect for office and formal events.',
    category: 'TROUSER',
    brand: 'Executive Style',
    basePrice: 139.99,
    baseCostPrice: 70.00,
    images: [
      'https://images.unsplash.com/photo-1506629905920-10e3a97f4645?w=400',
      'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=400'
    ],
    variants: [
      { id: 'v45', sku: 'TRS-CHR-30-002', colorName: 'Charcoal Gray', colorCode: '#36454F', size: '30', material: '80% Wool, 20% Polyester', stock: 14, price: 139.99, costPrice: 70.00, weight: 0.85, minStockLevel: 5, maxStockLevel: 25, lastRestocked: '2024-01-15' },
      { id: 'v46', sku: 'TRS-CHR-32-002', colorName: 'Charcoal Gray', colorCode: '#36454F', size: '32', material: '80% Wool, 20% Polyester', stock: 20, price: 139.99, costPrice: 70.00, weight: 0.85, minStockLevel: 5, maxStockLevel: 25, lastRestocked: '2024-01-15' },
      { id: 'v47', sku: 'TRS-CHR-34-002', colorName: 'Charcoal Gray', colorCode: '#36454F', size: '34', material: '80% Wool, 20% Polyester', stock: 18, price: 139.99, costPrice: 70.00, weight: 0.85, minStockLevel: 5, maxStockLevel: 25, lastRestocked: '2024-01-15' },
      { id: 'v48', sku: 'TRS-CHR-36-002', colorName: 'Charcoal Gray', colorCode: '#36454F', size: '36', material: '80% Wool, 20% Polyester', stock: 12, price: 139.99, costPrice: 70.00, weight: 0.85, minStockLevel: 5, maxStockLevel: 25, lastRestocked: '2024-01-15' }
    ],
    tags: ['formal', 'dress-pants', 'wool', 'flat-front'],
    status: 'active',
    createdAt: '2024-01-12T00:00:00Z',
    updatedAt: '2024-01-16T09:30:00Z',
    totalStock: 64,
    totalValue: 8959.36,
    lowStockVariants: [],
    seasonality: 'all-season',
    care_instructions: 'Dry clean only',
    return_policy: '30-day return policy',
    warranty: '1 year against manufacturing defects'
  },
  {
    id: '13',
    name: 'Khaki Chinos',
    description: 'Versatile khaki chinos with modern slim fit. Perfect for smart casual occasions and weekend wear.',
    category: 'TROUSER',
    brand: 'Casual Elite',
    basePrice: 79.99,
    baseCostPrice: 40.00,
    images: [
      'https://images.unsplash.com/photo-1624378441775-d1d1ea66dcba?w=400',
      'https://images.unsplash.com/photo-1618354691373-d851c5c3a990?w=400'
    ],
    variants: [
      { id: 'v49', sku: 'TRS-KHA-30-003', colorName: 'Khaki', colorCode: '#C3B091', size: '30', material: '98% Cotton, 2% Elastane', stock: 16, price: 79.99, costPrice: 40.00, weight: 0.6, minStockLevel: 8, maxStockLevel: 40, lastRestocked: '2024-01-18' },
      { id: 'v50', sku: 'TRS-KHA-32-003', colorName: 'Khaki', colorCode: '#C3B091', size: '32', material: '98% Cotton, 2% Elastane', stock: 24, price: 79.99, costPrice: 40.00, weight: 0.6, minStockLevel: 8, maxStockLevel: 40, lastRestocked: '2024-01-18' },
      { id: 'v51', sku: 'TRS-KHA-34-003', colorName: 'Khaki', colorCode: '#C3B091', size: '34', material: '98% Cotton, 2% Elastane', stock: 28, price: 79.99, costPrice: 40.00, weight: 0.6, minStockLevel: 8, maxStockLevel: 40, lastRestocked: '2024-01-18' },
      { id: 'v52', sku: 'TRS-KHA-36-003', colorName: 'Khaki', colorCode: '#C3B091', size: '36', material: '98% Cotton, 2% Elastane', stock: 20, price: 79.99, costPrice: 40.00, weight: 0.6, minStockLevel: 8, maxStockLevel: 40, lastRestocked: '2024-01-18' }
    ],
    tags: ['chinos', 'casual', 'slim-fit', 'stretch'],
    status: 'active',
    createdAt: '2024-01-13T00:00:00Z',
    updatedAt: '2024-01-19T13:15:00Z',
    totalStock: 88,
    totalValue: 7039.12,
    lowStockVariants: [],
    seasonality: 'spring',
    care_instructions: 'Machine wash warm, tumble dry low, iron on medium heat',
    return_policy: '30-day return policy',
    warranty: '6 months against manufacturing defects'
  },
  {
    id: '14',
    name: 'Black Tuxedo Trousers',
    description: 'Luxurious black tuxedo trousers with satin stripe. Perfect for black-tie events and formal evening wear.',
    category: 'TROUSER',
    brand: 'Evening Collection',
    basePrice: 199.99,
    baseCostPrice: 100.00,
    images: [
      'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=400',
      'https://images.unsplash.com/photo-1618886487302-82fea1e5e63a?w=400'
    ],
    variants: [
      { id: 'v53', sku: 'TRS-TUX-30-004', colorName: 'Black', colorCode: '#000000', size: '30', material: '100% Wool with Satin Stripe', stock: 5, price: 199.99, costPrice: 100.00, weight: 0.9, minStockLevel: 3, maxStockLevel: 15, lastRestocked: '2024-01-20' },
      { id: 'v54', sku: 'TRS-TUX-32-004', colorName: 'Black', colorCode: '#000000', size: '32', material: '100% Wool with Satin Stripe', stock: 8, price: 199.99, costPrice: 100.00, weight: 0.9, minStockLevel: 3, maxStockLevel: 15, lastRestocked: '2024-01-20' },
      { id: 'v55', sku: 'TRS-TUX-34-004', colorName: 'Black', colorCode: '#000000', size: '34', material: '100% Wool with Satin Stripe', stock: 6, price: 199.99, costPrice: 100.00, weight: 0.9, minStockLevel: 3, maxStockLevel: 15, lastRestocked: '2024-01-20' },
      { id: 'v56', sku: 'TRS-TUX-36-004', colorName: 'Black', colorCode: '#000000', size: '36', material: '100% Wool with Satin Stripe', stock: 4, price: 199.99, costPrice: 100.00, weight: 0.9, minStockLevel: 3, maxStockLevel: 15, lastRestocked: '2024-01-20' }
    ],
    tags: ['tuxedo', 'formal', 'evening', 'satin-stripe'],
    status: 'active',
    createdAt: '2024-01-14T00:00:00Z',
    updatedAt: '2024-01-21T16:45:00Z',
    totalStock: 23,
    totalValue: 4599.77,
    lowStockVariants: [
      { id: 'v53', sku: 'TRS-TUX-30-004', colorName: 'Black', colorCode: '#000000', size: '30', material: '100% Wool with Satin Stripe', stock: 5, price: 199.99, costPrice: 100.00, weight: 0.9, minStockLevel: 3, maxStockLevel: 15, lastRestocked: '2024-01-20' },
      { id: 'v56', sku: 'TRS-TUX-36-004', colorName: 'Black', colorCode: '#000000', size: '36', material: '100% Wool with Satin Stripe', stock: 4, price: 199.99, costPrice: 100.00, weight: 0.9, minStockLevel: 3, maxStockLevel: 15, lastRestocked: '2024-01-20' }
    ],
    seasonality: 'all-season',
    care_instructions: 'Dry clean only, hang carefully',
    return_policy: '30-day return policy',
    warranty: '1 year against manufacturing defects'
  },
  {
    id: '15',
    name: 'Denim Jeans Classic',
    description: 'Premium denim jeans with classic five-pocket styling. Comfortable regular fit with authentic wash.',
    category: 'TROUSER',
    brand: 'Denim Co.',
    basePrice: 89.99,
    baseCostPrice: 45.00,
    images: [
      'https://images.unsplash.com/photo-1542272604-787c3835535d?w=400',
      'https://images.unsplash.com/photo-1564557287817-3785e38ec1f5?w=400'
    ],
    variants: [
      { id: 'v57', sku: 'TRS-DEN-30-005', colorName: 'Medium Blue', colorCode: '#4682B4', size: '30', material: '100% Cotton Denim', stock: 18, price: 89.99, costPrice: 45.00, weight: 0.75, minStockLevel: 10, maxStockLevel: 45, lastRestocked: '2024-01-22' },
      { id: 'v58', sku: 'TRS-DEN-32-005', colorName: 'Medium Blue', colorCode: '#4682B4', size: '32', material: '100% Cotton Denim', stock: 25, price: 89.99, costPrice: 45.00, weight: 0.75, minStockLevel: 10, maxStockLevel: 45, lastRestocked: '2024-01-22' },
      { id: 'v59', sku: 'TRS-DEN-34-005', colorName: 'Medium Blue', colorCode: '#4682B4', size: '34', material: '100% Cotton Denim', stock: 22, price: 89.99, costPrice: 45.00, weight: 0.75, minStockLevel: 10, maxStockLevel: 45, lastRestocked: '2024-01-22' },
      { id: 'v60', sku: 'TRS-DEN-36-005', colorName: 'Medium Blue', colorCode: '#4682B4', size: '36', material: '100% Cotton Denim', stock: 19, price: 89.99, costPrice: 45.00, weight: 0.75, minStockLevel: 10, maxStockLevel: 45, lastRestocked: '2024-01-22' }
    ],
    tags: ['denim', 'jeans', 'casual', 'five-pocket'],
    status: 'active',
    createdAt: '2024-01-15T00:00:00Z',
    updatedAt: '2024-01-23T12:00:00Z',
    totalStock: 84,
    totalValue: 7559.16,
    lowStockVariants: [],
    seasonality: 'all-season',
    care_instructions: 'Machine wash cold, tumble dry low, iron inside out',
    return_policy: '30-day return policy',
    warranty: '6 months against manufacturing defects'
  },
  {
    id: '16',
    name: 'Pinstripe Formal Trousers',
    description: 'Sophisticated pinstripe formal trousers with traditional styling. Made from premium wool blend.',
    category: 'TROUSER',
    brand: 'Traditional Tailoring',
    basePrice: 149.99,
    baseCostPrice: 75.00,
    images: [
      'https://images.unsplash.com/photo-1506629905920-10e3a97f4645?w=400',
      'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=400'
    ],
    variants: [
      { id: 'v61', sku: 'TRS-PIN-30-006', colorName: 'Navy Pinstripe', colorCode: '#1B2951', size: '30', material: '85% Wool, 15% Polyester', stock: 7, price: 149.99, costPrice: 75.00, weight: 0.82, minStockLevel: 5, maxStockLevel: 20, lastRestocked: '2024-01-25' },
      { id: 'v62', sku: 'TRS-PIN-32-006', colorName: 'Navy Pinstripe', colorCode: '#1B2951', size: '32', material: '85% Wool, 15% Polyester', stock: 11, price: 149.99, costPrice: 75.00, weight: 0.82, minStockLevel: 5, maxStockLevel: 20, lastRestocked: '2024-01-25' },
      { id: 'v63', sku: 'TRS-PIN-34-006', colorName: 'Navy Pinstripe', colorCode: '#1B2951', size: '34', material: '85% Wool, 15% Polyester', stock: 13, price: 149.99, costPrice: 75.00, weight: 0.82, minStockLevel: 5, maxStockLevel: 20, lastRestocked: '2024-01-25' },
      { id: 'v64', sku: 'TRS-PIN-36-006', colorName: 'Navy Pinstripe', colorCode: '#1B2951', size: '36', material: '85% Wool, 15% Polyester', stock: 9, price: 149.99, costPrice: 75.00, weight: 0.82, minStockLevel: 5, maxStockLevel: 20, lastRestocked: '2024-01-25' }
    ],
    tags: ['pinstripe', 'formal', 'traditional', 'wool'],
    status: 'active',
    createdAt: '2024-01-16T00:00:00Z',
    updatedAt: '2024-01-26T10:30:00Z',
    totalStock: 40,
    totalValue: 5999.60,
    lowStockVariants: [
      { id: 'v61', sku: 'TRS-PIN-30-006', colorName: 'Navy Pinstripe', colorCode: '#1B2951', size: '30', material: '85% Wool, 15% Polyester', stock: 7, price: 149.99, costPrice: 75.00, weight: 0.82, minStockLevel: 5, maxStockLevel: 20, lastRestocked: '2024-01-25' }
    ],
    seasonality: 'autumn',
    care_instructions: 'Dry clean only',
    return_policy: '30-day return policy',
    warranty: '1 year against manufacturing defects'
  },
  {
    id: '17',
    name: 'Cargo Pants Military',
    description: 'Durable cargo pants with multiple pockets. Perfect for outdoor activities and casual wear.',
    category: 'TROUSER',
    brand: 'Outdoor Gear',
    basePrice: 69.99,
    baseCostPrice: 35.00,
    images: [
      'https://images.unsplash.com/photo-1624378441775-d1d1ea66dcba?w=400',
      'https://images.unsplash.com/photo-1542272604-787c3835535d?w=400'
    ],
    variants: [
      { id: 'v65', sku: 'TRS-CAR-30-007', colorName: 'Olive Green', colorCode: '#808000', size: '30', material: '100% Cotton Ripstop', stock: 14, price: 69.99, costPrice: 35.00, weight: 0.65, minStockLevel: 8, maxStockLevel: 35, lastRestocked: '2024-01-27' },
      { id: 'v66', sku: 'TRS-CAR-32-007', colorName: 'Olive Green', colorCode: '#808000', size: '32', material: '100% Cotton Ripstop', stock: 19, price: 69.99, costPrice: 35.00, weight: 0.65, minStockLevel: 8, maxStockLevel: 35, lastRestocked: '2024-01-27' },
      { id: 'v67', sku: 'TRS-CAR-34-007', colorName: 'Olive Green', colorCode: '#808000', size: '34', material: '100% Cotton Ripstop', stock: 21, price: 69.99, costPrice: 35.00, weight: 0.65, minStockLevel: 8, maxStockLevel: 35, lastRestocked: '2024-01-27' },
      { id: 'v68', sku: 'TRS-CAR-36-007', colorName: 'Olive Green', colorCode: '#808000', size: '36', material: '100% Cotton Ripstop', stock: 16, price: 69.99, costPrice: 35.00, weight: 0.65, minStockLevel: 8, maxStockLevel: 35, lastRestocked: '2024-01-27' }
    ],
    tags: ['cargo', 'outdoor', 'military', 'utility'],
    status: 'active',
    createdAt: '2024-01-17T00:00:00Z',
    updatedAt: '2024-01-28T14:45:00Z',
    totalStock: 70,
    totalValue: 4899.30,
    lowStockVariants: [],
    seasonality: 'all-season',
    care_instructions: 'Machine wash warm, tumble dry low, iron on medium heat',
    return_policy: '30-day return policy',
    warranty: '6 months against manufacturing defects'
  },
  {
    id: '18',
    name: 'Linen Summer Trousers',
    description: 'Lightweight linen trousers perfect for hot weather. Breathable fabric with relaxed fit.',
    category: 'TROUSER',
    brand: 'Summer Collection',
    basePrice: 94.99,
    baseCostPrice: 47.50,
    images: [
      'https://images.unsplash.com/photo-1618354691373-d851c5c3a990?w=400',
      'https://images.unsplash.com/photo-1624378441775-d1d1ea66dcba?w=400'
    ],
    variants: [
      { id: 'v69', sku: 'TRS-LIN-30-008', colorName: 'Natural Beige', colorCode: '#F5F5DC', size: '30', material: '100% Linen', stock: 12, price: 94.99, costPrice: 47.50, weight: 0.45, minStockLevel: 6, maxStockLevel: 25, lastRestocked: '2024-01-29' },
      { id: 'v70', sku: 'TRS-LIN-32-008', colorName: 'Natural Beige', colorCode: '#F5F5DC', size: '32', material: '100% Linen', stock: 16, price: 94.99, costPrice: 47.50, weight: 0.45, minStockLevel: 6, maxStockLevel: 25, lastRestocked: '2024-01-29' },
      { id: 'v71', sku: 'TRS-LIN-34-008', colorName: 'Natural Beige', colorCode: '#F5F5DC', size: '34', material: '100% Linen', stock: 18, price: 94.99, costPrice: 47.50, weight: 0.45, minStockLevel: 6, maxStockLevel: 25, lastRestocked: '2024-01-29' },
      { id: 'v72', sku: 'TRS-LIN-36-008', colorName: 'Natural Beige', colorCode: '#F5F5DC', size: '36', material: '100% Linen', stock: 14, price: 94.99, costPrice: 47.50, weight: 0.45, minStockLevel: 6, maxStockLevel: 25, lastRestocked: '2024-01-29' }
    ],
    tags: ['linen', 'summer', 'breathable', 'relaxed-fit'],
    status: 'active',
    createdAt: '2024-01-18T00:00:00Z',
    updatedAt: '2024-01-30T09:20:00Z',
    totalStock: 60,
    totalValue: 5699.40,
    lowStockVariants: [],
    seasonality: 'summer',
    care_instructions: 'Machine wash cold, hang dry, iron while slightly damp',
    return_policy: '30-day return policy',
    warranty: '6 months against manufacturing defects'
  },

  // BLAZERS (8 products)
  {
    id: '19',
    name: 'Navy Wool Blazer',
    description: 'Sophisticated navy wool blazer with notched lapels and two-button closure. Perfect for business and formal occasions.',
    category: 'BLAZER',
    brand: 'Premium Menswear',
    basePrice: 299.99,
    baseCostPrice: 150.00,
    images: [
      'https://images.unsplash.com/photo-1646888000770-5fa873c69e6e?w=400',
      'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=400'
    ],
    variants: [
      { id: 'v73', sku: 'BLZ-NVY-38-001', colorName: 'Navy', colorCode: '#1B2951', size: '38', material: '90% Wool, 10% Cashmere', stock: 4, price: 299.99, costPrice: 150.00, weight: 1.2, minStockLevel: 2, maxStockLevel: 20, lastRestocked: '2024-01-05' },
      { id: 'v74', sku: 'BLZ-NVY-40-001', colorName: 'Navy', colorCode: '#1B2951', size: '40', material: '90% Wool, 10% Cashmere', stock: 6, price: 299.99, costPrice: 150.00, weight: 1.2, minStockLevel: 2, maxStockLevel: 20, lastRestocked: '2024-01-05' },
      { id: 'v75', sku: 'BLZ-NVY-42-001', colorName: 'Navy', colorCode: '#1B2951', size: '42', material: '90% Wool, 10% Cashmere', stock: 8, price: 299.99, costPrice: 150.00, weight: 1.2, minStockLevel: 2, maxStockLevel: 20, lastRestocked: '2024-01-05' }
    ],
    tags: ['formal', 'business', 'wool', 'navy', 'blazer'],
    status: 'active',
    createdAt: '2024-01-19T00:00:00Z',
    updatedAt: '2024-01-08T09:15:00Z',
    totalStock: 18,
    totalValue: 5399.82,
    lowStockVariants: [
      { id: 'v73', sku: 'BLZ-NVY-38-001', colorName: 'Navy', colorCode: '#1B2951', size: '38', material: '90% Wool, 10% Cashmere', stock: 4, price: 299.99, costPrice: 150.00, weight: 1.2, minStockLevel: 2, maxStockLevel: 20, lastRestocked: '2024-01-05' }
    ],
    seasonality: 'autumn',
    care_instructions: 'Dry clean only, store on hangers',
    return_policy: '30-day return policy',
    warranty: '1 year against manufacturing defects'
  },
  {
    id: '20',
    name: 'Charcoal Gray Blazer',
    description: 'Classic charcoal gray blazer with modern slim fit. Versatile piece for business and formal occasions.',
    category: 'BLAZER',
    brand: 'Modern Tailoring',
    basePrice: 329.99,
    baseCostPrice: 165.00,
    images: [
      'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=400',
      'https://images.unsplash.com/photo-1646888000770-5fa873c69e6e?w=400'
    ],
    variants: [
      { id: 'v76', sku: 'BLZ-CHR-38-002', colorName: 'Charcoal Gray', colorCode: '#36454F', size: '38', material: '85% Wool, 15% Polyester', stock: 5, price: 329.99, costPrice: 165.00, weight: 1.25, minStockLevel: 3, maxStockLevel: 18, lastRestocked: '2024-01-12' },
      { id: 'v77', sku: 'BLZ-CHR-40-002', colorName: 'Charcoal Gray', colorCode: '#36454F', size: '40', material: '85% Wool, 15% Polyester', stock: 7, price: 329.99, costPrice: 165.00, weight: 1.25, minStockLevel: 3, maxStockLevel: 18, lastRestocked: '2024-01-12' },
      { id: 'v78', sku: 'BLZ-CHR-42-002', colorName: 'Charcoal Gray', colorCode: '#36454F', size: '42', material: '85% Wool, 15% Polyester', stock: 9, price: 329.99, costPrice: 165.00, weight: 1.25, minStockLevel: 3, maxStockLevel: 18, lastRestocked: '2024-01-12' },
      { id: 'v79', sku: 'BLZ-CHR-44-002', colorName: 'Charcoal Gray', colorCode: '#36454F', size: '44', material: '85% Wool, 15% Polyester', stock: 6, price: 329.99, costPrice: 165.00, weight: 1.25, minStockLevel: 3, maxStockLevel: 18, lastRestocked: '2024-01-12' }
    ],
    tags: ['formal', 'business', 'slim-fit', 'charcoal'],
    status: 'active',
    createdAt: '2024-01-20T00:00:00Z',
    updatedAt: '2024-01-13T11:40:00Z',
    totalStock: 27,
    totalValue: 8909.73,
    lowStockVariants: [],
    seasonality: 'all-season',
    care_instructions: 'Dry clean only, store on hangers',
    return_policy: '30-day return policy',
    warranty: '1 year against manufacturing defects'
  },
  {
    id: '21',
    name: 'Tweed Sports Jacket',
    description: 'Traditional tweed sports jacket with elbow patches. Classic country style with modern comfort.',
    category: 'BLAZER',
    brand: 'Country Gentleman',
    basePrice: 399.99,
    baseCostPrice: 200.00,
    images: [
      'https://images.unsplash.com/photo-1646888000770-5fa873c69e6e?w=400',
      'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=400'
    ],
    variants: [
      { id: 'v80', sku: 'BLZ-TWE-38-003', colorName: 'Brown Tweed', colorCode: '#964B00', size: '38', material: '100% Harris Tweed', stock: 3, price: 399.99, costPrice: 200.00, weight: 1.4, minStockLevel: 2, maxStockLevel: 12, lastRestocked: '2024-01-15' },
      { id: 'v81', sku: 'BLZ-TWE-40-003', colorName: 'Brown Tweed', colorCode: '#964B00', size: '40', material: '100% Harris Tweed', stock: 4, price: 399.99, costPrice: 200.00, weight: 1.4, minStockLevel: 2, maxStockLevel: 12, lastRestocked: '2024-01-15' },
      { id: 'v82', sku: 'BLZ-TWE-42-003', colorName: 'Brown Tweed', colorCode: '#964B00', size: '42', material: '100% Harris Tweed', stock: 5, price: 399.99, costPrice: 200.00, weight: 1.4, minStockLevel: 2, maxStockLevel: 12, lastRestocked: '2024-01-15' }
    ],
    tags: ['tweed', 'traditional', 'country', 'elbow-patches'],
    status: 'active',
    createdAt: '2024-01-21T00:00:00Z',
    updatedAt: '2024-01-16T14:25:00Z',
    totalStock: 12,
    totalValue: 4799.88,
    lowStockVariants: [
      { id: 'v80', sku: 'BLZ-TWE-38-003', colorName: 'Brown Tweed', colorCode: '#964B00', size: '38', material: '100% Harris Tweed', stock: 3, price: 399.99, costPrice: 200.00, weight: 1.4, minStockLevel: 2, maxStockLevel: 12, lastRestocked: '2024-01-15' }
    ],
    seasonality: 'autumn',
    care_instructions: 'Dry clean only, brush regularly',
    return_policy: '30-day return policy',
    warranty: '2 years against manufacturing defects'
  },
  {
    id: '22',
    name: 'Black Tuxedo Jacket',
    description: 'Elegant black tuxedo jacket with satin lapels. Perfect for formal evening events and black-tie occasions.',
    category: 'BLAZER',
    brand: 'Evening Collection',
    basePrice: 599.99,
    baseCostPrice: 300.00,
    images: [
      'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=400',
      'https://images.unsplash.com/photo-1618886487302-82fea1e5e63a?w=400'
    ],
    variants: [
      { id: 'v83', sku: 'BLZ-TUX-38-004', colorName: 'Black', colorCode: '#000000', size: '38', material: '100% Wool with Satin Lapels', stock: 2, price: 599.99, costPrice: 300.00, weight: 1.3, minStockLevel: 1, maxStockLevel: 8, lastRestocked: '2024-01-18' },
      { id: 'v84', sku: 'BLZ-TUX-40-004', colorName: 'Black', colorCode: '#000000', size: '40', material: '100% Wool with Satin Lapels', stock: 3, price: 599.99, costPrice: 300.00, weight: 1.3, minStockLevel: 1, maxStockLevel: 8, lastRestocked: '2024-01-18' },
      { id: 'v85', sku: 'BLZ-TUX-42-004', colorName: 'Black', colorCode: '#000000', size: '42', material: '100% Wool with Satin Lapels', stock: 4, price: 599.99, costPrice: 300.00, weight: 1.3, minStockLevel: 1, maxStockLevel: 8, lastRestocked: '2024-01-18' }
    ],
    tags: ['tuxedo', 'formal', 'evening', 'satin-lapels'],
    status: 'active',
    createdAt: '2024-01-22T00:00:00Z',
    updatedAt: '2024-01-19T16:50:00Z',
    totalStock: 9,
    totalValue: 5399.91,
    lowStockVariants: [
      { id: 'v83', sku: 'BLZ-TUX-38-004', colorName: 'Black', colorCode: '#000000', size: '38', material: '100% Wool with Satin Lapels', stock: 2, price: 599.99, costPrice: 300.00, weight: 1.3, minStockLevel: 1, maxStockLevel: 8, lastRestocked: '2024-01-18' }
    ],
    seasonality: 'all-season',
    care_instructions: 'Dry clean only, professional pressing required',
    return_policy: '30-day return policy',
    warranty: '2 years against manufacturing defects'
  },
  {
    id: '23',
    name: 'Casual Linen Blazer',
    description: 'Lightweight linen blazer for summer occasions. Unstructured design with relaxed fit.',
    category: 'BLAZER',
    brand: 'Summer Collection',
    basePrice: 249.99,
    baseCostPrice: 125.00,
    images: [
      'https://images.unsplash.com/photo-1646888000770-5fa873c69e6e?w=400',
      'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=400'
    ],
    variants: [
      { id: 'v86', sku: 'BLZ-LIN-38-005', colorName: 'Natural Beige', colorCode: '#F5F5DC', size: '38', material: '100% Linen', stock: 6, price: 249.99, costPrice: 125.00, weight: 0.9, minStockLevel: 4, maxStockLevel: 20, lastRestocked: '2024-01-21' },
      { id: 'v87', sku: 'BLZ-LIN-40-005', colorName: 'Natural Beige', colorCode: '#F5F5DC', size: '40', material: '100% Linen', stock: 8, price: 249.99, costPrice: 125.00, weight: 0.9, minStockLevel: 4, maxStockLevel: 20, lastRestocked: '2024-01-21' },
      { id: 'v88', sku: 'BLZ-LIN-42-005', colorName: 'Natural Beige', colorCode: '#F5F5DC', size: '42', material: '100% Linen', stock: 10, price: 249.99, costPrice: 125.00, weight: 0.9, minStockLevel: 4, maxStockLevel: 20, lastRestocked: '2024-01-21' },
      { id: 'v89', sku: 'BLZ-LIN-44-005', colorName: 'Natural Beige', colorCode: '#F5F5DC', size: '44', material: '100% Linen', stock: 7, price: 249.99, costPrice: 125.00, weight: 0.9, minStockLevel: 4, maxStockLevel: 20, lastRestocked: '2024-01-21' }
    ],
    tags: ['linen', 'casual', 'summer', 'unstructured'],
    status: 'active',
    createdAt: '2024-01-23T00:00:00Z',
    updatedAt: '2024-01-22T13:30:00Z',
    totalStock: 31,
    totalValue: 7749.69,
    lowStockVariants: [],
    seasonality: 'summer',
    care_instructions: 'Machine wash cold, hang dry, iron while slightly damp',
    return_policy: '30-day return policy',
    warranty: '1 year against manufacturing defects'
  },
  {
    id: '24',
    name: 'Velvet Dinner Jacket',
    description: 'Luxurious velvet dinner jacket for special occasions. Rich texture with classic styling.',
    category: 'BLAZER',
    brand: 'Luxury Collection',
    basePrice: 799.99,
    baseCostPrice: 400.00,
    images: [
      'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=400',
      'https://images.unsplash.com/photo-1646888000770-5fa873c69e6e?w=400'
    ],
    variants: [
      { id: 'v90', sku: 'BLZ-VEL-38-006', colorName: 'Burgundy', colorCode: '#800020', size: '38', material: '100% Cotton Velvet', stock: 1, price: 799.99, costPrice: 400.00, weight: 1.5, minStockLevel: 1, maxStockLevel: 6, lastRestocked: '2024-01-24' },
      { id: 'v91', sku: 'BLZ-VEL-40-006', colorName: 'Burgundy', colorCode: '#800020', size: '40', material: '100% Cotton Velvet', stock: 2, price: 799.99, costPrice: 400.00, weight: 1.5, minStockLevel: 1, maxStockLevel: 6, lastRestocked: '2024-01-24' },
      { id: 'v92', sku: 'BLZ-VEL-42-006', colorName: 'Burgundy', colorCode: '#800020', size: '42', material: '100% Cotton Velvet', stock: 2, price: 799.99, costPrice: 400.00, weight: 1.5, minStockLevel: 1, maxStockLevel: 6, lastRestocked: '2024-01-24' }
    ],
    tags: ['velvet', 'luxury', 'dinner-jacket', 'special-occasion'],
    status: 'active',
    createdAt: '2024-01-24T00:00:00Z',
    updatedAt: '2024-01-25T15:20:00Z',
    totalStock: 5,
    totalValue: 3999.95,
    lowStockVariants: [
      { id: 'v90', sku: 'BLZ-VEL-38-006', colorName: 'Burgundy', colorCode: '#800020', size: '38', material: '100% Cotton Velvet', stock: 1, price: 799.99, costPrice: 400.00, weight: 1.5, minStockLevel: 1, maxStockLevel: 6, lastRestocked: '2024-01-24' }
    ],
    seasonality: 'winter',
    care_instructions: 'Dry clean only, steam gently to restore pile',
    return_policy: '30-day return policy',
    warranty: '2 years against manufacturing defects'
  },
  {
    id: '25',
    name: 'Corduroy Sports Coat',
    description: 'Classic corduroy sports coat with traditional styling. Perfect for smart casual occasions.',
    category: 'BLAZER',
    brand: 'Heritage Collection',
    basePrice: 269.99,
    baseCostPrice: 135.00,
    images: [
      'https://images.unsplash.com/photo-1646888000770-5fa873c69e6e?w=400',
      'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=400'
    ],
    variants: [
      { id: 'v93', sku: 'BLZ-COR-38-007', colorName: 'Brown', colorCode: '#964B00', size: '38', material: '100% Cotton Corduroy', stock: 4, price: 269.99, costPrice: 135.00, weight: 1.1, minStockLevel: 3, maxStockLevel: 15, lastRestocked: '2024-01-26' },
      { id: 'v94', sku: 'BLZ-COR-40-007', colorName: 'Brown', colorCode: '#964B00', size: '40', material: '100% Cotton Corduroy', stock: 6, price: 269.99, costPrice: 135.00, weight: 1.1, minStockLevel: 3, maxStockLevel: 15, lastRestocked: '2024-01-26' },
      { id: 'v95', sku: 'BLZ-COR-42-007', colorName: 'Brown', colorCode: '#964B00', size: '42', material: '100% Cotton Corduroy', stock: 8, price: 269.99, costPrice: 135.00, weight: 1.1, minStockLevel: 3, maxStockLevel: 15, lastRestocked: '2024-01-26' },
      { id: 'v96', sku: 'BLZ-COR-44-007', colorName: 'Brown', colorCode: '#964B00', size: '44', material: '100% Cotton Corduroy', stock: 5, price: 269.99, costPrice: 135.00, weight: 1.1, minStockLevel: 3, maxStockLevel: 15, lastRestocked: '2024-01-26' }
    ],
    tags: ['corduroy', 'sports-coat', 'traditional', 'smart-casual'],
    status: 'active',
    createdAt: '2024-01-25T00:00:00Z',
    updatedAt: '2024-01-27T12:15:00Z',
    totalStock: 23,
    totalValue: 6209.77,
    lowStockVariants: [],
    seasonality: 'autumn',
    care_instructions: 'Machine wash cold, hang dry, brush gently',
    return_policy: '30-day return policy',
    warranty: '1 year against manufacturing defects'
  },
  {
    id: '26',
    name: 'Double-Breasted Blazer',
    description: 'Classic double-breasted blazer with gold buttons. Timeless style with contemporary fit.',
    category: 'BLAZER',
    brand: 'Classic Tailoring',
    basePrice: 449.99,
    baseCostPrice: 225.00,
    images: [
      'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=400',
      'https://images.unsplash.com/photo-1646888000770-5fa873c69e6e?w=400'
    ],
    variants: [
      { id: 'v97', sku: 'BLZ-DBL-38-008', colorName: 'Navy', colorCode: '#1B2951', size: '38', material: '95% Wool, 5% Cashmere', stock: 3, price: 449.99, costPrice: 225.00, weight: 1.35, minStockLevel: 2, maxStockLevel: 10, lastRestocked: '2024-01-28' },
      { id: 'v98', sku: 'BLZ-DBL-40-008', colorName: 'Navy', colorCode: '#1B2951', size: '40', material: '95% Wool, 5% Cashmere', stock: 4, price: 449.99, costPrice: 225.00, weight: 1.35, minStockLevel: 2, maxStockLevel: 10, lastRestocked: '2024-01-28' },
      { id: 'v99', sku: 'BLZ-DBL-42-008', colorName: 'Navy', colorCode: '#1B2951', size: '42', material: '95% Wool, 5% Cashmere', stock: 5, price: 449.99, costPrice: 225.00, weight: 1.35, minStockLevel: 2, maxStockLevel: 10, lastRestocked: '2024-01-28' }
    ],
    tags: ['double-breasted', 'classic', 'gold-buttons', 'formal'],
    status: 'active',
    createdAt: '2024-01-26T00:00:00Z',
    updatedAt: '2024-01-29T10:40:00Z',
    totalStock: 12,
    totalValue: 5399.88,
    lowStockVariants: [],
    seasonality: 'all-season',
    care_instructions: 'Dry clean only, professional pressing recommended',
    return_policy: '30-day return policy',
    warranty: '2 years against manufacturing defects'
  },

  // BOWTIES (6 products)
  {
    id: '27',
    name: 'Classic Black Bow Tie',
    description: 'Essential black silk bow tie for formal occasions. Self-tie design with adjustable neck band.',
    category: 'BOWTIE',
    brand: 'Formal Accessories',
    basePrice: 49.99,
    baseCostPrice: 25.00,
    images: [
      'https://images.unsplash.com/photo-1709003534592-05cfc38ea97a?w=400',
      'https://images.unsplash.com/photo-1618886487302-82fea1e5e63a?w=400'
    ],
    variants: [
      { id: 'v100', sku: 'BOW-BLK-OS-001', colorName: 'Black', colorCode: '#000000', size: 'One Size', material: '100% Silk', stock: 25, price: 49.99, costPrice: 25.00, weight: 0.05, minStockLevel: 10, maxStockLevel: 50, lastRestocked: '2024-01-20' }
    ],
    tags: ['bow-tie', 'formal', 'silk', 'self-tie'],
    status: 'active',
    createdAt: '2024-01-27T00:00:00Z',
    updatedAt: '2024-01-21T14:30:00Z',
    totalStock: 25,
    totalValue: 1249.75,
    lowStockVariants: [],
    seasonality: 'all-season',
    care_instructions: 'Dry clean only',
    return_policy: '30-day return policy',
    warranty: '6 months against manufacturing defects'
  },
  {
    id: '28',
    name: 'Silk Paisley Bow Tie',
    description: 'Elegant paisley pattern silk bow tie. Perfect for adding sophistication to formal attire.',
    category: 'BOWTIE',
    brand: 'Pattern Collection',
    basePrice: 59.99,
    baseCostPrice: 30.00,
    images: [
      'https://images.unsplash.com/photo-1709003534592-05cfc38ea97a?w=400',
      'https://images.unsplash.com/photo-1586790170083-2f9ceadc732d?w=400'
    ],
    variants: [
      { id: 'v101', sku: 'BOW-PAI-OS-002', colorName: 'Navy Paisley', colorCode: '#1B2951', size: 'One Size', material: '100% Silk', stock: 18, price: 59.99, costPrice: 30.00, weight: 0.05, minStockLevel: 8, maxStockLevel: 40, lastRestocked: '2024-01-22' }
    ],
    tags: ['bow-tie', 'paisley', 'silk', 'pattern'],
    status: 'active',
    createdAt: '2024-01-28T00:00:00Z',
    updatedAt: '2024-01-23T11:45:00Z',
    totalStock: 18,
    totalValue: 1079.82,
    lowStockVariants: [],
    seasonality: 'all-season',
    care_instructions: 'Dry clean only',
    return_policy: '30-day return policy',
    warranty: '6 months against manufacturing defects'
  },
  {
    id: '29',
    name: 'Velvet Bow Tie Burgundy',
    description: 'Luxurious burgundy velvet bow tie for special occasions. Rich texture and deep color.',
    category: 'BOWTIE',
    brand: 'Luxury Collection',
    basePrice: 79.99,
    baseCostPrice: 40.00,
    images: [
      'https://images.unsplash.com/photo-1709003534592-05cfc38ea97a?w=400',
      'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=400'
    ],
    variants: [
      { id: 'v102', sku: 'BOW-VEL-OS-003', colorName: 'Burgundy', colorCode: '#800020', size: 'One Size', material: '100% Cotton Velvet', stock: 12, price: 79.99, costPrice: 40.00, weight: 0.06, minStockLevel: 6, maxStockLevel: 25, lastRestocked: '2024-01-25' }
    ],
    tags: ['bow-tie', 'velvet', 'luxury', 'burgundy'],
    status: 'active',
    createdAt: '2024-01-29T00:00:00Z',
    updatedAt: '2024-01-26T16:20:00Z',
    totalStock: 12,
    totalValue: 959.88,
    lowStockVariants: [],
    seasonality: 'winter',
    care_instructions: 'Dry clean only, gentle handling required',
    return_policy: '30-day return policy',
    warranty: '6 months against manufacturing defects'
  },
  {
    id: '30',
    name: 'Plaid Bow Tie Scottish',
    description: 'Traditional Scottish plaid bow tie with authentic tartan pattern. Perfect for Highland formal wear.',
    category: 'BOWTIE',
    brand: 'Heritage Collection',
    basePrice: 69.99,
    baseCostPrice: 35.00,
    images: [
      'https://images.unsplash.com/photo-1709003534592-05cfc38ea97a?w=400',
      'https://images.unsplash.com/photo-1586790170083-2f9ceadc732d?w=400'
    ],
    variants: [
      { id: 'v103', sku: 'BOW-PLD-OS-004', colorName: 'Royal Stewart', colorCode: '#8B0000', size: 'One Size', material: '100% Wool', stock: 8, price: 69.99, costPrice: 35.00, weight: 0.07, minStockLevel: 5, maxStockLevel: 20, lastRestocked: '2024-01-27' }
    ],
    tags: ['bow-tie', 'plaid', 'scottish', 'tartan'],
    status: 'active',
    createdAt: '2024-01-30T00:00:00Z',
    updatedAt: '2024-01-28T13:10:00Z',
    totalStock: 8,
    totalValue: 559.92,
    lowStockVariants: [
      { id: 'v103', sku: 'BOW-PLD-OS-004', colorName: 'Royal Stewart', colorCode: '#8B0000', size: 'One Size', material: '100% Wool', stock: 8, price: 69.99, costPrice: 35.00, weight: 0.07, minStockLevel: 5, maxStockLevel: 20, lastRestocked: '2024-01-27' }
    ],
    seasonality: 'all-season',
    care_instructions: 'Dry clean only',
    return_policy: '30-day return policy',
    warranty: '6 months against manufacturing defects'
  },
  {
    id: '31',
    name: 'Satin Bow Tie White',
    description: 'Crisp white satin bow tie for white-tie events. Essential for the most formal occasions.',
    category: 'BOWTIE',
    brand: 'White Tie Collection',
    basePrice: 89.99,
    baseCostPrice: 45.00,
    images: [
      'https://images.unsplash.com/photo-1709003534592-05cfc38ea97a?w=400',
      'https://images.unsplash.com/photo-1618886487302-82fea1e5e63a?w=400'
    ],
    variants: [
      { id: 'v104', sku: 'BOW-SAT-OS-005', colorName: 'White', colorCode: '#FFFFFF', size: 'One Size', material: '100% Silk Satin', stock: 15, price: 89.99, costPrice: 45.00, weight: 0.05, minStockLevel: 8, maxStockLevel: 30, lastRestocked: '2024-01-29' }
    ],
    tags: ['bow-tie', 'white-tie', 'satin', 'formal'],
    status: 'active',
    createdAt: '2024-01-31T00:00:00Z',
    updatedAt: '2024-01-30T09:45:00Z',
    totalStock: 15,
    totalValue: 1349.85,
    lowStockVariants: [],
    seasonality: 'all-season',
    care_instructions: 'Dry clean only, avoid water spots',
    return_policy: '30-day return policy',
    warranty: '6 months against manufacturing defects'
  },
  {
    id: '32',
    name: 'Cotton Bow Tie Striped',
    description: 'Casual cotton bow tie with classic stripes. Perfect for smart casual and daytime events.',
    category: 'BOWTIE',
    brand: 'Casual Collection',
    basePrice: 34.99,
    baseCostPrice: 17.50,
    images: [
      'https://images.unsplash.com/photo-1709003534592-05cfc38ea97a?w=400',
      'https://images.unsplash.com/photo-1586790170083-2f9ceadc732d?w=400'
    ],
    variants: [
      { id: 'v105', sku: 'BOW-COT-OS-006', colorName: 'Blue Stripe', colorCode: '#4169E1', size: 'One Size', material: '100% Cotton', stock: 22, price: 34.99, costPrice: 17.50, weight: 0.04, minStockLevel: 12, maxStockLevel: 45, lastRestocked: '2024-01-31' }
    ],
    tags: ['bow-tie', 'cotton', 'striped', 'casual'],
    status: 'active',
    createdAt: '2024-02-01T00:00:00Z',
    updatedAt: '2024-02-01T11:20:00Z',
    totalStock: 22,
    totalValue: 769.78,
    lowStockVariants: [],
    seasonality: 'spring',
    care_instructions: 'Machine wash cold, air dry, iron on low heat',
    return_policy: '30-day return policy',
    warranty: '6 months against manufacturing defects'
  },

  // ACCESSORIES (8 products)
  {
    id: '33',
    name: 'Luxury Steel Watch',
    description: 'Premium stainless steel watch with automatic movement. Water-resistant with sapphire crystal.',
    category: 'ACCESSORIES',
    brand: 'Timepiece Collection',
    basePrice: 899.99,
    baseCostPrice: 450.00,
    images: [
      'https://images.unsplash.com/photo-1613733539611-ca96d94b46ba?w=400',
      'https://images.unsplash.com/photo-1609081219090-a6d81d3085bf?w=400'
    ],
    variants: [
      { id: 'v106', sku: 'ACC-WAT-OS-001', colorName: 'Steel', colorCode: '#C0C0C0', size: 'One Size', material: 'Stainless Steel, Sapphire Crystal', stock: 8, price: 899.99, costPrice: 450.00, weight: 0.15, minStockLevel: 3, maxStockLevel: 15, lastRestocked: '2024-01-15' }
    ],
    tags: ['watch', 'luxury', 'automatic', 'steel'],
    status: 'active',
    createdAt: '2024-02-02T00:00:00Z',
    updatedAt: '2024-01-16T14:30:00Z',
    totalStock: 8,
    totalValue: 7199.92,
    lowStockVariants: [
      { id: 'v106', sku: 'ACC-WAT-OS-001', colorName: 'Steel', colorCode: '#C0C0C0', size: 'One Size', material: 'Stainless Steel, Sapphire Crystal', stock: 8, price: 899.99, costPrice: 450.00, weight: 0.15, minStockLevel: 3, maxStockLevel: 15, lastRestocked: '2024-01-15' }
    ],
    seasonality: 'all-season',
    care_instructions: 'Water-resistant to 100m, avoid extreme temperatures',
    return_policy: '60-day return policy',
    warranty: '2 years international warranty'
  },
  {
    id: '34',
    name: 'Leather Dress Belt',
    description: 'Classic black leather dress belt with polished buckle. Essential accessory for formal wear.',
    category: 'ACCESSORIES',
    brand: 'Leather Craft',
    basePrice: 79.99,
    baseCostPrice: 40.00,
    images: [
      'https://images.unsplash.com/photo-1617038260687-c91d3c4428ab?w=400',
      'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=400'
    ],
    variants: [
      { id: 'v107', sku: 'ACC-BLT-32-001', colorName: 'Black', colorCode: '#000000', size: '32', material: 'Full Grain Leather', stock: 14, price: 79.99, costPrice: 40.00, weight: 0.3, minStockLevel: 8, maxStockLevel: 40, lastRestocked: '2024-01-18' },
      { id: 'v108', sku: 'ACC-BLT-34-001', colorName: 'Black', colorCode: '#000000', size: '34', material: 'Full Grain Leather', stock: 18, price: 79.99, costPrice: 40.00, weight: 0.3, minStockLevel: 8, maxStockLevel: 40, lastRestocked: '2024-01-18' },
      { id: 'v109', sku: 'ACC-BLT-36-001', colorName: 'Black', colorCode: '#000000', size: '36', material: 'Full Grain Leather', stock: 16, price: 79.99, costPrice: 40.00, weight: 0.3, minStockLevel: 8, maxStockLevel: 40, lastRestocked: '2024-01-18' },
      { id: 'v110', sku: 'ACC-BLT-38-001', colorName: 'Black', colorCode: '#000000', size: '38', material: 'Full Grain Leather', stock: 12, price: 79.99, costPrice: 40.00, weight: 0.3, minStockLevel: 8, maxStockLevel: 40, lastRestocked: '2024-01-18' }
    ],
    tags: ['belt', 'leather', 'formal', 'dress'],
    status: 'active',
    createdAt: '2024-02-03T00:00:00Z',
    updatedAt: '2024-01-19T12:45:00Z',
    totalStock: 60,
    totalValue: 4799.40,
    lowStockVariants: [],
    seasonality: 'all-season',
    care_instructions: 'Clean with leather conditioner, avoid water',
    return_policy: '30-day return policy',
    warranty: '1 year against manufacturing defects'
  },
  {
    id: '35',
    name: 'Silk Pocket Square',
    description: 'Elegant white silk pocket square for suit jacket breast pocket. Classic formal accessory.',
    category: 'ACCESSORIES',
    brand: 'Formal Accessories',
    basePrice: 39.99,
    baseCostPrice: 20.00,
    images: [
      'https://images.unsplash.com/photo-1618886487302-82fea1e5e63a?w=400',
      'https://images.unsplash.com/photo-1586790170083-2f9ceadc732d?w=400'
    ],
    variants: [
      { id: 'v111', sku: 'ACC-POC-OS-001', colorName: 'White', colorCode: '#FFFFFF', size: 'One Size', material: '100% Silk', stock: 32, price: 39.99, costPrice: 20.00, weight: 0.02, minStockLevel: 15, maxStockLevel: 60, lastRestocked: '2024-01-20' }
    ],
    tags: ['pocket-square', 'silk', 'formal', 'white'],
    status: 'active',
    createdAt: '2024-02-04T00:00:00Z',
    updatedAt: '2024-01-21T10:15:00Z',
    totalStock: 32,
    totalValue: 1279.68,
    lowStockVariants: [],
    seasonality: 'all-season',
    care_instructions: 'Dry clean only, iron on silk setting',
    return_policy: '30-day return policy',
    warranty: '6 months against manufacturing defects'
  },
  {
    id: '36',
    name: 'Cufflinks Gold Plated',
    description: 'Classic round gold-plated cufflinks with engraved design. Perfect for French cuff shirts.',
    category: 'ACCESSORIES',
    brand: 'Jewelry Collection',
    basePrice: 129.99,
    baseCostPrice: 65.00,
    images: [
      'https://images.unsplash.com/photo-1613733539611-ca96d94b46ba?w=400',
      'https://images.unsplash.com/photo-1618886487302-82fea1e5e63a?w=400'
    ],
    variants: [
      { id: 'v112', sku: 'ACC-CUF-OS-001', colorName: 'Gold', colorCode: '#FFD700', size: 'One Size', material: 'Gold Plated Brass', stock: 16, price: 129.99, costPrice: 65.00, weight: 0.05, minStockLevel: 8, maxStockLevel: 30, lastRestocked: '2024-01-22' }
    ],
    tags: ['cufflinks', 'gold-plated', 'formal', 'engraved'],
    status: 'active',
    createdAt: '2024-02-05T00:00:00Z',
    updatedAt: '2024-01-23T15:30:00Z',
    totalStock: 16,
    totalValue: 2079.84,
    lowStockVariants: [],
    seasonality: 'all-season',
    care_instructions: 'Clean with soft cloth, avoid harsh chemicals',
    return_policy: '30-day return policy',
    warranty: '1 year against tarnishing'
  },
  {
    id: '37',
    name: 'Leather Wallet Bifold',
    description: 'Premium leather bifold wallet with multiple card slots and bill compartment. RFID blocking technology.',
    category: 'ACCESSORIES',
    brand: 'Leather Craft',
    basePrice: 89.99,
    baseCostPrice: 45.00,
    images: [
      'https://images.unsplash.com/photo-1617038260687-c91d3c4428ab?w=400',
      'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=400'
    ],
    variants: [
      { id: 'v113', sku: 'ACC-WAL-OS-001', colorName: 'Black', colorCode: '#000000', size: 'One Size', material: 'Full Grain Leather, RFID Blocking', stock: 24, price: 89.99, costPrice: 45.00, weight: 0.1, minStockLevel: 12, maxStockLevel: 50, lastRestocked: '2024-01-25' }
    ],
    tags: ['wallet', 'leather', 'bifold', 'rfid-blocking'],
    status: 'active',
    createdAt: '2024-02-06T00:00:00Z',
    updatedAt: '2024-01-26T13:20:00Z',
    totalStock: 24,
    totalValue: 2159.76,
    lowStockVariants: [],
    seasonality: 'all-season',
    care_instructions: 'Clean with leather conditioner, avoid excessive moisture',
    return_policy: '30-day return policy',
    warranty: '2 years against manufacturing defects'
  },
  {
    id: '38',
    name: 'Silk Necktie Navy',
    description: 'Classic navy silk necktie with subtle texture. Versatile piece for business and formal wear.',
    category: 'ACCESSORIES',
    brand: 'Neckwear Collection',
    basePrice: 69.99,
    baseCostPrice: 35.00,
    images: [
      'https://images.unsplash.com/photo-1586790170083-2f9ceadc732d?w=400',
      'https://images.unsplash.com/photo-1709003534592-05cfc38ea97a?w=400'
    ],
    variants: [
      { id: 'v114', sku: 'ACC-TIE-OS-001', colorName: 'Navy', colorCode: '#1B2951', size: 'One Size', material: '100% Silk', stock: 28, price: 69.99, costPrice: 35.00, weight: 0.08, minStockLevel: 15, maxStockLevel: 60, lastRestocked: '2024-01-28' }
    ],
    tags: ['necktie', 'silk', 'navy', 'business'],
    status: 'active',
    createdAt: '2024-02-07T00:00:00Z',
    updatedAt: '2024-01-29T11:40:00Z',
    totalStock: 28,
    totalValue: 1959.72,
    lowStockVariants: [],
    seasonality: 'all-season',
    care_instructions: 'Dry clean only, hang after use',
    return_policy: '30-day return policy',
    warranty: '6 months against manufacturing defects'
  },
  {
    id: '39',
    name: 'Dress Shoes Oxford',
    description: 'Classic black oxford dress shoes with leather sole. Handcrafted with premium materials.',
    category: 'ACCESSORIES',
    brand: 'Fine Footwear',
    basePrice: 299.99,
    baseCostPrice: 150.00,
    images: [
      'https://images.unsplash.com/photo-1549298916-b41d501d3772?w=400',
      'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=400'
    ],
    variants: [
      { id: 'v115', sku: 'ACC-SHO-8-001', colorName: 'Black', colorCode: '#000000', size: '8', material: 'Full Grain Leather, Leather Sole', stock: 6, price: 299.99, costPrice: 150.00, weight: 1.2, minStockLevel: 4, maxStockLevel: 20, lastRestocked: '2024-01-30' },
      { id: 'v116', sku: 'ACC-SHO-9-001', colorName: 'Black', colorCode: '#000000', size: '9', material: 'Full Grain Leather, Leather Sole', stock: 8, price: 299.99, costPrice: 150.00, weight: 1.2, minStockLevel: 4, maxStockLevel: 20, lastRestocked: '2024-01-30' },
      { id: 'v117', sku: 'ACC-SHO-10-001', colorName: 'Black', colorCode: '#000000', size: '10', material: 'Full Grain Leather, Leather Sole', stock: 10, price: 299.99, costPrice: 150.00, weight: 1.2, minStockLevel: 4, maxStockLevel: 20, lastRestocked: '2024-01-30' },
      { id: 'v118', sku: 'ACC-SHO-11-001', colorName: 'Black', colorCode: '#000000', size: '11', material: 'Full Grain Leather, Leather Sole', stock: 7, price: 299.99, costPrice: 150.00, weight: 1.2, minStockLevel: 4, maxStockLevel: 20, lastRestocked: '2024-01-30' }
    ],
    tags: ['dress-shoes', 'oxford', 'leather', 'handcrafted'],
    status: 'active',
    createdAt: '2024-02-08T00:00:00Z',
    updatedAt: '2024-01-31T16:50:00Z',
    totalStock: 31,
    totalValue: 9299.69,
    lowStockVariants: [],
    seasonality: 'all-season',
    care_instructions: 'Polish regularly, use shoe trees, avoid water',
    return_policy: '30-day return policy',
    warranty: '1 year against manufacturing defects'
  },
  {
    id: '40',
    name: 'Leather Briefcase',
    description: 'Professional leather briefcase with laptop compartment. Perfect for business and executive use.',
    category: 'ACCESSORIES',
    brand: 'Executive Collection',
    basePrice: 399.99,
    baseCostPrice: 200.00,
    images: [
      'https://images.unsplash.com/photo-1617038260687-c91d3c4428ab?w=400',
      'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=400'
    ],
    variants: [
      { id: 'v119', sku: 'ACC-BRI-OS-001', colorName: 'Brown', colorCode: '#964B00', size: 'One Size', material: 'Full Grain Leather', stock: 5, price: 399.99, costPrice: 200.00, weight: 2.1, minStockLevel: 3, maxStockLevel: 15, lastRestocked: '2024-02-01' }
    ],
    tags: ['briefcase', 'leather', 'professional', 'laptop'],
    status: 'active',
    createdAt: '2024-02-09T00:00:00Z',
    updatedAt: '2024-02-02T14:25:00Z',
    totalStock: 5,
    totalValue: 1999.95,
    lowStockVariants: [
      { id: 'v119', sku: 'ACC-BRI-OS-001', colorName: 'Brown', colorCode: '#964B00', size: 'One Size', material: 'Full Grain Leather', stock: 5, price: 399.99, costPrice: 200.00, weight: 2.1, minStockLevel: 3, maxStockLevel: 15, lastRestocked: '2024-02-01' }
    ],
    seasonality: 'all-season',
    care_instructions: 'Clean with leather conditioner, avoid excessive weight',
    return_policy: '30-day return policy',
    warranty: '2 years against manufacturing defects'
  }
];

const initialOrders: Order[] = [
  {
    id: '1',
    orderNumber: 'ORD-2024-008',
    customer: {
      id: 'cust-001',
      name: 'John Doe',
      email: 'john.doe@email.com',
      phone: '+91 98765 43210',
      address: {
        street: '123 Business District',
        city: 'Mumbai',
        state: 'Maharashtra',
        postalCode: '400001',
        country: 'India'
      }
    },
    items: [
      {
        productId: '1',
        variantId: 'v2',
        productName: 'Classic White Oxford Shirt',
        variantSku: 'SHR-WHT-M-001',
        colorName: 'White',
        size: 'M',
        quantity: 1,
        unitPrice: 89.99,
        totalPrice: 89.99
      },
      {
        productId: '2',
        variantId: 'v7',
        productName: 'Navy Formal Trousers',
        variantSku: 'TRS-NVY-34-001',
        colorName: 'Navy',
        size: '34',
        quantity: 1,
        unitPrice: 119.99,
        totalPrice: 119.99
      }
    ],
    subtotal: 209.98,
    tax: 37.80,
    shipping: 50.00,
    discount: 0.00,
    total: 297.78,
    status: 'confirmed',
    paymentStatus: 'paid',
    paymentMethod: 'credit_card',
    shippingMethod: 'standard',
    trackingNumber: 'TRK123456789',
    estimatedDelivery: '2024-02-15',
    createdAt: '2024-02-10T10:30:00Z',
    updatedAt: '2024-02-10T10:35:00Z',
    notes: 'Customer requested express delivery'
  },
  {
    id: '2',
    orderNumber: 'ORD-2024-007',
    customer: {
      id: 'cust-002',
      name: 'Rajesh Kumar',
      email: 'rajesh.kumar@email.com',
      phone: '+91 87654 32109',
      address: {
        street: '456 Corporate Avenue',
        city: 'Delhi',
        state: 'Delhi',
        postalCode: '110001',
        country: 'India'
      }
    },
    items: [
      {
        productId: '3',
        variantId: 'v11',
        productName: 'Navy Wool Blazer',
        variantSku: 'BLZ-NVY-42-001',
        colorName: 'Navy',
        size: '42',
        quantity: 1,
        unitPrice: 299.99,
        totalPrice: 299.99
      }
    ],
    subtotal: 299.99,
    tax: 54.00,
    shipping: 0.00,
    discount: 30.00,
    total: 323.99,
    status: 'shipped',
    paymentStatus: 'paid',
    paymentMethod: 'upi',
    shippingMethod: 'express',
    trackingNumber: 'TRK987654321',
    estimatedDelivery: '2024-02-12',
    createdAt: '2024-02-08T14:20:00Z',
    updatedAt: '2024-02-09T16:45:00Z'
  }
];

const initialCustomers: Customer[] = [
  {
    id: 'cust-001',
    name: 'John Doe',
    email: 'john.doe@email.com',
    phone: '+91 98765 43210',
    address: {
      street: '123 Business District',
      city: 'Mumbai',
      state: 'Maharashtra',
      postalCode: '400001',
      country: 'India'
    },
    preferences: {
      preferredCategories: ['SHIRT', 'TROUSER'],
      sizes: {
        'SHIRT': 'M',
        'TROUSER': '34',
        'BLAZER': '40'
      },
      communicationPrefs: {
        email: true,
        sms: false,
        whatsapp: true
      }
    },
    stats: {
      totalOrders: 3,
      totalSpent: 567.89,
      averageOrderValue: 189.30,
      lastOrderDate: '2024-02-10',
      lifetimeValue: 567.89
    },
    status: 'active',
    createdAt: '2024-01-15T00:00:00Z',
    updatedAt: '2024-02-10T10:30:00Z',
    tags: ['premium', 'frequent-buyer']
  },
  {
    id: 'cust-002',
    name: 'Rajesh Kumar',
    email: 'rajesh.kumar@email.com',
    phone: '+91 87654 32109',
    address: {
      street: '456 Corporate Avenue',
      city: 'Delhi',
      state: 'Delhi',
      postalCode: '110001',
      country: 'India'
    },
    preferences: {
      preferredCategories: ['BLAZER', 'SHIRT'],
      sizes: {
        'SHIRT': 'L',
        'TROUSER': '36',
        'BLAZER': '42'
      },
      communicationPrefs: {
        email: true,
        sms: true,
        whatsapp: false
      }
    },
    stats: {
      totalOrders: 2,
      totalSpent: 423.98,
      averageOrderValue: 211.99,
      lastOrderDate: '2024-02-08',
      lifetimeValue: 423.98
    },
    status: 'vip',
    createdAt: '2024-01-20T00:00:00Z',
    updatedAt: '2024-02-08T14:20:00Z',
    tags: ['vip', 'corporate']
  }
];

// Data store hook
export function useDataStore() {
  const [products, setProducts] = useState<Product[]>(initialProducts);
  const [orders, setOrders] = useState<Order[]>(initialOrders);
  const [customers, setCustomers] = useState<Customer[]>(initialCustomers);
  const [inventoryAlerts, setInventoryAlerts] = useState<InventoryAlert[]>([]);

  // Calculate business metrics
  const calculateMetrics = (): BusinessMetrics => {
    const totalProducts = products.length;
    const totalVariants = products.reduce((sum, p) => sum + p.variants.length, 0);
    const totalValue = products.reduce((sum, p) => sum + p.totalValue, 0);
    const lowStockCount = products.reduce((sum, p) => sum + p.lowStockVariants.length, 0);
    const outOfStockCount = products.reduce((sum, p) => 
      sum + p.variants.filter(v => v.stock === 0).length, 0
    );

    const totalOrders = orders.length;
    const pendingOrders = orders.filter(o => o.status === 'pending').length;
    const totalRevenue = orders.reduce((sum, o) => sum + o.total, 0);
    
    const currentMonth = new Date().getMonth();
    const currentYear = new Date().getFullYear();
    const monthlyRevenue = orders
      .filter(o => {
        const orderDate = new Date(o.createdAt);
        return orderDate.getMonth() === currentMonth && orderDate.getFullYear() === currentYear;
      })
      .reduce((sum, o) => sum + o.total, 0);

    const totalCustomers = customers.length;
    const activeCustomers = customers.filter(c => c.status === 'active').length;
    const averageOrderValue = totalOrders > 0 ? totalRevenue / totalOrders : 0;

    // Calculate top selling products (simplified)
    const topSellingProducts = products.slice(0, 3).map(p => ({
      productId: p.id,
      productName: p.name,
      unitsSold: Math.floor(Math.random() * 50) + 10,
      revenue: p.totalValue * 0.1
    }));

    // Calculate actual category statistics from products
    const categoryStats = products.reduce((acc, product) => {
      if (!acc[product.category]) {
        acc[product.category] = { productCount: 0, revenue: 0 };
      }
      acc[product.category].productCount += 1;
      acc[product.category].revenue += product.totalValue;
      return acc;
    }, {} as Record<string, { productCount: number; revenue: number }>);

    const topCategories = Object.entries(categoryStats)
      .map(([category, stats]) => ({
        category,
        productCount: stats.productCount,
        revenue: stats.revenue
      }))
      .sort((a, b) => b.revenue - a.revenue);

    const recentActivity = [
      {
        type: 'order' as const,
        message: 'New order received from John Doe',
        timestamp: '2024-02-10T10:30:00Z',
        id: 'activity-1'
      },
      {
        type: 'inventory' as const,
        message: 'Low stock alert for Navy Wool Blazer',
        timestamp: '2024-02-10T09:15:00Z',
        id: 'activity-2'
      },
      {
        type: 'product' as const,
        message: 'Product "Classic White Oxford Shirt" updated',
        timestamp: '2024-02-10T08:45:00Z',
        id: 'activity-3'
      }
    ];

    return {
      totalProducts,
      totalVariants,
      totalValue,
      lowStockCount,
      outOfStockCount,
      totalOrders,
      pendingOrders,
      totalRevenue,
      monthlyRevenue,
      totalCustomers,
      activeCustomers,
      averageOrderValue,
      topSellingProducts,
      topCategories,
      recentActivity
    };
  };

  // Update product stock levels and recalculate metrics
  const updateProductStock = (productId: string, variantId: string, newStock: number) => {
    setProducts(prev => prev.map(product => {
      if (product.id === productId) {
        const updatedVariants = product.variants.map(variant => {
          if (variant.id === variantId) {
            return { ...variant, stock: newStock };
          }
          return variant;
        });

        const totalStock = updatedVariants.reduce((sum, v) => sum + v.stock, 0);
        const totalValue = updatedVariants.reduce((sum, v) => sum + (v.stock * v.price), 0);
        const lowStockVariants = updatedVariants.filter(v => v.stock <= v.minStockLevel);

        return {
          ...product,
          variants: updatedVariants,
          totalStock,
          totalValue,
          lowStockVariants,
          updatedAt: new Date().toISOString()
        };
      }
      return product;
    }));
  };

  // Add new product
  const addProduct = (productData: Omit<Product, 'id' | 'createdAt' | 'updatedAt' | 'totalStock' | 'totalValue' | 'lowStockVariants'>) => {
    const newProduct: Product = {
      ...productData,
      id: `product-${Date.now()}`,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      totalStock: productData.variants.reduce((sum, v) => sum + v.stock, 0),
      totalValue: productData.variants.reduce((sum, v) => sum + (v.stock * v.price), 0),
      lowStockVariants: productData.variants.filter(v => v.stock <= v.minStockLevel)
    };

    setProducts(prev => [...prev, newProduct]);
    return newProduct;
  };

  // Add new order
  const addOrder = (orderData: Omit<Order, 'id' | 'orderNumber' | 'createdAt' | 'updatedAt'>) => {
    const orderNumber = `ORD-${new Date().getFullYear()}-${String(orders.length + 1).padStart(3, '0')}`;
    const newOrder: Order = {
      ...orderData,
      id: `order-${Date.now()}`,
      orderNumber,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    setOrders(prev => [...prev, newOrder]);
    
    // Update stock levels for ordered items
    newOrder.items.forEach(item => {
      updateProductStock(item.productId, item.variantId, -item.quantity);
    });

    return newOrder;
  };

  // Update order status
  const updateOrderStatus = (orderId: string, status: Order['status'], paymentStatus?: Order['paymentStatus']) => {
    setOrders(prev => prev.map(order => {
      if (order.id === orderId) {
        return {
          ...order,
          status,
          paymentStatus: paymentStatus || order.paymentStatus,
          updatedAt: new Date().toISOString()
        };
      }
      return order;
    }));
  };

  // Add new customer
  const addCustomer = (customerData: Omit<Customer, 'id' | 'createdAt' | 'updatedAt' | 'stats'>) => {
    const newCustomer: Customer = {
      ...customerData,
      id: `customer-${Date.now()}`,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      stats: {
        totalOrders: 0,
        totalSpent: 0,
        averageOrderValue: 0,
        lifetimeValue: 0
      }
    };

    setCustomers(prev => [...prev, newCustomer]);
    return newCustomer;
  };

  const metrics = calculateMetrics();

  return {
    products,
    orders,
    customers,
    inventoryAlerts,
    metrics,
    setProducts,
    setOrders,
    setCustomers,
    setInventoryAlerts,
    updateProductStock,
    addProduct,
    addOrder,
    updateOrderStatus,
    addCustomer
  };
}