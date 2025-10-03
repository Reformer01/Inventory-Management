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

export const mockProducts: Product[] = [
  {
    id: '1',
    name: 'Office Paper A4',
    sku: 'OFC-PAP-001',
    category: 'Office Supplies',
    description: 'High-quality white A4 paper, 80gsm, 500 sheets per ream',
    unitPrice: 12.50,
    currentStock: 150,
    minimumStock: 50,
    maxStock: 500,
    unit: 'ream',
    supplier: 'OfficeMax Solutions',
    lastRestocked: '2024-01-15',
    status: 'active',
    batchTracked: true
  },
  {
    id: '2',
    name: 'Wireless Mouse',
    sku: 'TEC-MOU-002',
    category: 'Technology',
    description: 'Ergonomic wireless optical mouse with USB receiver',
    unitPrice: 25.99,
    currentStock: 8,
    minimumStock: 15,
    maxStock: 100,
    unit: 'piece',
    supplier: 'Tech Supplies Inc.',
    lastRestocked: '2024-01-10',
    status: 'active',
    serialTracked: true
  },
  {
    id: '3',
    name: 'Cleaning Supplies Kit',
    sku: 'CLN-KIT-003',
    category: 'Maintenance',
    description: 'Complete cleaning kit with detergents, wipes, and tools',
    unitPrice: 45.00,
    currentStock: 0,
    minimumStock: 10,
    maxStock: 50,
    unit: 'kit',
    supplier: 'CleanPro Distributors',
    lastRestocked: '2024-01-05',
    status: 'active'
  },
  {
    id: '4',
    name: 'Steel Bolts M8x50',
    sku: 'HWR-BOL-004',
    category: 'Hardware',
    description: 'Stainless steel hex bolts, M8 x 50mm',
    unitPrice: 0.85,
    currentStock: 245,
    minimumStock: 100,
    maxStock: 1000,
    unit: 'piece',
    supplier: 'Industrial Hardware Ltd.',
    lastRestocked: '2024-01-12',
    status: 'active'
  },
  {
    id: '5',
    name: 'Printer Toner Cartridge',
    sku: 'PRT-TON-005',
    category: 'Technology',
    description: 'Compatible black toner cartridge for HP LaserJet series',
    unitPrice: 89.99,
    currentStock: 3,
    minimumStock: 8,
    maxStock: 25,
    unit: 'piece',
    supplier: 'PrintTech Supplies',
    lastRestocked: '2024-01-08',
    status: 'active',
    serialTracked: true
  }
];

export const mockSuppliers: Supplier[] = [
  {
    id: '1',
    name: 'OfficeMax Solutions',
    contactPerson: 'Sarah Johnson',
    email: 'sarah.j@officemax.com',
    phone: '+1 (555) 123-4567',
    address: '123 Business Park, New York, NY 10001',
    rating: 4.8,
    status: 'active'
  },
  {
    id: '2',
    name: 'Tech Supplies Inc.',
    contactPerson: 'Michael Chen',
    email: 'm.chen@techsupplies.com',
    phone: '+1 (555) 234-5678',
    address: '456 Tech Avenue, San Francisco, CA 94105',
    rating: 4.6,
    status: 'active'
  },
  {
    id: '3',
    name: 'CleanPro Distributors',
    contactPerson: 'Lisa Rodriguez',
    email: 'lisa.r@cleanpro.com',
    phone: '+1 (555) 345-6789',
    address: '789 Industrial Blvd, Chicago, IL 60601',
    rating: 4.3,
    status: 'active'
  },
  {
    id: '4',
    name: 'Industrial Hardware Ltd.',
    contactPerson: 'David Wilson',
    email: 'david.w@indhard.com',
    phone: '+1 (555) 456-7890',
    address: '321 Manufacturing St, Detroit, MI 48201',
    rating: 4.9,
    status: 'active'
  },
  {
    id: '5',
    name: 'PrintTech Supplies',
    contactPerson: 'Emma Thompson',
    email: 'emma.t@printtech.com',
    phone: '+1 (555) 567-8901',
    address: '654 Commerce Dr, Austin, TX 73301',
    rating: 4.4,
    status: 'active'
  }
];

