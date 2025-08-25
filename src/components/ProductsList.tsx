import React, { useState, useMemo } from 'react';
import { Search, Filter, Plus, Edit, Trash2, Eye, ChevronDown, List, BarChart3, Calendar, Package, Shirt } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from './ui/dropdown-menu';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { ProductDetailsModal } from './ProductDetailsModal';
import { useDataStore, Product } from './utils/dataStore';
import { useProductModal } from './utils/useProductModal';
import gridIcon from 'figma:asset/a7db68d94af115c8216965d845ce7de82f36def1.png';

interface ProductsListProps {
  onNavigate: (page: string, productId?: string, category?: string, orderId?: string, filter?: string) => void;
  selectedCategory?: string;
  filter?: string;
}

type ViewMode = 'list' | 'grid';
type SortOption = 'name-asc' | 'name-desc' | 'price-asc' | 'price-desc' | 'stock-asc' | 'stock-desc' | 'date-desc' | 'date-asc';
type StockStatus = 'all' | 'in-stock' | 'low-stock' | 'out-of-stock';
type ProductStatus = 'all' | 'active' | 'inactive' | 'discontinued';

const SORT_OPTIONS: Record<SortOption, string> = {
  'name-asc': 'Name (A-Z)',
  'name-desc': 'Name (Z-A)',
  'price-asc': 'Price (Low to High)',
  'price-desc': 'Price (High to Low)',
  'stock-asc': 'Stock (Low to High)',
  'stock-desc': 'Stock (High to Low)',
  'date-desc': 'Recently Updated',
  'date-asc': 'Oldest First'
};

const STOCK_STATUS_OPTIONS: Record<StockStatus, string> = {
  'all': 'All Stock Levels',
  'in-stock': 'In Stock',
  'low-stock': 'Low Stock',
  'out-of-stock': 'Out of Stock'
};

const PRODUCT_STATUS_OPTIONS: Record<ProductStatus, string> = {
  'all': 'All Status',
  'active': 'Active',
  'inactive': 'Inactive',
  'discontinued': 'Discontinued'
};

