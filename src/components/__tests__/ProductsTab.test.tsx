import { screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { render, mockHandlers } from '../../utils/test-utils';
import ProductsTab from '../ProductsTab';

const mockProducts = [
  {
    id: '1',
    name: 'Test Product',
    sku: 'TEST-001',
    category: 'Test Category',
    description: 'Test Description',
    unitPrice: 99.99,
    currentStock: 100,
    minimumStock: 10,
    maxStock: 1000,
    unit: 'pcs',
    supplier: 'Test Supplier',
    status: 'active' as const,
    lastRestocked: '2025-10-02',
  },
];

describe('ProductsTab', () => {
  beforeEach(() => {
    mockHandlers.products.getAll.mockResolvedValue({ data: mockProducts });
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it('renders products list correctly', async () => {
    render(<ProductsTab />);

    // Check loading state
    expect(screen.getByText(/loading/i)).toBeInTheDocument();

    // Wait for products to load
    await waitFor(() => {
      expect(screen.getByText('Test Product')).toBeInTheDocument();
    });

    // Check if product details are displayed
    expect(screen.getByText('TEST-001')).toBeInTheDocument();
    expect(screen.getByText('Test Category')).toBeInTheDocument();
    expect(screen.getByText('100')).toBeInTheDocument();
  });

  it('filters products by search term', async () => {
    render(<ProductsTab />);

    // Wait for products to load
    await waitFor(() => {
      expect(screen.getByText('Test Product')).toBeInTheDocument();
    });

    // Type in search
    const searchInput = screen.getByPlaceholderText(/search products/i);
    await userEvent.type(searchInput, 'nonexistent');

    // Check if product is filtered out
    expect(screen.queryByText('Test Product')).not.toBeInTheDocument();
  });

  it('filters products by category', async () => {
    render(<ProductsTab />);

    // Wait for products to load
    await waitFor(() => {
      expect(screen.getByText('Test Product')).toBeInTheDocument();
    });

    // Select category
    const categorySelect = screen.getByRole('combobox');
    await userEvent.selectOptions(categorySelect, 'Test Category');

    // Check if product is still visible
    expect(screen.getByText('Test Product')).toBeInTheDocument();
  });

  it('opens add product modal', async () => {
    render(<ProductsTab />);

    // Click add product button
    const addButton = screen.getByRole('button', { name: /add product/i });
    await userEvent.click(addButton);

    // Check if modal is open
    expect(screen.getByText(/add new product/i)).toBeInTheDocument();
  });
});