export const mockPurchaseOrders: PurchaseOrder[] = [
  {
    id: '1',
    orderNumber: 'PO-2024-001',
    supplier: 'OfficeMax Solutions',
    orderDate: '2024-01-20',
    expectedDelivery: '2024-01-25',
    status: 'approved',
    totalAmount: 625.00,
    items: [
      {
        productId: '1',
        productName: 'Office Paper A4',
        quantity: 50,
        unitPrice: 12.50,
        totalPrice: 625.00
      }
    ]
  },
  {
    id: '2',
    orderNumber: 'PO-2024-002',
    supplier: 'Tech Supplies Inc.',
    orderDate: '2024-01-22',
    expectedDelivery: '2024-01-28',
    status: 'pending',
    totalAmount: 519.75,
    items: [
      {
        productId: '2',
        productName: 'Wireless Mouse',
        quantity: 20,
        unitPrice: 25.99,
        totalPrice: 519.80
      }
    ]
  },
  {
    id: '3',
    orderNumber: 'PO-2024-003',
    supplier: 'CleanPro Distributors',
    orderDate: '2024-01-23',
    expectedDelivery: '2024-01-30',
    status: 'draft',
    totalAmount: 450.00,
    items: [
      {
        productId: '3',
        productName: 'Cleaning Supplies Kit',
        quantity: 10,
        unitPrice: 45.00,
        totalPrice: 450.00
      }
    ]
  }
];

export const mockAlerts: InventoryAlert[] = [
  {
    id: '1',
    productId: '3',
    productName: 'Cleaning Supplies Kit',
    currentStock: 0,
    minimumStock: 10,
    severity: 'out-of-stock',
    message: 'Product is out of stock and needs immediate restocking'
  },
  {
    id: '2',
    productId: '2',
    productName: 'Wireless Mouse',
    currentStock: 8,
    minimumStock: 15,
    severity: 'low',
    message: 'Stock level is below minimum threshold'
  },
  {
    id: '3',
    productId: '5',
    productName: 'Printer Toner Cartridge',
    currentStock: 3,
    minimumStock: 8,
    severity: 'critical',
    message: 'Stock critically low - urgent restocking required'
  }
];

export const mockSalesOrders: SalesOrder[] = [
  {
    id: '1',
    orderNumber: 'SO-2024-001',
    customerName: 'Acme Corporation',
    customerEmail: 'orders@acme.com',
    orderDate: '2024-01-25',
    expectedShipDate: '2024-01-27',
    status: 'confirmed',
    totalAmount: 1299.50,
    items: [
      {
        productId: '2',
        productName: 'Wireless Mouse',
        quantity: 25,
        unitPrice: 25.99,
        totalPrice: 649.75
      },
      {
        productId: '1',
        productName: 'Office Paper A4',
        quantity: 52,
        unitPrice: 12.50,
        totalPrice: 650.00
      }
    ]
  },
  {
    id: '2',
    orderNumber: 'SO-2024-002',
    customerName: 'TechStart Inc.',
    customerEmail: 'procurement@techstart.com',
    orderDate: '2024-01-26',
    expectedShipDate: '2024-01-28',
    status: 'processing',
    totalAmount: 359.96,
    items: [
      {
        productId: '5',
        productName: 'Printer Toner Cartridge',
        quantity: 4,
        unitPrice: 89.99,
        totalPrice: 359.96
      }
    ]
  }
];

export const mockInvoices: Invoice[] = [
  {
    id: '1',
    invoiceNumber: 'INV-2024-001',
    salesOrderId: '1',
    customerName: 'Acme Corporation',
    customerEmail: 'orders@acme.com',
    issueDate: '2024-01-25',
    dueDate: '2024-02-24',
    status: 'sent',
    totalAmount: 1299.50,
    paidAmount: 0,
    emailSent: true,
    lastViewed: '2024-01-26',
    items: [
      {
        productId: '2',
        productName: 'Wireless Mouse',
        quantity: 25,
        unitPrice: 25.99,
        totalPrice: 649.75
      },
      {
        productId: '1',
        productName: 'Office Paper A4',
        quantity: 52,
        unitPrice: 12.50,
        totalPrice: 650.00
      }
    ]
  },
  {
    id: '2',
    invoiceNumber: 'INV-2024-002',
    salesOrderId: '2',
    customerName: 'TechStart Inc.',
    customerEmail: 'procurement@techstart.com',
    issueDate: '2024-01-26',
    dueDate: '2024-02-25',
    status: 'paid',
    totalAmount: 359.96,
    paidAmount: 359.96,
    emailSent: true,
    items: [
      {
        productId: '5',
        productName: 'Printer Toner Cartridge',
        quantity: 4,
        unitPrice: 89.99,
        totalPrice: 359.96
      }
    ]
  }
];

