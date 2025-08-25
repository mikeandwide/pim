import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { ChartContainer, ChartTooltip, ChartTooltipContent } from '../ui/chart';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, PieChart, Pie, Cell } from 'recharts@2.15.2';

interface CategoriesTabProps {
  revenueByCategory: any[];
  revenueByStyle: any[];
  chartConfig: any;
}

export function CategoriesTab({ revenueByCategory, revenueByStyle, chartConfig }: CategoriesTabProps) {
  return (
    <div className="space-y-4 sm:space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
        {/* Category Revenue Chart */}
        <Card>
          <CardHeader className="p-4 sm:p-6">
            <CardTitle className="text-base sm:text-lg">Revenue by Category</CardTitle>
          </CardHeader>
          <CardContent className="p-4 sm:p-6 pt-0">
            <div className="w-full overflow-x-auto overflow-y-hidden">
              <div className="min-w-[250px] sm:min-w-full">
                <ChartContainer config={chartConfig} className="h-[250px] sm:h-[300px] w-full">
                  <PieChart>
                    <Pie
                      data={revenueByCategory}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      outerRadius="80%"
                      fill="#8884d8"
                      dataKey="revenue"
                      label={({ category }) => `${category}`}
                    >
                      {revenueByCategory.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <ChartTooltip content={<ChartTooltipContent />} />
                  </PieChart>
                </ChartContainer>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Style Performance */}
        <Card>
          <CardHeader className="p-4 sm:p-6">
            <CardTitle className="text-base sm:text-lg">Revenue by Style</CardTitle>
          </CardHeader>
          <CardContent className="p-4 sm:p-6 pt-0">
            <div className="w-full overflow-x-auto overflow-y-hidden">
              <div className="min-w-[300px] sm:min-w-full">
                <ChartContainer config={chartConfig} className="h-[250px] sm:h-[300px] w-full">
                  <BarChart 
                    data={revenueByStyle} 
                    layout="horizontal" 
                    margin={{ top: 10, right: 10, left: 10, bottom: 10 }}
                  >
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis type="number" tick={{ fontSize: 10 }} />
                    <YAxis 
                      dataKey="style" 
                      type="category" 
                      width={80} 
                      tick={{ fontSize: 9 }}
                      axisLine={{ stroke: 'var(--color-border)' }}
                      tickLine={{ stroke: 'var(--color-border)' }}
                    />
                    <ChartTooltip content={<ChartTooltipContent />} />
                    <Bar dataKey="revenue" fill="#82ca9d" />
                  </BarChart>
                </ChartContainer>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Category Details */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
        {revenueByCategory.map((category) => (
          <Card key={category.category}>
            <CardContent className="p-3 sm:p-4">
              <div className="flex items-center justify-between mb-2">
                <h3 className="font-medium text-sm sm:text-base">{category.category}</h3>
                <div 
                  className="w-3 h-3 sm:w-4 sm:h-4 rounded" 
                  style={{ backgroundColor: category.color }}
                />
              </div>
              <div className="space-y-1">
                <div className="flex justify-between text-xs sm:text-sm">
                  <span className="text-muted-foreground">Revenue:</span>
                  <span className="font-medium">₹{category.revenue.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-xs sm:text-sm">
                  <span className="text-muted-foreground">Orders:</span>
                  <span className="font-medium">{category.orders}</span>
                </div>
                <div className="flex justify-between text-xs sm:text-sm">
                  <span className="text-muted-foreground">Avg Value:</span>
                  <span className="font-medium">₹{Math.round(category.revenue / category.orders).toLocaleString()}</span>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}