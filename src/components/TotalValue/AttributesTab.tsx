import React from 'react';
import { Ruler, Palette } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Badge } from '../ui/badge';

interface AttributesTabProps {
  revenueBySize: any[];
  revenueByColor: any[];
}

export function AttributesTab({ revenueBySize, revenueByColor }: AttributesTabProps) {
  return (
    <div className="space-y-4 sm:space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
        {/* Revenue by Size */}
        <Card>
          <CardHeader className="p-4 sm:p-6">
            <CardTitle className="flex items-center gap-2 text-base sm:text-lg">
              <Ruler className="h-4 w-4 sm:h-5 sm:w-5" />
              Revenue by Size
            </CardTitle>
          </CardHeader>
          <CardContent className="p-4 sm:p-6 pt-0">
            <div className="space-y-2 sm:space-y-3">
              {revenueBySize.map((size) => (
                <div key={size.size} className="flex items-center justify-between p-2 sm:p-3 bg-muted/30 rounded-lg">
                  <div className="flex items-center gap-2 sm:gap-3">
                    <Badge variant="outline" className="text-xs">{size.size}</Badge>
                    <span className="text-xs sm:text-sm">{size.orders} orders</span>
                  </div>
                  <div className="text-right">
                    <div className="font-medium text-xs sm:text-sm">₹{size.revenue.toLocaleString()}</div>
                    <div className="text-xs text-muted-foreground">{size.percentage}%</div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Revenue by Color */}
        <Card>
          <CardHeader className="p-4 sm:p-6">
            <CardTitle className="flex items-center gap-2 text-base sm:text-lg">
              <Palette className="h-4 w-4 sm:h-5 sm:w-5" />
              Revenue by Color
            </CardTitle>
          </CardHeader>
          <CardContent className="p-4 sm:p-6 pt-0">
            <div className="space-y-2 sm:space-y-3">
              {revenueByColor.map((color) => (
                <div key={color.color} className="flex items-center justify-between p-2 sm:p-3 bg-muted/30 rounded-lg">
                  <div className="flex items-center gap-2 sm:gap-3">
                    <div 
                      className="w-3 h-3 sm:w-4 sm:h-4 rounded border" 
                      style={{ 
                        backgroundColor: color.hex,
                        border: color.hex === '#ffffff' ? '1px solid #e5e7eb' : 'none'
                      }}
                    />
                    <span className="text-xs sm:text-sm font-medium">{color.color}</span>
                    <span className="text-xs text-muted-foreground hidden sm:inline">{color.orders} orders</span>
                  </div>
                  <div>
                    <div className="font-medium text-xs sm:text-sm">₹{color.revenue.toLocaleString()}</div>
                    <div className="text-xs text-muted-foreground sm:hidden">{color.orders} orders</div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}