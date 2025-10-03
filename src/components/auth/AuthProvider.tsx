import { ReactNode } from 'react';
import { Auth0Provider, withAuthenticationRequired, useAuth0 } from '@auth0/auth0-react';
import { authConfig } from '../../config/auth';
import { Navigate } from 'react-router-dom';

interface AuthProviderProps {
  children: ReactNode;
}

export function AuthProvider({ children }: AuthProviderProps) {
  return (
    <Auth0Provider {...authConfig}>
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