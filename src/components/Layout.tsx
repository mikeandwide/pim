import React, { useState } from 'react';
import { 
  LayoutDashboard, 
  Globe, 
  Monitor, 
  Mail, 
  Store, 
  Calendar, 
  Megaphone, 
  MessageCircle, 
  Users, 
  Handshake,
  Package,
  FolderOpen,
  ShoppingCart,
  Settings,
  ChevronDown,
  ChevronRight,
  ChevronLeft,
  Bell,
  HelpCircle,
  Grid3X3,
  ShoppingBag,
  X,
  AlertCircle,
  CheckCircle,
  Info,
  Truck,
  Clock,
  DollarSign,
  Menu,
  ArrowLeft
} from 'lucide-react';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Popover, PopoverContent, PopoverTrigger } from './ui/popover';
import { Separator } from './ui/separator';
import { ScrollArea } from './ui/scroll-area';
import { Sheet, SheetContent, SheetTrigger, SheetTitle, SheetDescription, SheetHeader } from './ui/sheet';
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from './ui/breadcrumb';
import { toast } from 'sonner';

interface NavigationState {
  page: string;
  productId?: string;
  category?: string;
  orderId?: string;
  filter?: string;
  title?: string;
}

interface BreadcrumbData {
  path: string[];
  clickableHistory: NavigationState[];
}

interface LayoutProps {
  children: React.ReactNode;
  currentPage: string;
  onNavigate: (page: string, productId?: string, category?: string, orderId?: string, filter?: string) => void;
  onBack?: () => void;
  canGoBack?: boolean;
  pageTitle?: string;
  breadcrumbData?: BreadcrumbData;
}

interface Notification {
  id: string;
  type: 'order' | 'inventory' | 'system' | 'payment';
  title: string;
  message: string;
  timestamp: string;
  read: boolean;
  icon: any;
  iconColor: string;
  orderId?: string;
  productName?: string;
  actionData?: any;
}

