import React, { useState } from 'react';
import { Search, MoreVertical, Eye, Truck, Package, Clock, CheckCircle, XCircle, AlertCircle, FileText, Mail, Phone, Send, X, List } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from './ui/table';
import { Badge } from './ui/badge';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from './ui/dropdown-menu';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from './ui/dialog';
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle } from './ui/sheet';
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from './ui/alert-dialog';
import { Separator } from './ui/separator';
import { Textarea } from './ui/textarea';
import { Label } from './ui/label';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { useIsMobile } from './ui/use-mobile';
import { toast } from 'sonner@2.0.3';
import gridIcon from 'figma:asset/a7db68d94af115c8216965d845ce7de82f36def1.png';

interface OrderItem {
  id: string;
  productName: string;
  productImage: string;
  sku: string;
  quantity: number;
  price: number;
  total: number;
}

interface Order {
  id: string;
  orderNumber: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  orderDate: string;
  status: 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled' | 'refunded';
  paymentStatus: 'pending' | 'paid' | 'failed' | 'refunded';
  paymentMethod: string;
  totalAmount: number;
  shippingAmount: number;
  taxAmount: number;
  subtotal: number;
  shippingAddress: {
    street: string;
    city: string;
    state: string;
    zipCode: string;
    country: string;
  };
  billingAddress: {
    street: string;
    city: string;
    state: string;
    zipCode: string;
    country: string;
  };
  shippingMethod: string;
  trackingNumber?: string;
  estimatedDelivery?: string;
  items: OrderItem[];
  notes?: string;
}

interface OrdersListProps {
  onNavigate: (page: string, productId?: string, category?: string, orderId?: string, filter?: string) => void;
  selectedOrderId?: string;
  filter?: string;
}

