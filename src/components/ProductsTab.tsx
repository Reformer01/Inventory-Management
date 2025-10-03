import { useState } from 'react';
import { Search, Plus, Edit3, Trash2, Package, Filter } from 'lucide-react';
import { ErrorState } from './ui/loading-error-states';
import { useProducts, useDeleteProduct } from '../hooks/useProducts';
import { ProductForm } from './forms/ProductForm';
import { logger, type LogMetadata } from '../utils/logger';
import { isAPIError } from '../utils/errors';
import * as Dialog from '@radix-ui/react-dialog';
import { cn } from '../lib/utils';
import { useDebounce } from '../hooks/useDebounce';
import { motion, AnimatePresence } from 'framer-motion';
import { FilterDialog } from './ui/filter-dialog';
import { CommandPalette } from './ui/command-palette';
import { Button } from './ui/button';
import { DataTable } from './ui/data-table';
import { type ColumnDef } from '@tanstack/react-table';
import { type Product } from '../types';
import { ProductTableSkeleton } from './ui/skeleton';

export default function ProductsTab() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [showAddModal, setShowAddModal] = useState(false);
  const [showFilters, setShowFilters] = useState(false);
  const [showSearch, setShowSearch] = useState(false);
  const debouncedSearch = useDebounce(searchTerm, 300);

  const { 
    data: products = [], 
    isLoading, 
    isError,
    error: queryError,
    refetch 
  } = useProducts();

  const deleteProduct = useDeleteProduct();

  const handleDeleteProduct = async (product: Product) => {
    try {
      await deleteProduct.mutateAsync(product.id);
    } catch (error) {
      const metadata: LogMetadata = { productId: product.id };
      logger.error('Failed to delete product:', metadata);
      // TODO: Show error toast with message
      if (isAPIError(error)) {
        // Use error.message in the toast
      }
    }
  };

  const handleViewProduct = (selectedProduct: Product) => {
    // TODO: Implement view product functionality
    console.log('Viewing product:', selectedProduct.id);
  };

  const getStockStatus = (product: Product) => {
    if (product.currentStock === 0) return { status: 'Out of Stock', color: 'bg-red-100 text-red-800' };
    if (product.currentStock <= product.minimumStock) return { status: 'Low Stock', color: 'bg-amber-100 text-amber-800' };
    return { status: 'In Stock', color: 'bg-green-100 text-green-800' };
  };

  const columns: ColumnDef<Product, any>[] = [
    {
      accessorKey: 'name',
      header: 'Name',
      sortingFn: 'alphanumeric'
    },
    {
      accessorKey: 'sku',
      header: 'SKU',
      sortingFn: 'alphanumeric'
    },
    {
      accessorKey: 'category',
      header: 'Category',
      sortingFn: 'alphanumeric'
    },
    {
      accessorKey: 'currentStock',
      header: 'Stock',
      sortingFn: 'basic',
      cell: ({ row }) => {
        const status = getStockStatus(row.original)
        return (
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-center space-x-2"
          >
            <span className={cn(
              "inline-flex items-center rounded-full px-2 py-1 text-xs font-medium",
              status.color
            )}>
              {status.status}
            </span>
            <span>{row.original.currentStock}</span>
          </motion.div>
        )
      }
    },
    {
      id: 'actions',
      cell: ({ row }) => {
        return (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex space-x-2"
          >
            <Button
              variant="ghost"
              size="icon"
              onClick={(e: React.MouseEvent) => {
                e.stopPropagation()
                handleViewProduct(row.original)
              }}
            >
              <Edit3 className="h-4 w-4" />
              <span className="sr-only">Edit</span>
            </Button>
            <Button
              variant="ghost"
              size="icon"
              onClick={(e: React.MouseEvent) => {
                e.stopPropagation()
                handleDeleteProduct(row.original)
              }}
            >
              <Trash2 className="h-4 w-4" />
              <span className="sr-only">Delete</span>
            </Button>
          </motion.div>
        )
      }
    }
  ];

  const categories = ['all', ...new Set(products.map(p => p.category))];
  
  const filteredProducts = products.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(debouncedSearch.toLowerCase()) ||
                         product.sku.toLowerCase().includes(debouncedSearch.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const searchResults = filteredProducts.map(product => ({
    id: product.id,
    name: product.name,
    description: `SKU: ${product.sku} | Category: ${product.category}`
  }));

  return (
    <div className="p-6">
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 mb-6"
      >
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Products</h2>
          <p className="text-gray-600">Manage your product catalog</p>
        </div>

        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            onClick={() => setShowSearch(true)}
          >
            <Search className="h-4 w-4 mr-2" />
            Search
          </Button>
          <Button
            variant="outline"
            onClick={() => setShowFilters(true)}
          >
            <Filter className="h-4 w-4 mr-2" />
            Filters
          </Button>
          <Button
            onClick={() => setShowAddModal(true)}
            size="lg"
          >
            <Plus className="h-5 w-5 mr-2" />
            Add Product
          </Button>
        </div>
      </motion.div>

      <AnimatePresence mode="wait">
        {showSearch && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="mb-4"
          >
            <CommandPalette
              open={showSearch}
              onOpenChange={setShowSearch}
              onSearch={setSearchTerm}
              onSelect={(product) => {
                setSearchTerm(product.name);
                setShowSearch(false);
              }}
              searchResults={searchResults}
            />
          </motion.div>
        )}
      </AnimatePresence>

      <FilterDialog
        open={showFilters}
        onOpenChange={setShowFilters}
        title="Filter Products"
      >
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700">Category</label>
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="mt-1 block w-full rounded-lg border border-gray-300 px-3 py-2 focus:border-blue-500 focus:ring-2 focus:ring-blue-500"
            >
              {categories.map(category => (
                <option key={category} value={category}>
                  {category === 'all' ? 'All Categories' : category}
                </option>
              ))}
            </select>
          </div>
          
          <div>
            <Button onClick={() => setShowFilters(false)} className="w-full">
              Apply Filters
            </Button>
          </div>
        </div>
      </FilterDialog>

      {/* Products Grid */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="bg-white rounded-lg border shadow-sm"
      >
        {isLoading ? (
          <ProductTableSkeleton />
        ) : isError ? (
          <ErrorState 
            message={queryError instanceof Error ? queryError.message : "Failed to load products"} 
            retry={refetch}
          />
        ) : (
          <>
            <DataTable
              columns={columns}
              data={filteredProducts}
              toolbarFilters={
                <div className="flex items-center gap-2">
                  <select
                    value={selectedCategory}
                    onChange={(e) => setSelectedCategory(e.target.value)}
                    className="h-8 rounded-md border border-input bg-transparent px-3 text-sm"
                  >
                    {categories.map(category => (
                      <option key={category} value={category}>
                        {category === 'all' ? 'All Categories' : category}
                      </option>
                    ))}
                  </select>
                </div>
              }
            />
            <AnimatePresence>
              {filteredProducts.length === 0 && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  className="text-center py-12"
                >
                  <Package className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                  <h3 className="text-lg font-medium text-gray-900 mb-2">No products found</h3>
                  <p className="text-gray-600">Try adjusting your search or filter criteria</p>
                </motion.div>
              )}
            </AnimatePresence>
          </>
        )}
      </motion.div>

      <Dialog.Root open={showAddModal} onOpenChange={setShowAddModal}>
        <Dialog.Portal>
          <Dialog.Overlay
            className={cn(
              'fixed inset-0 z-50 bg-black/50 backdrop-blur-sm',
              'data-[state=open]:animate-in data-[state=closed]:animate-out',
              'data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0'
            )}
          />
          <Dialog.Content
            className={cn(
              'fixed left-[50%] top-[50%] z-50 w-full max-w-lg -translate-x-[50%] -translate-y-[50%]',
              'bg-white p-6 shadow-lg rounded-lg',
              'data-[state=open]:animate-in data-[state=closed]:animate-out',
              'data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0',
              'data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95',
              'data-[state=closed]:slide-out-to-left-1/2 data-[state=closed]:slide-out-to-top-[48%]',
              'data-[state=open]:slide-in-from-left-1/2 data-[state=open]:slide-in-from-top-[48%]'
            )}
          >
            <div className="space-y-4">
              <Dialog.Title className="text-lg font-semibold">
                Add Product
              </Dialog.Title>
              <ProductForm onClose={() => setShowAddModal(false)} />
            </div>
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </div>
  );
}
