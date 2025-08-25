import React, { useState } from 'react';
import { Plus, MoreVertical, Edit, Trash2, Search, List, ExternalLink } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from './ui/dropdown-menu';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { AddCategoryModal } from './AddCategoryModal';
import { generateCategorySlug } from './utils/slugUtils';
import { useDataStore } from './utils/dataStore';
import gridIcon from 'figma:asset/a7db68d94af115c8216965d845ce7de82f36def1.png';

interface Category {
  id: string;
  name: string;
  description: string;
  productCount: number;
  image: string;
  status: 'active' | 'inactive';
  link: string;
}

interface CategoriesPageProps {
  onNavigate: (page: string, productId?: string, category?: string, orderId?: string, filter?: string) => void;
}

export function CategoriesPage({ onNavigate }: CategoriesPageProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [viewMode, setViewMode] = useState<'list' | 'grid'>('grid');
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<Category | null>(null);
  const [isDesktop, setIsDesktop] = useState(false);

  // Check if desktop on mount and resize
  React.useEffect(() => {
    const checkIsDesktop = () => {
      setIsDesktop(window.innerWidth >= 1024);
    };
    
    checkIsDesktop();
    window.addEventListener('resize', checkIsDesktop);
    
    return () => window.removeEventListener('resize', checkIsDesktop);
  }, []);

  // Get real product counts from data store
  const { products } = useDataStore();
  
  // Updated categories data to match the 5 categories with automatic link generation
  const [categories, setCategories] = useState<Category[]>([
    {
      id: '1',
      name: 'SHIRT',
      description: 'Formal and casual shirts for men including dress shirts, polo shirts, and casual wear',
      productCount: products.filter(p => p.category === 'SHIRT').length,
      image: 'https://images.unsplash.com/photo-1628263516427-a82107586790?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtZW4lMjBkcmVzcyUyMHNoaXJ0JTIwd2hpdGV8ZW58MXx8fHwxNzU2MDY5NjIyfDA&ixlib=rb-4.1.0&q=80&w=1080',
      status: 'active',
      link: 'shirt'
    },
    {
      id: '2',
      name: 'TROUSER',
      description: 'Formal trousers, chinos, dress pants and casual pants for professional and everyday wear',
      productCount: products.filter(p => p.category === 'TROUSER').length,
      image: 'https://images.unsplash.com/photo-1729980634132-9ea41ebd77aa?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtZW4lMjBmb3JtYWwlMjB0cm91c2Vyc3xlbnwxfHx8fDE3NTYwNjk2MjZ8MA&ixlib=rb-4.1.0&q=80&w=1080',
      status: 'active',
      link: 'trouser'
    },
    {
      id: '3',
      name: 'BLAZER',
      description: 'Formal blazers, suit jackets and sports coats for business and formal occasions',
      productCount: products.filter(p => p.category === 'BLAZER').length,
      image: 'https://images.unsplash.com/photo-1646888000770-5fa873c69e6e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtZW4lMjBzdWl0JTIwYmxhemVyfGVufDF8fHx8MTc1NjA2OTYzMHww&ixlib=rb-4.1.0&q=80&w=1080',
      status: 'active',
      link: 'blazer'
    },
    {
      id: '4',
      name: 'BOWTIE',
      description: 'Bow ties, neckties, and formal neckwear for special occasions and professional settings',
      productCount: products.filter(p => p.category === 'BOWTIE').length,
      image: 'https://images.unsplash.com/photo-1709003534592-05cfc38ea97a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtZW4lMjBib3clMjB0aWUlMjBmb3JtYWx8ZW58MXx8fHwxNzU2MDY5NjMzfDA&ixlib=rb-4.1.0&q=80&w=1080',
      status: 'active',
      link: 'bowtie'
    },
    {
      id: '5',
      name: 'ACCESSORIES',
      description: 'Watches, cufflinks, belts, wallets and other men\'s accessories to complete the look',
      productCount: products.filter(p => p.category === 'ACCESSORIES').length,
      image: 'https://images.unsplash.com/photo-1613733539611-ca96d94b46ba?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtZW4lMjBhY2Nlc3NvcmllcyUyMHdhdGNoJTIwY3VmZmxpbmtzfGVufDF8fHx8MTc1NjA2OTYzN3ww&ixlib=rb-4.1.0&q=80&w=1080',
      status: 'active',
      link: 'accessories'
    }
  ]);

  const filteredCategories = categories.filter(category =>
    category.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    category.description.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const totalProducts = categories.reduce((sum, category) => sum + category.productCount, 0);
  const activeCategories = categories.filter(c => c.status === 'active').length;

  const handleCategoryClick = (category: Category) => {
    onNavigate('products', undefined, category.name);
  };

  const handleEditCategory = (category: Category) => {
    setSelectedCategory(category);
    setIsAddModalOpen(true);
  };

  const handleDeleteCategory = (categoryId: string) => {
    setCategories(prev => prev.filter(c => c.id !== categoryId));
  };

  const handleAddCategory = (categoryData: Partial<Category>) => {
    if (selectedCategory) {
      // Edit existing category
      setCategories(prev => prev.map(c => 
        c.id === selectedCategory.id 
          ? { 
              ...c, 
              ...categoryData,
              link: categoryData.link || generateCategorySlug(categoryData.name || c.name)
            } as Category
          : c
      ));
    } else {
      // Add new category
      const newCategory: Category = {
        id: Date.now().toString(),
        name: categoryData.name || '',
        description: categoryData.description || '',
        productCount: categoryData.productCount || 0,
        image: categoryData.image || '',
        status: 'active',
        link: categoryData.link || generateCategorySlug(categoryData.name || '')
      };
      setCategories(prev => [...prev, newCategory]);
    }
    setIsAddModalOpen(false);
    setSelectedCategory(null);
  };

  const handleViewCategoryLink = (category: Category, event: React.MouseEvent) => {
    event.stopPropagation();
    const fullUrl = `https://mikeandwide.com/ols/categories/${category.link}`;
    window.open(fullUrl, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="relative">
      {/* Scrollable Header and Stats Section */}
      <div className="p-4 lg:p-6">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-4 gap-4 sm:gap-0">
          <div>
            <h1 className="text-2xl font-semibold">Categories</h1>
            <p className="text-muted-foreground mt-1">
              Manage your product categories and organize your inventory
            </p>
          </div>
          <Button onClick={() => setIsAddModalOpen(true)} className="w-full sm:w-auto hidden sm:flex">
            <Plus className="h-4 w-4 mr-2" />
            Add Category
          </Button>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Total Categories</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-semibold">{categories.length}</div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Active Categories</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-semibold">{activeCategories}</div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Total Products</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-semibold">{totalProducts}</div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Search and View Toggle Section - Always Sticky on Mobile */}
      <div className="sticky top-0 z-40 bg-background border-b border-border shadow-sm sm:relative sm:shadow-none sm:border-none">
        <div className="p-4 lg:p-6">
          {/* Search Bar and View Toggle Row */}
          <div className="flex items-center gap-4">
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search categories..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 bg-input-background border-border"
              />
            </div>
            
            {/* View Mode Toggle - Always visible */}
            <div className="flex items-center border border-border rounded-md overflow-hidden bg-background flex-shrink-0">
              <Button
                variant={viewMode === 'list' ? 'default' : 'ghost'}
                size="sm"
                onClick={() => setViewMode('list')}
                className={`rounded-none border-none h-9 px-3 ${
                  viewMode === 'list' 
                    ? 'bg-primary text-primary-foreground shadow-sm' 
                    : 'hover:bg-accent hover:text-accent-foreground'
                }`}
              >
                <List className="h-4 w-4" />
              </Button>
              <Button
                variant={viewMode === 'grid' ? 'default' : 'ghost'}
                size="sm"
                onClick={() => setViewMode('grid')}
                className={`rounded-none border-none h-9 px-3 ${
                  viewMode === 'grid' 
                    ? 'bg-primary text-primary-foreground shadow-sm' 
                    : 'hover:bg-accent hover:text-accent-foreground'
                }`}
              >
                <img 
                  src={gridIcon} 
                  alt="Grid view" 
                  className={`h-4 w-4 ${viewMode === 'grid' ? 'opacity-100' : 'opacity-70'}`} 
                />
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Categories Content */}
      <div className="p-4 lg:p-6 pb-20 sm:pb-6">
        {filteredCategories.length === 0 ? (
          <div className="text-center py-12">
            <div className="text-6xl mb-4">📂</div>
            <h3 className="text-lg font-medium mb-2">No categories found</h3>
            <p className="text-muted-foreground mb-4">
              {searchTerm ? 'Try adjusting your search terms.' : 'Create your first category to get started.'}
            </p>
            <Button onClick={() => setIsAddModalOpen(true)}>
              <Plus className="h-4 w-4 mr-2" />
              Add Category
            </Button>
          </div>
        ) : (
          <>
            {viewMode === 'grid' ? (
              /* Grid View */
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 lg:gap-6">
                {filteredCategories.map((category) => (
                  <Card 
                    key={category.id}
                    className="cursor-pointer hover:shadow-md transition-all duration-200 hover:scale-[1.02] group"
                    onClick={() => handleCategoryClick(category)}
                  >
                    <CardHeader className="p-0">
                      <div className="relative">
                        <ImageWithFallback
                          src={category.image}
                          alt={category.name}
                          className="w-full h-40 sm:h-48 object-cover rounded-t-lg"
                        />
                        <div className="absolute top-2 right-2">
                          <Badge 
                            variant={category.status === 'active' ? 'default' : 'secondary'}
                            className="bg-white/90 text-gray-900 hover:bg-white/90"
                          >
                            {category.status}
                          </Badge>
                        </div>
                        <div className="absolute top-2 left-2">
                          <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                              <Button 
                                variant="secondary" 
                                size="sm"
                                className="h-8 w-8 p-0 bg-white/90 hover:bg-white"
                                onClick={(e) => e.stopPropagation()}
                              >
                                <MoreVertical className="h-4 w-4" />
                              </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end">
                              <DropdownMenuItem 
                                onClick={(e) => {
                                  e.stopPropagation();
                                  handleViewCategoryLink(category, e);
                                }}
                              >
                                <ExternalLink className="h-4 w-4 mr-2" />
                                View Link
                              </DropdownMenuItem>
                              <DropdownMenuItem 
                                onClick={(e) => {
                                  e.stopPropagation();
                                  handleEditCategory(category);
                                }}
                              >
                                <Edit className="h-4 w-4 mr-2" />
                                Edit
                              </DropdownMenuItem>
                              <DropdownMenuItem 
                                className="text-destructive"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  handleDeleteCategory(category.id);
                                }}
                              >
                                <Trash2 className="h-4 w-4 mr-2" />
                                Delete
                              </DropdownMenuItem>
                            </DropdownMenuContent>
                          </DropdownMenu>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent className="p-3 lg:p-4">
                      <div className="space-y-2">
                        <div className="flex items-center justify-between">
                          <h3 className="font-semibold text-sm lg:text-base truncate">{category.name}</h3>
                          <Badge variant="outline" className="text-xs">
                            {category.productCount} items
                          </Badge>
                        </div>
                        <p className="text-xs lg:text-sm text-muted-foreground line-clamp-2">
                          {category.description}
                        </p>
                        <div className="pt-1">
                          <code className="text-xs bg-muted px-2 py-1 rounded text-muted-foreground">
                            /{category.link}
                          </code>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            ) : (
              /* List View */
              <div className="space-y-4">
                {filteredCategories.map((category) => (
                  <Card 
                    key={category.id}
                    className="cursor-pointer hover:shadow-md transition-all duration-200"
                    onClick={() => handleCategoryClick(category)}
                  >
                    <CardContent className="p-4">
                      <div className="flex items-center gap-4">
                        <ImageWithFallback
                          src={category.image}
                          alt={category.name}
                          className="w-16 h-16 lg:w-20 lg:h-20 rounded-lg object-cover flex-shrink-0"
                        />
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between mb-2">
                            <h3 className="font-semibold text-sm lg:text-base truncate">{category.name}</h3>
                            <div className="flex items-center gap-2">
                              <Badge variant="outline" className="text-xs">
                                {category.productCount} items
                              </Badge>
                              <Badge 
                                variant={category.status === 'active' ? 'default' : 'secondary'}
                                className="text-xs"
                              >
                                {category.status}
                              </Badge>
                            </div>
                          </div>
                          <p className="text-sm text-muted-foreground line-clamp-2 mb-2">
                            {category.description}
                          </p>
                          <div className="flex items-center gap-2">
                            <span className="text-xs text-muted-foreground">Link:</span>
                            <code className="text-xs bg-muted px-2 py-1 rounded text-muted-foreground">
                              /{category.link}
                            </code>
                            <Button
                              variant="ghost"
                              size="sm"
                              className="h-6 w-6 p-0"
                              onClick={(e) => handleViewCategoryLink(category, e)}
                            >
                              <ExternalLink className="h-3 w-3" />
                            </Button>
                          </div>
                        </div>
                        <div className="flex-shrink-0">
                          <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                              <Button 
                                variant="ghost" 
                                size="sm"
                                className="h-8 w-8 p-0"
                                onClick={(e) => e.stopPropagation()}
                              >
                                <MoreVertical className="h-4 w-4" />
                              </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end">
                              <DropdownMenuItem 
                                onClick={(e) => {
                                  e.stopPropagation();
                                  handleViewCategoryLink(category, e);
                                }}
                              >
                                <ExternalLink className="h-4 w-4 mr-2" />
                                View Link
                              </DropdownMenuItem>
                              <DropdownMenuItem 
                                onClick={(e) => {
                                  e.stopPropagation();
                                  handleEditCategory(category);
                                }}
                              >
                                <Edit className="h-4 w-4 mr-2" />
                                Edit
                              </DropdownMenuItem>
                              <DropdownMenuItem 
                                className="text-destructive"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  handleDeleteCategory(category.id);
                                }}
                              >
                                <Trash2 className="h-4 w-4 mr-2" />
                                Delete
                              </DropdownMenuItem>
                            </DropdownMenuContent>
                          </DropdownMenu>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </>
        )}
      </div>

      {/* Mobile Add Category Floating Button */}
      <div className="sm:hidden fixed bottom-6 left-4 right-4 z-40">
        <Button 
          onClick={() => setIsAddModalOpen(true)}
          className="w-full h-14 bg-primary text-primary-foreground rounded-xl shadow-lg hover:bg-primary/90 active:scale-95 transition-all duration-200"
          size="lg"
        >
          <Plus className="h-5 w-5 mr-3" />
          <span className="text-base font-medium">Add Category</span>
        </Button>
      </div>

      {/* Add/Edit Category Modal */}
      <AddCategoryModal
        isOpen={isAddModalOpen}
        onClose={() => {
          setIsAddModalOpen(false);
          setSelectedCategory(null);
        }}
        onAdd={handleAddCategory}
        category={selectedCategory}
      />
    </div>
  );
}