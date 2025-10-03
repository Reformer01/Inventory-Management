import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { toast } from 'react-hot-toast';
import { Product } from '../../types';
import { productSchema, type ProductFormData } from '../../utils/validationSchemas';
import { FormField, FormSelect, FormTextArea } from './FormFields';
import { useCreateProduct, useUpdateProduct } from '../../hooks/useProducts';
import { Button } from '../ui/button';

interface ProductFormProps {
  product?: Product;
  onClose: () => void;
}

export function ProductForm({ product, onClose }: ProductFormProps) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const createProduct = useCreateProduct();
  const updateProduct = useUpdateProduct();

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<ProductFormData>({
    resolver: zodResolver(productSchema),
    defaultValues: product || {
      status: 'active',
      serialTracked: false,
      batchTracked: false,
      lastRestocked: new Date().toISOString(),
    },
  });

  const onSubmit = async (data: ProductFormData) => {
    setIsSubmitting(true);
    try {
      if (product) {
        await updateProduct.mutateAsync({ id: product.id, product: data });
        toast.success('Product updated successfully');
      } else {
        await createProduct.mutateAsync(data);
        toast.success('Product created successfully');
      }
      reset();
      onClose();
    } catch (error) {
      toast.error(error instanceof Error ? error.message : 'Failed to save product');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <FormField
                label="Product Name"
                {...register('name')}
                error={errors.name}
              />
              
              <FormField
                label="SKU"
                {...register('sku')}
                error={errors.sku}
                tooltip="Stock Keeping Unit - Unique identifier for the product"
              />

              <FormField
                label="Category"
                {...register('category')}
                error={errors.category}
              />

              <FormField
                label="Unit Price"
                type="number"
                step="0.01"
                {...register('unitPrice', { valueAsNumber: true })}
                error={errors.unitPrice}
              />

              <FormField
                label="Current Stock"
                type="number"
                {...register('currentStock', { valueAsNumber: true })}
                error={errors.currentStock}
              />

              <FormField
                label="Minimum Stock"
                type="number"
                {...register('minimumStock', { valueAsNumber: true })}
                error={errors.minimumStock}
              />

              <FormField
                label="Maximum Stock"
                type="number"
                {...register('maxStock', { valueAsNumber: true })}
                error={errors.maxStock}
              />

              <FormField
                label="Unit"
                {...register('unit')}
                error={errors.unit}
                tooltip="e.g., pcs, kg, liters"
              />

              <FormSelect
                label="Status"
                {...register('status')}
                error={errors.status}
                options={[
                  { value: 'active', label: 'Active' },
                  { value: 'inactive', label: 'Inactive' },
                  { value: 'discontinued', label: 'Discontinued' },
                ]}
              />

              <div className="col-span-2">
                <FormTextArea
                  label="Description"
                  {...register('description')}
                  error={errors.description}
                  rows={3}
                  placeholder="Enter product description"
                />
              </div>

              <div className="col-span-2 flex gap-4">
                <label className="flex items-center space-x-2">
                  <input
                    type="checkbox"
                    {...register('serialTracked')}
                    className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                  />
                  <span className="text-sm text-gray-700">Serial Number Tracking</span>
                </label>

                <label className="flex items-center space-x-2">
                  <input
                    type="checkbox"
                    {...register('batchTracked')}
                    className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                  />
                  <span className="text-sm text-gray-700">Batch Number Tracking</span>
                </label>
              </div>
            </div>

            <div className="flex justify-end space-x-3 mt-6">
              <Button
                type="button"
                onClick={onClose}
                variant="outline"
              >
                Cancel
              </Button>
              <Button
                type="submit"
                disabled={isSubmitting}
              >
                {isSubmitting ? 'Saving...' : product ? 'Update Product' : 'Create Product'}
              </Button>
            </div>
    </form>
  );
}