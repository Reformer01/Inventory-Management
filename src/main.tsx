import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { Provider } from 'react-redux';
import { BrowserRouter } from 'react-router-dom';
import { store } from './store';
import { ErrorBoundary } from './components/ErrorBoundary';
import { AuthProvider } from './components/auth/AuthProvider';
import { logger } from './utils/logger';
import App from './App.tsx';
import './index.css';

// Initialize logger with Sentry DSN
logger.init(import.meta.env.VITE_SENTRY_DSN);

// Global error handler
window.addEventListener('error', (event) => {
  logger.error('Global error:', event.error);
});

window.addEventListener('unhandledrejection', (event) => {
  logger.error('Unhandled promise rejection:', event.reason);
});

const Root = () => (
  <Provider store={store}>
    <ErrorBoundary>
      <BrowserRouter>
        <AuthProvider>
          <App />
        </AuthProvider>
      </BrowserRouter>
    </ErrorBoundary>
  </Provider>
);

const rootElement = document.getElementById('root');
if (!rootElement) {
  throw new Error('Root element not found');
}

createRoot(rootElement).render(
  <StrictMode>
    <Root />
  </StrictMode>
);
