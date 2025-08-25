import React, { useState } from 'react';
import { Users, Search, Filter, Download, Eye, Plus, MoreHorizontal, MapPin, Calendar, DollarSign, Package, TrendingUp, Mail, Phone } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Badge } from './ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface CustomersPageProps {
  onNavigate: (page: string, productId?: string, category?: string, orderId?: string, filter?: string) => void;
}

export function CustomersPage({ onNavigate }: CustomersPageProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterLocation, setFilterLocation] = useState('all');
  const [sortBy, setSortBy] = useState('recent');

  // Mock customer data
  const customers = [
    {
      id: 'CUST-001',
      name: 'Rahul Sharma',
      email: 'rahul.sharma@email.com',
      phone: '+91 98765 43210',
      location: 'Mumbai',
      joinDate: '2024-01-15',
      totalOrders: 8,
      totalSpent: 15420,
      avgOrderValue: 1928,
      lastOrder: '2024-06-10',
      status: 'active',
      segment: 'VIP',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop&crop=face'
    },
    {
      id: 'CUST-002',
      name: 'Priya Patel',
      email: 'priya.patel@email.com',
      phone: '+91 87654 32109',
      location: 'Delhi',
      joinDate: '2024-02-20',
      totalOrders: 5,
      totalSpent: 8950,
      avgOrderValue: 1790,
      lastOrder: '2024-06-08',
      status: 'active',
      segment: 'Regular',
      avatar: 'https://images.unsplash.com/photo-1494790108755-2616b9c6ebb4?w=400&h=400&fit=crop&crop=face'
    },
    {
      id: 'CUST-003',
      name: 'Amit Kumar',
      email: 'amit.kumar@email.com',
      phone: '+91 76543 21098',
      location: 'Bangalore',
      joinDate: '2024-03-10',
      totalOrders: 12,
      totalSpent: 22340,
      avgOrderValue: 1862,
      lastOrder: '2024-06-12',
      status: 'active',
      segment: 'VIP',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop&crop=face'
    },
    {
      id: 'CUST-004',
      name: 'Neha Singh',
      email: 'neha.singh@email.com',
      phone: '+91 65432 10987',
      location: 'Chennai',
      joinDate: '2024-04-05',
      totalOrders: 3,
      totalSpent: 4320,
      avgOrderValue: 1440,
      lastOrder: '2024-05-28',
      status: 'active',
      segment: 'New',
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop&crop=face'
    },
    {
      id: 'CUST-005',
      name: 'Vikram Gupta',
      email: 'vikram.gupta@email.com',
      phone: '+91 54321 09876',
      location: 'Mumbai',
      joinDate: '2024-01-30',
      totalOrders: 6,
      totalSpent: 11890,
      avgOrderValue: 1982,
      lastOrder: '2024-06-05',
      status: 'active',
      segment: 'Regular',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop&crop=face'
    },
    {
      id: 'CUST-006',
      name: 'Anita Reddy',
      email: 'anita.reddy@email.com',
      phone: '+91 43210 98765',
      location: 'Hyderabad',
      joinDate: '2024-05-15',
      totalOrders: 2,
      totalSpent: 2890,
      avgOrderValue: 1445,
      lastOrder: '2024-06-01',
      status: 'active',
      segment: 'New',
      avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=400&h=400&fit=crop&crop=face'
    }
  ];

  // Customer statistics
  const customerStats = {
    total: customers.length,
    active: customers.filter(c => c.status === 'active').length,
    newThisMonth: customers.filter(c => new Date(c.joinDate) > new Date('2024-06-01')).length,
    vipCustomers: customers.filter(c => c.segment === 'VIP').length,
    totalRevenue: customers.reduce((sum, c) => sum + c.totalSpent, 0),
    avgOrderValue: Math.round(customers.reduce((sum, c) => sum + c.avgOrderValue, 0) / customers.length)
  };

  // Location breakdown
  const locationStats = customers.reduce((acc, customer) => {
    acc[customer.location] = (acc[customer.location] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  // Segment breakdown
  const segmentStats = customers.reduce((acc, customer) => {
    acc[customer.segment] = (acc[customer.segment] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  // Filter customers based on search and filters
  const filteredCustomers = customers.filter(customer => {
    const matchesSearch = customer.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         customer.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         customer.phone.includes(searchTerm);
    const matchesLocation = filterLocation === 'all' || customer.location === filterLocation;
    return matchesSearch && matchesLocation;
  });

  // Sort customers
  const sortedCustomers = [...filteredCustomers].sort((a, b) => {
    switch (sortBy) {
      case 'name':
        return a.name.localeCompare(b.name);
      case 'spent':
        return b.totalSpent - a.totalSpent;
      case 'orders':
        return b.totalOrders - a.totalOrders;
      case 'recent':
      default:
        return new Date(b.lastOrder).getTime() - new Date(a.lastOrder).getTime();
    }
  });

  const getSegmentColor = (segment: string) => {
    switch (segment) {
      case 'VIP':
        return 'bg-purple-100 text-purple-800 border-purple-200';
      case 'Regular':
        return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'New':
        return 'bg-green-100 text-green-800 border-green-200';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
  };

  return (
    <div className="p-4 lg:p-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-6 gap-4">
        <div>
          <h1 className="text-2xl font-semibold mb-2">Customer Management</h1>
          <p className="text-muted-foreground">
            Track and manage your customer relationships, orders, and analytics
          </p>
        </div>
        <div className="flex flex-col sm:flex-row gap-2 w-full sm:w-auto">
          <Button variant="outline" className="w-full sm:w-auto">
            <Download className="h-4 w-4 mr-2" />
            Export Customers
          </Button>
          <Button className="w-full sm:w-auto">
            <Plus className="h-4 w-4 mr-2" />
            Add Customer
          </Button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-6 gap-4 mb-8">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Customers</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-semibold">{customerStats.total}</div>
            <p className="text-xs text-muted-foreground">
              Active accounts
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">New This Month</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-semibold">{customerStats.newThisMonth}</div>
            <p className="text-xs text-green-600">
              New signups
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">VIP Customers</CardTitle>
            <Badge className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-semibold">{customerStats.vipCustomers}</div>
            <p className="text-xs text-purple-600">
              Premium tier
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Revenue</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-semibold">₹{customerStats.totalRevenue.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">
              Customer lifetime value
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Avg Order Value</CardTitle>
            <Package className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-semibold">₹{customerStats.avgOrderValue}</div>
            <p className="text-xs text-muted-foreground">
              Per customer
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Rate</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-semibold">95%</div>
            <p className="text-xs text-green-600">
              Active customers
            </p>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="customers" className="space-y-6">
        <TabsList>
          <TabsTrigger value="customers">Customer List</TabsTrigger>
          <TabsTrigger value="analytics">Analytics</TabsTrigger>
        </TabsList>

        <TabsContent value="customers" className="space-y-6">
          {/* Filters */}
          <div className="flex flex-col sm:flex-row gap-4 mb-6">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search customers by name, email, or phone..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            <Select value={filterLocation} onValueChange={setFilterLocation}>
              <SelectTrigger className="w-full sm:w-[180px]">
                <MapPin className="h-4 w-4 mr-2" />
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Locations</SelectItem>
                <SelectItem value="Mumbai">Mumbai</SelectItem>
                <SelectItem value="Delhi">Delhi</SelectItem>
                <SelectItem value="Bangalore">Bangalore</SelectItem>
                <SelectItem value="Chennai">Chennai</SelectItem>
                <SelectItem value="Hyderabad">Hyderabad</SelectItem>
              </SelectContent>
            </Select>
            <Select value={sortBy} onValueChange={setSortBy}>
              <SelectTrigger className="w-full sm:w-[160px]">
                <Filter className="h-4 w-4 mr-2" />
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="recent">Recent Activity</SelectItem>
                <SelectItem value="name">Name A-Z</SelectItem>
                <SelectItem value="spent">Highest Spent</SelectItem>
                <SelectItem value="orders">Most Orders</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Customer List */}
          <Card>
            <CardHeader>
              <CardTitle>Customers ({sortedCustomers.length})</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {sortedCustomers.map((customer) => (
                  <div
                    key={customer.id}
                    className="flex items-center gap-4 p-4 border border-border rounded-lg hover:bg-accent/50 transition-colors"
                  >
                    <ImageWithFallback
                      src={customer.avatar}
                      alt={customer.name}
                      className="w-12 h-12 rounded-full object-cover flex-shrink-0"
                    />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <h4 className="font-medium truncate">{customer.name}</h4>
                        <Badge 
                          variant="outline" 
                          className={`text-xs ${getSegmentColor(customer.segment)}`}
                        >
                          {customer.segment}
                        </Badge>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2 text-sm text-muted-foreground">
                        <div className="flex items-center gap-1">
                          <Mail className="h-3 w-3" />
                          <span className="truncate">{customer.email}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Phone className="h-3 w-3" />
                          <span>{customer.phone}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <MapPin className="h-3 w-3" />
                          <span>{customer.location}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Calendar className="h-3 w-3" />
                          <span>Joined {formatDate(customer.joinDate)}</span>
                        </div>
                      </div>
                    </div>
                    <div className="flex flex-col items-end gap-1 text-sm">
                      <div className="font-medium">₹{customer.totalSpent.toLocaleString()}</div>
                      <div className="text-muted-foreground">{customer.totalOrders} orders</div>
                      <div className="text-xs text-muted-foreground">
                        Last: {formatDate(customer.lastOrder)}
                      </div>
                    </div>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => onNavigate('orders', undefined, undefined, undefined, `customer-${customer.id}`)}
                    >
                      <Eye className="h-4 w-4" />
                    </Button>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="analytics" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Location Distribution */}
            <Card>
              <CardHeader>
                <CardTitle>Customers by Location</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {Object.entries(locationStats).map(([location, count]) => (
                    <div key={location} className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <MapPin className="h-4 w-4 text-muted-foreground" />
                        <span>{location}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="font-medium">{count}</span>
                        <div className="w-20 bg-muted rounded-full h-2">
                          <div 
                            className="bg-primary h-2 rounded-full" 
                            style={{ width: `${(count / customerStats.total) * 100}%` }}
                          />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Customer Segments */}
            <Card>
              <CardHeader>
                <CardTitle>Customer Segments</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {Object.entries(segmentStats).map(([segment, count]) => (
                    <div key={segment} className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Badge 
                          variant="outline" 
                          className={`${getSegmentColor(segment)}`}
                        >
                          {segment}
                        </Badge>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="font-medium">{count}</span>
                        <div className="w-20 bg-muted rounded-full h-2">
                          <div 
                            className="bg-primary h-2 rounded-full" 
                            style={{ width: `${(count / customerStats.total) * 100}%` }}
                          />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Top Customers */}
          <Card>
            <CardHeader>
              <CardTitle>Top Customers by Spend</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {customers
                  .sort((a, b) => b.totalSpent - a.totalSpent)
                  .slice(0, 5)
                  .map((customer, index) => (
                    <div key={customer.id} className="flex items-center gap-4 p-3 bg-muted/30 rounded-lg">
                      <div className="w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-medium">
                        {index + 1}
                      </div>
                      <ImageWithFallback
                        src={customer.avatar}
                        alt={customer.name}
                        className="w-10 h-10 rounded-full object-cover"
                      />
                      <div className="flex-1">
                        <div className="font-medium">{customer.name}</div>
                        <div className="text-sm text-muted-foreground">{customer.location}</div>
                      </div>
                      <div className="text-right">
                        <div className="font-medium">₹{customer.totalSpent.toLocaleString()}</div>
                        <div className="text-sm text-muted-foreground">{customer.totalOrders} orders</div>
                      </div>
                    </div>
                  ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}