export function Layout({ children, currentPage, onNavigate, onBack, canGoBack = false, pageTitle, breadcrumbData }: LayoutProps) {
  const [storeExpanded, setStoreExpanded] = useState(true);
  const [showBanner, setShowBanner] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [notifications, setNotifications] = useState<Notification[]>([
    {
      id: '1',
      type: 'order',
      title: 'New Order Received',
      message: 'Order #ORD-2024-008 from John Doe for ₹156.00',
      timestamp: '2 minutes ago',
      read: false,
      icon: ShoppingCart,
      iconColor: 'text-blue-500',
      orderId: 'ORD-2024-008',
      actionData: { customerName: 'John Doe', amount: '₹156.00' }
    },
    {
      id: '2',
      type: 'inventory',
      title: 'Low Stock Alert',
      message: 'Classic Oxford Shirt (Blue, L) has only 2 items left',
      timestamp: '15 minutes ago',
      read: false,
      icon: AlertCircle,
      iconColor: 'text-orange-500',
      productName: 'Classic Oxford Shirt',
      actionData: { color: 'Blue', size: 'L', stock: 2 }
    },
    {
      id: '3',
      type: 'order',
      title: 'Order Shipped',
      message: 'Order #ORD-2024-007 has been shipped via UPS',
      timestamp: '1 hour ago',
      read: false,
      icon: Truck,
      iconColor: 'text-green-500',
      orderId: 'ORD-2024-007',
      actionData: { carrier: 'UPS', status: 'shipped' }
    },
    {
      id: '4',
      type: 'payment',
      title: 'Payment Received',
      message: 'Payment of ₹89.99 received for Order #ORD-2024-006',
      timestamp: '2 hours ago',
      read: true,
      icon: DollarSign,
      iconColor: 'text-green-500',
      orderId: 'ORD-2024-006',
      actionData: { amount: '₹89.99', status: 'received' }
    },
    {
      id: '5',
      type: 'system',
      title: 'System Update',
      message: 'Inventory management system has been updated to v2.1.0',
      timestamp: '1 day ago',
      read: true,
      icon: Info,
      iconColor: 'text-blue-500',
      actionData: { version: 'v2.1.0', type: 'system_update' }
    },
    {
      id: '6',
      type: 'order',
      title: 'Order Processing',
      message: 'Order #ORD-2024-005 is now being processed',
      timestamp: '1 day ago',
      read: true,
      icon: Clock,
      iconColor: 'text-yellow-500',
      orderId: 'ORD-2024-005',
      actionData: { status: 'processing' }
    }
  ]);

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

  const handleNotificationClick = (notification: Notification) => {
    // Mark as read
    markAsRead(notification.id);

    // Navigate based on notification type
    switch (notification.type) {
      case 'order':
        if (notification.orderId) {
          // Navigate to orders page with specific order highlighted
          onNavigate('orders', undefined, undefined, notification.orderId);
          toast.success(`Navigating to order ${notification.orderId}`);
        } else {
          onNavigate('orders');
        }
        break;
      
      case 'inventory':
        // Navigate to products page with low stock filter
        onNavigate('products', undefined, undefined, undefined, 'low-stock');
        toast.success('Showing products with low stock');
        break;
      
      case 'payment':
        if (notification.orderId) {
          // Navigate to orders page with payment filter
          onNavigate('orders', undefined, undefined, notification.orderId, 'pending-payment');
          toast.success('Showing payment details');
        } else {
          onNavigate('orders', undefined, undefined, undefined, 'pending-payment');
        }
        break;
      
      case 'system':
        // Navigate to dashboard for system notifications
        onNavigate('dashboard');
        toast.success('Opening system dashboard');
        break;
      
      default:
        // Fallback to notifications page
        onNavigate('notifications');
        break;
    }
  };

  const sidebarItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'domain', label: 'Domain', icon: Globe },
    { id: 'website', label: 'Website', icon: Monitor },
    { id: 'email', label: 'Email', icon: Mail },
    {
      id: 'store',
      label: 'Store',
      icon: Store,
      expandable: true,
      expanded: storeExpanded,
      children: [
        { id: 'overview', label: 'Overview', icon: LayoutDashboard },
        { id: 'products', label: 'Products', icon: Package },
        { id: 'categories', label: 'Categories', icon: FolderOpen },
        { id: 'orders', label: 'Orders', icon: ShoppingCart },
        { id: 'settings', label: 'Settings', icon: Settings },
      ]
    },
    { id: 'appointments', label: 'Appointments', icon: Calendar },
    { id: 'marketing', label: 'Marketing', icon: Megaphone },
    { id: 'conversations', label: 'Conversations', icon: MessageCircle, badge: '3' },
    { id: 'customers', label: 'Customers', icon: Users },
    { id: 'deals', label: 'Deals', icon: Handshake },
  ];

  const handleNavigate = (page: string) => {
    onNavigate(page);
    setMobileMenuOpen(false); // Close mobile menu after navigation
  };

  const handleBreadcrumbClick = (index: number) => {
    if (!breadcrumbData) return;
    
    if (index === 0) {
      // Clicking on "Store" should go to overview
      onNavigate('overview');
      return;
    }
    
    // For other breadcrumb items, navigate to the corresponding history state
    if (index > 0 && index < breadcrumbData.path.length - 1) {
      const historyIndex = index - 1;
      if (historyIndex >= 0 && historyIndex < breadcrumbData.clickableHistory.length) {
        const targetState = breadcrumbData.clickableHistory[historyIndex];
        onNavigate(
          targetState.page, 
          targetState.productId, 
          targetState.category, 
          targetState.orderId, 
          targetState.filter
        );
      }
    }
  };

  const renderSidebarItem = (item: any) => {
    if (item.expandable) {
      return (
        <div key={item.id}>
          <button
            onClick={() => setStoreExpanded(!storeExpanded)}
            className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-left hover:bg-accent transition-colors ${
              currentPage.startsWith('store') ? 'bg-accent' : ''
            }`}
          >
            <item.icon className="h-4 w-4" />
            <span className="flex-1">{item.label}</span>
            {item.expanded ? (
              <ChevronDown className="h-4 w-4" />
            ) : (
              <ChevronRight className="h-4 w-4" />
            )}
          </button>
          {item.expanded && (
            <div className="ml-4 mt-1 space-y-1">
              {item.children.map((child: any) => (
                <button
                  key={child.id}
                  onClick={() => handleNavigate(child.id)}
                  className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-left hover:bg-accent transition-colors ${
                    currentPage === child.id ? 'bg-accent text-accent-foreground' : 'text-muted-foreground'
                  }`}
                >
                  <child.icon className="h-4 w-4" />
                  <span>{child.label}</span>
                </button>
              ))}
            </div>
          )}
        </div>
      );
    }

    return (
      <button
        key={item.id}
        onClick={() => handleNavigate(item.id)}
        className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-left hover:bg-accent transition-colors ${
          currentPage === item.id ? 'bg-accent text-accent-foreground' : 'text-muted-foreground'
        }`}
      >
        <item.icon className="h-4 w-4" />
        <span className="flex-1">{item.label}</span>
        {item.badge && (
          <Badge variant="secondary" className="text-xs">
            {item.badge}
          </Badge>
        )}
      </button>
    );
  };

  const SidebarContent = () => (
    <>
      {/* Logo */}
      <div className="p-4 border-b border-sidebar-border">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
            <Store className="h-4 w-4 text-primary-foreground" />
          </div>
          <div>
            <div className="flex items-center gap-1">
              <span className="font-medium">Mike and Wide</span>
              <ChevronDown className="h-3 w-3 text-muted-foreground" />
            </div>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <div className="flex-1 p-4 space-y-1 overflow-y-auto">
        {sidebarItems.map(renderSidebarItem)}
      </div>

      {/* Contact Support */}
      <div className="p-4 border-t border-sidebar-border">
        <Button variant="outline" className="w-full justify-start" size="sm">
          <MessageCircle className="h-4 w-4 mr-2" />
          Contact Us
        </Button>
      </div>
    </>
  );

  return (
    <div className="flex h-screen bg-background">
      {/* Desktop Sidebar */}
      <div className="hidden lg:flex w-64 bg-sidebar border-r border-sidebar-border flex-col">
        <SidebarContent />
      </div>

      {/* Mobile Sidebar */}
      <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
        <SheetContent side="left" className="w-64 p-0 bg-sidebar border-sidebar-border">
          <div className="sr-only">
            <SheetTitle>Navigation Menu</SheetTitle>
            <SheetDescription>Access all sections of the inventory management system</SheetDescription>
          </div>
          <div className="flex flex-col h-full">
            <SidebarContent />
          </div>
        </SheetContent>
      </Sheet>

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <header className="bg-background border-b border-border">
          <div className="px-4 lg:px-6 py-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 lg:gap-3 min-w-0 flex-1">
                {/* Mobile Menu Button */}
                <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
                  <SheetTrigger asChild>
                    <Button variant="ghost" size="sm" className="lg:hidden p-2 flex-shrink-0" aria-label="Open navigation menu">
                      <Menu className="h-5 w-5" />
                    </Button>
                  </SheetTrigger>
                </Sheet>

                {/* Prominent Back Button */}
                {canGoBack && onBack && (
                  <Button 
                    variant="outline" 
                    size="sm" 
                    onClick={onBack}
                    className="flex-shrink-0 gap-2 px-3 py-2 h-9"
                    aria-label="Go back"
                  >
                    <ArrowLeft className="h-4 w-4" />
                    <span className="hidden sm:inline">Back</span>
                  </Button>
                )}

                {/* Breadcrumb Navigation */}
                <div className="min-w-0 flex-1 overflow-hidden h-9 flex items-center">
                  {breadcrumbData && (
                    <div className="overflow-x-auto scrollbar-none w-full">
                      <Breadcrumb>
                        <BreadcrumbList className="flex-nowrap whitespace-nowrap min-w-fit">
                          {breadcrumbData.path.map((item, index) => (
                            <React.Fragment key={index}>
                              <BreadcrumbItem className="flex-shrink-0">
                                {index < breadcrumbData.path.length - 1 ? (
                                  <BreadcrumbLink 
                                    asChild
                                    className="cursor-pointer hover:text-foreground transition-colors whitespace-nowrap"
                                  >
                                    <button
                                      onClick={() => handleBreadcrumbClick(index)}
                                    >
                                      {item}
                                    </button>
                                  </BreadcrumbLink>
                                ) : (
                                  <BreadcrumbPage className="font-medium whitespace-nowrap">{item}</BreadcrumbPage>
                                )}
                              </BreadcrumbItem>
                              {index < breadcrumbData.path.length - 1 && (
                                <BreadcrumbSeparator className="flex-shrink-0" />
                              )}
                            </React.Fragment>
                          ))}
                        </BreadcrumbList>
                      </Breadcrumb>
                    </div>
                  )}
                </div>
              </div>

              <div className="flex items-center gap-2 lg:gap-3 flex-shrink-0">
                <span className="text-sm text-muted-foreground hidden md:inline">Help Center</span>
                
                {/* Notifications */}
                <Popover>
                  <PopoverTrigger asChild>
                    <Button variant="ghost" size="sm" className="relative p-2" aria-label={`Notifications${unreadCount > 0 ? ` (${unreadCount} unread)` : ''}`}>
                      <Bell className="h-5 w-5 text-muted-foreground" />
                      {unreadCount > 0 && (
                        <div className="absolute -top-1 -right-1 w-5 h-5 bg-destructive rounded-full flex items-center justify-center">
                          <span className="text-xs text-destructive-foreground font-medium">
                            {unreadCount > 9 ? '9+' : unreadCount}
                          </span>
                        </div>
                      )}
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-80 p-0" align="end">
                    <div className="p-4 border-b border-border">
                      <div className="flex items-center justify-between">
                        <h3 className="font-medium">Notifications</h3>
                        {unreadCount > 0 && (
                          <Button
                            variant="ghost"
                            size="sm"
                            className="text-xs"
                            onClick={markAllAsRead}
                          >
                            Mark all as read
                          </Button>
                        )}
                      </div>
                    </div>
                    
                    <ScrollArea className="h-96">
                      <div className="p-2">
                        {notifications.length === 0 ? (
                          <div className="p-4 text-center text-muted-foreground">
                            <Bell className="h-8 w-8 mx-auto mb-2 opacity-50" />
                            <p className="text-sm">No notifications</p>
                          </div>
                        ) : (
                          notifications.map((notification, index) => (
                            <div key={notification.id}>
                              <button
                                onClick={() => handleNotificationClick(notification)}
                                className={`w-full p-3 text-left hover:bg-accent rounded-lg transition-colors cursor-pointer ${
                                  !notification.read ? 'bg-accent/50' : ''
                                }`}
                              >
                                <div className="flex items-start gap-3">
                                  <div className={`flex-shrink-0 ${notification.iconColor}`}>
                                    <notification.icon className="h-4 w-4" />
                                  </div>
                                  <div className="flex-1 min-w-0">
                                    <div className="flex items-center gap-2">
                                      <p className="font-medium text-sm truncate">
                                        {notification.title}
                                      </p>
                                      {!notification.read && (
                                        <div className="w-2 h-2 bg-blue-500 rounded-full flex-shrink-0"></div>
                                      )}
                                    </div>
                                    <p className="text-muted-foreground text-sm mt-1 line-clamp-2">
                                      {notification.message}
                                    </p>
                                    <p className="text-xs text-muted-foreground mt-1">
                                      {notification.timestamp}
                                    </p>
                                  </div>
                                </div>
                              </button>
                              {index < notifications.length - 1 && (
                                <Separator className="my-1" />
                              )}
                            </div>
                          ))
                        )}
                      </div>
                    </ScrollArea>
                    
                    {notifications.length > 0 && (
                      <div className="p-3 border-t border-border">
                        <Button 
                          variant="ghost" 
                          size="sm" 
                          className="w-full text-xs"
                          onClick={() => onNavigate('notifications')}
                        >
                          View all notifications
                        </Button>
                      </div>
                    )}
                  </PopoverContent>
                </Popover>
                
                <Grid3X3 className="h-5 w-5 text-muted-foreground hidden sm:block" />
                <div className="w-7 h-7 bg-primary rounded-full flex items-center justify-center">
                  <span className="text-xs text-primary-foreground font-medium">MW</span>
                </div>
                <ShoppingBag className="h-5 w-5 text-muted-foreground hidden sm:block" />
              </div>
            </div>
          </div>
        </header>

        {/* Banner */}
        {showBanner && currentPage === 'overview' && (
          <div className="bg-muted/50 border-b border-border px-4 lg:px-6 py-4">
            <div className="flex flex-col sm:flex-row items-start justify-between gap-3 sm:gap-0">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Store className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <h3 className="font-medium">Ready to showcase your products?</h3>
                  <p className="text-sm text-muted-foreground mt-1">
                    Let's add your products to a dedicated Shop page and Featured Products section on your Home page.
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2 self-start sm:self-auto">
                <Button size="sm">Let's Do It</Button>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setShowBanner(false)}
                  aria-label="Close banner"
                >
                  <X className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </div>
        )}

        {/* Page Content */}
        <div className="flex-1 overflow-y-auto">
          {children}
        </div>
      </div>
    </div>
  );
}