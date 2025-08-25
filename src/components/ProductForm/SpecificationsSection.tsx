import React from 'react';
import { X, Plus } from 'lucide-react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { standardSizes, standardColors } from './constants';

interface Color {
  name: string;
  value: string;
  code: string;
  sizes: string[];
}

interface SpecificationsSectionProps {
  specifications: {
    material: string;
    colors: Color[];
    sizes: string[];
  };
  setSpecifications: React.Dispatch<React.SetStateAction<any>>;
  newColorName: string;
  setNewColorName: (value: string) => void;
  newColorValue: string;
  setNewColorValue: (value: string) => void;
}

export function SpecificationsSection({
  specifications,
  setSpecifications,
  newColorName,
  setNewColorName,
  newColorValue,
  setNewColorValue
}: SpecificationsSectionProps) {
  const addColor = () => {
    if (newColorName.trim() && !specifications.colors.find(c => c.name === newColorName.trim())) {
      setSpecifications((prev: any) => ({
        ...prev,
        colors: [...prev.colors, {
          name: newColorName.trim(),
          value: newColorValue,
          code: newColorName.toLowerCase().replace(/\s+/g, '-'),
          sizes: []
        }]
      }));
      setNewColorName('');
      setNewColorValue('#000000');
    }
  };

  const removeColor = (colorToRemove: string) => {
    setSpecifications((prev: any) => ({
      ...prev,
      colors: prev.colors.filter((color: Color) => color.name !== colorToRemove)
    }));
  };

  const toggleColorSize = (colorName: string, size: string) => {
    setSpecifications((prev: any) => ({
      ...prev,
      colors: prev.colors.map((color: Color) => 
        color.name === colorName
          ? {
              ...color,
              sizes: color.sizes.includes(size)
                ? color.sizes.filter(s => s !== size)
                : [...color.sizes, size]
            }
          : color
      )
    }));
  };

  return (
    <>
      {/* Material */}
      <div className="form-field">
        <Label htmlFor="material">Material</Label>
        <Input
          id="material"
          value={specifications.material}
          onChange={(e) => setSpecifications((prev: any) => ({ ...prev, material: e.target.value }))}
          placeholder="e.g., 100% Cotton, Cotton Blend, Wool"
        />
      </div>

      {/* Colors */}
      <div className="form-field">
        <Label>Colors</Label>
        <div className="space-y-4">
          {/* Selected Colors with Size Options */}
          {specifications.colors.length > 0 && (
            <div className="space-y-4">
              {specifications.colors.map(color => (
                <div key={color.name} className="border border-border rounded-lg p-4">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-2">
                      <div 
                        className="w-4 h-4 rounded-full border border-border"
                        style={{ backgroundColor: color.value }}
                      />
                      <span className="font-medium">{color.name}</span>
                    </div>
                    <button
                      type="button"
                      onClick={() => removeColor(color.name)}
                      className="text-muted-foreground hover:text-destructive"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>
                  
                  <div className="space-y-2">
                    <Label className="text-sm">Available Sizes</Label>
                    <div className="flex flex-wrap gap-2">
                      {standardSizes.map(size => (
                        <button
                          key={size}
                          type="button"
                          onClick={() => toggleColorSize(color.name, size)}
                          className={`px-3 py-1 border rounded-md text-sm transition-colors ${
                            color.sizes.includes(size)
                              ? 'bg-primary text-primary-foreground border-primary'
                              : 'bg-background hover:bg-accent border-border'
                          }`}
                        >
                          {size}
                        </button>
                      ))}
                    </div>
                    <p className="text-xs text-muted-foreground">
                      Selected: {color.sizes.length > 0 ? color.sizes.join(', ') : 'None'}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}
          
          {/* Add New Color */}
          <div className="flex flex-col sm:flex-row gap-2">
            <Input
              value={newColorName}
              onChange={(e) => setNewColorName(e.target.value)}
              placeholder="Color name"
              className="flex-1"
            />
            <div className="flex gap-2">
              <div 
                className="w-9 h-9 border border-border rounded cursor-pointer flex-shrink-0 relative overflow-hidden"
                style={{ backgroundColor: newColorValue }}
              >
                <input
                  type="color"
                  value={newColorValue}
                  onChange={(e) => setNewColorValue(e.target.value)}
                  className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                />
              </div>
              <Button 
                type="button" 
                onClick={addColor} 
                size="sm" 
                className="w-9 h-9 p-0 flex-shrink-0 bg-primary text-primary-foreground"
              >
                <Plus className="h-4 w-4" />
              </Button>
            </div>
          </div>
          
          {/* Quick Add Colors */}
          {specifications.colors.length > 0 && (
            <div>
              <p className="text-sm text-muted-foreground mb-2">Quick add:</p>
              <div className="flex flex-wrap gap-2">
                {standardColors.map(color => {
                  const isAlreadyAdded = specifications.colors.find(c => c.name === color.name);
                  return (
                    <button
                      key={color.name}
                      type="button"
                      onClick={() => {
                        if (!isAlreadyAdded) {
                          setSpecifications((prev: any) => {
                            const newSpecs = {
                              ...prev,
                              colors: [...prev.colors, { ...color, sizes: [] }]
                            };
                            return newSpecs;
                          });
                        }
                      }}
                      disabled={isAlreadyAdded}
                      className={`inline-flex items-center gap-2 px-3 py-1.5 border border-border rounded-full text-sm transition-colors ${
                        isAlreadyAdded 
                          ? 'bg-primary text-primary-foreground' 
                          : 'bg-muted hover:bg-accent text-muted-foreground'
                      }`}
                    >
                      <div 
                        className="w-3 h-3 rounded-full border border-border flex-shrink-0"
                        style={{ backgroundColor: color.value }}
                      />
                      {color.name}
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Global Sizes (Optional - for reference) */}
      <div className="text-sm text-muted-foreground bg-muted/50 rounded-lg p-3">
        <p className="mb-2">💡 <strong>Tip:</strong> Select sizes for each color individually above. Each color can have different available sizes.</p>
        <p>Available standard sizes: {standardSizes.join(', ')}</p>
      </div>
    </>
  );
}