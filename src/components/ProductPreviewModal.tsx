import React from 'react';
import { Package, Tag, DollarSign, BarChart3, Calendar, Edit, Trash2 } from 'lucide-react';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from './ui/dialog';
import { Drawer, DrawerContent, DrawerDescription, DrawerHeader, DrawerTitle } from './ui/drawer';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Separator } from './ui/separator';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { useIsMobile } from './ui/use-mobile';

interface Product {
  id: string;
  name: string;
  category: string;
  price: number;
  stock: number;
  status: 'active' | 'draft' | 'archived';
  image: string;
  sku: string;
}

interface ProductPreviewModalProps {
  product: Product | null;
  isOpen: boolean;
  onClose: () => void;
  onEdit?: (productId: string) => void;
  onDelete?: (productId: string) => void;
}

export function ProductPreviewModal({ 
  product, 
  isOpen, 
  onClose, 
  onEdit, 
  onDelete 
}: ProductPreviewModalProps) {
  const isMobile = useIsMobile();

  if (!product) return null;

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'active':
        return <Badge variant="default" className="bg-green-100 text-green-800 hover:bg-green-100">Active</Badge>;
      case 'draft':
        return <Badge variant="secondary">Draft</Badge>;
      case 'archived':
        return <Badge variant="outline">Archived</Badge>;
      default:
        return <Badge variant="secondary">{status}</Badge>;
    }
  };

  const getStockStatus = (stock: number) => {
    if (stock === 0) return { text: 'Out of stock', color: 'text-destructive' };
    if (stock < 10) return { text: 'Low stock', color: 'text-orange-600' };
    return { text: 'In stock', color: 'text-green-600' };
  };

  const stockStatus = getStockStatus(product.stock);

  const ProductContent = () => (
    <div className="space-y-6">
      {/* Product Image and Basic Info */}
      <div className="flex flex-col md:flex-row gap-6">
        <div className="flex-shrink-0">
          <ImageWithFallback
            src={product.image}
            alt={product.name}
            className="w-48 h-48 object-cover rounded-lg border border-border"
          />
        </div>
        
        <div className="flex-1 space-y-4">
          <div>
            <h2 className="text-xl font-semibold mb-2">{product.name}</h2>
            <div className="flex items-center gap-2 mb-3">
              {getStatusBadge(product.status)}
              <Badge variant="outline">{product.category}</Badge>
            </div>
            <p className="text-sm text-muted-foreground">
              High-quality menswear item designed for comfort and style. Perfect for both casual and formal occasions.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1">
              <p className="text-sm text-muted-foreground">Price</p>
              <p className="text-2xl font-semibold">₹{product.price}</p>
            </div>
            <div className="space-y-1">
              <p className="text-sm text-muted-foreground">Stock Status</p>
              <div>
                <p className="font-medium">{product.stock} units</p>
                <p className={`text-sm ${stockStatus.color}`}>{stockStatus.text}</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Separator />

      {/* Product Details */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-4">
          <h3 className="font-medium flex items-center gap-2">
            <Package className="h-4 w-4" />
            Product Information
          </h3>
          
          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-sm text-muted-foreground">SKU</span>
              <span className="font-mono text-sm">{product.sku}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-muted-foreground">Category</span>
              <span className="text-sm">{product.category}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-muted-foreground">Status</span>
              {getStatusBadge(product.status)}
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-muted-foreground">Created</span>
              <span className="text-sm">Dec 15, 2024</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-muted-foreground">Last Updated</span>
              <span className="text-sm">Dec 20, 2024</span>
            </div>
          </div>
        </div>

        <div className="space-y-4">
          <h3 className="font-medium flex items-center gap-2">
            <BarChart3 className="h-4 w-4" />
            Inventory & Pricing
          </h3>
          
          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-sm text-muted-foreground">Current Stock</span>
              <span className="text-sm font-medium">{product.stock} units</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-muted-foreground">Retail Price</span>
              <span className="text-sm font-medium">₹{product.price}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-muted-foreground">Cost Price</span>
              <span className="text-sm">₹{(product.price * 0.6).toFixed(2)}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-muted-foreground">Profit Margin</span>
              <span className="text-sm">40%</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-muted-foreground">Reorder Level</span>
              <span className="text-sm">5 units</span>
            </div>
          </div>
        </div>
      </div>

      <Separator />

      {/* Product Specifications */}
      <div className="space-y-4">
        <h3 className="font-medium flex items-center gap-2">
          <Tag className="h-4 w-4" />
          Specifications
        </h3>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="space-y-2">
            <p className="text-sm text-muted-foreground">Available Sizes</p>
            <div className="flex flex-wrap gap-1">
              {['XS', 'S', 'M', 'L', 'XL', 'XXL'].map(size => (
                <Badge key={size} variant="outline" className="text-xs">{size}</Badge>
              ))}
            </div>
          </div>
          
          <div className="space-y-2">
            <p className="text-sm text-muted-foreground">Colors</p>
            <div className="flex flex-wrap gap-1">
              {['Navy', 'White', 'Black', 'Gray'].map(color => (
                <Badge key={color} variant="outline" className="text-xs">{color}</Badge>
              ))}
            </div>
          </div>
          
          <div className="space-y-2">
            <p className="text-sm text-muted-foreground">Material</p>
            <p className="text-sm">100% Cotton</p>
          </div>
        </div>
      </div>

      <Separator />

      {/* Product Variants */}
      <div className="space-y-4">
        <h3 className="font-medium flex items-center gap-2">
          <Package className="h-4 w-4" />
          Product Variants
        </h3>
        
        <div className="space-y-3">
          <div className="text-sm text-muted-foreground">
            Available combinations of colors and sizes with individual stock levels.
          </div>
          
          <div className="overflow-x-auto">
            <table className="w-full border border-border rounded-lg">
              <thead>
                <tr className="border-b border-border bg-muted/50">
                  <th className="text-left p-2 text-xs font-medium">Color</th>
                  <th className="text-left p-2 text-xs font-medium">Size</th>
                  <th className="text-left p-2 text-xs font-medium">SKU</th>
                  <th className="text-left p-2 text-xs font-medium">Stock</th>
                  <th className="text-left p-2 text-xs font-medium">Price</th>
                </tr>
              </thead>
              <tbody>
                {[
                  { color: 'Navy', size: 'S', sku: 'MEN-SHT-001-NAVY-S', stock: 12, price: 89.99 },
                  { color: 'Navy', size: 'M', sku: 'MEN-SHT-001-NAVY-M', stock: 15, price: 89.99 },
                  { color: 'Navy', size: 'L', sku: 'MEN-SHT-001-NAVY-L', stock: 8, price: 89.99 },
                  { color: 'White', size: 'S', sku: 'MEN-SHT-001-WHITE-S', stock: 10, price: 89.99 },
                  { color: 'White', size: 'M', sku: 'MEN-SHT-001-WHITE-M', stock: 18, price: 89.99 },
                  { color: 'White', size: 'L', sku: 'MEN-SHT-001-WHITE-L', stock: 8, price: 89.99 },
                  { color: 'White', size: 'XL', sku: 'MEN-SHT-001-WHITE-XL', stock: 5, price: 89.99 },
                  { color: 'Black', size: 'XL', sku: 'MEN-SHT-001-BLACK-XL', stock: 3, price: 89.99 },
                  { color: 'Black', size: 'XXL', sku: 'MEN-SHT-001-BLACK-XXL', stock: 2, price: 89.99 }
                ].map((variant, index) => (
                  <tr key={index} className="border-b border-border last:border-b-0">
                    <td className="p-2">
                      <div className="flex items-center gap-2">
                        <div 
                          className="w-3 h-3 rounded-full border border-border"
                          style={{ 
                            backgroundColor: variant.color === 'Navy' ? '#1E3A8A' : 
                                           variant.color === 'White' ? '#FFFFFF' : '#000000'
                          }}
                        />
                        <span className="text-xs">{variant.color}</span>
                      </div>
                    </td>
                    <td className="p-2">
                      <Badge variant="outline" className="text-xs">{variant.size}</Badge>
                    </td>
                    <td className="p-2">
                      <code className="text-xs bg-muted px-1 py-0.5 rounded">{variant.sku}</code>
                    </td>
                    <td className="p-2 text-xs">{variant.stock}</td>
                    <td className="p-2 text-xs">₹{variant.price}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          
          <div className="text-xs text-muted-foreground">
            Total variants: 9 • Total stock: 81 units
          </div>
        </div>
      </div>

      <Separator />

      {/* Action Buttons */}
      <div className="flex justify-end gap-3">
        <Button variant="outline" onClick={onClose}>
          Close
        </Button>
        {onEdit && (
          <Button 
            variant="default" 
            onClick={() => {
              onEdit(product.id);
              onClose();
            }}
          >
            <Edit className="h-4 w-4 mr-2" />
            Edit Product
          </Button>
        )}
        {onDelete && (
          <Button 
            variant="destructive" 
            onClick={() => {
              onDelete(product.id);
              onClose();
            }}
          >
            <Trash2 className="h-4 w-4 mr-2" />
            Delete
          </Button>
        )}
      </div>
    </div>
  );

  if (isMobile) {
    return (
      <Drawer open={isOpen} onOpenChange={onClose}>
        <DrawerContent className="max-h-[85vh]">
          <DrawerHeader>
            <DrawerTitle>Product Preview</DrawerTitle>
            <DrawerDescription>
              View detailed information about this product including specifications, pricing, and inventory status.
            </DrawerDescription>
          </DrawerHeader>
          
          <div className="px-4 pb-4 overflow-y-auto">
            <ProductContent />
          </div>
        </DrawerContent>
      </Drawer>
    );
  }

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Product Preview</DialogTitle>
          <DialogDescription>
            View detailed information about this product including specifications, pricing, and inventory status.
          </DialogDescription>
        </DialogHeader>

        <ProductContent />
      </DialogContent>
    </Dialog>
  );
}