import { z } from 'zod';

export const productSchema = z.object({
  name: z.string()
    .min(2, 'Product name must be at least 2 characters')
    .max(100, 'Product name must be less than 100 characters'),
  sku: z.string()
    .min(3, 'SKU must be at least 3 characters')
    .max(50, 'SKU must be less than 50 characters')
    .regex(/^[A-Za-z0-9-]+$/, 'SKU must contain only letters, numbers, and hyphens'),
  category: z.string()
    .min(1, 'Category is required'),
  description: z.string()
    .min(10, 'Description must be at least 10 characters')
    .max(500, 'Description must be less than 500 characters'),
  unitPrice: z.number()
    .positive('Price must be greater than 0'),
  currentStock: z.number()
    .min(0, 'Stock cannot be negative'),
  minimumStock: z.number()
    .min(0, 'Minimum stock cannot be negative'),
  maxStock: z.number()
    .min(0, 'Maximum stock cannot be negative')
    .refine(val => val > 0, 'Maximum stock must be greater than 0'),
  unit: z.string()
    .min(1, 'Unit is required'),
  supplier: z.string()
    .min(1, 'Supplier is required'),
  lastRestocked: z.string().datetime(),
  status: z.enum(['active', 'inactive', 'discontinued']),
  serialTracked: z.boolean().optional(),
  batchTracked: z.boolean().optional(),
}).refine(
  data => data.minimumStock <= data.maxStock,
  { message: 'Minimum stock must be less than or equal to maximum stock', path: ['minimumStock'] }
).refine(
  data => data.currentStock <= data.maxStock,
  { message: 'Current stock cannot exceed maximum stock', path: ['currentStock'] }
);

export type ProductFormData = z.infer<typeof productSchema>;

export const supplierSchema = z.object({
  name: z.string()
    .min(2, 'Supplier name must be at least 2 characters')
    .max(100, 'Supplier name must be less than 100 characters'),
  contactPerson: z.string()
    .min(2, 'Contact person name must be at least 2 characters')
    .max(100, 'Contact person name must be less than 100 characters'),
  email: z.string()
    .email('Invalid email address'),
  phone: z.string()
    .regex(/^\+?[1-9]\d{1,14}$/, 'Invalid phone number format'),
  address: z.string()
    .min(5, 'Address must be at least 5 characters')
    .max(200, 'Address must be less than 200 characters'),
  status: z.enum(['active', 'inactive']),
});

export type SupplierFormData = z.infer<typeof supplierSchema>;