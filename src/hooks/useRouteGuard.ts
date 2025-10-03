import { useAuth0 } from '@auth0/auth0-react';
import { logger } from '../utils/logger';

export interface RouteGuardService {
  checkAccess: (requiredRole?: string) => boolean;
  checkPermissions: (requiredPermissions: string[]) => boolean;
}

export function useRouteGuard(): RouteGuardService {
  const { isAuthenticated, user } = useAuth0();

  const checkAccess = (requiredRole?: string): boolean => {
    if (!isAuthenticated) {
      logger.warn('User is not authenticated');
      return false;
    }

    if (!requiredRole) {
      return true;
    }

    if (!user?.['http://localhost:3000/roles']) {
      logger.warn('User has no roles');
      return false;
    }

    const userRoles = user['http://localhost:3000/roles'] as string[];
    return userRoles.includes(requiredRole);
  };

  const checkPermissions = (requiredPermissions: string[]): boolean => {
    if (!isAuthenticated) {
      logger.warn('User is not authenticated');
      return false;
    }

    if (!user?.['http://localhost:3000/permissions']) {
      logger.warn('User has no permissions');
      return false;
    }

    const userPermissions = user['http://localhost:3000/permissions'] as string[];
    return requiredPermissions.every(permission => userPermissions.includes(permission));
  };

  return {
    checkAccess,
    checkPermissions
  };
}