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

export const emptyProducts: Product[] = [];
export const emptySuppliers: Supplier[] = [];
export const emptyPurchaseOrders: PurchaseOrder[] = [];
export const emptyAlerts: InventoryAlert[] = [];
export const emptySalesOrders: SalesOrder[] = [];
export const emptyInvoices: Invoice[] = [];
export const emptyShipments: Shipment[] = [];
export const emptyVendorPayments: VendorPayment[] = [];
export const emptyBills: Bill[] = [];
export const emptySerialNumbers: SerialNumber[] = [];
export const emptyBatches: Batch[] = [];

// Helper function to get all empty data
export const getEmptyData = () => ({
  products: [...emptyProducts],
  suppliers: [...emptySuppliers],
  purchaseOrders: [...emptyPurchaseOrders],
  alerts: [...emptyAlerts],
  salesOrders: [...emptySalesOrders],
  invoices: [...emptyInvoices],
  shipments: [...emptyShipments],
  vendorPayments: [...emptyVendorPayments],
  bills: [...emptyBills],
  serialNumbers: [...emptySerialNumbers],
  batches: [...emptyBatches],
});
