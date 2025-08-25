import React, { useState, useRef, useEffect } from 'react';
import { X, Upload, HelpCircle, Trash2, Edit2, Check, RefreshCw } from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from './ui/dialog';
import { Drawer, DrawerContent, DrawerDescription, DrawerHeader, DrawerTitle } from './ui/drawer';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { useIsMobile } from './ui/use-mobile';
import { generateCategorySlug, sanitizeSlug, isValidSlug, getCategoryUrlPreview } from './utils/slugUtils';

interface Category {
  id: string;
  name: string;
  description: string;
  productCount: number;
  image: string;
  status: 'active' | 'inactive';
  link?: string;
}

interface AddCategoryModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAdd: (categoryData: any) => void;
  category?: Category | null;
}

export function AddCategoryModal({ isOpen, onClose, onAdd, category }: AddCategoryModalProps) {
  const isMobile = useIsMobile();
  const [formData, setFormData] = useState({
    name: category?.name || '',
    description: category?.description || '',
    link: category?.link || '',
    coverImage: null as File | null
  });

  const [imagePreview, setImagePreview] = useState<string | null>(category?.image || null);
  const [isEditingSlug, setIsEditingSlug] = useState(false);
  const [manualSlug, setManualSlug] = useState('');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const maxNameLength = 50;
  const baseUrl = 'https://mikeandwide.com/ols/categories/';

  // Auto-generate slug when category name changes (only if not manually editing)
  useEffect(() => {
    if (!isEditingSlug && formData.name) {
      const generatedSlug = generateCategorySlug(formData.name);
      setFormData(prev => ({
        ...prev,
        link: generatedSlug
      }));
    }
  }, [formData.name, isEditingSlug]);

  // Initialize form data when category prop changes
  useEffect(() => {
    if (category) {
      setFormData({
        name: category.name,
        description: category.description,
        link: category.link || generateCategorySlug(category.name),
        coverImage: null
      });
      setImagePreview(category.image);
      setManualSlug(category.link || generateCategorySlug(category.name));
    } else {
      // Reset form for new category
      setFormData({
        name: '',
        description: '',
        link: '',
        coverImage: null
      });
      setImagePreview(null);
      setManualSlug('');
      setIsEditingSlug(false);
    }
  }, [category]);

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleSlugEdit = () => {
    setIsEditingSlug(true);
    setManualSlug(formData.link);
  };

  const handleSlugSave = () => {
    const sanitizedSlug = sanitizeSlug(manualSlug);
    setFormData(prev => ({
      ...prev,
      link: sanitizedSlug
    }));
    setManualSlug(sanitizedSlug);
    setIsEditingSlug(false);
  };

  const handleSlugCancel = () => {
    setManualSlug(formData.link);
    setIsEditingSlug(false);
  };

  const handleSlugRegenerate = () => {
    const newSlug = generateCategorySlug(formData.name);
    setFormData(prev => ({
      ...prev,
      link: newSlug
    }));
    setManualSlug(newSlug);
    setIsEditingSlug(false);
  };

  const handleManualSlugChange = (value: string) => {
    setManualSlug(value);
  };

  const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      setFormData(prev => ({
        ...prev,
        coverImage: file
      }));

      // Create preview URL
      const reader = new FileReader();
      reader.onload = (e) => {
        setImagePreview(e.target?.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleRemoveImage = () => {
    setFormData(prev => ({
      ...prev,
      coverImage: null
    }));
    setImagePreview(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const triggerFileInput = () => {
    fileInputRef.current?.click();
  };

  const handleSubmit = () => {
    if (!formData.name.trim()) return;
    
    // Ensure we have a valid slug
    const finalSlug = formData.link || generateCategorySlug(formData.name);
    
    onAdd({
      name: formData.name,
      description: formData.description,
      link: finalSlug,
      image: imagePreview || '',
      coverImage: formData.coverImage
    });
    
    handleCancel();
  };

  const handleCancel = () => {
    // Reset form
    setFormData({
      name: '',
      description: '',
      link: '',
      coverImage: null
    });
    setImagePreview(null);
    setManualSlug('');
    setIsEditingSlug(false);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
    onClose();
  };

  const getSlugValidation = () => {
    if (!formData.link) return { isValid: false, message: 'Slug is required' };
    if (!isValidSlug(formData.link)) return { isValid: false, message: 'Invalid slug format' };
    return { isValid: true, message: 'Valid slug' };
  };

  const slugValidation = getSlugValidation();

  const FormContent = () => (
    <div className="space-y-6">
      {/* Category Name */}
      <div className="form-field">
        <Label htmlFor="categoryName" className="text-sm font-medium">
          Category name <span className="text-red-500">*</span>
        </Label>
        <Input
          id="categoryName"
          value={formData.name}
          onChange={(e) => handleInputChange('name', e.target.value)}
          maxLength={maxNameLength}
          className="w-full"
          placeholder="e.g., Shirts, Trousers, Accessories"
        />
        <div className="text-right text-sm text-muted-foreground">
          {maxNameLength - formData.name.length} characters remaining
        </div>
      </div>

      {/* Description */}
      <div className="form-field">
        <Label htmlFor="description" className="text-sm font-medium">
          Description
        </Label>
        <Textarea
          id="description"
          value={formData.description}
          onChange={(e) => handleInputChange('description', e.target.value)}
          rows={4}
          className="w-full resize-none"
          placeholder="Describe what products belong in this category..."
        />
      </div>

      {/* Category Link */}
      <div className="form-field">
        <div className="flex items-center justify-between mb-2">
          <Label htmlFor="categoryLink" className="text-sm font-medium">
            Category link <span className="text-red-500">*</span>
          </Label>
          <div className="flex items-center gap-2">
            {!isEditingSlug && formData.name && (
              <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={handleSlugRegenerate}
                className="h-6 px-2 text-xs"
              >
                <RefreshCw className="h-3 w-3 mr-1" />
                Regenerate
              </Button>
            )}
            {!isEditingSlug ? (
              <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={handleSlugEdit}
                className="h-6 px-2 text-xs"
              >
                <Edit2 className="h-3 w-3 mr-1" />
                Edit
              </Button>
            ) : (
              <div className="flex gap-1">
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  onClick={handleSlugSave}
                  className="h-6 px-2 text-xs text-green-600"
                >
                  <Check className="h-3 w-3" />
                </Button>
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  onClick={handleSlugCancel}
                  className="h-6 px-2 text-xs text-red-600"
                >
                  <X className="h-3 w-3" />
                </Button>
              </div>
            )}
          </div>
        </div>
        
        <div className="flex items-stretch border border-border rounded-md overflow-hidden">
          <div className="px-3 py-2 bg-muted text-muted-foreground text-sm border-r border-border flex items-center">
            {baseUrl}
          </div>
          {isEditingSlug ? (
            <Input
              value={manualSlug}
              onChange={(e) => handleManualSlugChange(e.target.value)}
              className="border-0 focus-visible:ring-0 focus-visible:ring-offset-0 rounded-none"
              placeholder="category-slug"
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  e.preventDefault();
                  handleSlugSave();
                } else if (e.key === 'Escape') {
                  handleSlugCancel();
                }
              }}
              autoFocus
            />
          ) : (
            <div className="flex-1 px-3 py-2 bg-background text-sm text-foreground">
              {formData.link || (formData.name ? generateCategorySlug(formData.name) : 'category-name')}
            </div>
          )}
        </div>
        
        {/* Slug validation and preview */}
        <div className="space-y-1">
          {formData.link && (
            <div className={`text-sm ${slugValidation.isValid ? 'text-green-600' : 'text-red-600'}`}>
              {slugValidation.message}
            </div>
          )}
          {formData.name && (
            <div className="text-xs text-muted-foreground">
              Full URL: <code className="bg-muted px-1 py-0.5 rounded">{baseUrl}{formData.link || generateCategorySlug(formData.name)}</code>
            </div>
          )}
          {!formData.name && (
            <div className="text-xs text-muted-foreground">
              💡 The category link will be automatically generated from the category name
            </div>
          )}
        </div>
      </div>

      {/* Cover Image */}
      <div className="form-field">
        <div className="flex items-center gap-2">
          <Label className="text-sm font-medium">Cover image</Label>
          <HelpCircle className="h-4 w-4 text-muted-foreground" />
        </div>
        
        {/* Hidden file input */}
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          onChange={handleImageUpload}
          className="hidden"
        />
        
        {imagePreview ? (
          /* Image Preview */
          <div className="relative border-2 border-dashed border-border rounded-lg overflow-hidden bg-muted/20">
            <img
              src={imagePreview}
              alt="Cover preview"
              className="w-full h-48 object-cover"
            />
            <div className="absolute inset-0 bg-black/50 opacity-0 hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
              <Button
                type="button"
                variant="secondary"
                size="sm"
                onClick={triggerFileInput}
              >
                <Upload className="h-4 w-4 mr-1" />
                Change
              </Button>
              <Button
                type="button"
                variant="destructive"
                size="sm"
                onClick={handleRemoveImage}
              >
                <Trash2 className="h-4 w-4 mr-1" />
                Remove
              </Button>
            </div>
          </div>
        ) : (
          /* Upload Area */
          <div 
            className="border-2 border-dashed border-border rounded-lg p-16 text-center bg-muted/20 cursor-pointer hover:bg-muted/30 transition-colors"
            onClick={triggerFileInput}
          >
            <div className="space-y-4">
              <div className="mx-auto w-12 h-12 bg-muted rounded-lg flex items-center justify-center">
                <Upload className="h-6 w-6 text-muted-foreground" />
              </div>
              <Button 
                type="button" 
                variant="outline" 
                className="mx-auto pointer-events-none"
              >
                Add Image
              </Button>
            </div>
          </div>
        )}
        
        <p className="text-sm text-muted-foreground">
          Recommended min width: 1080px. Supports JPG, PNG, WebP formats.
        </p>
      </div>

      {/* Action Buttons */}
      <div className="flex gap-3 pt-4">
        <Button 
          onClick={handleSubmit}
          disabled={!formData.name.trim() || !slugValidation.isValid}
          className="bg-black hover:bg-black/90 text-white px-8"
        >
          {category ? 'Update' : 'Save'}
        </Button>
        <Button 
          variant="outline" 
          onClick={handleCancel}
          className="px-8"
        >
          Cancel
        </Button>
      </div>
    </div>
  );

  if (isMobile) {
    return (
      <Drawer open={isOpen} onOpenChange={onClose}>
        <DrawerContent className="max-h-[85vh]">
          <DrawerHeader>
            <DrawerTitle>{category ? 'Edit Category' : 'Add Category'}</DrawerTitle>
            <DrawerDescription>
              {category ? 'Update the category details' : 'Create a new category for your products'}
            </DrawerDescription>
          </DrawerHeader>
          
          <div className="px-4 pb-4 overflow-y-auto">
            <FormContent />
          </div>
        </DrawerContent>
      </Drawer>
    );
  }

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>{category ? 'Edit Category' : 'Add Category'}</DialogTitle>
          <DialogDescription>
            {category ? 'Update the category details' : 'Create a new category for your products'}
          </DialogDescription>
        </DialogHeader>

        <FormContent />
      </DialogContent>
    </Dialog>
  );
}