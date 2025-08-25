import React from 'react';
import { Eye } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';

interface OrdersTabProps {
  topOrderDetails: any[];
  onNavigate: (page: string, productId?: string, category?: string, orderId?: string, filter?: string) => void;
}

export function OrdersTab({ topOrderDetails, onNavigate }: OrdersTabProps) {
  return (
    <div className="space-y-4 sm:space-y-6">
      <Card>
        <CardHeader className="p-4 sm:p-6">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
            <CardTitle className="text-base sm:text-lg">Top Revenue Orders</CardTitle>
            <Button variant="outline" size="sm" onClick={() => onNavigate('orders')} className="w-full sm:w-auto text-sm">
              View All Orders
            </Button>
          </div>
        </CardHeader>
        <CardContent className="p-4 sm:p-6 pt-0">
          {/* Mobile Card Layout */}
          <div className="block sm:hidden space-y-3">
            {topOrderDetails.map((order) => (
              <div key={order.orderId} className="p-3 border border-border rounded-lg bg-card">
                <div className="flex items-center justify-between mb-2">
                  <Button 
                    variant="link" 
                    className="p-0 h-auto font-mono text-xs"
                    onClick={() => onNavigate('orders', undefined, undefined, order.orderId)}
                  >
                    {order.orderId}
                  </Button>
                  <Button 
                    variant="ghost" 
                    size="sm"
                    onClick={() => onNavigate('orders', undefined, undefined, order.orderId)}
                  >
                    <Eye className="h-4 w-4" />
                  </Button>
                </div>
                <div className="space-y-1 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Customer:</span>
                    <span className="font-medium">{order.customerName}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Location:</span>
                    <Badge variant="secondary" className="text-xs">{order.location}</Badge>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Items:</span>
                    <span>{order.items}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Revenue:</span>
                    <span className="font-medium">₹{order.revenue.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Date:</span>
                    <span className="text-xs">{order.date}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Desktop Table Layout */}
          <div className="hidden sm:block overflow-x-auto -mx-4 sm:mx-0">
            <table className="w-full min-w-[700px]">
              <thead>
                <tr className="border-b">
                  <th className="text-left p-2 sm:p-3 text-xs sm:text-sm">Order ID</th>
                  <th className="text-left p-2 sm:p-3 text-xs sm:text-sm">Customer</th>
                  <th className="text-left p-2 sm:p-3 text-xs sm:text-sm">Location</th>
                  <th className="text-right p-2 sm:p-3 text-xs sm:text-sm">Items</th>
                  <th className="text-right p-2 sm:p-3 text-xs sm:text-sm">Revenue</th>
                  <th className="text-left p-2 sm:p-3 text-xs sm:text-sm">Date</th>
                  <th className="text-center p-2 sm:p-3 text-xs sm:text-sm">Action</th>
                </tr>
              </thead>
              <tbody>
                {topOrderDetails.map((order) => (
                  <tr key={order.orderId} className="border-b hover:bg-accent/50">
                    <td className="p-2 sm:p-3">
                      <Button 
                        variant="link" 
                        className="p-0 h-auto font-mono text-xs sm:text-sm"
                        onClick={() => onNavigate('orders', undefined, undefined, order.orderId)}
                      >
                        {order.orderId}
                      </Button>
                    </td>
                    <td className="p-2 sm:p-3 font-medium text-xs sm:text-sm">{order.customerName}</td>
                    <td className="p-2 sm:p-3">
                      <Badge variant="secondary" className="text-xs">{order.location}</Badge>
                    </td>
                    <td className="p-2 sm:p-3 text-right text-xs sm:text-sm">{order.items}</td>
                    <td className="p-2 sm:p-3 text-right font-medium text-xs sm:text-sm">₹{order.revenue.toLocaleString()}</td>
                    <td className="p-2 sm:p-3 text-xs text-muted-foreground">{order.date}</td>
                    <td className="p-2 sm:p-3 text-center">
                      <Button 
                        variant="ghost" 
                        size="sm"
                        onClick={() => onNavigate('orders', undefined, undefined, order.orderId)}
                      >
                        <Eye className="h-4 w-4" />
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}