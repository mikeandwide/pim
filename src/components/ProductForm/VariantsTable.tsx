import React from 'react';
import { Input } from '../ui/input';
import { Badge } from '../ui/badge';

interface Variant {
  id: string;
  color: string;
  size: string;
  sku: string;
  stock: string;
  price: string;
}

interface Color {
  name: string;
  value: string;
  code: string;
  sizes: string[];
}

interface VariantsTableProps {
  variants: Variant[];
  specifications: {
    colors: Color[];
  };
  updateVariant: (variantKey: string, field: string, value: string) => void;
  getVariantKey: (color: string, size: string) => string;
}

export function VariantsTable({ variants, specifications, updateVariant, getVariantKey }: VariantsTableProps) {
  if (variants.length === 0) {
    return null;
  }

  return (
    <div>
      <div className="overflow-x-auto">
        <table className="w-full border border-border rounded-lg">
          <thead>
            <tr className="border-b border-border bg-muted/50">
              <th className="text-left p-2 lg:p-3 text-sm font-medium">Color</th>
              <th className="text-left p-2 lg:p-3 text-sm font-medium">Size</th>
              <th className="text-left p-2 lg:p-3 text-sm font-medium">SKU</th>
              <th className="text-left p-2 lg:p-3 text-sm font-medium">Stock</th>
              <th className="text-left p-2 lg:p-3 text-sm font-medium">Price</th>
            </tr>
          </thead>
          <tbody>
            {variants.map((variant, index) => (
              <tr key={`${variant.color}-${variant.size}-${index}`} className="border-b border-border last:border-b-0">
                <td className="p-2 lg:p-3">
                  <div className="flex items-center gap-2">
                    <div 
                      className="w-4 h-4 rounded-full border border-border flex-shrink-0"
                      style={{ 
                        backgroundColor: specifications.colors.find(c => c.name === variant.color)?.value || '#000'
                      }}
                    />
                    <span className="text-sm">{variant.color}</span>
                  </div>
                </td>
                <td className="p-2 lg:p-3">
                  <Badge variant="outline" className="text-xs">{variant.size}</Badge>
                </td>
                <td className="p-2 lg:p-3">
                  <code className="text-xs bg-muted px-2 py-1 rounded">{variant.sku}</code>
                </td>
                <td className="p-2 lg:p-3">
                  <Input
                    type="number"
                    value={variant.stock}
                    onChange={(e) => updateVariant(getVariantKey(variant.color, variant.size), 'stock', e.target.value)}
                    className="w-16 lg:w-20 text-sm"
                    min="0"
                  />
                </td>
                <td className="p-2 lg:p-3">
                  <Input
                    type="number"
                    step="0.01"
                    value={variant.price}
                    onChange={(e) => updateVariant(getVariantKey(variant.color, variant.size), 'price', e.target.value)}
                    className="w-20 lg:w-24 text-sm"
                    min="0"
                  />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}