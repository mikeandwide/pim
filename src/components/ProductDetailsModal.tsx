import React, { useState } from 'react';
import { X, Package, Tag, Calendar, Truck, Shield, Info, ChevronRight, Eye, Edit, Trash2 } from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from './ui/dialog';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetDescription } from './ui/sheet';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { Product, ProductVariant } from './utils/dataStore';
import { useIsMobile } from './ui/use-mobile';

interface ProductDetailsModalProps {
  product: Product | null;
  isOpen: boolean;
  onClose: () => void;
  onEdit?: (productId: string) => void;
  onDelete?: (productId: string) => void;
}

export function ProductDetailsModal({ 
  product, 
  isOpen, 
  onClose, 
  onEdit, 
  onDelete 
}: ProductDetailsModalProps) {
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [selectedVariant, setSelectedVariant] = useState<ProductVariant | null>(null);
  const isMobile = useIsMobile();

  if (!product) return null;

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-IN', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  const getStockStatusBadge = (stock: number, minStock: number) => {
    if (stock === 0) {
      return <Badge variant="destructive" className="text-xs">Out of Stock</Badge>;
    } else if (stock <= minStock) {
      return <Badge variant="secondary" className="text-xs bg-orange-100 text-orange-800 border-orange-200">Low Stock</Badge>;
    } else {
      return <Badge variant="default" className="text-xs bg-green-100 text-green-800 border-green-200">In Stock</Badge>;
    }
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'SHIRT': return '👔';
      case 'TROUSER': return '👖';
      case 'BLAZER': return '🧥';
      case 'BOWTIE': return '🎀';
      case 'ACCESSORIES': return '⌚';
      default: return '📦';
    }
  };

  const getSeasonalityColor = (seasonality?: string) => {
    switch (seasonality) {
      case 'spring': return 'bg-green-100 text-green-800 border-green-200';
      case 'summer': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'autumn': return 'bg-orange-100 text-orange-800 border-orange-200';
      case 'winter': return 'bg-blue-100 text-blue-800 border-blue-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  // Group variants by color
  const variantsByColor = product.variants.reduce((acc, variant) => {
    if (!acc[variant.colorName]) {
      acc[variant.colorName] = [];
    }
    acc[variant.colorName].push(variant);
    return acc;
  }, {} as Record<string, ProductVariant[]>);

  // Shared header component
  const HeaderContent = ({ isMobile = false }: { isMobile?: boolean }) => (
    <div className="space-y-3">
      <div className="flex items-start gap-3">
        <span className="text-xl mt-0.5">{getCategoryIcon(product.category)}</span>
        <div className="min-w-0 flex-1">
          <div className="text-lg font-semibold">{product.name}</div>
          <div className="text-sm text-muted-foreground">
            {product.category} • {product.brand || 'No Brand'} • View detailed information
          </div>
        </div>
      </div>
      
      {/* Action buttons below the content - aligned with text content */}
      {(onEdit || onDelete) && (
        <div className="flex items-center gap-3 ml-8">
          {onEdit && (
            <Button
              variant="outline"
              size="sm"
              onClick={() => onEdit(product.id)}
              className="h-8 w-8 p-0"
            >
              <Edit className="h-4 w-4" />
            </Button>
          )}
          {onDelete && (
            <Button
              variant="outline"
              size="sm"
              onClick={() => onDelete(product.id)}
              className="h-8 w-8 p-0 text-destructive hover:text-destructive"
            >
              <Trash2 className="h-4 w-4" />
            </Button>
          )}
        </div>
      )}
    </div>
  );

  // Shared content component
  const ContentBody = () => (
    <div className="space-y-6">
      {/* Product Images and Basic Info */}
      <div className="grid grid-cols-1 gap-6">
        {/* Main Image */}
        <div className="space-y-4">
          <div className="aspect-square rounded-lg overflow-hidden bg-muted">
            <ImageWithFallback
              src={product.images[selectedImageIndex] || product.images[0]}
              alt={product.name}
              className="w-full h-full object-cover"
            />
          </div>
          
          {/* Thumbnail Images */}
          {product.images.length > 1 && (
            <div className="flex gap-2 overflow-x-auto pb-2">
              {product.images.map((image, index) => (
                <button
                  key={index}
                  onClick={() => setSelectedImageIndex(index)}
                  className={`flex-shrink-0 w-16 h-16 rounded-md overflow-hidden border-2 transition-colors ${
                    selectedImageIndex === index 
                      ? 'border-primary' 
                      : 'border-border hover:border-muted-foreground'
                  }`}
                >
                  <ImageWithFallback
                    src={image}
                    alt={`${product.name} ${index + 1}`}
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Basic Info */}
        <div className="space-y-4">
          {/* Description */}
          <div>
            <h3 className="font-semibold mb-2">Description</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              {product.description}
            </p>
          </div>

          {/* Key Metrics Grid */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="text-sm text-muted-foreground">Base Price</p>
              <p className="font-semibold">{formatCurrency(product.basePrice)}</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Total Stock</p>
              <p className="font-semibold">{product.totalStock} units</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Total Value</p>
              <p className="font-semibold">{formatCurrency(product.totalValue)}</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Variants</p>
              <p className="font-semibold">{product.variants.length} variants</p>
            </div>
          </div>

          {/* Status and Tags */}
          <div className="space-y-3">
            <div>
              <p className="text-sm text-muted-foreground mb-2">Status</p>
              <div className="flex flex-wrap gap-2">
                <Badge 
                  variant={product.status === 'active' ? 'default' : 'secondary'}
                  className="capitalize"
                >
                  {product.status}
                </Badge>
                {product.seasonality && (
                  <Badge 
                    variant="outline" 
                    className={`capitalize ${getSeasonalityColor(product.seasonality)}`}
                  >
                    {product.seasonality.replace('-', ' ')}
                  </Badge>
                )}
              </div>
            </div>

            {product.tags.length > 0 && (
              <div>
                <p className="text-sm text-muted-foreground mb-2">Tags</p>
                <div className="flex flex-wrap gap-1">
                  {product.tags.map((tag, index) => (
                    <Badge key={index} variant="outline" className="text-xs">
                      {tag}
                    </Badge>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Tabs Section */}
      <Tabs defaultValue="variants" className="w-full">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="variants">Variants</TabsTrigger>
          <TabsTrigger value="details">Details</TabsTrigger>
          <TabsTrigger value="history">History</TabsTrigger>
        </TabsList>

        <TabsContent value="variants" className="space-y-4 mt-4">
          <div className="space-y-4">
            <h4 className="font-semibold">Product Variants</h4>
            {Object.entries(variantsByColor).map(([colorName, variants]) => (
              <div key={colorName} className="border border-border rounded-lg p-4">
                <div className="flex items-center gap-2 mb-3">
                  <div 
                    className="w-4 h-4 rounded-full border border-border"
                    style={{ backgroundColor: variants[0].colorCode }}
                  />
                  <h5 className="font-medium">{colorName}</h5>
                  <Badge variant="outline" className="text-xs">
                    {variants.length} sizes
                  </Badge>
                </div>
                
                <div className="grid grid-cols-1 gap-3">
                  {variants.map((variant) => (
                    <div 
                      key={variant.id}
                      className={`p-3 border border-border rounded-md hover:bg-accent/50 transition-colors cursor-pointer ${
                        selectedVariant?.id === variant.id ? 'bg-accent border-primary' : ''
                      }`}
                      onClick={() => setSelectedVariant(selectedVariant?.id === variant.id ? null : variant)}
                    >
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-2">
                          <span className="font-medium text-sm">Size {variant.size}</span>
                          {getStockStatusBadge(variant.stock, variant.minStockLevel)}
                        </div>
                        <span className="text-sm font-medium">
                          {formatCurrency(variant.price)}
                        </span>
                      </div>
                      <div className="text-xs text-muted-foreground space-y-1">
                        <p>SKU: {variant.sku}</p>
                        <p>Stock: {variant.stock} units</p>
                        {variant.material && (
                          <p>Material: {variant.material}</p>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}

            {/* Selected Variant Details */}
            {selectedVariant && (
              <div className="border border-border rounded-lg p-4">
                <h5 className="font-semibold mb-3">
                  Variant Details - {selectedVariant.colorName} (Size {selectedVariant.size})
                </h5>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <p className="text-muted-foreground">SKU</p>
                    <p className="font-medium">{selectedVariant.sku}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Price</p>
                    <p className="font-medium">{formatCurrency(selectedVariant.price)}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Cost Price</p>
                    <p className="font-medium">{formatCurrency(selectedVariant.costPrice)}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Current Stock</p>
                    <p className="font-medium">{selectedVariant.stock} units</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Min Stock Level</p>
                    <p className="font-medium">{selectedVariant.minStockLevel} units</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Max Stock Level</p>
                    <p className="font-medium">{selectedVariant.maxStockLevel} units</p>
                  </div>
                  {selectedVariant.weight && (
                    <div>
                      <p className="text-muted-foreground">Weight</p>
                      <p className="font-medium">{selectedVariant.weight} kg</p>
                    </div>
                  )}
                  {selectedVariant.lastRestocked && (
                    <div>
                      <p className="text-muted-foreground">Last Restocked</p>
                      <p className="font-medium">{formatDate(selectedVariant.lastRestocked)}</p>
                    </div>
                  )}
                </div>
                {selectedVariant.dimensions && (
                  <div className="mt-3">
                    <p className="text-muted-foreground text-sm">Dimensions (L×W×H)</p>
                    <p className="font-medium">
                      {selectedVariant.dimensions.length} × {selectedVariant.dimensions.width} × {selectedVariant.dimensions.height} cm
                    </p>
                  </div>
                )}
                {selectedVariant.barcode && (
                  <div className="mt-3">
                    <p className="text-muted-foreground text-sm">Barcode</p>
                    <p className="font-medium font-mono text-sm">{selectedVariant.barcode}</p>
                  </div>
                )}
                {selectedVariant.supplier && (
                  <div className="mt-3">
                    <p className="text-muted-foreground text-sm">Supplier</p>
                    <p className="font-medium">{selectedVariant.supplier}</p>
                  </div>
                )}
              </div>
            )}
          </div>
        </TabsContent>

        <TabsContent value="details" className="space-y-4 mt-4">
          <div className="space-y-4">
            {/* Care Instructions */}
            {product.care_instructions && (
              <div className="border border-border rounded-lg p-4">
                <h5 className="font-semibold flex items-center gap-2 mb-2">
                  <Shield className="h-4 w-4" />
                  Care Instructions
                </h5>
                <p className="text-sm text-muted-foreground">
                  {product.care_instructions}
                </p>
              </div>
            )}

            {/* Return Policy */}
            {product.return_policy && (
              <div className="border border-border rounded-lg p-4">
                <h5 className="font-semibold flex items-center gap-2 mb-2">
                  <Truck className="h-4 w-4" />
                  Return Policy
                </h5>
                <p className="text-sm text-muted-foreground">
                  {product.return_policy}
                </p>
              </div>
            )}

            {/* Warranty */}
            {product.warranty && (
              <div className="border border-border rounded-lg p-4">
                <h5 className="font-semibold flex items-center gap-2 mb-2">
                  <Package className="h-4 w-4" />
                  Warranty
                </h5>
                <p className="text-sm text-muted-foreground">
                  {product.warranty}
                </p>
              </div>
            )}

            {/* Financial Summary */}
            <div className="border border-border rounded-lg p-4">
              <h5 className="font-semibold mb-3">Financial Summary</h5>
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <p className="text-muted-foreground">Base Cost Price</p>
                  <p className="font-medium">{formatCurrency(product.baseCostPrice)}</p>
                </div>
                <div>
                  <p className="text-muted-foreground">Base Selling Price</p>
                  <p className="font-medium">{formatCurrency(product.basePrice)}</p>
                </div>
                <div>
                  <p className="text-muted-foreground">Profit Margin</p>
                  <p className="font-medium">
                    {((product.basePrice - product.baseCostPrice) / product.basePrice * 100).toFixed(1)}%
                  </p>
                </div>
                <div>
                  <p className="text-muted-foreground">Total Inventory Value</p>
                  <p className="font-medium">{formatCurrency(product.totalValue)}</p>
                </div>
              </div>
            </div>
          </div>
        </TabsContent>

        <TabsContent value="history" className="space-y-4 mt-4">
          <div className="space-y-4">
            <h5 className="font-semibold flex items-center gap-2">
              <Calendar className="h-4 w-4" />
              Product History
            </h5>
            
            <div className="space-y-3">
              <div className="flex justify-between items-center p-3 border border-border rounded-md">
                <div>
                  <p className="font-medium text-sm">Product Created</p>
                  <p className="text-muted-foreground text-xs">{formatDate(product.createdAt)}</p>
                </div>
                <Info className="h-4 w-4 text-muted-foreground" />
              </div>
              <div className="flex justify-between items-center p-3 border border-border rounded-md">
                <div>
                  <p className="font-medium text-sm">Last Updated</p>
                  <p className="text-muted-foreground text-xs">{formatDate(product.updatedAt)}</p>
                </div>
                <Info className="h-4 w-4 text-muted-foreground" />
              </div>
            </div>

            {/* Low Stock Alerts */}
            {product.lowStockVariants.length > 0 && (
              <div>
                <h6 className="font-medium text-sm mb-2 text-orange-600">Low Stock Alerts</h6>
                <div className="space-y-2">
                  {product.lowStockVariants.map((variant) => (
                    <div key={variant.id} className="p-2 bg-orange-50 dark:bg-orange-950/20 rounded-md">
                      <p className="text-xs font-medium">
                        {variant.colorName} - Size {variant.size}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        Only {variant.stock} units left (Min: {variant.minStockLevel})
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </TabsContent>
      </Tabs>

      {/* Add bottom padding to ensure content isn't cut off */}
      <div className="h-4"></div>
    </div>
  );

  // Mobile Sheet Layout
  if (isMobile) {
    return (
      <Sheet open={isOpen} onOpenChange={onClose}>
        <SheetContent 
          side="bottom" 
          className="h-[90vh] rounded-t-xl overflow-hidden p-0 flex flex-col"
        >
          {/* Fixed Header */}
          <SheetHeader className="p-4 pb-3 border-b shrink-0 bg-background">
            <SheetTitle className="sr-only">{product.name}</SheetTitle>
            <SheetDescription className="sr-only">
              {product.category} • {product.brand || 'No Brand'} • View detailed information
            </SheetDescription>
            <HeaderContent isMobile={true} />
          </SheetHeader>

          {/* Scrollable Content */}
          <div className="flex-1 overflow-y-auto scrollbar-none p-4">
            <ContentBody />
          </div>
        </SheetContent>
      </Sheet>
    );
  }

  // Desktop Dialog Layout
  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="fixed top-[50%] left-[50%] translate-x-[-50%] translate-y-[-50%] w-[calc(100vw-2rem)] sm:w-[90vw] md:w-[80vw] lg:w-[70vw] xl:w-[60vw] max-w-4xl h-[calc(100vh-2rem)] sm:h-[90vh] max-h-[800px] min-h-[600px] p-0 overflow-hidden flex flex-col">
        {/* Fixed Header */}
        <DialogHeader className="p-4 pb-3 border-b shrink-0 bg-background">
          <DialogTitle className="sr-only">{product.name}</DialogTitle>
          <DialogDescription className="sr-only">
            {product.category} • {product.brand || 'No Brand'} • View detailed information
          </DialogDescription>
          <HeaderContent />
        </DialogHeader>

        {/* Scrollable Content */}
        <div className="flex-1 min-h-0 overflow-y-auto scrollbar-none p-4">
          <ContentBody />
        </div>
      </DialogContent>
    </Dialog>
  );
}