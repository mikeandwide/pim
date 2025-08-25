import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { ChartContainer, ChartTooltip, ChartTooltipContent } from '../ui/chart';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, LineChart, Line } from 'recharts@2.15.2';

interface OverviewTabProps {
  monthlyTrend: any[];
  revenueByLocation: any[];
  chartConfig: any;
}

export function OverviewTab({ monthlyTrend, revenueByLocation, chartConfig }: OverviewTabProps) {
  return (
    <div className="space-y-4 sm:space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
        {/* Revenue Trend */}
        <Card>
          <CardHeader className="p-4 sm:p-6">
            <CardTitle className="text-base sm:text-lg">Revenue Trend</CardTitle>
          </CardHeader>
          <CardContent className="p-4 sm:p-6 pt-0">
            <div className="w-full overflow-x-auto overflow-y-hidden">
              <div className="min-w-[300px] sm:min-w-full">
                <ChartContainer config={chartConfig} className="h-[250px] sm:h-[300px] w-full">
                  <LineChart 
                    data={monthlyTrend} 
                    margin={{ top: 10, right: 10, left: 10, bottom: 10 }}
                  >
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis 
                      dataKey="month" 
                      tick={{ fontSize: 10 }}
                      axisLine={{ stroke: 'var(--color-border)' }}
                      tickLine={{ stroke: 'var(--color-border)' }}
                    />
                    <YAxis 
                      tick={{ fontSize: 10 }}
                      axisLine={{ stroke: 'var(--color-border)' }}
                      tickLine={{ stroke: 'var(--color-border)' }}
                    />
                    <ChartTooltip content={<ChartTooltipContent />} />
                    <Line 
                      type="monotone" 
                      dataKey="revenue" 
                      stroke="#8884d8" 
                      strokeWidth={2}
                      dot={{ fill: '#8884d8' }}
                    />
                  </LineChart>
                </ChartContainer>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Revenue by Location */}
        <Card>
          <CardHeader className="p-4 sm:p-6">
            <CardTitle className="text-base sm:text-lg">Revenue by Location</CardTitle>
          </CardHeader>
          <CardContent className="p-4 sm:p-6 pt-0">
            <div className="w-full overflow-x-auto overflow-y-hidden">
              <div className="min-w-[300px] sm:min-w-full">
                <ChartContainer config={chartConfig} className="h-[250px] sm:h-[300px] w-full">
                  <BarChart 
                    data={revenueByLocation} 
                    margin={{ top: 10, right: 10, left: 10, bottom: 10 }}
                  >
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis 
                      dataKey="location" 
                      tick={{ fontSize: 10 }}
                      axisLine={{ stroke: 'var(--color-border)' }}
                      tickLine={{ stroke: 'var(--color-border)' }}
                    />
                    <YAxis 
                      tick={{ fontSize: 10 }}
                      axisLine={{ stroke: 'var(--color-border)' }}
                      tickLine={{ stroke: 'var(--color-border)' }}
                    />
                    <ChartTooltip content={<ChartTooltipContent />} />
                    <Bar dataKey="revenue" fill="#8884d8" />
                  </BarChart>
                </ChartContainer>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Location Details Table */}
      <Card>
        <CardHeader className="p-4 sm:p-6">
          <CardTitle className="text-base sm:text-lg">Location Performance Details</CardTitle>
        </CardHeader>
        <CardContent className="p-4 sm:p-6 pt-0">
          <div className="overflow-x-auto -mx-4 sm:mx-0">
            <table className="w-full min-w-[600px]">
              <thead>
                <tr className="border-b">
                  <th className="text-left p-2 sm:p-3 text-xs sm:text-sm">Location</th>
                  <th className="text-right p-2 sm:p-3 text-xs sm:text-sm">Revenue</th>
                  <th className="text-right p-2 sm:p-3 text-xs sm:text-sm">Orders</th>
                  <th className="text-right p-2 sm:p-3 text-xs sm:text-sm">Avg Order Value</th>
                  <th className="text-right p-2 sm:p-3 text-xs sm:text-sm">% of Total</th>
                </tr>
              </thead>
              <tbody>
                {revenueByLocation.map((location) => (
                  <tr key={location.location} className="border-b hover:bg-accent/50">
                    <td className="p-2 sm:p-3 font-medium text-xs sm:text-sm">{location.location}</td>
                    <td className="p-2 sm:p-3 text-right text-xs sm:text-sm">₹{location.revenue.toLocaleString()}</td>
                    <td className="p-2 sm:p-3 text-right text-xs sm:text-sm">{location.orders}</td>
                    <td className="p-2 sm:p-3 text-right text-xs sm:text-sm">₹{Math.round(location.revenue / location.orders).toLocaleString()}</td>
                    <td className="p-2 sm:p-3 text-right text-xs sm:text-sm">{location.percentage}%</td>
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