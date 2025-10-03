export interface Product {
  id: string;
  name: string;
  sku: string;
  category: string;
  description: string;
  unitPrice: number;
  currentStock: number;
  minimumStock: number;
  maxStock: number;
  unit: string;
  supplier: string;
  lastRestocked: string;
  status: 'active' | 'inactive' | 'discontinued';
  serialTracked?: boolean;
  batchTracked?: boolean;
}

export interface Supplier {
  id: string;
  name: string;
  contactPerson: string;
  email: string;
  phone: string;
  address: string;
  rating: number;
  status: 'active' | 'inactive';
}

export interface PurchaseOrder {
  id: string;
  orderNumber: string;
  supplier: string;
  orderDate: string;
  expectedDelivery: string;
  status: 'draft' | 'pending' | 'approved' | 'shipped' | 'delivered' | 'cancelled';
  totalAmount: number;
  items: PurchaseOrderItem[];
}

export interface PurchaseOrderItem {
  productId: string;
  productName: string;
  quantity: number;
  unitPrice: number;
  totalPrice: number;
}

export interface InventoryAlert {
  id: string;
  productId: string;
  productName: string;
  currentStock: number;
  minimumStock: number;
  severity: 'low' | 'critical' | 'out-of-stock';
  message: string;
}

export interface SalesOrder {
  id: string;
  orderNumber: string;
  customerName: string;
  customerEmail: string;
  orderDate: string;
  expectedShipDate: string;
  status: 'draft' | 'confirmed' | 'processing' | 'shipped' | 'delivered' | 'cancelled';
  totalAmount: number;
  items: SalesOrderItem[];
}

export interface SalesOrderItem {
  productId: string;
  productName: string;
  quantity: number;
  unitPrice: number;
  totalPrice: number;
}

export interface Invoice {
  id: string;
  invoiceNumber: string;
  salesOrderId: string;
  customerName: string;
  customerEmail: string;
  issueDate: string;
  dueDate: string;
  status: 'draft' | 'sent' | 'viewed' | 'paid' | 'overdue' | 'cancelled';
  totalAmount: number;
  paidAmount: number;
  items: InvoiceItem[];
  emailSent?: boolean;
  lastViewed?: string;
}

export interface InvoiceItem {
  productId: string;
  productName: string;
  quantity: number;
  unitPrice: number;
  totalPrice: number;
}

export interface Shipment {
  id: string;
  salesOrderId: string;
  trackingNumber: string;
  carrier: 'fedex' | 'ups' | 'usps' | 'dhl';
  service: string;
  status: 'pending' | 'packed' | 'shipped' | 'in-transit' | 'delivered' | 'exception';
  shipDate: string;
  estimatedDelivery: string;
  actualDelivery?: string;
  cost: number;
  weight: number;
  dimensions: string;
  recipientName: string;
  recipientAddress: string;
}

export interface VendorPayment {
  id: string;
  paymentNumber: string;
  vendorName: string;
  paymentDate: string;
  amount: number;
  paymentMethod: 'check' | 'ach' | 'wire' | 'credit-card' | 'cash';
  reference: string;
  status: 'pending' | 'processed' | 'cleared' | 'failed';
  appliedBills: AppliedBill[];
}

export interface AppliedBill {
  billId: string;
  billNumber: string;
  appliedAmount: number;
}

export interface Bill {
  id: string;
  billNumber: string;
  vendorName: string;
  issueDate: string;
  dueDate: string;
  totalAmount: number;
  paidAmount: number;
  status: 'pending' | 'partial' | 'paid' | 'overdue';
  items: BillItem[];
}

export interface BillItem {
  description: string;
  quantity: number;
  unitPrice: number;
  totalPrice: number;
}

export interface SerialNumber {
  id: string;
  serialNumber: string;
  productId: string;
  productName: string;
  status: 'available' | 'sold' | 'returned' | 'defective';
  location: string;
  receivedDate: string;
  soldDate?: string;
  customerId?: string;
  customerName?: string;
}

export interface Batch {
  id: string;
  batchNumber: string;
  productId: string;
  productName: string;
  quantity: number;
  availableQuantity: number;
  expirationDate: string;
  location: string;
  receivedDate: string;
  status: 'active' | 'expired' | 'recalled';
}