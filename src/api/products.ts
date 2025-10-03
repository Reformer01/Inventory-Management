import { apiClient } from './client';
import { Product } from '../types';

export const productsApi = {
  getAll: async () => {
    const response = await apiClient.get<Product[]>('/products');
    return response.data;
  },

  getById: async (id: string) => {
    const response = await apiClient.get<Product>(`/products/${id}`);
    return response.data;
  },

  create: async (product: Omit<Product, 'id'>) => {
    const response = await apiClient.post<Product>('/products', product);
    return response.data;
  },

  update: async (id: string, product: Partial<Product>) => {
    const response = await apiClient.put<Product>(`/products/${id}`, product);
    return response.data;
  },

  delete: async (id: string) => {
    await apiClient.delete(`/products/${id}`);
  },

  updateStock: async (id: string, quantity: number) => {
    const response = await apiClient.patch<Product>(`/products/${id}/stock`, { quantity });
    return response.data;
  },
};