import React, { useState } from 'react';
import { Download, Eye } from 'lucide-react';
import { Button } from './ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { SummaryCards } from './TotalValue/SummaryCards';
import { FilterSection } from './TotalValue/FilterSection';
import { OverviewTab } from './TotalValue/OverviewTab';
import { CategoriesTab } from './TotalValue/CategoriesTab';
import { AttributesTab } from './TotalValue/AttributesTab';
import { OrdersTab } from './TotalValue/OrdersTab';
import {
  totalRevenue,
  revenueByLocation,
  revenueByCategory,
  revenueByStyle,
  revenueBySize,
  revenueByColor,
  monthlyTrend,
  topOrderDetails,
  chartConfig
} from './TotalValue/constants';

interface TotalValueProps {
  onNavigate: (page: string, productId?: string, category?: string, orderId?: string, filter?: string) => void;
}

export function TotalValue({ onNavigate }: TotalValueProps) {
  const [dateRange, setDateRange] = useState('last-30-days');
  const [selectedLocation, setSelectedLocation] = useState('all');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedStyle, setSelectedStyle] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');

  return (
    <div className="relative">
      {/* Scrollable Header Section */}
      <div className="p-3 sm:p-4 lg:p-6">
        <div className="flex flex-col gap-4 mb-4 sm:mb-6">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="w-full sm:w-auto">
              <h1 className="text-xl sm:text-2xl font-semibold mb-1 sm:mb-2">Total Value Analytics</h1>
              <p className="text-muted-foreground text-sm sm:text-base">
                Comprehensive revenue analysis across locations, categories, styles, and product attributes
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-2 w-full sm:w-auto">
              <Button variant="outline" className="w-full sm:w-auto text-sm">
                <Download className="h-4 w-4 mr-2" />
                Export Report
              </Button>
              <Button onClick={() => onNavigate('orders')} className="w-full sm:w-auto text-sm">
                <Eye className="h-4 w-4 mr-2" />
                View Orders
              </Button>
            </div>
          </div>
        </div>

        {/* Summary Cards */}
        <SummaryCards totalRevenue={totalRevenue} />
      </div>

      {/* Sticky Filters Section - Mobile */}
      <div className="sticky top-0 z-40 bg-background border-b border-border shadow-sm lg:relative lg:shadow-none lg:border-none">
        <div className="p-3 sm:p-4 lg:p-6">
          <FilterSection
            dateRange={dateRange}
            setDateRange={setDateRange}
            selectedLocation={selectedLocation}
            setSelectedLocation={setSelectedLocation}
            selectedCategory={selectedCategory}
            setSelectedCategory={setSelectedCategory}
            selectedStyle={selectedStyle}
            setSelectedStyle={setSelectedStyle}
            searchTerm={searchTerm}
            setSearchTerm={setSearchTerm}
          />
        </div>
      </div>

      {/* Scrollable Content Section */}
      <div className="p-3 sm:p-4 lg:p-6">
        <Tabs defaultValue="overview" className="space-y-4 sm:space-y-6">
          <TabsList className="grid w-full grid-cols-2 lg:grid-cols-4 h-auto">
            <TabsTrigger value="overview" className="text-xs sm:text-sm px-2 py-2">Overview</TabsTrigger>
            <TabsTrigger value="categories" className="text-xs sm:text-sm px-2 py-2">Categories</TabsTrigger>
            <TabsTrigger value="attributes" className="text-xs sm:text-sm px-2 py-2">Attributes</TabsTrigger>
            <TabsTrigger value="orders" className="text-xs sm:text-sm px-2 py-2">Order Details</TabsTrigger>
          </TabsList>

          <TabsContent value="overview">
            <OverviewTab
              monthlyTrend={monthlyTrend}
              revenueByLocation={revenueByLocation}
              chartConfig={chartConfig}
            />
          </TabsContent>

          <TabsContent value="categories">
            <CategoriesTab
              revenueByCategory={revenueByCategory}
              revenueByStyle={revenueByStyle}
              chartConfig={chartConfig}
            />
          </TabsContent>

          <TabsContent value="attributes">
            <AttributesTab
              revenueBySize={revenueBySize}
              revenueByColor={revenueByColor}
            />
          </TabsContent>

          <TabsContent value="orders">
            <OrdersTab
              topOrderDetails={topOrderDetails}
              onNavigate={onNavigate}
            />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}