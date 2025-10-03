import { screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { render, mockHandlers } from '../../utils/test-utils';
import { ProductForm } from '../forms/ProductForm';

describe('ProductForm', () => {
  const mockOnClose = jest.fn();

  beforeEach(() => {
    mockHandlers.products.create.mockResolvedValue({
      data: {
        id: '1',
        name: 'New Product',
        sku: 'NEW-001',
        category: 'New Category',
        description: 'New Description',
        unitPrice: 99.99,
        currentStock: 100,
        minimumStock: 10,
        maxStock: 1000,
        unit: 'pcs',
        supplier: 'New Supplier',
        status: 'active',
      },
    });
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it('renders form fields correctly', () => {
    render(<ProductForm onClose={mockOnClose} />);

    // Check if all form fields are present
    expect(screen.getByLabelText(/product name/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/sku/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/category/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/unit price/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/current stock/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/description/i)).toBeInTheDocument();
  });

  it('validates required fields', async () => {
    render(<ProductForm onClose={mockOnClose} />);

    // Submit form without filling required fields
    const submitButton = screen.getByRole('button', { name: /create product/i });
    await userEvent.click(submitButton);

    // Check for validation messages
    await waitFor(() => {
      expect(screen.getByText(/product name must be at least/i)).toBeInTheDocument();
      expect(screen.getByText(/sku must be at least/i)).toBeInTheDocument();
    });
  });

  it('submits form successfully', async () => {
    render(<ProductForm onClose={mockOnClose} />);

    // Fill out form
    await userEvent.type(screen.getByLabelText(/product name/i), 'Test Product');
    await userEvent.type(screen.getByLabelText(/sku/i), 'TEST-001');
    await userEvent.type(screen.getByLabelText(/category/i), 'Test Category');
    await userEvent.type(screen.getByLabelText(/unit price/i), '99.99');
    await userEvent.type(screen.getByLabelText(/current stock/i), '100');
    await userEvent.type(screen.getByLabelText(/description/i), 'Test Description');

    // Submit form
    const submitButton = screen.getByRole('button', { name: /create product/i });
    await userEvent.click(submitButton);

    // Check if form submission was successful
    await waitFor(() => {
      expect(mockHandlers.products.create).toHaveBeenCalled();
      expect(mockOnClose).toHaveBeenCalled();
    });
  });

  it('handles form submission errors', async () => {
    // Mock API error
    mockHandlers.products.create.mockRejectedValue(new Error('API Error'));

    render(<ProductForm onClose={mockOnClose} />);

    // Fill out form
    await userEvent.type(screen.getByLabelText(/product name/i), 'Test Product');
    await userEvent.type(screen.getByLabelText(/sku/i), 'TEST-001');
    await userEvent.type(screen.getByLabelText(/category/i), 'Test Category');
    await userEvent.type(screen.getByLabelText(/unit price/i), '99.99');
    await userEvent.type(screen.getByLabelText(/current stock/i), '100');
    await userEvent.type(screen.getByLabelText(/description/i), 'Test Description');

    // Submit form
    const submitButton = screen.getByRole('button', { name: /create product/i });
    await userEvent.click(submitButton);

    // Check if error is displayed
    await waitFor(() => {
      expect(screen.getByText(/failed to save product/i)).toBeInTheDocument();
    });
  });
});