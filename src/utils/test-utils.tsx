import { ReactElement } from 'react';
import { render as rtlRender } from '@testing-library/react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Provider } from 'react-redux';
import { Auth0Provider } from '@auth0/auth0-react';
import { store as appStore } from '../store';
import { authConfig } from '../config/auth';

// Create a custom render function that includes providers
function render(
  ui: ReactElement,
  {
    preloadedState = {},
    store = appStore,
    queryClient = new QueryClient({
      defaultOptions: {
        queries: {
          retry: false,
        },
      },
    }),
    ...renderOptions
  } = {}
) {
  function Wrapper({ children }: { children: React.ReactNode }) {
    return (
      <Auth0Provider {...authConfig}>
        <Provider store={store}>
          <QueryClientProvider client={queryClient}>
            {children}
          </QueryClientProvider>
        </Provider>
      </Auth0Provider>
    );
  }
  return rtlRender(ui, { wrapper: Wrapper, ...renderOptions });
}

// Create mock handlers for common API calls
export const mockHandlers = {
  products: {
    getAll: jest.fn(),
    getById: jest.fn(),
    create: jest.fn(),
    update: jest.fn(),
    delete: jest.fn(),
  },
  auth: {
    login: jest.fn(),
    logout: jest.fn(),
    getUser: jest.fn(),
  },
};

// Re-export everything
export * from '@testing-library/react';
export { render };