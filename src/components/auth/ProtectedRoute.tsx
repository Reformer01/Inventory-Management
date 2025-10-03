import { Navigate, useLocation } from 'react-router-dom';
import { useAuth0 } from '@auth0/auth0-react';
import { withAuth } from './withAuth';
import { useRouteGuard } from '../../hooks/useRouteGuard';
import { Loader } from 'lucide-react';

interface ProtectedRouteProps {
  children: React.ReactNode;
  requiredRole?: string;
  requiredPermissions?: string[];
}

function BaseProtectedRoute({ children, requiredRole, requiredPermissions }: ProtectedRouteProps) {
  const { isLoading } = useAuth0();
  const location = useLocation();
  const routeGuard = useRouteGuard();

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <Loader className="h-8 w-8 animate-spin text-blue-600" />
      </div>
    );
  }

  const hasAccess = routeGuard.checkAccess(requiredRole);
  const hasPermissions = requiredPermissions ? routeGuard.checkPermissions(requiredPermissions) : true;

  if (!hasAccess || !hasPermissions) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  return <>{children}</>;
}

export const ProtectedRoute = withAuth(BaseProtectedRoute);