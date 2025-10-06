// Core data types for the inventory management system

export interface Product {
  id: string;
  name: string;
  sku: string;
  description?: string;
  category: string;
  unitPrice: number;
  currentStock: number;
  minimumStock: number;
  maximumStock?: number;
  supplierId?: string;
  location?: string;
  imageUrl?: string;
  barcode?: string;
  weight?: number;
  dimensions?: {
    length: number;
    width: number;
    height: number;
  };
  tags?: string[];
  createdAt: Date;
  updatedAt: Date;
}

export interface Supplier {
  id: string;
  name: string;
  contactName: string;
  email: string;
  phone: string;
  address: {
    street: string;
    city: string;
    state: string;
    zipCode: string;
    country: string;
  };
  website?: string;
  paymentTerms: string;
  leadTime: number; // in days
  rating?: number;
  notes?: string;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface PurchaseOrder {
  id: string;
  orderNumber: string;
  supplierId: string;
  items: PurchaseOrderItem[];
  status: 'draft' | 'pending' | 'approved' | 'ordered' | 'shipped' | 'delivered' | 'cancelled';
  orderDate: Date;
  expectedDeliveryDate?: Date;
  actualDeliveryDate?: Date;
  totalAmount: number;
  taxAmount?: number;
  shippingAmount?: number;
  discountAmount?: number;
  notes?: string;
  createdBy: string;
  approvedBy?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface PurchaseOrderItem {
  id: string;
  productId: string;
  productName: string;
  quantity: number;
  unitPrice: number;
  totalPrice: number;
  receivedQuantity?: number;
  notes?: string;
}

export interface InventoryAlert {
  id: string;
  type: 'low_stock' | 'out_of_stock' | 'expiring' | 'damaged' | 'recall';
  productId: string;
  productName: string;
  message: string;
  severity: 'low' | 'medium' | 'high' | 'critical';
  isRead: boolean;
  createdAt: Date;
  resolvedAt?: Date;
}

export interface SalesOrder {
  id: string;
  orderNumber: string;
  customerId: string;
  customerName: string;
  items: SalesOrderItem[];
  status: 'draft' | 'confirmed' | 'processing' | 'shipped' | 'delivered' | 'cancelled';
  orderDate: Date;
  expectedDeliveryDate?: Date;
  actualDeliveryDate?: Date;
  totalAmount: number;
  taxAmount?: number;
  shippingAmount?: number;
  discountAmount?: number;
  notes?: string;
  createdBy: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface SalesOrderItem {
  id: string;
  productId: string;
  productName: string;
  quantity: number;
  unitPrice: number;
  totalPrice: number;
  shippedQuantity?: number;
  notes?: string;
}

export interface Invoice {
  id: string;
  invoiceNumber: string;
  customerId: string;
  customerName: string;
  items: InvoiceItem[];
  status: 'draft' | 'sent' | 'paid' | 'overdue' | 'cancelled';
  issueDate: Date;
  dueDate: Date;
  paidDate?: Date;
  subtotal: number;
  taxAmount: number;
  totalAmount: number;
  notes?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface InvoiceItem {
  id: string;
  productId: string;
  productName: string;
  quantity: number;
  unitPrice: number;
  totalPrice: number;
  description?: string;
}

export interface Shipment {
  id: string;
  trackingNumber: string;
  orderId: string; // Could be sales order or purchase order
  orderType: 'sales' | 'purchase';
  carrier: string;
  shippingMethod: string;
  status: 'preparing' | 'picked_up' | 'in_transit' | 'out_for_delivery' | 'delivered' | 'failed' | 'returned';
  shippedDate?: Date;
  estimatedDeliveryDate?: Date;
  actualDeliveryDate?: Date;
  fromAddress: Address;
  toAddress: Address;
  items: ShipmentItem[];
  weight?: number;
  dimensions?: {
    length: number;
    width: number;
    height: number;
  };
  notes?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface ShipmentItem {
  id: string;
  productId: string;
  productName: string;
  quantity: number;
  notes?: string;
}

export interface VendorPayment {
  id: string;
  paymentNumber: string;
  supplierId: string;
  supplierName: string;
  invoiceId?: string;
  amount: number;
  paymentMethod: 'check' | 'wire_transfer' | 'credit_card' | 'cash' | 'other';
  status: 'pending' | 'processing' | 'completed' | 'failed' | 'cancelled';
  paymentDate?: Date;
  dueDate: Date;
  notes?: string;
  createdBy: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface Bill {
  id: string;
  billNumber: string;
  supplierId: string;
  supplierName: string;
  items: BillItem[];
  status: 'draft' | 'received' | 'approved' | 'paid' | 'overdue' | 'cancelled';
  billDate: Date;
  dueDate: Date;
  paidDate?: Date;
  subtotal: number;
  taxAmount: number;
  totalAmount: number;
  notes?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface BillItem {
  id: string;
  description: string;
  quantity: number;
  unitPrice: number;
  totalPrice: number;
  accountCode?: string;
}

export interface SerialNumber {
  id: string;
  productId: string;
  serialNumber: string;
  status: 'available' | 'assigned' | 'sold' | 'returned' | 'damaged' | 'lost';
  purchaseOrderId?: string;
  salesOrderId?: string;
  location?: string;
  notes?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface Batch {
  id: string;
  productId: string;
  batchNumber: string;
  quantity: number;
  remainingQuantity: number;
  expiryDate?: Date;
  manufacturingDate?: Date;
  supplierBatchNumber?: string;
  location?: string;
  notes?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface Address {
  street: string;
  city: string;
  state: string;
  zipCode: string;
  country: string;
}

export interface User {
  id: string;
  email: string;
  name: string;
  role: 'admin' | 'manager' | 'user';
  department?: string;
  isActive: boolean;
  lastLoginAt?: Date;
  createdAt: Date;
  updatedAt: Date;
}

export interface ActivityLog {
  id: string;
  userId: string;
  action: string;
  entityType: string;
  entityId: string;
  details?: Record<string, any>;
  ipAddress?: string;
  userAgent?: string;
  createdAt: Date;
}

export interface DashboardStats {
  totalProducts: number;
  totalValue: number;
  lowStockItems: number;
  pendingOrders: number;
  totalSuppliers: number;
  recentActivity: number;
}

// API Response types
export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  message?: string;
  error?: string;
}

export interface PaginatedResponse<T> {
  items: T[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

// Form types for creating/updating entities
export type CreateProduct = Omit<Product, 'id' | 'createdAt' | 'updatedAt'>;
export type UpdateProduct = Partial<CreateProduct>;

export type CreateSupplier = Omit<Supplier, 'id' | 'createdAt' | 'updatedAt'>;
export type UpdateSupplier = Partial<CreateSupplier>;

export type CreatePurchaseOrder = Omit<PurchaseOrder, 'id' | 'createdAt' | 'updatedAt'>;
export type UpdatePurchaseOrder = Partial<CreatePurchaseOrder>;
