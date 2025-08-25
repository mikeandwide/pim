import React, { useState, useEffect } from 'react';
import { Upload, X, Plus } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { ImageUploadModal } from './ImageUploadModal';
import { SpecificationsSection } from './ProductForm/SpecificationsSection';
import { VariantsTable } from './ProductForm/VariantsTable';
import { menswearCategories } from './ProductForm/constants';
import { generateSKU, getVariantKey } from './ProductForm/helpers';
import exampleImage from 'figma:asset/ad3d109cd494f8c952c2c85a8087184bf4c0de62.png';

interface ProductFormProps {
  onNavigate: (page: string) => void;
  productId?: string;
  mode: 'add' | 'edit';
}

export function ProductForm({ onNavigate, productId, mode }: ProductFormProps) {
  const [formData, setFormData] = useState({
    name: mode === 'edit' ? 'Classic Oxford Shirt' : '',
    description: mode === 'edit' ? 'A timeless classic, this Oxford shirt features a clean-cut design with premium cotton fabric. Perfect for both casual and formal occasions.' : '',
    price: mode === 'edit' ? '89.99' : '',
    comparePrice: mode === 'edit' ? '109.99' : '',
    cost: mode === 'edit' ? '45.00' : '',
    sku: mode === 'edit' ? 'SHT-001' : '',
    barcode: mode === 'edit' ? '1234567890123' : '',
    quantity: mode === 'edit' ? '45' : '',
    category: mode === 'edit' ? 'SHIRT' : '',
    tags: mode === 'edit' ? ['men', 'shirt', 'oxford', 'cotton'] : [],
    status: mode === 'edit' ? 'active' : 'draft',
    weight: mode === 'edit' ? '0.5' : '',
    dimensions: {
      length: mode === 'edit' ? '30' : '',
      width: mode === 'edit' ? '20' : '',
      height: mode === 'edit' ? '2' : ''
    }
  });

  // Specifications state
  const [specifications, setSpecifications] = useState({
    material: mode === 'edit' ? '100% Cotton' : '',
    colors: mode === 'edit' ? [
      { name: 'Navy', value: '#1E3A8A', code: 'navy', sizes: ['S', 'M', 'L'] },
      { name: 'White', value: '#FFFFFF', code: 'white', sizes: ['S', 'M', 'L', 'XL'] },
      { name: 'Black', value: '#000000', code: 'black', sizes: ['XL', 'XXL'] }
    ] : [],
    sizes: mode === 'edit' ? ['S', 'M', 'L', 'XL'] : []
  });

  const [variants, setVariants] = useState(mode === 'edit' ? [
    { id: 'navy-s', color: 'Navy', size: 'S', sku: 'SHT-001-NAVY-S', stock: '12', price: '89.99' },
    { id: 'navy-m', color: 'Navy', size: 'M', sku: 'SHT-001-NAVY-M', stock: '15', price: '89.99' },
    { id: 'navy-l', color: 'Navy', size: 'L', sku: 'SHT-001-NAVY-L', stock: '8', price: '89.99' },
    { id: 'white-s', color: 'White', size: 'S', sku: 'SHT-001-WHITE-S', stock: '10', price: '89.99' },
    { id: 'white-m', color: 'White', size: 'M', sku: 'SHT-001-WHITE-M', stock: '18', price: '89.99' },
    { id: 'white-l', color: 'White', size: 'L', sku: 'SHT-001-WHITE-L', stock: '8', price: '89.99' },
    { id: 'white-xl', color: 'White', size: 'XL', sku: 'SHT-001-WHITE-XL', stock: '5', price: '89.99' },
    { id: 'black-xl', color: 'Black', size: 'XL', sku: 'SHT-001-BLACK-XL', stock: '3', price: '89.99' },
    { id: 'black-xxl', color: 'Black', size: 'XXL', sku: 'SHT-001-BLACK-XXL', stock: '2', price: '89.99' }
  ] : []);

  const [newColorName, setNewColorName] = useState('');
  const [newColorValue, setNewColorValue] = useState('#000000');
  const [newTag, setNewTag] = useState('');
  const [images, setImages] = useState(mode === 'edit' ? [exampleImage, 'https://images.unsplash.com/photo-1603252109360-909baaf261c7?w=400'] : []);
  const [isImageModalOpen, setIsImageModalOpen] = useState(false);

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleDimensionChange = (dimension: string, value: string) => {
    setFormData(prev => ({
      ...prev,
      dimensions: {
        ...prev.dimensions,
        [dimension]: value
      }
    }));
  };

  const addTag = () => {
    if (newTag.trim() && !formData.tags.includes(newTag.trim())) {
      setFormData(prev => ({
        ...prev,
        tags: [...prev.tags, newTag.trim()]
      }));
      setNewTag('');
    }
  };

  const removeTag = (tagToRemove: string) => {
    setFormData(prev => ({
      ...prev,
      tags: prev.tags.filter(tag => tag !== tagToRemove)
    }));
  };

  const generateVariants = () => {
    setTimeout(() => {
      const currentSpecs = specifications;
      if (currentSpecs.colors.length === 0) {
        setVariants([]);
        return;
      }

      const newVariants = [];
      currentSpecs.colors.forEach(color => {
        color.sizes.forEach(size => {
          const variantKey = `${color.code}-${size.toLowerCase()}`;
          const existingVariant = variants.find(v => v.color === color.name && v.size === size);
          newVariants.push({
            id: variantKey,
            color: color.name,
            size: size,
            sku: generateSKU(formData.sku, color.code, size),
            stock: existingVariant?.stock || '0',
            price: existingVariant?.price || formData.price || '0'
          });
        });
      });

      setVariants(newVariants);
    }, 10);
  };

  const updateVariant = (variantKey: string, field: string, value: string) => {
    setVariants(prev => prev.map(variant => 
      getVariantKey(variant.color, variant.size, specifications) === variantKey
        ? { ...variant, [field]: value }
        : variant
    ));
  };

  const handleImagesSelected = (newImages: string[]) => {
    setImages(prev => [...prev, ...newImages]);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const productData = {
      ...formData,
      specifications,
      variants,
      images,
      totalStock: variants.reduce((sum, v) => sum + parseInt(v.stock || '0'), 0)
    };
    console.log('Product data:', productData);
    onNavigate('products');
  };

  // Auto-generate variants when specifications change
  useEffect(() => {
    if (specifications.colors.length > 0) {
      generateVariants();
    }
  }, [specifications.colors, formData.sku]);

  return (
    <div className="p-4 lg:p-6">
      <div className="mb-6">
        <h1 className="text-2xl font-semibold">
          {mode === 'add' ? 'Add New Product' : 'Edit Product'}
        </h1>
      </div>

      <form onSubmit={handleSubmit} className="max-w-6xl">
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
          {/* Main Content */}
          <div className="xl:col-span-2 space-y-6">
            {/* Basic Information */}
            <Card>
              <CardHeader>
                <CardTitle>Basic Information</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="form-field">
                  <Label htmlFor="name">Product Name</Label>
                  <Input
                    id="name"
                    value={formData.name}
                    onChange={(e) => handleInputChange('name', e.target.value)}
                    placeholder="e.g., Classic Oxford Shirt"
                    required
                  />
                </div>
                <div className="form-field">
                  <Label htmlFor="description">Description</Label>
                  <Textarea
                    id="description"
                    value={formData.description}
                    onChange={(e) => handleInputChange('description', e.target.value)}
                    placeholder="Describe your product..."
                    rows={4}
                  />
                </div>
              </CardContent>
            </Card>

            {/* Media */}
            <Card>
              <CardHeader>
                <CardTitle>Media</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {images.length > 0 && (
                    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
                      {images.map((image, index) => (
                        <div key={index} className="relative group">
                          <ImageWithFallback
                            src={image}
                            alt={`Product image ${index + 1}`}
                            className="w-full h-20 sm:h-24 object-cover rounded-lg"
                          />
                          <button
                            type="button"
                            onClick={() => setImages(prev => prev.filter((_, i) => i !== index))}
                            className="absolute -top-2 -right-2 w-6 h-6 bg-destructive text-destructive-foreground rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                          >
                            <X className="h-3 w-3" />
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                  <div 
                    className="border-2 border-dashed border-border rounded-lg p-6 lg:p-8 text-center cursor-pointer hover:bg-muted/20 hover:border-primary/50 transition-colors"
                    onClick={() => setIsImageModalOpen(true)}
                  >
                    <Upload className="h-6 w-6 lg:h-8 lg:w-8 text-muted-foreground mx-auto mb-2" />
                    <p className="text-sm text-muted-foreground mb-2">
                      Drag and drop your images here, or click to browse
                    </p>
                    <Button 
                      type="button" 
                      variant="outline" 
                      size="sm"
                      onClick={(e) => {
                        e.stopPropagation();
                        setIsImageModalOpen(true);
                      }}
                    >
                      Choose Files
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Pricing */}
            <Card>
              <CardHeader>
                <CardTitle>Pricing</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  <div className="form-field">
                    <Label htmlFor="price">Price</Label>
                    <Input
                      id="price"
                      type="number"
                      step="0.01"
                      value={formData.price}
                      onChange={(e) => handleInputChange('price', e.target.value)}
                      placeholder="0.00"
                      required
                    />
                  </div>
                  <div className="form-field">
                    <Label htmlFor="comparePrice">Compare at price</Label>
                    <Input
                      id="comparePrice"
                      type="number"
                      step="0.01"
                      value={formData.comparePrice}
                      onChange={(e) => handleInputChange('comparePrice', e.target.value)}
                      placeholder="0.00"
                    />
                  </div>
                  <div className="form-field">
                    <Label htmlFor="cost">Cost per item</Label>
                    <Input
                      id="cost"
                      type="number"
                      step="0.01"
                      value={formData.cost}
                      onChange={(e) => handleInputChange('cost', e.target.value)}
                      placeholder="0.00"
                    />
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Inventory */}
            <Card>
              <CardHeader>
                <CardTitle>Inventory</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  <div className="form-field">
                    <Label htmlFor="sku">SKU</Label>
                    <Input
                      id="sku"
                      value={formData.sku}
                      onChange={(e) => handleInputChange('sku', e.target.value)}
                      placeholder="SHT-001"
                    />
                  </div>
                  <div className="form-field">
                    <Label htmlFor="barcode">Barcode</Label>
                    <Input
                      id="barcode"
                      value={formData.barcode}
                      onChange={(e) => handleInputChange('barcode', e.target.value)}
                      placeholder="1234567890123"
                    />
                  </div>
                  <div className="form-field">
                    <Label htmlFor="quantity">Quantity</Label>
                    <Input
                      id="quantity"
                      type="number"
                      value={formData.quantity}
                      onChange={(e) => handleInputChange('quantity', e.target.value)}
                      placeholder="0"
                      required
                    />
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Specifications */}
            <Card>
              <CardHeader>
                <CardTitle>Specifications</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <SpecificationsSection
                  specifications={specifications}
                  setSpecifications={setSpecifications}
                  newColorName={newColorName}
                  setNewColorName={setNewColorName}
                  newColorValue={newColorValue}
                  setNewColorValue={setNewColorValue}
                />
              </CardContent>
            </Card>

            {/* Variants */}
            {(variants.length > 0 || specifications.colors.length > 0) && (
              <Card>
                <CardHeader>
                  <CardTitle>Product Variants ({variants.length})</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="text-sm text-muted-foreground">
                      Each color and size combination creates a unique product variant with its own SKU and stock level.
                    </div>
                    
                    <VariantsTable
                      variants={variants}
                      specifications={specifications}
                      updateVariant={updateVariant}
                      getVariantKey={(color, size) => getVariantKey(color, size, specifications)}
                    />
                  </div>
                </CardContent>
              </Card>
            )}
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Product Status */}
            <Card>
              <CardHeader>
                <CardTitle>Product Status</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="form-field">
                  <Label htmlFor="status">Status</Label>
                  <select
                    id="status"
                    value={formData.status}
                    onChange={(e) => handleInputChange('status', e.target.value)}
                    className="w-full px-3 py-2 border border-border rounded-md bg-background"
                  >
                    <option value="draft">Draft</option>
                    <option value="active">Active</option>
                    <option value="archived">Archived</option>
                  </select>
                </div>
              </CardContent>
            </Card>

            {/* Product Organization */}
            <Card>
              <CardHeader>
                <CardTitle>Product Organization</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="form-field">
                  <Label htmlFor="category">Category</Label>
                  <select
                    id="category"
                    value={formData.category}
                    onChange={(e) => handleInputChange('category', e.target.value)}
                    className="w-full px-3 py-2 border border-border rounded-md bg-background"
                    required
                  >
                    <option value="">Select a category</option>
                    {menswearCategories.map(category => (
                      <option key={category} value={category}>
                        {category}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="form-field">
                  <Label>Tags</Label>
                  <div className="space-y-2">
                    {formData.tags.length > 0 && (
                      <div className="flex flex-wrap gap-2">
                        {formData.tags.map(tag => (
                          <Badge key={tag} variant="secondary" className="text-xs">
                            {tag}
                            <button
                              type="button"
                              onClick={() => removeTag(tag)}
                              className="ml-1 text-muted-foreground hover:text-destructive"
                            >
                              <X className="h-3 w-3" />
                            </button>
                          </Badge>
                        ))}
                      </div>
                    )}
                    <div className="flex gap-2">
                      <Input
                        placeholder="Add tag"
                        value={newTag}
                        onChange={(e) => setNewTag(e.target.value)}
                        onKeyPress={(e) => {
                          if (e.key === 'Enter') {
                            e.preventDefault();
                            addTag();
                          }
                        }}
                        className="flex-1"
                      />
                      <Button type="button" onClick={addTag} size="sm">
                        <Plus className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Shipping */}
            <Card>
              <CardHeader>
                <CardTitle>Shipping</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="form-field">
                  <Label htmlFor="weight">Weight (kg)</Label>
                  <Input
                    id="weight"
                    type="number"
                    step="0.1"
                    value={formData.weight}
                    onChange={(e) => handleInputChange('weight', e.target.value)}
                    placeholder="0.0"
                  />
                </div>
                <div className="space-y-4">
                  <Label>Dimensions (cm)</Label>
                  <div className="grid grid-cols-3 gap-2">
                    <div className="form-field">
                      <Label htmlFor="length" className="text-xs">Length</Label>
                      <Input
                        id="length"
                        type="number"
                        value={formData.dimensions.length}
                        onChange={(e) => handleDimensionChange('length', e.target.value)}
                        placeholder="0"
                      />
                    </div>
                    <div className="form-field">
                      <Label htmlFor="width" className="text-xs">Width</Label>
                      <Input
                        id="width"
                        type="number"
                        value={formData.dimensions.width}
                        onChange={(e) => handleDimensionChange('width', e.target.value)}
                        placeholder="0"
                      />
                    </div>
                    <div className="form-field">
                      <Label htmlFor="height" className="text-xs">Height</Label>
                      <Input
                        id="height"
                        type="number"
                        value={formData.dimensions.height}
                        onChange={(e) => handleDimensionChange('height', e.target.value)}
                        placeholder="0"
                      />
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Actions */}
            <Card>
              <CardContent className="pt-6">
                <div className="space-y-2">
                  <Button type="submit" className="w-full">
                    {mode === 'add' ? 'Create Product' : 'Update Product'}
                  </Button>
                  <Button 
                    type="button" 
                    variant="outline" 
                    className="w-full"
                    onClick={() => onNavigate('products')}
                  >
                    Cancel
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </form>

      {/* Image Upload Modal */}
      <ImageUploadModal
        isOpen={isImageModalOpen}
        onClose={() => setIsImageModalOpen(false)}
        onImagesSelected={handleImagesSelected}
      />
    </div>
  );
}