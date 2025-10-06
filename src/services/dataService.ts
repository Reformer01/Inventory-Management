import { getEmptyData } from '../data/emptyData';
import {
  Product,
  Supplier,
  PurchaseOrder,
  InventoryAlert,
  SalesOrder,
  Invoice,
  Shipment,
  VendorPayment,
  Bill,
  SerialNumber,
  Batch
} from '../types';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000/api';

class DataService {
  private userId: string | null = null;
  private isInitialized = false;

  // Initialize the service with the current user's ID
  initialize(userId: string) {
    this.userId = userId;
    this.isInitialized = true;
    return this.initializeUserData();
  }

  // Check if the service is properly initialized
  private ensureInitialized() {
    if (!this.isInitialized || !this.userId) {
      throw new Error('DataService not initialized. Call initialize() first.');
    }
  }

  // Initialize user data if it doesn't exist
  private async initializeUserData() {
    this.ensureInitialized();

    try {
      // Check if user data exists
      const response = await fetch(`${API_BASE_URL}/users/${this.userId}/exists`, {
        headers: {
          'Authorization': `Bearer ${await this.getAccessToken()}`
        }
      });

      if (response.status === 404 || !response.ok) {
        // User data doesn't exist, initialize with empty data
        await this.saveAllData(getEmptyData());
      }
    } catch (error) {
      console.error('Error initializing user data:', error);
      throw error;
    }
  }

  // Save all data to the backend
  async saveAllData(data: {
    products: Product[];
    suppliers: Supplier[];
    purchaseOrders: PurchaseOrder[];
    alerts: InventoryAlert[];
    salesOrders: SalesOrder[];
    invoices: Invoice[];
    shipments: Shipment[];
    vendorPayments: VendorPayment[];
    bills: Bill[];
    serialNumbers: SerialNumber[];
    batches: Batch[];
  }) {
    this.ensureInitialized();

    try {
      const response = await fetch(`${API_BASE_URL}/users/${this.userId}/data`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${await this.getAccessToken()}`
        },
        body: JSON.stringify(data)
      });

      if (!response.ok) {
        throw new Error('Failed to save data');
      }

      return await response.json();
    } catch (error) {
      console.error('Error saving data:', error);
      throw error;
    }
  }

  // Load all data from the backend
  async loadAllData() {
    this.ensureInitialized();

    try {
      const response = await fetch(`${API_BASE_URL}/users/${this.userId}/data`, {
        headers: {
          'Authorization': `Bearer ${await this.getAccessToken()}`
        }
      });

      if (!response.ok) {
        throw new Error('Failed to load data');
      }

      return await response.json();
    } catch (error) {
      console.error('Error loading data:', error);
      throw error;
    }
  }

  // Get the current user's access token
  private async getAccessToken(): Promise<string> {
    try {
      // Use the Auth0 hook to get the token
      const { useAuth0 } = await import('@auth0/auth0-react');
      const { getAccessTokenSilently } = useAuth0();
      return await getAccessTokenSilently();
    } catch (error) {
      console.error('Error getting access token:', error);
      throw new Error('Failed to get access token');
    }
  }

  // Individual data operations (CRUD for each data type)

  async getProducts(): Promise<Product[]> {
    const data = await this.loadAllData();
    return data.products || [];
  }

  async getSuppliers(): Promise<Supplier[]> {
    const data = await this.loadAllData();
    return data.suppliers || [];
  }

  async getPurchaseOrders(): Promise<PurchaseOrder[]> {
    const data = await this.loadAllData();
    return data.purchaseOrders || [];
  }

  async addProduct(product: Omit<Product, 'id'>): Promise<Product> {
    const data = await this.loadAllData();
    const newProduct = {
      ...product,
      id: this.generateId()
    };

    await this.saveAllData({
      ...data,
      products: [...data.products, newProduct]
    });

    return newProduct;
  }

  async updateProduct(id: string, updates: Partial<Product>): Promise<Product> {
    const data = await this.loadAllData();
    const updatedProducts = data.products.map((product: Product) =>
      product.id === id ? { ...product, ...updates } : product
    );

    await this.saveAllData({
      ...data,
      products: updatedProducts
    });

    return updatedProducts.find((product: Product) => product.id === id);
  }

  async deleteProduct(id: string): Promise<void> {
    const data = await this.loadAllData();
    const filteredProducts = data.products.filter((product: Product) => product.id !== id);

    await this.saveAllData({
      ...data,
      products: filteredProducts
    });
  }

  async addSupplier(supplier: Omit<Supplier, 'id'>): Promise<Supplier> {
    const data = await this.loadAllData();
    const newSupplier = {
      ...supplier,
      id: this.generateId()
    };

    await this.saveAllData({
      ...data,
      suppliers: [...data.suppliers, newSupplier]
    });

    return newSupplier;
  }

  async updateSupplier(id: string, updates: Partial<Supplier>): Promise<Supplier> {
    const data = await this.loadAllData();
    const updatedSuppliers = data.suppliers.map((supplier: Supplier) =>
      supplier.id === id ? { ...supplier, ...updates } : supplier
    );

    await this.saveAllData({
      ...data,
      suppliers: updatedSuppliers
    });

    return updatedSuppliers.find((supplier: Supplier) => supplier.id === id);
  }

  async deleteSupplier(id: string): Promise<void> {
    const data = await this.loadAllData();
    const filteredSuppliers = data.suppliers.filter((supplier: Supplier) => supplier.id !== id);

    await this.saveAllData({
      ...data,
      suppliers: filteredSuppliers
    });
  }

  async addPurchaseOrder(order: Omit<PurchaseOrder, 'id'>): Promise<PurchaseOrder> {
    const data = await this.loadAllData();
    const newOrder = {
      ...order,
      id: this.generateId()
    };

    await this.saveAllData({
      ...data,
      purchaseOrders: [...data.purchaseOrders, newOrder]
    });

    return newOrder;
  }

  async updatePurchaseOrder(id: string, updates: Partial<PurchaseOrder>): Promise<PurchaseOrder> {
    const data = await this.loadAllData();
    const updatedOrders = data.purchaseOrders.map((order: PurchaseOrder) =>
      order.id === id ? { ...order, ...updates } : order
    );

    await this.saveAllData({
      ...data,
      purchaseOrders: updatedOrders
    });

    return updatedOrders.find((order: PurchaseOrder) => order.id === id);
  }

  async deletePurchaseOrder(id: string): Promise<void> {
    const data = await this.loadAllData();
    const filteredOrders = data.purchaseOrders.filter((order: PurchaseOrder) => order.id !== id);

    await this.saveAllData({
      ...data,
      purchaseOrders: filteredOrders
    });
  }

  // Add more CRUD operations as needed for other data types...

  private generateId(): string {
    return Math.random().toString(36).substr(2, 9);
  }
}

export const dataService = new DataService();

// Initialize the service when the user logs in
export const initializeDataService = async (userId: string) => {
  return dataService.initialize(userId);
};
