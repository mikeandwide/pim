import React from 'react';
import { Plus, Package, TrendingUp, AlertTriangle, Eye, BarChart3, ShoppingCart, Users, Grid3X3, List, Activity, Zap, Calendar, DollarSign } from 'lucide-react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { ProductDetailsModal } from './ProductDetailsModal';
import { useDataStore, Product } from './utils/dataStore';
import { useProductModal } from './utils/useProductModal';

interface ProductsOverviewProps {
  onNavigate: (page: string, productId?: string, category?: string, orderId?: string, filter?: string) => void;
}

export function ProductsOverview({ onNavigate }: ProductsOverviewProps) {
  const { products, metrics } = useDataStore();
  const { selectedProduct, isModalOpen, openModal, closeModal } = useProductModal();

  // Get recent products (last 4 added/updated)
  const recentProducts = products
    .sort((a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime())
    .slice(0, 4)
    .map(product => ({
      ...product,
      mainImage: product.images[0] || '',
      stockStatus: product.totalStock > 20 ? 'high' : product.totalStock > 5 ? 'medium' : 'low'
    }));

  // Get low stock products for alert section
  const lowStockProducts = products
    .filter(product => product.lowStockVariants.length > 0)
    .slice(0, 3)
    .map(product => ({
      id: product.id,
      name: product.name,
      lowestStock: Math.min(...product.lowStockVariants.map(v => v.stock)),
      sku: product.lowStockVariants[0]?.sku || '',
      category: product.category
    }));

  // Calculate real-time category statistics
  const categories = [
    { 
      name: 'SHIRT', 
      count: products.filter(p => p.category === 'SHIRT').length, 
      icon: '👔',
      revenue: metrics.topCategories.find(c => c.category === 'SHIRT')?.revenue || 0,
      totalStock: products.filter(p => p.category === 'SHIRT').reduce((sum, p) => sum + p.totalStock, 0)
    },
    { 
      name: 'TROUSER', 
      count: products.filter(p => p.category === 'TROUSER').length, 
      icon: '👖',
      revenue: metrics.topCategories.find(c => c.category === 'TROUSER')?.revenue || 0,
      totalStock: products.filter(p => p.category === 'TROUSER').reduce((sum, p) => sum + p.totalStock, 0)
    },
    { 
      name: 'BLAZER', 
      count: products.filter(p => p.category === 'BLAZER').length, 
      icon: '🧥',
      revenue: metrics.topCategories.find(c => c.category === 'BLAZER')?.revenue || 0,
      totalStock: products.filter(p => p.category === 'BLAZER').reduce((sum, p) => sum + p.totalStock, 0)
    },
    { 
      name: 'BOWTIE', 
      count: products.filter(p => p.category === 'BOWTIE').length, 
      icon: '🎀',
      revenue: metrics.topCategories.find(c => c.category === 'BOWTIE')?.revenue || 0,
      totalStock: products.filter(p => p.category === 'BOWTIE').reduce((sum, p) => sum + p.totalStock, 0)
    },
    { 
      name: 'ACCESSORIES', 
      count: products.filter(p => p.category === 'ACCESSORIES').length, 
      icon: '⌚',
      revenue: metrics.topCategories.find(c => c.category === 'ACCESSORIES')?.revenue || 0,
      totalStock: products.filter(p => p.category === 'ACCESSORIES').reduce((sum, p) => sum + p.totalStock, 0)
    },
  ];

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);
  };

  const formatCompactNumber = (num: number) => {
    if (num >= 1000000) {
      return (num / 1000000).toFixed(1) + 'M';
    }
    if (num >= 1000) {
      return (num / 1000).toFixed(1) + 'K';
    }
    return num.toString();
  };

  const handleEditProduct = (productId: string) => {
    closeModal();
    onNavigate('edit-product', productId);
  };

  const handleDeleteProduct = (productId: string) => {
    // In a real app, this would call a delete function from the data store
    console.log('Delete product:', productId);
    closeModal();
  };

  return (
    <div className="p-4 lg:p-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-6 gap-4">
        <div>
          <h1 className="text-2xl font-semibold mb-2">Products Overview</h1>
          <p className="text-muted-foreground">
            Manage your menswear inventory and track performance across {metrics.totalProducts} products
          </p>
        </div>
        <div className="flex flex-col sm:flex-row gap-2 w-full sm:w-auto">
          <Button onClick={() => onNavigate('add-product')} className="w-full sm:w-auto">
            <Plus className="h-4 w-4 mr-2" />
            Add Product
          </Button>
          <Button variant="outline" onClick={() => onNavigate('products')} className="w-full sm:w-auto">
            <Package className="h-4 w-4 mr-2" />
            View All Products
          </Button>
        </div>
      </div>

      {/* Enhanced Stats Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <Card 
          className="cursor-pointer hover:bg-accent/50 transition-colors active:scale-[0.98] transition-transform"
          onClick={() => onNavigate('products')}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              onNavigate('products');
            }
          }}
        >
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Products</CardTitle>
            <Package className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-xl lg:text-2xl font-semibold">{metrics.totalProducts}</div>
            <p className="text-xs text-muted-foreground">
              {metrics.totalVariants} total variants
            </p>
          </CardContent>
        </Card>

        <Card 
          className="cursor-pointer hover:bg-accent/50 transition-colors active:scale-[0.98] transition-transform"
          onClick={() => onNavigate('total-value')}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              onNavigate('total-value');
            }
          }}
        >
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Value</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-xl lg:text-2xl font-semibold">{formatCurrency(metrics.totalValue)}</div>
            <p className="text-xs text-green-600">
              Inventory value
            </p>
          </CardContent>
        </Card>

        <Card 
          className="cursor-pointer hover:bg-accent/50 transition-colors active:scale-[0.98] transition-transform"
          onClick={() => onNavigate('products', undefined, undefined, undefined, 'low-stock')}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              onNavigate('products', undefined, undefined, undefined, 'low-stock');
            }
          }}
        >
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Low Stock</CardTitle>
            <AlertTriangle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-xl lg:text-2xl font-semibold">{metrics.lowStockCount}</div>
            <p className="text-xs text-orange-600">
              Need restocking
            </p>
          </CardContent>
        </Card>

        <Card 
          className="cursor-pointer hover:bg-accent/50 transition-colors active:scale-[0.98] transition-transform"
          onClick={() => onNavigate('orders')}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              onNavigate('orders');
            }
          }}
        >
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Monthly Revenue</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-xl lg:text-2xl font-semibold">{formatCurrency(metrics.monthlyRevenue)}</div>
            <p className="text-xs text-green-600">
              {metrics.totalOrders} total orders
            </p>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent Products */}
        <div className="lg:col-span-2">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle>Recent Products</CardTitle>
                <Button variant="ghost" size="sm" onClick={() => onNavigate('products')}>
                  <Eye className="h-4 w-4 mr-2" />
                  View All
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {recentProducts.map((product) => (
                  <div
                    key={product.id}
                    className="flex items-center gap-4 p-3 border border-border rounded-lg hover:bg-accent/50 transition-colors cursor-pointer"
                    onClick={() => openModal(product)}
                  >
                    <ImageWithFallback
                      src={product.mainImage}
                      alt={product.name}
                      className="w-12 h-12 lg:w-16 lg:h-16 rounded-lg object-cover flex-shrink-0"
                    />
                    <div className="flex-1 min-w-0">
                      <h4 className="font-medium truncate text-sm lg:text-base">{product.name}</h4>
                      <p className="text-sm text-muted-foreground">{product.category}</p>
                      <div className="flex items-center gap-2 mt-1">
                        <span className="text-sm font-medium">{formatCurrency(product.basePrice)}</span>
                        <Badge 
                          variant={
                            product.stockStatus === 'high' 
                              ? "default" 
                              : product.stockStatus === 'medium' 
                                ? "secondary" 
                                : "destructive"
                          }
                          className="text-xs"
                        >
                          {product.totalStock} in stock
                        </Badge>
                        <span className="text-xs text-muted-foreground">
                          {product.variants.length} variants
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Sidebar with Categories and Alerts */}
        <div className="space-y-6">
          {/* Categories Overview */}
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle>Categories</CardTitle>
                <Button variant="ghost" size="sm" onClick={() => onNavigate('categories')}>
                  <Grid3X3 className="h-4 w-4 mr-2" />
                  Manage
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {categories.map((category) => (
                  <div
                    key={category.name}
                    className="flex items-center justify-between p-2 hover:bg-accent/50 rounded-lg transition-colors cursor-pointer"
                    onClick={() => onNavigate('products', undefined, category.name)}
                  >
                    <div className="flex items-center gap-3">
                      <span className="text-lg">{category.icon}</span>
                      <div>
                        <span className="text-sm lg:text-base font-medium">{category.name}</span>
                        <p className="text-xs text-muted-foreground">
                          {formatCurrency(category.revenue)} • {category.totalStock} units
                        </p>
                      </div>
                    </div>
                    <Badge variant="secondary" className="text-xs">
                      {category.count} products
                    </Badge>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Low Stock Alert */}
          {lowStockProducts.length > 0 && (
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <AlertTriangle className="h-5 w-5 text-orange-500" />
                  Low Stock Alert
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {lowStockProducts.map((product) => (
                    <div 
                      key={product.id} 
                      className="p-3 bg-orange-50 dark:bg-orange-950/20 rounded-lg cursor-pointer hover:bg-orange-100 dark:hover:bg-orange-950/30 transition-colors"
                      onClick={() => onNavigate('products', undefined, undefined, undefined, 'low-stock')}
                      role="button"
                      tabIndex={0}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          onNavigate('products', undefined, undefined, undefined, 'low-stock');
                        }
                      }}
                    >
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="font-medium text-sm">{product.name}</p>
                          <p className="text-xs text-muted-foreground">
                            SKU: {product.sku} • {product.category}
                          </p>
                        </div>
                        <Badge variant="outline" className="text-orange-600 border-orange-200">
                          {product.lowestStock} left
                        </Badge>
                      </div>
                    </div>
                  ))}
                  <Button 
                    variant="outline" 
                    size="sm" 
                    className="w-full"
                    onClick={() => onNavigate('products', undefined, undefined, undefined, 'low-stock')}
                  >
                    View All Low Stock
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Recent Activity */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Activity className="h-5 w-5" />
                Recent Activity
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {metrics.recentActivity.map((activity, index) => (
                  <div key={activity.id} className="flex items-start gap-3 p-2 hover:bg-accent/50 rounded-lg transition-colors">
                    <div className={`w-2 h-2 rounded-full flex-shrink-0 mt-2 ${
                      activity.type === 'order' ? 'bg-blue-500' :
                      activity.type === 'inventory' ? 'bg-orange-500' :
                      activity.type === 'product' ? 'bg-green-500' :
                      'bg-gray-500'
                    }`} />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm">{activity.message}</p>
                      <p className="text-xs text-muted-foreground">
                        {new Date(activity.timestamp).toLocaleString()}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Quick Actions */}
          <Card>
            <CardHeader>
              <CardTitle>Quick Actions</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                <Button 
                  variant="outline" 
                  className="w-full justify-start"
                  onClick={() => onNavigate('add-product')}
                >
                  <Plus className="h-4 w-4 mr-2" />
                  Add New Product
                </Button>
                <Button 
                  variant="outline" 
                  className="w-full justify-start"
                  onClick={() => onNavigate('import-products')}
                >
                  <Package className="h-4 w-4 mr-2" />
                  Import Products
                </Button>
                <Button 
                  variant="outline" 
                  className="w-full justify-start"
                  onClick={() => onNavigate('orders')}
                >
                  <ShoppingCart className="h-4 w-4 mr-2" />
                  View Orders
                </Button>
                <Button 
                  variant="outline" 
                  className="w-full justify-start"
                  onClick={() => onNavigate('customers')}
                >
                  <Users className="h-4 w-4 mr-2" />
                  Customer Analytics
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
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