import { useEffect } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Auth0Provider } from '@auth0/auth0-react';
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
import { ProtectedRoute } from './components/auth/ProtectedRoute';
import { authConfig } from './config/auth';
import { queryClient } from './api/queryClient';
import { ErrorBoundary } from './components/ErrorBoundary';
import { logger } from './utils/logger';

function App() {
  useEffect(() => {
    // Initialize logger with Sentry DSN
    logger.init(import.meta.env.VITE_SENTRY_DSN || '');
  }, []);

  return (
    <ErrorBoundary>
      <Auth0Provider {...authConfig}>
        <QueryClientProvider client={queryClient}>
          <BrowserRouter>
            <div className="min-h-screen bg-gray-50">
              <Navbar />
              <Routes>
                <Route path="/login" element={<LoginPage />} />
                <Route path="/" element={
                  <ProtectedRoute>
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
                      </Routes>
                    </Layout>
                  </ProtectedRoute>
                } />
                <Route path="*" element={<NotFound />} />
              </Routes>
            </div>
            <Toaster position="top-right" />
            <ReactQueryDevtools initialIsOpen={false} />
          </BrowserRouter>
        </QueryClientProvider>
      </Auth0Provider>
    </ErrorBoundary>
  );
}

export default App;
  }, []);
  }, []);

  return (
    <ErrorBoundary>
      <Auth0Provider {...authConfig}>
        <QueryClientProvider client={queryClient}>
          <div className="min-h-screen bg-gray-50">
            <Navbar />
            <Layout activeTab={activeTab} onTabChange={setActiveTab}>
              {renderActiveComponent()}
            </Layout>
          </div>
          <Toaster position="top-right" />
          <ReactQueryDevtools initialIsOpen={false} />
        </QueryClientProvider>
      </Auth0Provider>
    </ErrorBoundary>
  );
}

export default App;