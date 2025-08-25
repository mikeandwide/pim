import React from 'react';
import { DollarSign, Package, TrendingUp } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Badge } from '../ui/badge';

interface SummaryCardsProps {
  totalRevenue: {
    current: number;
    previous: number;
    growth: number;
    orders: number;
    avgOrderValue: number;
  };
}

export function SummaryCards({ totalRevenue }: SummaryCardsProps) {
  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mb-6 sm:mb-8">
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2 p-3 sm:p-6">
          <CardTitle className="text-xs sm:text-sm font-medium">Total Revenue</CardTitle>
          <DollarSign className="h-3 w-3 sm:h-4 sm:w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent className="p-3 sm:p-6 pt-0">
          <div className="text-lg sm:text-2xl font-semibold">₹{totalRevenue.current.toLocaleString()}</div>
          <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-2 mt-1">
            <Badge variant="secondary" className="text-green-600 bg-green-50 text-xs w-fit">
              <TrendingUp className="h-2 w-2 sm:h-3 sm:w-3 mr-1" />
              +{totalRevenue.growth}%
            </Badge>
            <p className="text-xs text-muted-foreground">vs last period</p>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2 p-3 sm:p-6">
          <CardTitle className="text-xs sm:text-sm font-medium">Total Orders</CardTitle>
          <Package className="h-3 w-3 sm:h-4 sm:w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent className="p-3 sm:p-6 pt-0">
          <div className="text-lg sm:text-2xl font-semibold">{totalRevenue.orders}</div>
          <p className="text-xs text-muted-foreground mt-1">
            Completed orders
          </p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2 p-3 sm:p-6">
          <CardTitle className="text-xs sm:text-sm font-medium">Avg Order Value</CardTitle>
          <TrendingUp className="h-3 w-3 sm:h-4 sm:w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent className="p-3 sm:p-6 pt-0">
          <div className="text-lg sm:text-2xl font-semibold">₹{totalRevenue.avgOrderValue}</div>
          <p className="text-xs text-muted-foreground mt-1">
            Per order average
          </p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2 p-3 sm:p-6">
          <CardTitle className="text-xs sm:text-sm font-medium">Growth Rate</CardTitle>
          <TrendingUp className="h-3 w-3 sm:h-4 sm:w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent className="p-3 sm:p-6 pt-0">
          <div className="text-lg sm:text-2xl font-semibold">+{totalRevenue.growth}%</div>
          <p className="text-xs text-muted-foreground mt-1">
            Monthly growth
          </p>
        </CardContent>
      </Card>
    </div>
  );
}