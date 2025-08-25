import React, { useState } from 'react';
import { Layout } from './components/Layout';
import { ProductsOverview } from './components/ProductsOverview';
import { ProductsList } from './components/ProductsList';
import { ProductForm } from './components/ProductForm';
import { CategoriesPage } from './components/CategoriesPage';
import { OrdersList } from './components/OrdersList';
import { TotalValue } from './components/TotalValue';
import { CustomersPage } from './components/CustomersPage';
import { Toaster } from './components/ui/sonner';
import { useDataStore } from './components/utils/dataStore';

interface NavigationState {
  page: string;
  productId?: string;
  category?: string;
  orderId?: string;
  filter?: string;
  title?: string;
}

export default function App() {
  const [currentPage, setCurrentPage] = useState('overview');
  const [selectedProductId, setSelectedProductId] = useState<string | undefined>();
  const [selectedCategory, setSelectedCategory] = useState<string | undefined>();
  const [selectedOrderId, setSelectedOrderId] = useState<string | undefined>();
  const [selectedFilter, setSelectedFilter] = useState<string | undefined>();
  const [navigationHistory, setNavigationHistory] = useState<NavigationState[]>([
    { page: 'overview', title: 'Overview' }
  ]);

  // Initialize data store at app level
  const dataStore = useDataStore();

  const handleNavigate = (page: string, productId?: string, category?: string, orderId?: string, filter?: string) => {
    // Create new navigation state
    const newState: NavigationState = {
      page,
      productId,
      category,
      orderId,
      filter,
      title: getPageTitle(page, productId, category, orderId, filter)
    };

    // Update current page state
    setCurrentPage(page);
    setSelectedProductId(productId);
    setSelectedCategory(category);
    setSelectedOrderId(orderId);
    setSelectedFilter(filter);

    // Handle navigation history more intelligently
    setNavigationHistory(prev => {
      const lastItem = prev[prev.length - 1];
      
      // Don't add duplicate of the exact same state
      if (lastItem && 
          lastItem.page === page && 
          lastItem.productId === productId && 
          lastItem.category === category &&
          lastItem.orderId === orderId &&
          lastItem.filter === filter) {
        return prev;
      }

      // If navigating back to a previous page in history, truncate history to that point
      const existingIndex = prev.findIndex(item => 
        item.page === page && 
        item.productId === productId && 
        item.category === category &&
        item.orderId === orderId &&
        item.filter === filter
      );

      if (existingIndex !== -1) {
        // Return history up to and including the found item
        return prev.slice(0, existingIndex + 1);
      }

      // Add new state to history
      return [...prev, newState];
    });
  };

  const handleBack = () => {
    if (navigationHistory.length > 1) {
      const newHistory = [...navigationHistory];
      newHistory.pop(); // Remove current page
      const previousState = newHistory[newHistory.length - 1];
      
      // Update state to previous page
      setCurrentPage(previousState.page);
      setSelectedProductId(previousState.productId);
      setSelectedCategory(previousState.category);
      setSelectedOrderId(previousState.orderId);
      setSelectedFilter(previousState.filter);
      setNavigationHistory(newHistory);
    }
  };

  const getPageTitle = (page: string, productId?: string, category?: string, orderId?: string, filter?: string): string => {
    switch (page) {
      case 'overview':
        return 'Products Overview';
      case 'products':
        if (filter === 'low-stock') return 'Products - Low Stock';
        return category ? `Products - ${category}` : 'All Products';
      case 'add-product':
        return 'Add New Product';
      case 'edit-product':
        return 'Edit Product';
      case 'import-products':
        return 'Import Products';
      case 'categories':
        return 'Product Categories';
      case 'orders':
        if (orderId) return `Order Details - ${orderId}`;
        if (filter === 'pending-payment') return 'Orders - Pending Payment';
        if (filter === 'shipped') return 'Orders - Shipped';
        return 'Order Management';
      case 'total-value':
        return 'Inventory Analytics';
      case 'customers':
        return 'Customer Management';
      case 'dashboard':
        return 'Business Dashboard';
      case 'notifications':
        return 'Notifications Center';
      default:
        return 'Products Overview';
    }
  };

  const getBreadcrumbFromHistory = (): { path: string[], clickableHistory: NavigationState[] } => {
    const breadcrumbPath: string[] = ['MikeandWide Store'];
    const clickableHistory: NavigationState[] = [];
    
    // Process navigation history to build breadcrumb
    navigationHistory.forEach((state, index) => {
      let label = '';
      let shouldAddToHistory = true;
      
      switch (state.page) {
        case 'overview':
          label = 'Overview';
          break;
          
        case 'categories':
          label = 'Categories';
          break;
          
        case 'products':
          if (state.category) {
            // Check if previous state was categories - if so, this is a category drill-down
            const prevState = index > 0 ? navigationHistory[index - 1] : null;
            if (prevState?.page === 'categories') {
              label = state.category;
            } else {
              label = 'Products';
            }
          } else if (state.filter === 'low-stock') {
            label = 'Low Stock Products';
          } else {
            label = 'Products';
          }
          break;
          
        case 'add-product':
          label = 'Add Product';
          break;
          
        case 'edit-product':
          label = 'Edit Product';
          break;
          
        case 'import-products':
          label = 'Import Products';
          break;
          
        case 'orders':
          if (state.orderId) {
            label = `Order ${state.orderId}`;
          } else if (state.filter) {
            label = `Orders - ${state.filter === 'pending-payment' ? 'Pending Payment' : 'Shipped'}`;
          } else {
            label = 'Orders';
          }
          break;
          
        case 'total-value':
          label = 'Analytics';
          break;
          
        case 'customers':
          label = 'Customers';
          break;
          
        case 'dashboard':
          label = 'Dashboard';
          break;
          
        case 'notifications':
          label = 'Notifications';
          break;
          
        default:
          shouldAddToHistory = false;
      }
      
      if (label && shouldAddToHistory) {
        breadcrumbPath.push(label);
        clickableHistory.push(state);
      }
    });
    
    return { path: breadcrumbPath, clickableHistory };
  };

  const getCurrentPageTitle = (): string => {
    return getPageTitle(currentPage, selectedProductId, selectedCategory, selectedOrderId, selectedFilter);
  };

  const getCurrentBreadcrumbData = (): { path: string[], clickableHistory: NavigationState[] } => {
    return getBreadcrumbFromHistory();
  };

  const canGoBack = (): boolean => {
    return navigationHistory.length > 1;
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'overview':
        return <ProductsOverview onNavigate={handleNavigate} />;
      case 'products':
        return <ProductsList onNavigate={handleNavigate} selectedCategory={selectedCategory} filter={selectedFilter} />;
      case 'add-product':
        return <ProductForm onNavigate={handleNavigate} mode="add" />;
      case 'edit-product':
        return <ProductForm onNavigate={handleNavigate} productId={selectedProductId} mode="edit" />;
      case 'import-products':
        return <ImportProducts onNavigate={handleNavigate} />;
      case 'categories':
        return <CategoriesPage onNavigate={handleNavigate} />;
      case 'orders':
        return <OrdersList onNavigate={handleNavigate} selectedOrderId={selectedOrderId} filter={selectedFilter} />;
      case 'total-value':
        return <TotalValue onNavigate={handleNavigate} />;
      case 'customers':
        return <CustomersPage onNavigate={handleNavigate} />;
      case 'dashboard':
        return <DashboardPage onNavigate={handleNavigate} />;
      case 'notifications':
        return <NotificationsPage onNavigate={handleNavigate} />;
      default:
        return <ProductsOverview onNavigate={handleNavigate} />;
    }
  };

  return (
    <>
      <Layout 
        currentPage={currentPage} 
        onNavigate={handleNavigate}
        onBack={handleBack}
        canGoBack={canGoBack()}
        pageTitle={getCurrentPageTitle()}
        breadcrumbData={getCurrentBreadcrumbData()}
      >
        {renderPage()}
      </Layout>
      <Toaster position="top-right" />
    </>
  );
}

