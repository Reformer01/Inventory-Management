import { FC, useState } from 'react';
import { useAuth0 } from '@auth0/auth0-react';
import {
  // Phosphor icons for consistency and variety
  Buildings,
  Cube,
  ShoppingCart,
  ChartLineUp,
  Warning,
  FileText,
  Truck,
  CreditCard,
  Activity,
  ChartBar,
  House,
  Warehouse,
  ClipboardText,
  Receipt,
  Car,
  Money,
  Graph,
  Package,
  // Additional icons for enhanced UI
  SignIn,
  SignOut,
  List,
  Gear,
  Bell,
  User,
  X
} from '@phosphor-icons/react';

interface NavbarProps {
  currentPage?: string;
}

export const Navbar: FC<NavbarProps> = ({ currentPage = 'dashboard' }) => {
  const { isAuthenticated, loginWithRedirect, logout, user, isLoading } = useAuth0();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isProfileMenuOpen, setIsProfileMenuOpen] = useState(false);

  const navigationItems = [
    { id: 'dashboard', label: 'Dashboard', icon: ChartBar, href: '/', color: 'text-blue-600' },
    { id: 'products', label: 'Products', icon: Cube, href: '/products', color: 'text-green-600' },
    { id: 'inventory', label: 'Inventory', icon: Warehouse, href: '/inventory', color: 'text-purple-600' },
    { id: 'orders', label: 'Orders', icon: ShoppingCart, href: '/orders', color: 'text-orange-600' },
    { id: 'sales-orders', label: 'Sales', icon: ChartLineUp, href: '/sales-orders', color: 'text-emerald-600' },
    { id: 'suppliers', label: 'Suppliers', icon: Truck, href: '/suppliers', color: 'text-cyan-600' },
    { id: 'invoices', label: 'Invoices', icon: Receipt, href: '/invoices', color: 'text-pink-600' },
    { id: 'shipping', label: 'Shipping', icon: Car, href: '/shipping', color: 'text-indigo-600' },
    { id: 'payments', label: 'Payments', icon: Money, href: '/payments', color: 'text-yellow-600' },
    { id: 'tracking', label: 'Tracking', icon: Activity, href: '/tracking', color: 'text-red-600' },
    { id: 'alerts', label: 'Alerts', icon: Warning, href: '/alerts', color: 'text-red-500' },
  ];

  const handleLogin = async () => {
    try {
      await loginWithRedirect({
        appState: { returnTo: window.location.pathname },
      });
    } catch (error) {
      console.error('Login failed:', error);
    }
  };

  const handleLogout = () => {
    logout({
      logoutParams: {
        returnTo: window.location.origin
      }
    });
  };

  if (isLoading) {
    return (
      <header className="bg-gradient-to-r from-blue-600 to-indigo-700 shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <div className="h-8 w-8 bg-white/20 rounded-lg animate-pulse flex items-center justify-center">
                <Buildings className="h-5 w-5 text-white" />
              </div>
              <span className="ml-3 text-white font-bold text-xl">Quantify</span>
            </div>
            <div className="h-8 w-8 bg-white/20 rounded-full animate-pulse"></div>
          </div>
        </div>
      </header>
    );
  }

  return (
    <>
      <header className="bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-700 shadow-lg sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo and Brand */}
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <div className="h-10 w-10 bg-white rounded-xl flex items-center justify-center shadow-lg hover:shadow-xl transition-shadow">
                  <Buildings className="h-6 w-6 text-blue-600" weight="bold" />
                </div>
              </div>
              <div className="ml-3">
                <h1 className="text-white font-bold text-xl tracking-tight">Quantify</h1>
                <p className="text-blue-100 text-xs hidden sm:block font-medium">Smart Inventory Management</p>
              </div>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center space-x-1">
              {navigationItems.slice(0, 6).map((item) => {
                const Icon = item.icon;
                const isActive = currentPage === item.id;

                return (
                  <a
                    key={item.id}
                    href={item.href}
                    className={`px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 flex items-center space-x-2 group ${
                      isActive
                        ? 'bg-white/20 text-white shadow-lg backdrop-blur-sm'
                        : 'text-blue-100 hover:text-white hover:bg-white/10'
                    }`}
                  >
                    <Icon
                      className={`h-4 w-4 transition-colors ${isActive ? 'text-white' : 'text-blue-200 group-hover:text-white'}`}
                      weight={isActive ? "bold" : "regular"}
                    />
                    <span className="font-medium">{item.label}</span>
                  </a>
                );
              })}
            </nav>

            {/* Right Side - Actions & User Menu */}
            <div className="flex items-center space-x-3">
              {/* Quick Actions */}
              <div className="hidden md:flex items-center space-x-2">
                <button className="text-blue-100 hover:text-white p-2 rounded-lg hover:bg-white/10 transition-all duration-200 group">
                  <Bell className="h-5 w-5" />
                  <span className="sr-only">Notifications</span>
                </button>

                <button className="text-blue-100 hover:text-white p-2 rounded-lg hover:bg-white/10 transition-all duration-200 group">
                  <Gear className="h-5 w-5" />
                  <span className="sr-only">Settings</span>
                </button>
              </div>

              {/* User Menu */}
              {isAuthenticated ? (
                <div className="relative">
                  <button
                    onClick={() => setIsProfileMenuOpen(!isProfileMenuOpen)}
                    className="flex items-center space-x-3 text-white hover:bg-white/10 rounded-xl p-2 transition-all duration-200 group"
                  >
                    <div className="h-9 w-9 bg-white/20 rounded-xl flex items-center justify-center ring-2 ring-white/20 group-hover:ring-white/40 transition-all">
                      {user?.picture ? (
                        <img
                          src={user.picture}
                          alt={user.name || 'User'}
                          className="h-9 w-9 rounded-xl object-cover"
                        />
                      ) : (
                        <User className="h-5 w-5 text-white" weight="bold" />
                      )}
                    </div>
                    <div className="hidden md:block text-left">
                      <p className="text-sm font-medium text-white">{user?.name || 'User'}</p>
                      <p className="text-xs text-blue-200">{user?.email}</p>
                    </div>
                  </button>

                  {/* Enhanced Profile Dropdown */}
                  {isProfileMenuOpen && (
                    <div className="absolute right-0 mt-3 w-64 bg-white rounded-xl shadow-xl py-2 z-50 border border-gray-100">
                      <div className="px-4 py-3 border-b border-gray-100">
                        <p className="text-sm font-semibold text-gray-900">{user?.name}</p>
                        <p className="text-xs text-gray-500 mt-1">{user?.email}</p>
                      </div>

                      <div className="py-2">
                        <button className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 flex items-center space-x-3 transition-colors">
                          <Gear className="h-4 w-4 text-gray-400" />
                          <span>Settings</span>
                        </button>
                        <button className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 flex items-center space-x-3 transition-colors">
                          <Bell className="h-4 w-4 text-gray-400" />
                          <span>Notifications</span>
                        </button>
                        <button className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 flex items-center space-x-3 transition-colors">
                          <ClipboardText className="h-4 w-4 text-gray-400" />
                          <span>Documentation</span>
                        </button>
                      </div>

                      <hr className="my-2" />

                      <button
                        onClick={handleLogout}
                        className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50 flex items-center space-x-3 transition-colors"
                      >
                        <SignOut className="h-4 w-4" />
                        <span className="font-medium">Sign out</span>
                      </button>
                    </div>
                  )}
                </div>
              ) : (
                <button
                  onClick={handleLogin}
                  className="bg-white text-blue-600 px-4 py-2 rounded-xl text-sm font-semibold hover:bg-blue-50 transition-all duration-200 flex items-center space-x-2 shadow-lg hover:shadow-xl"
                >
                  <SignIn className="h-4 w-4" />
                  <span>Sign in</span>
                </button>
              )}

              {/* Mobile menu button */}
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="lg:hidden text-white p-2 rounded-lg hover:bg-white/10 transition-colors"
              >
                {isMobileMenuOpen ? <X className="h-5 w-5" weight="bold" /> : <List className="h-5 w-5" weight="bold" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation Menu */}
        {isMobileMenuOpen && (
          <div className="lg:hidden bg-white border-t border-gray-100">
            <div className="px-3 pt-3 pb-4 space-y-2">
              {navigationItems.map((item) => {
                const Icon = item.icon;
                const isActive = currentPage === item.id;

                return (
                  <a
                    key={item.id}
                    href={item.href}
                    className={`block px-3 py-3 rounded-lg text-base font-medium flex items-center space-x-3 transition-all duration-200 ${
                      isActive
                        ? 'bg-blue-50 text-blue-700 border border-blue-200'
                        : 'text-gray-700 hover:text-blue-700 hover:bg-blue-50'
                    }`}
                  >
                    <Icon className={`h-5 w-5 ${isActive ? item.color : 'text-gray-400'}`} weight={isActive ? "bold" : "regular"} />
                    <span className="font-medium">{item.label}</span>
                  </a>
                );
              })}
            </div>
          </div>
        )}
      </header>

      {/* Enhanced overlay for mobile menu */}
      {isMobileMenuOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-25 lg:hidden z-40 backdrop-blur-sm"
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}
    </>
  );
};
