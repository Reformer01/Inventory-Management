import { ReactNode, useEffect } from 'react';
import { 
  Auth0Provider, 
  withAuthenticationRequired, 
  useAuth0,
  AppState,
  CacheLocation 
} from '@auth0/auth0-react';
import { authConfig } from '../../config/auth';
import { Navigate, useNavigate } from 'react-router-dom';
import { initializeDataService } from '../../services/dataService';

interface AuthProviderProps {
  children: ReactNode;
}

export function AuthProvider({ children }: AuthProviderProps) {
  const { isAuthenticated, user } = useAuth0();
  const navigate = useNavigate();

  useEffect(() => {
    const initializeUserData = async () => {
      if (isAuthenticated && user?.sub) {
        try {
          // Initialize data service for the current user
          await initializeDataService(user.sub);
          
          // Store user info in local storage (optional)
          localStorage.setItem('userId', user.sub);
          
          // Redirect to dashboard or intended URL
          const returnTo = localStorage.getItem('returnTo') || '/';
          localStorage.removeItem('returnTo');
          navigate(returnTo);
        } catch (error) {
          console.error('Error initializing user data:', error);
          // Handle error appropriately
        }
      }
    };

    initializeUserData();
  }, [isAuthenticated, user, navigate]);

  // Create a type-safe config object
  const config = {
    ...authConfig,
    cacheLocation: 'localstorage' as CacheLocation, // Ensure type safety for cacheLocation
    onRedirectCallback: (appState?: AppState) => {
      // Store the intended URL before redirecting to login
      if (appState?.returnTo) {
        localStorage.setItem('returnTo', appState.returnTo);
      }
    }
  };

  return (
    <Auth0Provider {...config}>
      {children}
    </Auth0Provider>
  );
}

// HOC to protect routes that require authentication
interface ProtectedRouteProps {
  component: React.ComponentType<any>;
  [key: string]: any;
}

export const ProtectedRoute = withAuthenticationRequired<ProtectedRouteProps>(
  ({ component: Component, ...props }) => {
    return <Component {...props} />;
  },
  {
    onRedirecting: () => (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    ),
  }
);

// HOC to protect routes based on user roles
interface RoleProtectedRouteProps {
  component: React.ComponentType<any>;
  allowedRoles: string[];
  [key: string]: any;
}

export const RoleProtectedRoute = ({
  component: Component,
  allowedRoles,
  ...props
}: RoleProtectedRouteProps) => {
  const WrappedComponent = withAuthenticationRequired(
    (componentProps) => {
      const { user } = useAuth0();
      const userRoles = user?.['https://your-namespace/roles'] || [];
      const hasRole = allowedRoles.some(role => userRoles.includes(role));

      if (!hasRole) {
        return <Navigate to="/unauthorized" replace />;
      }

      return <Component {...componentProps} />;
    },
    {
      onRedirecting: () => (
        <div className="flex items-center justify-center min-h-screen">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
        </div>
      ),
    }
  );

  return <WrappedComponent {...props} />;
};