// Enhanced placeholder components
function ImportProducts({ onNavigate }: { onNavigate: (page: string) => void }) {
  const { metrics } = useDataStore();
  
  return (
    <div className="p-6">
      <div className="max-w-4xl mx-auto">
        <div className="mb-8">
          <h1 className="text-2xl font-semibold mb-4">Import Products</h1>
          <p className="text-muted-foreground mb-6">
            Upload a CSV file to import multiple products at once. Make sure your CSV includes columns for 
            name, category, price, stock, and variant details.
          </p>
        </div>

        {/* Import Instructions */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          <div className="bg-card border border-border rounded-lg p-6">
            <h3 className="font-semibold mb-4">CSV Format Requirements</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>• <strong>name</strong>: Product name (required)</li>
              <li>• <strong>category</strong>: SHIRT, TROUSER, BLAZER, BOWTIE, or ACCESSORIES</li>
              <li>• <strong>description</strong>: Product description</li>
              <li>• <strong>basePrice</strong>: Base price in INR</li>
              <li>• <strong>baseCostPrice</strong>: Cost price in INR</li>
              <li>• <strong>variants</strong>: JSON array of variant objects</li>
              <li>• <strong>tags</strong>: Comma-separated tags</li>
              <li>• <strong>images</strong>: Comma-separated image URLs</li>
            </ul>
          </div>
          
          <div className="bg-card border border-border rounded-lg p-6">
            <h3 className="font-semibold mb-4">Current Inventory</h3>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-2xl font-semibold">{metrics.totalProducts}</p>
                <p className="text-sm text-muted-foreground">Products</p>
              </div>
              <div>
                <p className="text-2xl font-semibold">{metrics.totalVariants}</p>
                <p className="text-sm text-muted-foreground">Variants</p>
              </div>
            </div>
          </div>
        </div>

        {/* Upload Area */}
        <div className="border-2 border-dashed border-border rounded-lg p-12 text-center mb-6">
          <div className="text-6xl mb-4">📄</div>
          <h3 className="text-lg font-medium mb-2">Drop your CSV file here</h3>
          <p className="text-muted-foreground mb-4">or click to browse your files</p>
          <div className="flex flex-col sm:flex-row gap-2 justify-center">
            <button 
              className="px-6 py-2 bg-primary text-primary-foreground rounded-md hover:bg-primary/90 transition-colors"
              onClick={() => console.log('File upload triggered')}
            >
              Choose File
            </button>
            <button 
              className="px-6 py-2 border border-border rounded-md hover:bg-accent transition-colors"
              onClick={() => console.log('Download template')}
            >
              Download Template
            </button>
          </div>
        </div>

        {/* Actions */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button 
            className="px-6 py-2 bg-secondary text-secondary-foreground rounded-md hover:bg-secondary/80 transition-colors"
            onClick={() => onNavigate('products')}
          >
            View Current Products
          </button>
          <button 
            className="px-6 py-2 border border-border rounded-md hover:bg-accent transition-colors"
            onClick={() => onNavigate('add-product')}
          >
            Add Single Product
          </button>
        </div>
      </div>
    </div>
  );
}

function DashboardPage({ onNavigate }: { onNavigate: (page: string) => void }) {
  const { metrics } = useDataStore();

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);
  };

  return (
    <div className="p-6">
      <div className="mb-6">
        <h1 className="text-2xl font-semibold mb-2">Business Dashboard</h1>
        <p className="text-muted-foreground">
          Comprehensive overview of your menswear inventory business performance
        </p>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div 
          className="bg-card border border-border rounded-lg p-6 cursor-pointer hover:bg-accent/50 transition-colors active:scale-[0.98] transition-transform"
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
          <h3 className="text-sm font-medium text-muted-foreground mb-2">Total Revenue</h3>
          <div className="text-2xl font-semibold">{formatCurrency(metrics.totalRevenue)}</div>
          <p className="text-sm text-green-600 mt-1">
            Monthly: {formatCurrency(metrics.monthlyRevenue)}
          </p>
        </div>

        <div 
          className="bg-card border border-border rounded-lg p-6 cursor-pointer hover:bg-accent/50 transition-colors active:scale-[0.98] transition-transform"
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
          <h3 className="text-sm font-medium text-muted-foreground mb-2">Orders</h3>
          <div className="text-2xl font-semibold">{metrics.totalOrders}</div>
          <p className="text-sm text-muted-foreground mt-1">
            {metrics.pendingOrders} pending
          </p>
        </div>

        <div 
          className="bg-card border border-border rounded-lg p-6 cursor-pointer hover:bg-accent/50 transition-colors active:scale-[0.98] transition-transform"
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
          <h3 className="text-sm font-medium text-muted-foreground mb-2">Products</h3>
          <div className="text-2xl font-semibold">{metrics.totalProducts}</div>
          <p className="text-sm text-muted-foreground mt-1">
            {metrics.totalVariants} total variants
          </p>
        </div>

        <div 
          className="bg-card border border-border rounded-lg p-6 cursor-pointer hover:bg-accent/50 transition-colors active:scale-[0.98] transition-transform"
          onClick={() => onNavigate('customers')}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              onNavigate('customers');
            }
          }}
        >
          <h3 className="text-sm font-medium text-muted-foreground mb-2">Customers</h3>
          <div className="text-2xl font-semibold">{metrics.totalCustomers}</div>
          <p className="text-sm text-green-600 mt-1">
            {metrics.activeCustomers} active
          </p>
        </div>
      </div>

      {/* Top Performing Categories */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        <div className="bg-card border border-border rounded-lg p-6">
          <h3 className="font-semibold mb-4">Top Categories by Revenue</h3>
          <div className="space-y-4">
            {metrics.topCategories.slice(0, 5).map((category, index) => (
              <div key={category.category} className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-sm font-medium">
                    {index + 1}
                  </div>
                  <div>
                    <p className="font-medium">{category.category}</p>
                    <p className="text-sm text-muted-foreground">{category.productCount} products</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-semibold">{formatCurrency(category.revenue)}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-card border border-border rounded-lg p-6">
          <h3 className="font-semibold mb-4">Top Selling Products</h3>
          <div className="space-y-4">
            {metrics.topSellingProducts.map((product, index) => (
              <div key={product.productId} className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-secondary/10 flex items-center justify-center text-sm font-medium">
                    {index + 1}
                  </div>
                  <div>
                    <p className="font-medium truncate">{product.productName}</p>
                    <p className="text-sm text-muted-foreground">{product.unitsSold} units sold</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-semibold">{formatCurrency(product.revenue)}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="bg-card border border-border rounded-lg p-6">
        <h3 className="font-semibold mb-4">Recent Business Activity</h3>
        <div className="space-y-4">
          {metrics.recentActivity.map((activity) => (
            <div key={activity.id} className="flex items-start gap-3 p-3 hover:bg-accent/50 rounded-lg transition-colors">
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
      </div>

      {/* Quick Actions */}
      <div className="mt-8">
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button 
            className="px-6 py-2 bg-primary text-primary-foreground rounded-md hover:bg-primary/90 transition-colors"
            onClick={() => onNavigate('overview')}
          >
            View Product Overview
          </button>
          <button 
            className="px-6 py-2 border border-border rounded-md hover:bg-accent transition-colors"
            onClick={() => onNavigate('add-product')}
          >
            Add New Product
          </button>
        </div>
      </div>
    </div>
  );
}

function NotificationsPage({ onNavigate }: { onNavigate: (page: string, productId?: string, category?: string, orderId?: string, filter?: string) => void }) {
  return <NotificationsList onNavigate={onNavigate} />;
}

// Enhanced notifications component with better business context
function NotificationsList({ onNavigate }: { onNavigate: (page: string, productId?: string, category?: string, orderId?: string, filter?: string) => void }) {
  const { metrics } = useDataStore();
  const [notifications, setNotifications] = useState([
    {
      id: '1',
      type: 'order' as const,
      title: 'New Order Received',
      message: 'Order #ORD-2024-008 from John Doe for ₹297.78',
      timestamp: '2 minutes ago',
      read: false,
      icon: '🛒',
      iconColor: 'text-blue-500',
      orderId: 'ORD-2024-008',
      actionData: { customerName: 'John Doe', amount: '₹297.78' }
    },
    {
      id: '2',
      type: 'inventory' as const,
      title: 'Low Stock Alert',
      message: 'Navy Wool Blazer (Size 38) has only 4 items left - below minimum threshold',
      timestamp: '15 minutes ago',
      read: false,
      icon: '⚠️',
      iconColor: 'text-orange-500',
      productName: 'Navy Wool Blazer',
      actionData: { size: '38', stock: 4, threshold: 5 }
    },
    {
      id: '3',
      type: 'order' as const,
      title: 'Order Shipped',
      message: 'Order #ORD-2024-007 has been shipped via Express delivery',
      timestamp: '1 hour ago',
      read: false,
      icon: '🚚',
      iconColor: 'text-green-500',
      orderId: 'ORD-2024-007',
      actionData: { carrier: 'Express', status: 'shipped' }
    },
    {
      id: '4',
      type: 'payment' as const,
      title: 'Payment Received',
      message: 'Payment of ₹323.99 received for Order #ORD-2024-007',
      timestamp: '2 hours ago',
      read: true,
      icon: '💰',
      iconColor: 'text-green-500',
      orderId: 'ORD-2024-007',
      actionData: { amount: '₹323.99', status: 'received' }
    },
    {
      id: '5',
      type: 'system' as const,
      title: 'Inventory Update',
      message: 'Weekly inventory reconciliation completed - 40 products verified',
      timestamp: '1 day ago',
      read: true,
      icon: 'ℹ️',
      iconColor: 'text-blue-500',
      actionData: { productsVerified: 40, type: 'inventory_reconciliation' }
    }
  ]);

  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState('all');
  const [filterStatus, setFilterStatus] = useState('all');

  const unreadCount = notifications.filter(n => !n.read).length;

  const markAsRead = (id: string) => {
    setNotifications(prev => 
      prev.map(n => n.id === id ? { ...n, read: true } : n)
    );
  };

  const markAllAsRead = () => {
    setNotifications(prev => 
      prev.map(n => ({ ...n, read: true }))
    );
  };

  const handleNotificationClick = (notification: any) => {
    // Mark as read
    markAsRead(notification.id);

    // Navigate based on notification type
    switch (notification.type) {
      case 'order':
        if (notification.orderId) {
          onNavigate('orders', undefined, undefined, notification.orderId);
        } else {
          onNavigate('orders');
        }
        break;
      
      case 'inventory':
        onNavigate('products', undefined, undefined, undefined, 'low-stock');
        break;
      
      case 'payment':
        if (notification.orderId) {
          onNavigate('orders', undefined, undefined, notification.orderId);
        } else {
          onNavigate('orders', undefined, undefined, undefined, 'pending-payment');
        }
        break;
      
      case 'system':
        onNavigate('dashboard');
        break;
      
      default:
        break;
    }
  };

  const filteredNotifications = notifications.filter(notification => {
    const matchesSearch = notification.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         notification.message.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType = filterType === 'all' || notification.type === filterType;
    const matchesStatus = filterStatus === 'all' || 
                         (filterStatus === 'unread' && !notification.read) ||
                         (filterStatus === 'read' && notification.read);
    
    return matchesSearch && matchesType && matchesStatus;
  });

  const notificationTypes = ['all', 'order', 'inventory', 'payment', 'system'];
  const statusOptions = ['all', 'unread', 'read'];

  return (
    <div className="p-4 lg:p-6">
      <div className="mb-6">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-4 gap-4 sm:gap-0">
          <div>
            <h1 className="text-2xl font-semibold">Notifications Center</h1>
            <p className="text-muted-foreground mt-1">
              Stay updated with your business activities and important alerts.
            </p>
          </div>
          {unreadCount > 0 && (
            <button
              onClick={markAllAsRead}
              className="px-4 py-2 text-sm bg-primary text-primary-foreground rounded-md hover:bg-primary/90 w-full sm:w-auto"
            >
              Mark all as read ({unreadCount})
            </button>
          )}
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          <div className="bg-card border border-border rounded-lg p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Unread</p>
                <p className="text-xl font-semibold">{unreadCount}</p>
              </div>
              🔔
            </div>
          </div>
          <div className="bg-card border border-border rounded-lg p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Orders Today</p>
                <p className="text-xl font-semibold">{notifications.filter(n => n.type === 'order' && n.timestamp.includes('minutes')).length}</p>
              </div>
              🛒
            </div>
          </div>
          <div className="bg-card border border-border rounded-lg p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Low Stock Items</p>
                <p className="text-xl font-semibold text-orange-600">{metrics.lowStockCount}</p>
              </div>
              ⚠️
            </div>
          </div>
          <div className="bg-card border border-border rounded-lg p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Total Products</p>
                <p className="text-xl font-semibold">{metrics.totalProducts}</p>
              </div>
              📦
            </div>
          </div>
        </div>

        {/* Filters */}
        <div className="flex flex-col lg:flex-row items-stretch lg:items-center gap-4 mb-6">
          <div className="relative flex-1 lg:max-w-sm">
            <input
              type="text"
              placeholder="Search notifications..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full px-3 py-2 border border-border rounded-md bg-background pl-10"
            />
            <div className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground">
              🔍
            </div>
          </div>
          
          <div className="flex flex-col sm:flex-row gap-4 lg:gap-2">
            <select
              value={filterType}
              onChange={(e) => setFilterType(e.target.value)}
              className="px-3 py-2 border border-border rounded-md bg-background flex-1 sm:flex-initial"
            >
              {notificationTypes.map(type => (
                <option key={type} value={type}>
                  {type === 'all' ? 'All Types' : type.charAt(0).toUpperCase() + type.slice(1)}
                </option>
              ))}
            </select>
            
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="px-3 py-2 border border-border rounded-md bg-background flex-1 sm:flex-initial"
            >
              {statusOptions.map(status => (
                <option key={status} value={status}>
                  {status === 'all' ? 'All Status' : status.charAt(0).toUpperCase() + status.slice(1)}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Notifications List */}
      <div className="space-y-2">
        {filteredNotifications.length === 0 ? (
          <div className="text-center py-12">
            <div className="text-6xl mb-4">🔔</div>
            <h3 className="text-lg font-medium mb-2">No notifications found</h3>
            <p className="text-muted-foreground">
              {searchTerm || filterType !== 'all' || filterStatus !== 'all' 
                ? 'Try adjusting your filters to see more notifications.'
                : 'You\'re all caught up! New notifications will appear here.'}
            </p>
          </div>
        ) : (
          filteredNotifications.map((notification) => (
            <div
              key={notification.id}
              onClick={() => handleNotificationClick(notification)}
              className={`p-4 border border-border rounded-lg cursor-pointer hover:bg-accent/50 transition-colors ${
                !notification.read ? 'bg-accent/30 border-l-4 border-l-blue-500' : 'bg-card'
              }`}
            >
              <div className="flex items-start gap-3">
                <div className={`text-xl flex-shrink-0 ${notification.iconColor}`}>
                  {notification.icon}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="font-medium text-sm sm:text-base truncate">
                      {notification.title}
                    </h3>
                    {!notification.read && (
                      <div className="w-2 h-2 bg-blue-500 rounded-full flex-shrink-0"></div>
                    )}
                  </div>
                  <p className="text-muted-foreground text-sm mb-2 line-clamp-2">
                    {notification.message}
                  </p>
                  <div className="flex items-center justify-between">
                    <div className="text-xs text-muted-foreground">
                      {notification.timestamp}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Show count */}
      {filteredNotifications.length > 0 && (
        <div className="mt-6 text-center text-sm text-muted-foreground">
          Showing {filteredNotifications.length} of {notifications.length} notifications
        </div>
      )}
    </div>
  );
}