import { ComponentType } from 'react';
import { useAuth0 } from '@auth0/auth0-react';
import { Navigate } from 'react-router-dom';

interface WithAuthProps {
  allowedRoles?: string[];
}

export const withAuth = <P extends object>(
  WrappedComponent: ComponentType<P>,
  { allowedRoles }: WithAuthProps = {}
) => {
  const WithAuthComponent = (props: P) => {
    const { isAuthenticated, isLoading, user } = useAuth0();

    if (isLoading) {
      return (
        <div className="flex items-center justify-center min-h-screen">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
        </div>
      );
    }

    if (!isAuthenticated) {
      return <Navigate to="/login" replace />;
    }

    if (allowedRoles && allowedRoles.length > 0) {
      const userRoles = user?.['https://your-namespace/roles'] || [];
      const hasRequiredRole = allowedRoles.some(role => userRoles.includes(role));

      if (!hasRequiredRole) {
        return <Navigate to="/unauthorized" replace />;
      }
    }

    return <WrappedComponent {...props} />;
  };

  return WithAuthComponent;
};