export const mockShipments: Shipment[] = [
  {
    id: '1',
    salesOrderId: '1',
    trackingNumber: '1Z999AA1234567890',
    carrier: 'ups',
    service: 'UPS Ground',
    status: 'in-transit',
    shipDate: '2024-01-27',
    estimatedDelivery: '2024-01-30',
    cost: 15.50,
    weight: 12.5,
    dimensions: '18x12x8 in',
    recipientName: 'Acme Corporation',
    recipientAddress: '456 Business Ave, New York, NY 10001'
  },
  {
    id: '2',
    salesOrderId: '2',
    trackingNumber: '9400111899562123456789',
    carrier: 'usps',
    service: 'Priority Mail',
    status: 'delivered',
    shipDate: '2024-01-28',
    estimatedDelivery: '2024-01-30',
    actualDelivery: '2024-01-30',
    cost: 8.75,
    weight: 3.2,
    dimensions: '12x8x4 in',
    recipientName: 'TechStart Inc.',
    recipientAddress: '789 Tech Blvd, Austin, TX 73301'
  }
];

export const mockVendorPayments: VendorPayment[] = [
  {
    id: '1',
    paymentNumber: 'PAY-2024-001',
    vendorName: 'OfficeMax Solutions',
    paymentDate: '2024-01-20',
    amount: 625.00,
    paymentMethod: 'ach',
    reference: 'ACH-20240120-001',
    status: 'processed',
    appliedBills: [
      {
        billId: '1',
        billNumber: 'BILL-2024-001',
        appliedAmount: 625.00
      }
    ]
  },
  {
    id: '2',
    paymentNumber: 'PAY-2024-002',
    vendorName: 'Tech Supplies Inc.',
    paymentDate: '2024-01-22',
    amount: 300.00,
    paymentMethod: 'check',
    reference: 'CHK-1001',
    status: 'cleared',
    appliedBills: [
      {
        billId: '2',
        billNumber: 'BILL-2024-002',
        appliedAmount: 300.00
      }
    ]
  }
];

export const mockBills: Bill[] = [
  {
    id: '1',
    billNumber: 'BILL-2024-001',
    vendorName: 'OfficeMax Solutions',
    issueDate: '2024-01-15',
    dueDate: '2024-02-14',
    totalAmount: 625.00,
    paidAmount: 625.00,
    status: 'paid',
    items: [
      {
        description: 'Office Paper A4 - 50 reams',
        quantity: 50,
        unitPrice: 12.50,
        totalPrice: 625.00
      }
    ]
  },
  {
    id: '2',
    billNumber: 'BILL-2024-002',
    vendorName: 'Tech Supplies Inc.',
    issueDate: '2024-01-18',
    dueDate: '2024-02-17',
    totalAmount: 519.80,
    paidAmount: 300.00,
    status: 'partial',
    items: [
      {
        description: 'Wireless Mouse - 20 units',
        quantity: 20,
        unitPrice: 25.99,
        totalPrice: 519.80
      }
    ]
  }
];

export const mockSerialNumbers: SerialNumber[] = [
  {
    id: '1',
    serialNumber: 'WM-2024-001',
    productId: '2',
    productName: 'Wireless Mouse',
    status: 'sold',
    location: 'Warehouse A',
    receivedDate: '2024-01-10',
    soldDate: '2024-01-25',
    customerId: '1',
    customerName: 'Acme Corporation'
  },
  {
    id: '2',
    serialNumber: 'WM-2024-002',
    productId: '2',
    productName: 'Wireless Mouse',
    status: 'available',
    location: 'Warehouse A',
    receivedDate: '2024-01-10'
  },
  {
    id: '3',
    serialNumber: 'TC-2024-001',
    productId: '5',
    productName: 'Printer Toner Cartridge',
    status: 'sold',
    location: 'Warehouse B',
    receivedDate: '2024-01-08',
    soldDate: '2024-01-26',
    customerId: '2',
    customerName: 'TechStart Inc.'
  }
];

export const mockBatches: Batch[] = [
  {
    id: '1',
    batchNumber: 'PAP-2024-B001',
    productId: '1',
    productName: 'Office Paper A4',
    quantity: 100,
    availableQuantity: 50,
    expirationDate: '2026-01-15',
    location: 'Warehouse A',
    receivedDate: '2024-01-15',
    status: 'active'
  },
  {
    id: '2',
    batchNumber: 'PAP-2024-B002',
    productId: '1',
    productName: 'Office Paper A4',
    quantity: 50,
    availableQuantity: 50,
    expirationDate: '2025-03-01',
    location: 'Warehouse A',
    receivedDate: '2024-01-15',
    status: 'active'
  }
];