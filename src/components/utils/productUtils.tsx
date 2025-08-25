/**
 * Utility functions for product filtering, sorting, and categorization
 */

export interface Product {
  id: string;
  name: string;
  category: string;
  price: number;
  stock: number;
  status: 'active' | 'draft' | 'archived';
  image: string;
  sku: string;
}

export type ProductStatus = 'all' | 'active' | 'inactive' | 'draft' | 'archived';
export type StockStatus = 'all' | 'in-stock' | 'low-stock' | 'out-of-stock';
export type SortOption = 'name-asc' | 'name-desc' | 'price-asc' | 'price-desc' | 'stock-asc' | 'stock-desc' | 'newest' | 'oldest';

// Stock level constants
export const STOCK_LEVELS = {
  LOW_STOCK_THRESHOLD: 10,
  OUT_OF_STOCK: 0
} as const;

/**
 * Determines the stock status of a product
 */
export function getStockStatus(stock: number): 'in-stock' | 'low-stock' | 'out-of-stock' {
  if (stock === STOCK_LEVELS.OUT_OF_STOCK) return 'out-of-stock';
  if (stock <= STOCK_LEVELS.LOW_STOCK_THRESHOLD) return 'low-stock';
  return 'in-stock';
}

/**
 * Gets the stock badge variant based on stock level
 */
export function getStockBadgeVariant(stock: number): 'default' | 'secondary' | 'destructive' {
  const status = getStockStatus(stock);
  switch (status) {
    case 'in-stock': return 'default';
    case 'low-stock': return 'secondary';
    case 'out-of-stock': return 'destructive';
    default: return 'default';
  }
}

/**
 * Gets the stock badge text based on stock level
 */
export function getStockBadgeText(stock: number): string {
  const status = getStockStatus(stock);
  switch (status) {
    case 'in-stock': return 'In Stock';
    case 'low-stock': return 'Low Stock';
    case 'out-of-stock': return 'Out of Stock';
    default: return 'Unknown';
  }
}

/**
 * Gets the status badge variant based on product status
 */
export function getStatusBadgeVariant(status: Product['status']): 'default' | 'secondary' | 'outline' {
  switch (status) {
    case 'active': return 'default';
    case 'draft': return 'secondary';
    case 'archived': return 'outline';
    default: return 'outline';
  }
}

/**
 * Filters products based on various criteria
 */
export function filterProducts(
  products: Product[],
  searchTerm: string,
  category: string,
  productStatus: ProductStatus,
  stockStatus: StockStatus
): Product[] {
  return products.filter(product => {
    // Search filter
    const matchesSearch = !searchTerm || 
      product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      product.sku.toLowerCase().includes(searchTerm.toLowerCase());

    // Category filter
    const matchesCategory = category === 'all' || product.category === category;

    // Product status filter
    const matchesProductStatus = productStatus === 'all' ||
      (productStatus === 'inactive' && (product.status === 'draft' || product.status === 'archived')) ||
      product.status === productStatus;

    // Stock status filter
    const matchesStockStatus = stockStatus === 'all' || 
      getStockStatus(product.stock) === stockStatus;

    return matchesSearch && matchesCategory && matchesProductStatus && matchesStockStatus;
  });
}

/**
 * Sorts products based on the selected sort option
 */
export function sortProducts(products: Product[], sortOption: SortOption): Product[] {
  const sortedProducts = [...products];
  
  switch (sortOption) {
    case 'name-asc':
      return sortedProducts.sort((a, b) => a.name.localeCompare(b.name));
    
    case 'name-desc':
      return sortedProducts.sort((a, b) => b.name.localeCompare(a.name));
    
    case 'price-asc':
      return sortedProducts.sort((a, b) => a.price - b.price);
    
    case 'price-desc':
      return sortedProducts.sort((a, b) => b.price - a.price);
    
    case 'stock-asc':
      return sortedProducts.sort((a, b) => a.stock - b.stock);
    
    case 'stock-desc':
      return sortedProducts.sort((a, b) => b.stock - a.stock);
    
    case 'newest':
      return sortedProducts.sort((a, b) => parseInt(b.id) - parseInt(a.id));
    
    case 'oldest':
      return sortedProducts.sort((a, b) => parseInt(a.id) - parseInt(b.id));
    
    default:
      return sortedProducts;
  }
}

/**
 * Gets filter summary text for display
 */
export function getFilterSummary(
  totalProducts: number,
  filteredProducts: number,
  searchTerm: string,
  category: string,
  productStatus: ProductStatus,
  stockStatus: StockStatus
): string {
  if (filteredProducts === totalProducts) {
    return `Showing all ${totalProducts} products`;
  }

  const filters: string[] = [];
  
  if (searchTerm) filters.push(`search: "${searchTerm}"`);
  if (category !== 'all') filters.push(`category: ${category}`);
  if (productStatus !== 'all') filters.push(`status: ${productStatus}`);
  if (stockStatus !== 'all') filters.push(`stock: ${stockStatus.replace('-', ' ')}`);

  return `Showing ${filteredProducts} of ${totalProducts} products${filters.length > 0 ? ` (filtered by ${filters.join(', ')})` : ''}`;
}

/**
 * Gets counts for different product statuses
 */
export function getProductCounts(products: Product[]) {
  const total = products.length;
  const active = products.filter(p => p.status === 'active').length;
  const inactive = products.filter(p => p.status === 'draft' || p.status === 'archived').length;
  const lowStock = products.filter(p => getStockStatus(p.stock) === 'low-stock').length;
  const outOfStock = products.filter(p => getStockStatus(p.stock) === 'out-of-stock').length;
  const inStock = products.filter(p => getStockStatus(p.stock) === 'in-stock').length;

  return {
    total,
    active,
    inactive,
    lowStock,
    outOfStock,
    inStock
  };
}

/**
 * Sort option labels for display
 */
export const SORT_OPTIONS: Record<SortOption, string> = {
  'name-asc': 'Name (A-Z)',
  'name-desc': 'Name (Z-A)', 
  'price-asc': 'Price (Low to High)',
  'price-desc': 'Price (High to Low)',
  'stock-asc': 'Stock (Low to High)',
  'stock-desc': 'Stock (High to Low)',
  'newest': 'Newest First',
  'oldest': 'Oldest First'
};

/**
 * Product status filter options
 */
export const PRODUCT_STATUS_OPTIONS: Record<ProductStatus, string> = {
  'all': 'All Status',
  'active': 'Active',
  'inactive': 'Inactive',
  'draft': 'Draft',
  'archived': 'Archived'
};

/**
 * Stock status filter options
 */
export const STOCK_STATUS_OPTIONS: Record<StockStatus, string> = {
  'all': 'All Stock Levels',
  'in-stock': 'In Stock',
  'low-stock': 'Low Stock',
  'out-of-stock': 'Out of Stock'
};