export function ProductsList({ onNavigate, selectedCategory, filter }: ProductsListProps) {
  const { products, metrics } = useDataStore();
  const { selectedProduct, isModalOpen, openModal, closeModal } = useProductModal();
  const [searchTerm, setSearchTerm] = useState('');
  const [viewMode, setViewMode] = useState<ViewMode>('grid');
  const [sortOption, setSortOption] = useState<SortOption>('date-desc');
  const [stockStatus, setStockStatus] = useState<StockStatus>(filter === 'low-stock' ? 'low-stock' : 'all');
  const [productStatus, setProductStatus] = useState<ProductStatus>('all');
  const [categoryFilter, setCategoryFilter] = useState<string>(selectedCategory || 'all');
  const [showFilters, setShowFilters] = useState(false);

  const categories = ['SHIRT', 'TROUSER', 'BLAZER', 'BOWTIE', 'ACCESSORIES'];

  // Filter and sort products
  const filteredAndSortedProducts = useMemo(() => {
    let filtered = products.filter(product => {
      // Search filter
      const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           product.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           product.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()));

      // Category filter
      const matchesCategory = categoryFilter === 'all' || product.category === categoryFilter;

      // Stock status filter
      const matchesStockStatus = stockStatus === 'all' || 
        (stockStatus === 'in-stock' && product.totalStock > 0) ||
        (stockStatus === 'low-stock' && product.lowStockVariants.length > 0) ||
        (stockStatus === 'out-of-stock' && product.totalStock === 0);

      // Product status filter
      const matchesProductStatus = productStatus === 'all' || product.status === productStatus;

      return matchesSearch && matchesCategory && matchesStockStatus && matchesProductStatus;
    });

    // Sort products
    filtered.sort((a, b) => {
      switch (sortOption) {
        case 'name-asc':
          return a.name.localeCompare(b.name);
        case 'name-desc':
          return b.name.localeCompare(a.name);
        case 'price-asc':
          return a.basePrice - b.basePrice;
        case 'price-desc':
          return b.basePrice - a.basePrice;
        case 'stock-asc':
          return a.totalStock - b.totalStock;
        case 'stock-desc':
          return b.totalStock - a.totalStock;
        case 'date-desc':
          return new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime();
        case 'date-asc':
          return new Date(a.updatedAt).getTime() - new Date(b.updatedAt).getTime();
        default:
          return 0;
      }
    });

    return filtered;
  }, [products, searchTerm, categoryFilter, stockStatus, productStatus, sortOption]);

  const hasActiveFilters = categoryFilter !== 'all' || stockStatus !== 'all' || productStatus !== 'all' || searchTerm !== '';

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);
  };

  const getStockStatusBadge = (product: Product) => {
    if (product.totalStock === 0) {
      return <Badge variant="destructive" className="text-xs">Out of Stock</Badge>;
    } else if (product.lowStockVariants.length > 0) {
      return <Badge variant="secondary" className="text-xs bg-orange-100 text-orange-800 border-orange-200">Low Stock</Badge>;
    } else {
      return <Badge variant="default" className="text-xs">In Stock</Badge>;
    }
  };

  const handleDeleteProduct = (productId: string) => {
    // In a real app, this would call a delete function from the data store
    console.log('Delete product:', productId);
    closeModal();
  };

  const handleEditProduct = (productId: string) => {
    closeModal();
    onNavigate('edit-product', productId);
  };

  return (
    <div className="relative">
      {/* Header and Stats */}
      <div className="p-4 lg:p-6">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-4 gap-4 sm:gap-0">
          <div>
            <h1 className="text-2xl font-semibold">
              {selectedCategory ? `${selectedCategory} Products` : 'All Products'}
            </h1>
            <p className="text-muted-foreground mt-1">
              {filteredAndSortedProducts.length} of {products.length} products
              {selectedCategory && ` in ${selectedCategory}`}
              {filter === 'low-stock' && ' with low stock levels'}
            </p>
          </div>
          <Button onClick={() => onNavigate('add-product')} className="w-full sm:w-auto">
            <Plus className="h-4 w-4 mr-2" />
            Add Product
          </Button>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          <div className="bg-card border border-border rounded-lg p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Total Products</p>
                <p className="text-xl font-semibold">{filteredAndSortedProducts.length}</p>
              </div>
              <Package className="h-5 w-5 text-muted-foreground" />
            </div>
          </div>
          <div className="bg-card border border-border rounded-lg p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Total Value</p>
                <p className="text-xl font-semibold">
                  {formatCurrency(filteredAndSortedProducts.reduce((sum, p) => sum + p.totalValue, 0))}
                </p>
              </div>
              <BarChart3 className="h-5 w-5 text-muted-foreground" />
            </div>
          </div>
          <div className="bg-card border border-border rounded-lg p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Low Stock Items</p>
                <p className="text-xl font-semibold text-orange-600">
                  {filteredAndSortedProducts.filter(p => p.lowStockVariants.length > 0).length}
                </p>
              </div>
              <Calendar className="h-5 w-5 text-muted-foreground" />
            </div>
          </div>
          <div className="bg-card border border-border rounded-lg p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Total Variants</p>
                <p className="text-xl font-semibold">
                  {filteredAndSortedProducts.reduce((sum, p) => sum + p.variants.length, 0)}
                </p>
              </div>
              <Shirt className="h-5 w-5 text-muted-foreground" />
            </div>
          </div>
        </div>
      </div>

      {/* Filters Section */}
      <div className="sticky top-0 z-40 bg-background border-b border-border shadow-sm">
        <div className="p-4 lg:p-6">
          {/* Search Bar and View Toggle Row */}
          <div className="flex items-center gap-4 mb-6">
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search products..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 bg-input-background border-border"
              />
            </div>
            
            {/* View Mode Toggle - Always visible */}
            <div className="flex items-center border border-border rounded-md overflow-hidden bg-background flex-shrink-0">
              <Button
                variant={viewMode === 'list' ? 'default' : 'ghost'}
                size="sm"
                onClick={() => setViewMode('list')}
                className={`rounded-none border-none h-9 px-3 ${
                  viewMode === 'list' 
                    ? 'bg-primary text-primary-foreground shadow-sm' 
                    : 'hover:bg-accent hover:text-accent-foreground'
                }`}
              >
                <List className="h-4 w-4" />
              </Button>
              <Button
                variant={viewMode === 'grid' ? 'default' : 'ghost'}
                size="sm"
                onClick={() => setViewMode('grid')}
                className={`rounded-none border-none h-9 px-3 ${
                  viewMode === 'grid' 
                    ? 'bg-primary text-primary-foreground shadow-sm' 
                    : 'hover:bg-accent hover:text-accent-foreground'
                }`}
              >
                <img 
                  src={gridIcon} 
                  alt="Grid view" 
                  className={`h-4 w-4 ${viewMode === 'grid' ? 'opacity-100' : 'opacity-70'}`} 
                />
              </Button>
            </div>
          </div>

          {/* Mobile Filters Toggle */}
          <div className="sm:hidden mb-4">
            <Button
              variant="outline"
              onClick={() => setShowFilters(!showFilters)}
              className="w-full justify-between"
            >
              <div className="flex items-center">
                <Filter className="h-4 w-4 mr-2" />
                Filters {hasActiveFilters && <span className="ml-1 text-xs bg-primary text-primary-foreground rounded-full w-2 h-2"></span>}
              </div>
              <ChevronDown className={`h-4 w-4 transition-transform ${showFilters ? 'rotate-180' : ''}`} />
            </Button>
          </div>

          {/* Desktop Filters - 2x2 Grid */}
          <div className="hidden sm:block mb-6">
            <div className="grid grid-cols-2 gap-4 max-w-2xl">
              {/* Row 1 */}
              <Select value={sortOption} onValueChange={(value: SortOption) => setSortOption(value)}>
                <SelectTrigger className="bg-input-background border-border">
                  <div className="flex items-center">
                    <Calendar className="h-4 w-4 mr-3 text-muted-foreground" />
                    <SelectValue>
                      {SORT_OPTIONS[sortOption]}
                    </SelectValue>
                  </div>
                </SelectTrigger>
                <SelectContent>
                  {Object.entries(SORT_OPTIONS).map(([value, label]) => (
                    <SelectItem key={value} value={value}>{label}</SelectItem>
                  ))}
                </SelectContent>
              </Select>

              <Select value={stockStatus} onValueChange={(value: StockStatus) => setStockStatus(value)}>
                <SelectTrigger className="bg-input-background border-border">
                  <div className="flex items-center">
                    <BarChart3 className="h-4 w-4 mr-3 text-muted-foreground" />
                    <SelectValue>
                      {STOCK_STATUS_OPTIONS[stockStatus]}
                    </SelectValue>
                  </div>
                </SelectTrigger>
                <SelectContent>
                  {Object.entries(STOCK_STATUS_OPTIONS).map(([value, label]) => (
                    <SelectItem key={value} value={value}>{label}</SelectItem>
                  ))}
                </SelectContent>
              </Select>

              {/* Row 2 */}
              <Select value={categoryFilter} onValueChange={setCategoryFilter}>
                <SelectTrigger className="bg-input-background border-border">
                  <div className="flex items-center">
                    <Package className="h-4 w-4 mr-3 text-muted-foreground" />
                    <SelectValue>
                      {categoryFilter === 'all' ? 'All Categories' : categoryFilter}
                    </SelectValue>
                  </div>
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Categories</SelectItem>
                  {categories.map(category => (
                    <SelectItem key={category} value={category}>{category}</SelectItem>
                  ))}
                </SelectContent>
              </Select>

              <Select value={productStatus} onValueChange={(value: ProductStatus) => setProductStatus(value)}>
                <SelectTrigger className="bg-input-background border-border">
                  <div className="flex items-center">
                    <Shirt className="h-4 w-4 mr-3 text-muted-foreground" />
                    <SelectValue>
                      {PRODUCT_STATUS_OPTIONS[productStatus]}
                    </SelectValue>
                  </div>
                </SelectTrigger>
                <SelectContent>
                  {Object.entries(PRODUCT_STATUS_OPTIONS).map(([value, label]) => (
                    <SelectItem key={value} value={value}>{label}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Mobile Filters */}
          {showFilters && (
            <div className="sm:hidden space-y-4">
              <Select value={sortOption} onValueChange={(value: SortOption) => setSortOption(value)}>
                <SelectTrigger>
                  <SelectValue>{SORT_OPTIONS[sortOption]}</SelectValue>
                </SelectTrigger>
                <SelectContent>
                  {Object.entries(SORT_OPTIONS).map(([value, label]) => (
                    <SelectItem key={value} value={value}>{label}</SelectItem>
                  ))}
                </SelectContent>
              </Select>

              <Select value={stockStatus} onValueChange={(value: StockStatus) => setStockStatus(value)}>
                <SelectTrigger>
                  <SelectValue>{STOCK_STATUS_OPTIONS[stockStatus]}</SelectValue>
                </SelectTrigger>
                <SelectContent>
                  {Object.entries(STOCK_STATUS_OPTIONS).map(([value, label]) => (
                    <SelectItem key={value} value={value}>{label}</SelectItem>
                  ))}
                </SelectContent>
              </Select>

              <Select value={categoryFilter} onValueChange={setCategoryFilter}>
                <SelectTrigger>
                  <SelectValue>
                    {categoryFilter === 'all' ? 'All Categories' : categoryFilter}
                  </SelectValue>
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Categories</SelectItem>
                  {categories.map(category => (
                    <SelectItem key={category} value={category}>{category}</SelectItem>
                  ))}
                </SelectContent>
              </Select>

              <Select value={productStatus} onValueChange={(value: ProductStatus) => setProductStatus(value)}>
                <SelectTrigger>
                  <SelectValue>{PRODUCT_STATUS_OPTIONS[productStatus]}</SelectValue>
                </SelectTrigger>
                <SelectContent>
                  {Object.entries(PRODUCT_STATUS_OPTIONS).map(([value, label]) => (
                    <SelectItem key={value} value={value}>{label}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          )}
        </div>
      </div>

      {/* Products List */}
      <div className="p-4 lg:p-6">
        {filteredAndSortedProducts.length === 0 ? (
          <div className="text-center py-12">
            <div className="text-6xl mb-4">📦</div>
            <h3 className="text-lg font-medium mb-2">No products found</h3>
            <p className="text-muted-foreground mb-4">
              {hasActiveFilters 
                ? 'Try adjusting your filters to see more products.' 
                : 'Start by adding your first product to the inventory.'}
            </p>
            <Button onClick={() => onNavigate('add-product')}>
              <Plus className="h-4 w-4 mr-2" />
              Add Product
            </Button>
          </div>
        ) : (
          <>
            {viewMode === 'grid' ? (
              /* Grid View */
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 lg:gap-6">
                {filteredAndSortedProducts.map((product) => (
                  <Card 
                    key={product.id}
                    className="cursor-pointer hover:shadow-md transition-all duration-200 hover:scale-[1.02] group"
                    onClick={() => openModal(product)}
                  >
                    <CardHeader className="p-0">
                      <div className="relative">
                        <ImageWithFallback
                          src={product.images[0]}
                          alt={product.name}
                          className="w-full h-40 sm:h-48 object-cover rounded-t-lg"
                        />
                        <div className="absolute top-2 right-2">
                          {getStockStatusBadge(product)}
                        </div>
                        <div className="absolute top-2 left-2">
                          <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                              <Button 
                                variant="secondary" 
                                size="sm"
                                className="h-8 w-8 p-0 bg-white/90 hover:bg-white"
                                onClick={(e) => e.stopPropagation()}
                              >
                                <Eye className="h-4 w-4" />
                              </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end">
                              <DropdownMenuItem onClick={(e) => {
                                e.stopPropagation();
                                onNavigate('edit-product', product.id);
                              }}>
                                <Edit className="h-4 w-4 mr-2" />
                                Edit Product
                              </DropdownMenuItem>
                              <DropdownMenuItem 
                                className="text-destructive"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  handleDeleteProduct(product.id);
                                }}
                              >
                                <Trash2 className="h-4 w-4 mr-2" />
                                Delete
                              </DropdownMenuItem>
                            </DropdownMenuContent>
                          </DropdownMenu>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent className="p-3 lg:p-4">
                      <div className="space-y-2">
                        <div className="flex items-start justify-between">
                          <h3 className="font-semibold text-sm lg:text-base line-clamp-2">{product.name}</h3>
                        </div>
                        <p className="text-xs lg:text-sm text-muted-foreground line-clamp-2">
                          {product.description}
                        </p>
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="font-semibold">{formatCurrency(product.basePrice)}</p>
                            <p className="text-xs text-muted-foreground">{product.variants.length} variants</p>
                          </div>
                          <div className="text-right">
                            <p className="text-sm font-medium">{product.totalStock} units</p>
                            <p className="text-xs text-muted-foreground">{formatCurrency(product.totalValue)}</p>
                          </div>
                        </div>
                        <div className="flex flex-wrap gap-1">
                          {product.tags.slice(0, 2).map(tag => (
                            <Badge key={tag} variant="outline" className="text-xs">
                              {tag}
                            </Badge>
                          ))}
                          {product.tags.length > 2 && (
                            <Badge variant="outline" className="text-xs">+{product.tags.length - 2}</Badge>
                          )}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            ) : (
              /* List View */
              <div className="space-y-4">
                {filteredAndSortedProducts.map((product) => (
                  <Card 
                    key={product.id}
                    className="cursor-pointer hover:shadow-md transition-all duration-200"
                    onClick={() => openModal(product)}
                  >
                    <CardContent className="p-4">
                      <div className="flex items-center gap-4">
                        <ImageWithFallback
                          src={product.images[0]}
                          alt={product.name}
                          className="w-16 h-16 lg:w-20 lg:h-20 rounded-lg object-cover flex-shrink-0"
                        />
                        <div className="flex-1 min-w-0">
                          <div className="flex items-start justify-between mb-2">
                            <div>
                              <h3 className="font-semibold text-sm lg:text-base truncate">{product.name}</h3>
                              <p className="text-sm text-muted-foreground">{product.category}</p>
                            </div>
                            <div className="flex items-center gap-2">
                              {getStockStatusBadge(product)}
                              <Badge variant="outline" className="text-xs">
                                {product.variants.length} variants
                              </Badge>
                            </div>
                          </div>
                          <p className="text-sm text-muted-foreground line-clamp-2 mb-2">
                            {product.description}
                          </p>
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-4">
                              <div>
                                <p className="font-semibold">{formatCurrency(product.basePrice)}</p>
                                <p className="text-xs text-muted-foreground">Base price</p>
                              </div>
                              <div>
                                <p className="font-semibold">{product.totalStock} units</p>
                                <p className="text-xs text-muted-foreground">Total stock</p>
                              </div>
                              <div>
                                <p className="font-semibold">{formatCurrency(product.totalValue)}</p>
                                <p className="text-xs text-muted-foreground">Total value</p>
                              </div>
                            </div>
                            <div className="flex flex-wrap gap-1">
                              {product.tags.slice(0, 3).map(tag => (
                                <Badge key={tag} variant="outline" className="text-xs">
                                  {tag}
                                </Badge>
                              ))}
                            </div>
                          </div>
                        </div>
                        <div className="flex-shrink-0">
                          <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                              <Button 
                                variant="ghost" 
                                size="sm"
                                className="h-8 w-8 p-0"
                                onClick={(e) => e.stopPropagation()}
                              >
                                <Eye className="h-4 w-4" />
                              </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end">
                              <DropdownMenuItem onClick={(e) => {
                                e.stopPropagation();
                                onNavigate('edit-product', product.id);
                              }}>
                                <Edit className="h-4 w-4 mr-2" />
                                Edit Product
                              </DropdownMenuItem>
                              <DropdownMenuItem 
                                className="text-destructive"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  handleDeleteProduct(product.id);
                                }}
                              >
                                <Trash2 className="h-4 w-4 mr-2" />
                                Delete
                              </DropdownMenuItem>
                            </DropdownMenuContent>
                          </DropdownMenu>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </>
        )}
      </div>

      {/* Product Details Modal */}
      <ProductDetailsModal
        product={selectedProduct}
        isOpen={isModalOpen}
        onClose={closeModal}
        onEdit={handleEditProduct}
        onDelete={handleDeleteProduct}
      />
    </div>
  );
}