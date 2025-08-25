import React, { useState, useRef } from 'react';
import { X, Upload } from 'lucide-react';
import { Button } from './ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from './ui/dialog';
import { Drawer, DrawerContent, DrawerDescription, DrawerHeader, DrawerTitle } from './ui/drawer';
import { useIsMobile } from './ui/use-mobile';

interface ImageUploadModalProps {
  isOpen: boolean;
  onClose: () => void;
  onImagesSelected: (images: string[]) => void;
}

export function ImageUploadModal({ isOpen, onClose, onImagesSelected }: ImageUploadModalProps) {
  const isMobile = useIsMobile();
  const [dragActive, setDragActive] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFiles(e.dataTransfer.files);
    }
  };

  const handleFiles = (files: FileList) => {
    const imageFiles = Array.from(files).filter(file => file.type.startsWith('image/'));
    
    if (imageFiles.length === 0) {
      alert('Please select valid image files.');
      return;
    }

    const imageUrls: string[] = [];
    let processedCount = 0;
    
    imageFiles.forEach((file) => {
      const reader = new FileReader();
      reader.onload = (e) => {
        if (e.target?.result) {
          imageUrls.push(e.target.result as string);
          processedCount++;
          
          // When all files are processed, update the parent component
          if (processedCount === imageFiles.length) {
            onImagesSelected(imageUrls);
            onClose();
          }
        }
      };
      reader.onerror = () => {
        console.error('Error reading file:', file.name);
        processedCount++;
        
        // Still check if all files are processed even if some fail
        if (processedCount === imageFiles.length) {
          if (imageUrls.length > 0) {
            onImagesSelected(imageUrls);
            onClose();
          } else {
            alert('Failed to process the selected images.');
          }
        }
      };
      reader.readAsDataURL(file);
    });
  };

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      handleFiles(e.target.files);
    }
  };

  const handleAddImages = () => {
    fileInputRef.current?.click();
  };

  const UploadContent = () => (
    <div className="py-4">
      <div
        className={`relative border-2 border-dashed rounded-lg p-12 text-center transition-all cursor-pointer ${
          dragActive 
            ? 'border-primary bg-primary/5 scale-[1.02]' 
            : 'border-border bg-muted/20 hover:bg-muted/30 hover:border-primary/50'
        }`}
        onDragEnter={handleDrag}
        onDragLeave={handleDrag}
        onDragOver={handleDrag}
        onDrop={handleDrop}
        onClick={handleAddImages}
      >
        <Upload className="h-10 w-10 text-muted-foreground mx-auto mb-4" />
        <p className="text-muted-foreground mb-6">
          Drag and drop your images here, or click to browse
        </p>
        <Button 
          type="button" 
          variant="outline" 
          onClick={(e) => {
            e.stopPropagation();
            handleAddImages();
          }}
          className="bg-background"
        >
          Choose Files
        </Button>
      </div>

      <input
        ref={fileInputRef}
        type="file"
        multiple
        accept="image/*"
        onChange={handleFileInput}
        className="hidden"
      />
    </div>
  );

  if (isMobile) {
    return (
      <Drawer open={isOpen} onOpenChange={onClose}>
        <DrawerContent className="max-h-[85vh]">
          <DrawerHeader>
            <DrawerTitle>Select an image</DrawerTitle>
            <DrawerDescription>
              Upload images for your product by dragging and dropping files or using the file browser.
            </DrawerDescription>
          </DrawerHeader>
          
          <div className="px-4 pb-4">
            <UploadContent />
          </div>
        </DrawerContent>
      </Drawer>
    );
  }

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Select an image</DialogTitle>
          <DialogDescription>
            Upload images for your product by dragging and dropping files or using the file browser.
          </DialogDescription>
        </DialogHeader>
        
        <UploadContent />
      </DialogContent>
    </Dialog>
  );
}