import { useEffect } from 'react';
import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { useAuth0 } from '@auth0/auth0-react';
import { QueryClientProvider } from '@tanstack/react-query';
import { ReactQueryDevtools } from '@tanstack/react-query-devtools';
import { Toaster } from 'react-hot-toast';
import Layout from './components/Layout';
import Dashboard from './components/Dashboard';
import ProductsTab from './components/ProductsTab';
import InventoryTab from './components/InventoryTab';
import SuppliersTab from './components/SuppliersTab';
import PurchaseOrdersTab from './components/PurchaseOrdersTab';
import SalesOrdersTab from './components/SalesOrdersTab';
import InvoicesTab from './components/InvoicesTab';
import ShippingTab from './components/ShippingTab';
import VendorPaymentsTab from './components/VendorPaymentsTab';
import TrackingTab from './components/TrackingTab';
import AlertsTab from './components/AlertsTab';
import { Navbar } from './components/auth/Navbar';
import { LoginPage } from './components/auth/LoginPage';
import { NotFound } from './components/NotFound';
import { ProtectedRoute } from './components/auth/AuthProvider';
import { queryClient } from './api/queryClient';
import { ErrorBoundary } from './components/ErrorBoundary';
import { logger } from './utils/logger';

function AppContent() {
  const { isAuthenticated, isLoading } = useAuth0();
  const location = useLocation();

  useEffect(() => {
    // Initialize logger with Sentry DSN
    logger.init(import.meta.env.VITE_SENTRY_DSN || '');
  }, []);

  // Show loading state while checking authentication
  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-gray-100 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading Quantify...</p>
        </div>
      </div>
    );
  }

  return (
    <ErrorBoundary>
      <QueryClientProvider client={queryClient}>
        <div className="min-h-screen bg-gray-50">
          {isAuthenticated ? (
            <Layout>
              <Routes>
                <Route index element={<Dashboard />} />
                <Route path="inventory" element={<InventoryTab />} />
                <Route path="products" element={<ProductsTab />} />
                <Route path="suppliers" element={<SuppliersTab />} />
                <Route path="orders" element={<PurchaseOrdersTab />} />
                <Route path="sales-orders" element={<SalesOrdersTab />} />
                <Route path="invoices" element={<InvoicesTab />} />
                <Route path="shipping" element={<ShippingTab />} />
                <Route path="payments" element={<VendorPaymentsTab />} />
                <Route path="tracking" element={<TrackingTab />} />
                <Route path="alerts" element={<AlertsTab />} />
                <Route path="*" element={<NotFound />} />
              </Routes>
            </Layout>
          ) : (
            <Routes>
              <Route path="/login" element={<LoginPage />} />
              <Route path="*" element={<Navigate to="/login" replace />} />
            </Routes>
          )}
        </div>
        <Toaster
          position="top-right"
          toastOptions={{
            duration: 4000,
            style: {
              background: '#363636',
              color: '#fff',
            },
          }}
        />
        <ReactQueryDevtools initialIsOpen={false} />
      </QueryClientProvider>
    </ErrorBoundary>
  );
}

function App() {
  return (
    <div className="App">
      <AppContent />
    </div>
  );
}

export default App;