export function OrdersList({ onNavigate, selectedOrderId, filter }: OrdersListProps) {
  const isMobile = useIsMobile();
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState(filter === 'pending-payment' ? 'pending' : filter === 'shipped' ? 'shipped' : 'all');
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
  const [isOrderDetailsOpen, setIsOrderDetailsOpen] = useState(false);
  const [viewMode, setViewMode] = useState<'list' | 'grid'>('list');

  // Sample orders data
  const [orders, setOrders] = useState<Order[]>([
    {
      id: '1',
      orderNumber: 'ORD-2024-008',
      customerName: 'John Smith',
      customerEmail: 'john.smith@email.com',
      customerPhone: '+1 (555) 123-4567',
      orderDate: '2024-01-15T16:00:00Z',
      status: 'delivered',
      paymentStatus: 'paid',
      paymentMethod: 'Credit Card (****4242)',
      totalAmount: 329.98,
      shippingAmount: 15.00,
      taxAmount: 26.40,
      subtotal: 288.58,
      shippingAddress: {
        street: '123 Main St, Apt 4B',
        city: 'New York',
        state: 'NY',
        zipCode: '10001',
        country: 'United States'
      },
      billingAddress: {
        street: '123 Main St, Apt 4B',
        city: 'New York',
        state: 'NY',
        zipCode: '10001',
        country: 'United States'
      },
      shippingMethod: 'Standard Shipping (3-5 days)',
      trackingNumber: 'TRK123456789',
      estimatedDelivery: '2024-01-20',
      items: [
        {
          id: '1',
          productName: 'Classic Oxford Shirt',
          productImage: 'https://images.unsplash.com/photo-1603252109360-909baaf261c7?w=400',
          sku: 'MEN-SHT-001',
          quantity: 2,
          price: 89.99,
          total: 179.98
        }
      ],
      notes: 'Please deliver after 5 PM'
    },
    {
      id: '2',
      orderNumber: 'ORD-2024-007',
      customerName: 'Sarah Wilson',
      customerEmail: 'sarah.wilson@email.com',
      customerPhone: '+1 (555) 987-6543',
      orderDate: '2024-01-16T19:50:00Z',
      status: 'shipped',
      paymentStatus: 'paid',
      paymentMethod: 'PayPal',
      totalAmount: 269.99,
      shippingAmount: 20.00,
      taxAmount: 20.00,
      subtotal: 229.99,
      shippingAddress: {
        street: '456 Oak Ave',
        city: 'Los Angeles',
        state: 'CA',
        zipCode: '90210',
        country: 'United States'
      },
      billingAddress: {
        street: '456 Oak Ave',
        city: 'Los Angeles',
        state: 'CA',
        zipCode: '90210',
        country: 'United States'
      },
      shippingMethod: 'Express Shipping (1-2 days)',
      trackingNumber: 'TRK987654321',
      estimatedDelivery: '2024-01-18',
      items: [
        {
          id: '3',
          productName: 'Wool Blend Blazer',
          productImage: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400',
          sku: 'MEN-BLZ-003',
          quantity: 1,
          price: 249.99,
          total: 249.99
        }
      ]
    },
    {
      id: '3',
      orderNumber: 'ORD-2024-006',
      customerName: 'Michael Johnson',
      customerEmail: 'michael.j@email.com',
      customerPhone: '+1 (555) 456-7890',
      orderDate: '2024-01-17T14:45:00Z',
      status: 'processing',
      paymentStatus: 'paid',
      paymentMethod: 'Credit Card (****9876)',
      totalAmount: 209.98,
      shippingAmount: 10.00,
      taxAmount: 16.00,
      subtotal: 183.98,
      shippingAddress: {
        street: '789 Pine St',
        city: 'Chicago',
        state: 'IL',
        zipCode: '60601',
        country: 'United States'
      },
      billingAddress: {
        street: '789 Pine St',
        city: 'Chicago',
        state: 'IL',
        zipCode: '60601',
        country: 'United States'
      },
      shippingMethod: 'Standard Shipping (3-5 days)',
      estimatedDelivery: '2024-01-22',
      items: [
        {
          id: '4',
          productName: 'Leather Dress Shoes',
          productImage: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?w=400',
          sku: 'MEN-SHO-004',
          quantity: 1,
          price: 189.99,
          total: 189.99
        }
      ]
    },
    {
      id: '4',
      orderNumber: 'ORD-2024-005',
      customerName: 'Emily Davis',
      customerEmail: 'emily.davis@email.com',
      customerPhone: '+1 (555) 234-5678',
      orderDate: '2024-01-14T11:20:00Z',
      status: 'pending',
      paymentStatus: 'pending',
      paymentMethod: 'Bank Transfer',
      totalAmount: 199.99,
      shippingAmount: 10.00,
      taxAmount: 15.60,
      subtotal: 174.39,
      shippingAddress: {
        street: '321 Elm Street',
        city: 'Austin',
        state: 'TX',
        zipCode: '73301',
        country: 'United States'
      },
      billingAddress: {
        street: '321 Elm Street',
        city: 'Austin',
        state: 'TX',
        zipCode: '73301',
        country: 'United States'
      },
      shippingMethod: 'Standard Shipping (3-5 days)',
      items: [
        {
          id: '5',
          productName: 'Merino Wool Sweater',
          productImage: 'https://images.unsplash.com/photo-1576995853123-5a10305d93c0?w=400',
          sku: 'MEN-SWT-005',
          quantity: 1,
          price: 179.99,
          total: 179.99
        }
      ]
    },
    {
      id: '5',
      orderNumber: 'ORD-2024-004',
      customerName: 'David Rodriguez',
      customerEmail: 'david.rodriguez@email.com',
      customerPhone: '+1 (555) 345-6789',
      orderDate: '2024-01-13T08:30:00Z',
      status: 'cancelled',
      paymentStatus: 'refunded',
      paymentMethod: 'Credit Card (****1234)',
      totalAmount: 149.99,
      shippingAmount: 12.00,
      taxAmount: 11.20,
      subtotal: 126.79,
      shippingAddress: {
        street: '654 Maple Dr',
        city: 'Miami',
        state: 'FL',
        zipCode: '33101',
        country: 'United States'
      },
      billingAddress: {
        street: '654 Maple Dr',
        city: 'Miami',
        state: 'FL',
        zipCode: '33101',
        country: 'United States'
      },
      shippingMethod: 'Standard Shipping (3-5 days)',
      items: [
        {
          id: '6',
          productName: 'Casual Polo Shirt',
          productImage: 'https://images.unsplash.com/photo-1586790170083-2f9ceadc732d?w=400',
          sku: 'MEN-POL-006',
          quantity: 2,
          price: 59.99,
          total: 119.98
        }
      ],
      notes: 'Customer requested cancellation due to wrong size'
    }
  ]);

  const statuses = ['all', 'pending', 'processing', 'shipped', 'delivered', 'cancelled', 'refunded'];

  const filteredOrders = orders.filter(order => {
    const matchesSearch = order.orderNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         order.customerName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         order.customerEmail.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'all' || order.status === statusFilter;
    
    // Apply specific filters
    let matchesFilter = true;
    if (filter === 'pending-payment') {
      matchesFilter = order.paymentStatus === 'pending';
    } else if (filter === 'shipped') {
      matchesFilter = order.status === 'shipped';
    }
    
    return matchesSearch && matchesStatus && matchesFilter;
  });

  // Calculate metrics
  const totalOrders = orders.length;
  const totalRevenue = orders.filter(o => o.paymentStatus === 'paid').reduce((sum, order) => sum + order.totalAmount, 0);
  const pendingPaymentOrders = orders.filter(o => o.paymentStatus === 'pending').length;
  const shippedDeliveredOrders = orders.filter(o => ['shipped', 'delivered'].includes(o.status)).length;

  // Handlers for metric clicks
  const handleMetricClick = (metricType: string) => {
    switch (metricType) {
      case 'total-revenue':
        onNavigate('total-value');
        break;
      case 'total-orders':
        onNavigate('orders');
        break;
      case 'pending-payment':
        onNavigate('orders', undefined, undefined, undefined, 'pending-payment');
        break;
      case 'shipped-delivered':
        onNavigate('orders', undefined, undefined, undefined, 'shipped');
        break;
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'pending':
        return <Badge variant="outline" className="bg-yellow-50 text-yellow-700 border-yellow-200"><Clock className="h-3 w-3 mr-1" />Pending</Badge>;
      case 'processing':
        return <Badge variant="outline" className="bg-blue-50 text-blue-700 border-blue-200"><Package className="h-3 w-3 mr-1" />Processing</Badge>;
      case 'shipped':
        return <Badge variant="outline" className="bg-purple-50 text-purple-700 border-purple-200"><Truck className="h-3 w-3 mr-1" />Shipped</Badge>;
      case 'delivered':
        return <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200"><CheckCircle className="h-3 w-3 mr-1" />Delivered</Badge>;
      case 'cancelled':
        return <Badge variant="outline" className="bg-red-50 text-red-700 border-red-200"><XCircle className="h-3 w-3 mr-1" />Cancelled</Badge>;
      case 'refunded':
        return <Badge variant="outline" className="bg-gray-50 text-gray-700 border-gray-200"><AlertCircle className="h-3 w-3 mr-1" />Refunded</Badge>;
      default:
        return <Badge variant="secondary">{status}</Badge>;
    }
  };

  const getPaymentStatusBadge = (status: string) => {
    switch (status) {
      case 'paid':
        return <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">Paid</Badge>;
      case 'pending':
        return <Badge variant="outline" className="bg-yellow-50 text-yellow-700 border-yellow-200">Pending</Badge>;
      case 'failed':
        return <Badge variant="outline" className="bg-red-50 text-red-700 border-red-200">Failed</Badge>;
      case 'refunded':
        return <Badge variant="outline" className="bg-gray-50 text-gray-700 border-gray-200">Refunded</Badge>;
      default:
        return <Badge variant="secondary">{status}</Badge>;
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);
  };

  const handleOrderDetails = (order: Order) => {
    setSelectedOrder(order);
    setIsOrderDetailsOpen(true);
  };

  // Shared header component for modal
  const HeaderContent = ({ isMobile = false }: { isMobile?: boolean }) => (
    <div className="flex items-center justify-between">
      <div className="flex items-center gap-3 min-w-0 flex-1">
        <span className="text-xl">📦</span>
        <div className="min-w-0 flex-1">
          <div className="text-lg font-semibold truncate">
            {selectedOrder ? `Order ${selectedOrder.orderNumber}` : 'Order Details'}
          </div>
          <div className="text-sm text-muted-foreground">
            {selectedOrder ? selectedOrder.customerName : ''}
          </div>
        </div>
      </div>
      <Button
        variant="ghost"
        size="sm"
        onClick={() => setIsOrderDetailsOpen(false)}
        className="h-8 w-8 p-0"
      >
        <X className="h-4 w-4" />
      </Button>
    </div>
  );

  // Order details content component
  const OrderDetailsContent = ({ order }: { order: Order }) => (
    <div className="space-y-6">
      {/* Order Summary */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <h3 className="font-semibold mb-3">Order Summary</h3>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Order Date:</span>
              <span>{formatDate(order.orderDate)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Status:</span>
              <span>{getStatusBadge(order.status)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Payment:</span>
              <span>{getPaymentStatusBadge(order.paymentStatus)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Payment Method:</span>
              <span>{order.paymentMethod}</span>
            </div>
            {order.trackingNumber && (
              <div className="flex justify-between">
                <span className="text-muted-foreground">Tracking:</span>
                <span className="font-mono">{order.trackingNumber}</span>
              </div>
            )}
          </div>
        </div>

        <div>
          <h3 className="font-semibold mb-3">Customer Information</h3>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Name:</span>
              <span>{order.customerName}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Email:</span>
              <span>{order.customerEmail}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Phone:</span>
              <span>{order.customerPhone}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Order Items */}
      <div>
        <h3 className="font-semibold mb-3">Order Items</h3>
        <div className="space-y-3">
          {order.items.map((item) => (
            <div key={item.id} className="flex items-center gap-3 p-3 border border-border rounded-lg">
              <ImageWithFallback
                src={item.productImage}
                alt={item.productName}
                className="w-16 h-16 object-cover rounded-md"
              />
              <div className="flex-1 min-w-0">
                <p className="font-medium truncate">{item.productName}</p>
                <p className="text-sm text-muted-foreground">SKU: {item.sku}</p>
                <p className="text-sm text-muted-foreground">Qty: {item.quantity}</p>
              </div>
              <div className="text-right">
                <p className="font-medium">{formatCurrency(item.total)}</p>
                <p className="text-sm text-muted-foreground">{formatCurrency(item.price)} each</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Shipping Address */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <h3 className="font-semibold mb-3">Shipping Address</h3>
          <div className="text-sm space-y-1">
            <p>{order.shippingAddress.street}</p>
            <p>{order.shippingAddress.city}, {order.shippingAddress.state} {order.shippingAddress.zipCode}</p>
            <p>{order.shippingAddress.country}</p>
          </div>
        </div>

        <div>
          <h3 className="font-semibold mb-3">Billing Address</h3>
          <div className="text-sm space-y-1">
            <p>{order.billingAddress.street}</p>
            <p>{order.billingAddress.city}, {order.billingAddress.state} {order.billingAddress.zipCode}</p>
            <p>{order.billingAddress.country}</p>
          </div>
        </div>
      </div>

      {/* Order Total */}
      <div className="border-t pt-4">
        <h3 className="font-semibold mb-3">Order Total</h3>
        <div className="space-y-2 text-sm">
          <div className="flex justify-between">
            <span>Subtotal:</span>
            <span>{formatCurrency(order.subtotal)}</span>
          </div>
          <div className="flex justify-between">
            <span>Shipping:</span>
            <span>{formatCurrency(order.shippingAmount)}</span>
          </div>
          <div className="flex justify-between">
            <span>Tax:</span>
            <span>{formatCurrency(order.taxAmount)}</span>
          </div>
          <Separator className="my-2" />
          <div className="flex justify-between font-semibold">
            <span>Total:</span>
            <span>{formatCurrency(order.totalAmount)}</span>
          </div>
        </div>
      </div>

      {/* Notes */}
      {order.notes && (
        <div>
          <h3 className="font-semibold mb-3">Order Notes</h3>
          <p className="text-sm text-muted-foreground p-3 bg-muted rounded-lg">{order.notes}</p>
        </div>
      )}

      {/* Add bottom padding to ensure content isn't cut off */}
      <div className="h-4"></div>
    </div>
  );

  return (
    <>
      <div className="relative">
        {/* Scrollable Header and Stats Section */}
        <div className="p-4 lg:p-6">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-4 gap-4 sm:gap-0">
            <div>
              <h1 className="text-2xl font-semibold">Orders</h1>
              {filter === 'pending-payment' && (
                <div className="flex items-center gap-2 mt-2">
                  <Badge variant="outline" className="border-orange-200 text-orange-800 bg-orange-50">
                    Pending Payment Filter Active
                  </Badge>
                  <Button 
                    variant="ghost" 
                    size="sm" 
                    onClick={() => onNavigate('orders')}
                    className="text-xs h-6 px-2"
                  >
                    Clear filter
                  </Button>
                </div>
              )}
              {filter === 'shipped' && (
                <div className="flex items-center gap-2 mt-2">
                  <Badge variant="outline" className="border-purple-200 text-purple-800 bg-purple-50">
                    Shipped Filter Active
                  </Badge>
                  <Button 
                    variant="ghost" 
                    size="sm" 
                    onClick={() => onNavigate('orders')}
                    className="text-xs h-6 px-2"
                  >
                    Clear filter
                  </Button>
                </div>
              )}
            </div>
          </div>

          {/* Stats Cards */}
          <div className="mb-6">
            <div className="hidden lg:grid lg:grid-cols-4 gap-4">
              <Card 
                className="cursor-pointer hover:bg-accent/50 transition-colors active:scale-[0.98] transition-transform"
                onClick={() => handleMetricClick('total-revenue')}
              >
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium text-muted-foreground">Total Revenue</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-semibold">₹{totalRevenue.toFixed(2)}</div>
                </CardContent>
              </Card>
              <Card 
                className="cursor-pointer hover:bg-accent/50 transition-colors active:scale-[0.98] transition-transform"
                onClick={() => handleMetricClick('total-orders')}
              >
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium text-muted-foreground">Total Orders</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-semibold">{totalOrders}</div>
                </CardContent>
              </Card>
              <Card 
                className="cursor-pointer hover:bg-accent/50 transition-colors active:scale-[0.98] transition-transform"
                onClick={() => handleMetricClick('pending-payment')}
              >
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium text-muted-foreground">Pending Payment</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-semibold">{pendingPaymentOrders}</div>
                </CardContent>
              </Card>
              <Card 
                className="cursor-pointer hover:bg-accent/50 transition-colors active:scale-[0.98] transition-transform"
                onClick={() => handleMetricClick('shipped-delivered')}
              >
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium text-muted-foreground">Shipped/Delivered</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-semibold">{shippedDeliveredOrders}</div>
                </CardContent>
              </Card>
            </div>
            
            {/* Mobile Stats Cards - Horizontal Scroll */}
            <div className="lg:hidden overflow-x-auto">
              <div className="flex gap-4 min-w-max pb-2">
                <Card 
                  className="min-w-[140px] flex-shrink-0 cursor-pointer hover:bg-accent/50 transition-colors"
                  onClick={() => handleMetricClick('total-revenue')}
                >
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm font-medium text-muted-foreground">Total Revenue</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-semibold">₹{totalRevenue.toFixed(2)}</div>
                  </CardContent>
                </Card>
                <Card 
                  className="min-w-[140px] flex-shrink-0 cursor-pointer hover:bg-accent/50 transition-colors"
                  onClick={() => handleMetricClick('total-orders')}
                >
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm font-medium text-muted-foreground">Total Orders</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-semibold">{totalOrders}</div>
                  </CardContent>
                </Card>
                <Card 
                  className="min-w-[140px] flex-shrink-0 cursor-pointer hover:bg-accent/50 transition-colors"
                  onClick={() => handleMetricClick('pending-payment')}
                >
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm font-medium text-muted-foreground">Pending Payment</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-semibold">{pendingPaymentOrders}</div>
                  </CardContent>
                </Card>
                <Card 
                  className="min-w-[140px] flex-shrink-0 cursor-pointer hover:bg-accent/50 transition-colors"
                  onClick={() => handleMetricClick('shipped-delivered')}
                >
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm font-medium text-muted-foreground">Shipped/Delivered</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-semibold">{shippedDeliveredOrders}</div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </div>

        {/* Filters Section */}
        <div className="sticky top-0 z-40 bg-background border-b border-border shadow-sm sm:relative sm:shadow-none sm:border-none">
          <div className="p-4 lg:p-6">
            <div className="flex flex-col lg:flex-row items-stretch lg:items-center gap-4">
              <div className="relative flex-1 lg:max-w-sm">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search orders..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
              
              <div className="flex flex-row gap-2 lg:gap-2">
                <select
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                  className="px-3 py-2 border border-border rounded-md bg-background flex-1"
                >
                  {statuses.map(status => (
                    <option key={status} value={status}>
                      {status === 'all' ? 'All Status' : status.charAt(0).toUpperCase() + status.slice(1)}
                    </option>
                  ))}
                </select>
                
                {/* View Mode Toggle */}
                <div className="flex items-center border border-border rounded-md overflow-hidden bg-background">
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
            </div>
          </div>
        </div>

        {/* Orders Content */}
        <div className="p-4 lg:p-6">
          {/* Orders Display */}
          {viewMode === 'list' ? (
            /* List View - Table */
            <Card>
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead className="min-w-[140px]">Order</TableHead>
                      <TableHead className="hidden sm:table-cell min-w-[120px]">Customer</TableHead>
                      <TableHead className="hidden md:table-cell">Date</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead className="hidden lg:table-cell">Payment</TableHead>
                      <TableHead>Total</TableHead>
                      <TableHead className="w-[50px]"></TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredOrders.map((order) => (
                      <TableRow 
                        key={order.id} 
                        className="cursor-pointer hover:bg-accent/50 transition-colors"
                        onClick={() => handleOrderDetails(order)}
                      >
                        <TableCell>
                          <div>
                            <div className="font-medium">{order.orderNumber}</div>
                            <div className="text-sm text-muted-foreground sm:hidden">
                              {order.customerName}
                            </div>
                          </div>
                        </TableCell>
                        <TableCell className="hidden sm:table-cell">
                          <div>
                            <div className="font-medium">{order.customerName}</div>
                            <div className="text-sm text-muted-foreground">{order.customerEmail}</div>
                          </div>
                        </TableCell>
                        <TableCell className="hidden md:table-cell">
                          {formatDate(order.orderDate)}
                        </TableCell>
                        <TableCell>{getStatusBadge(order.status)}</TableCell>
                        <TableCell className="hidden lg:table-cell">
                          {getPaymentStatusBadge(order.paymentStatus)}
                        </TableCell>
                        <TableCell>₹{order.totalAmount.toFixed(2)}</TableCell>
                        <TableCell>
                          <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                              <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                                <MoreVertical className="h-4 w-4" />
                              </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end">
                              <DropdownMenuItem onClick={() => handleOrderDetails(order)}>
                                <Eye className="h-4 w-4 mr-2" />
                                View Details
                              </DropdownMenuItem>
                            </DropdownMenuContent>
                          </DropdownMenu>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </Card>
          ) : (
            /* Grid View - Cards */
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredOrders.map((order) => (
                <Card 
                  key={order.id} 
                  className="cursor-pointer hover:bg-accent/50 transition-colors"
                  onClick={() => handleOrderDetails(order)}
                >
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <CardTitle className="text-lg">{order.orderNumber}</CardTitle>
                      {getStatusBadge(order.status)}
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2">
                      <div>
                        <p className="font-medium">{order.customerName}</p>
                        <p className="text-sm text-muted-foreground">{order.customerEmail}</p>
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">Order Date</p>
                        <p className="text-sm">{formatDate(order.orderDate)}</p>
                      </div>
                      <div className="flex justify-between items-center pt-2">
                        <span className="text-sm text-muted-foreground">Total</span>
                        <span className="font-semibold">₹{order.totalAmount.toFixed(2)}</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}

          {/* No results message */}
          {filteredOrders.length === 0 && (
            <div className="text-center py-12">
              <div className="text-6xl mb-4">📦</div>
              <h3 className="text-lg font-medium mb-2">No orders found</h3>
              <p className="text-muted-foreground">
                {searchTerm || statusFilter !== 'all' || filter 
                  ? 'Try adjusting your filters to see more orders.'
                  : 'Orders will appear here once customers start placing them.'}
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Order Details Modal */}
      {isMobile ? (
        <Sheet open={isOrderDetailsOpen} onOpenChange={setIsOrderDetailsOpen}>
          <SheetContent 
            side="bottom" 
            className="h-[90vh] rounded-t-xl overflow-hidden p-0 flex flex-col"
          >
            {/* Fixed Header */}
            <SheetHeader className="p-4 pb-3 border-b shrink-0 bg-background">
              <SheetTitle className="sr-only">Order Details</SheetTitle>
              <SheetDescription className="sr-only">
                {selectedOrder ? `Order ${selectedOrder.orderNumber} - ${selectedOrder.customerName}` : ''}
              </SheetDescription>
              <HeaderContent isMobile={true} />
            </SheetHeader>

            {/* Scrollable Content */}
            <div className="flex-1 overflow-y-auto scrollbar-none p-4">
              {selectedOrder && (
                <OrderDetailsContent order={selectedOrder} />
              )}
            </div>
          </SheetContent>
        </Sheet>
      ) : (
        <Dialog open={isOrderDetailsOpen} onOpenChange={setIsOrderDetailsOpen}>
          <DialogContent className="fixed top-[50%] left-[50%] translate-x-[-50%] translate-y-[-50%] w-[calc(100vw-2rem)] sm:w-[90vw] md:w-[80vw] lg:w-[70vw] xl:w-[60vw] max-w-4xl h-[calc(100vh-2rem)] sm:h-[90vh] max-h-[800px] min-h-[600px] p-0 overflow-hidden flex flex-col">
            {/* Fixed Header */}
            <DialogHeader className="p-4 pb-3 border-b shrink-0 bg-background">
              <DialogTitle className="sr-only">Order Details</DialogTitle>
              <DialogDescription className="sr-only">
                {selectedOrder ? `Order ${selectedOrder.orderNumber} - ${selectedOrder.customerName}` : ''}
              </DialogDescription>
              <HeaderContent />
            </DialogHeader>

            {/* Scrollable Content */}
            <div className="flex-1 min-h-0 overflow-y-auto scrollbar-none p-4">
              {selectedOrder && (
                <OrderDetailsContent order={selectedOrder} />
              )}
            </div>
          </DialogContent>
        </Dialog>
      )}
    </>
  );
}