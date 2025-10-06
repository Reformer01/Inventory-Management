import { useState, useEffect } from 'react';
import {
  Cube,
  Warning,
  ShoppingCart,
  CurrencyDollar,
  Users,
  ChartBar,
  ChartLine,
  Calendar,
  ArrowUp,
  ArrowDown,
  DotsThree,
  Plus,
  Eye,
  Download,
  Share,
  Gear,
  Clock,
  Lightning
} from '@phosphor-icons/react';
import { dataService } from '../services/dataService';
import { Product, PurchaseOrder } from '../types';

interface DashboardStats {
  totalProducts: number;
  totalValue: number;
  lowStockItems: number;
  pendingOrders: number;
  totalSuppliers: number;
  recentActivity: number;
}

export default function Dashboard() {
  const [stats, setStats] = useState<DashboardStats>({
    totalProducts: 0,
    totalValue: 0,
    lowStockItems: 0,
    pendingOrders: 0,
    totalSuppliers: 0,
    recentActivity: 0,
  });
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadDashboardData();
  }, []);

  const loadDashboardData = async () => {
    try {
      setIsLoading(true);

      // Check if dataService is initialized
      if (!dataService) {
        console.warn('DataService not available');
        return;
      }

      const [products, suppliers, purchaseOrders] = await Promise.all([
        dataService.getProducts(),
        dataService.getSuppliers(),
        dataService.getPurchaseOrders(),
      ]);

      // Calculate stats with proper typing
      const totalValue = products.reduce((sum, product) =>
        sum + (product.unitPrice * product.currentStock), 0);

      const lowStockItems = products.filter((product) =>
        product.currentStock <= product.minimumStock).length;

      const pendingOrders = purchaseOrders.filter((order) =>
        order.status === 'pending').length;

      setStats({
        totalProducts: products.length,
        totalValue,
        lowStockItems,
        pendingOrders,
        totalSuppliers: suppliers.length,
        recentActivity: 12, // This would come from activity logs
      });
    } catch (error) {
      console.error('Error loading dashboard data:', error);
      // Set default values in case of error
      setStats({
        totalProducts: 0,
        totalValue: 0,
        lowStockItems: 0,
        pendingOrders: 0,
        totalSuppliers: 0,
        recentActivity: 0,
      });
    } finally {
      setIsLoading(false);
    }
  };

  const statCards = [
    {
      title: 'Total Products',
      value: stats.totalProducts.toLocaleString(),
      icon: Cube,
      color: 'from-blue-500 to-blue-600',
      bgColor: 'bg-blue-50',
      iconColor: 'text-blue-600',
      change: '+12%',
      changeType: 'increase' as const,
      description: 'Active inventory items',
      trend: 'up',
      sparkline: '📈'
    },
    {
      title: 'Inventory Value',
      value: `$${stats.totalValue.toLocaleString()}`,
      icon: CurrencyDollar,
      color: 'from-emerald-500 to-emerald-600',
      bgColor: 'bg-emerald-50',
      iconColor: 'text-emerald-600',
      change: '+8%',
      changeType: 'increase' as const,
      description: 'Total stock value',
      trend: 'up',
      sparkline: '💰'
    },
    {
      title: 'Low Stock Alerts',
      value: stats.lowStockItems.toString(),
      icon: Warning,
      color: 'from-orange-500 to-red-500',
      bgColor: 'bg-orange-50',
      iconColor: 'text-orange-600',
      change: '-3',
      changeType: 'decrease' as const,
      description: 'Items below minimum',
      trend: 'down',
      sparkline: '⚠️'
    },
    {
      title: 'Pending Orders',
      value: stats.pendingOrders.toString(),
      icon: ShoppingCart,
      color: 'from-purple-500 to-purple-600',
      bgColor: 'bg-purple-50',
      iconColor: 'text-purple-600',
      change: '+5',
      changeType: 'increase' as const,
      description: 'Awaiting fulfillment',
      trend: 'up',
      sparkline: '🛒'
    },
  ];

  const recentActivities = [
    {
      id: 1,
      action: 'Product Added',
      item: 'Wireless Bluetooth Headphones',
      time: '2 hours ago',
      type: 'add',
      icon: Plus,
      color: 'text-green-600',
      bgColor: 'bg-green-50'
    },
    {
      id: 2,
      action: 'Stock Updated',
      item: 'Office Paper A4 (500 sheets)',
      time: '4 hours ago',
      type: 'update',
      icon: ChartLine,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50'
    },
    {
      id: 3,
      action: 'Order Placed',
      item: 'Ergonomic Office Chairs',
      time: '1 day ago',
      type: 'order',
      icon: ShoppingCart,
      color: 'text-purple-600',
      bgColor: 'bg-purple-50'
    },
    {
      id: 4,
      action: 'Supplier Added',
      item: 'Premium Tech Suppliers Inc.',
      time: '2 days ago',
      type: 'supplier',
      icon: Users,
      color: 'text-orange-600',
      bgColor: 'bg-orange-50'
    },
  ];

  if (isLoading) {
    return (
      <div className="p-6 space-y-8">
        <div className="animate-pulse">
          <div className="h-10 bg-gray-200 rounded-xl w-1/3 mb-8"></div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="bg-white p-8 rounded-2xl shadow-sm border animate-pulse">
                <div className="flex items-center justify-between mb-4">
                  <div className="h-12 w-12 bg-gray-200 rounded-xl"></div>
                  <div className="h-4 w-4 bg-gray-200 rounded"></div>
                </div>
                <div className="h-6 bg-gray-200 rounded w-1/2 mb-2"></div>
                <div className="h-8 bg-gray-200 rounded w-3/4 mb-4"></div>
                <div className="h-4 bg-gray-200 rounded w-2/3"></div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6 space-y-8 bg-gray-50 min-h-screen">
      {/* Enhanced Header */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
        <div className="flex items-center space-x-4">
          <div className="h-12 w-12 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-xl flex items-center justify-center">
            <ChartBar className="h-6 w-6 text-white" weight="bold" />
          </div>
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
            <p className="text-gray-600 mt-1">
              Welcome back! Here's what's happening with your inventory today.
            </p>
          </div>
        </div>

        <div className="flex items-center space-x-3 mt-4 lg:mt-0">
          <button className="inline-flex items-center px-4 py-2 border border-gray-300 rounded-xl text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 transition-all duration-200">
            <Calendar className="h-4 w-4 mr-2 text-gray-400" />
            Last 30 days
          </button>
          <button className="inline-flex items-center px-6 py-2 border border-transparent rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 transition-all duration-200 shadow-lg hover:shadow-xl">
            <Plus className="h-4 w-4 mr-2" weight="bold" />
            Add Product
          </button>
        </div>
      </div>

      {/* Enhanced Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {statCards.map((stat, index) => {
          const Icon = stat.icon;
          const TrendIcon = stat.changeType === 'increase' ? ArrowUp : ArrowDown;
          const trendColor = stat.changeType === 'increase' ? 'text-green-600' : 'text-red-600';

          return (
            <div key={index} className="group bg-white rounded-2xl shadow-sm border border-gray-100 p-6 hover:shadow-lg hover:-translate-y-1 transition-all duration-300 cursor-pointer">
              <div className="flex items-center justify-between mb-4">
                <div className={`h-12 w-12 rounded-xl bg-gradient-to-r ${stat.color} flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}>
                  <Icon className="h-6 w-6 text-white" weight="bold" />
                </div>
                <button className="text-gray-400 hover:text-gray-600 p-1 rounded-lg hover:bg-gray-100 transition-colors">
                  <DotsThree className="h-5 w-5" />
                </button>
              </div>

              <div className="space-y-2">
                <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wide">{stat.title}</h3>
                <div className="flex items-baseline space-x-2">
                  <p className="text-3xl font-bold text-gray-900">{stat.value}</p>
                  <div className={`flex items-center text-sm font-semibold ${trendColor}`}>
                    <TrendIcon className="h-4 w-4 mr-1" weight="bold" />
                    <span>{stat.change}</span>
                  </div>
                </div>
                <p className="text-sm text-gray-600">{stat.description}</p>
              </div>

              {/* Mini sparkline indicator */}
              <div className="mt-4 flex items-center justify-between text-xs">
                <span className="text-gray-400">{stat.sparkline}</span>
                <div className={`h-2 w-16 rounded-full bg-gradient-to-r ${stat.color} opacity-20`}>
                  <div className={`h-full w-3/4 rounded-full bg-gradient-to-r ${stat.color} opacity-60`}></div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Enhanced Charts and Activity Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Inventory Overview Chart */}
        <div className="lg:col-span-2 bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center space-x-3">
              <div className="h-10 w-10 bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl flex items-center justify-center">
                <ChartLine className="h-5 w-5 text-white" weight="bold" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-gray-900">Inventory Overview</h3>
                <p className="text-gray-600 text-sm">Real-time inventory trends and analytics</p>
              </div>
            </div>
            <div className="flex items-center space-x-2">
              <button className="text-gray-400 hover:text-gray-600 p-2 rounded-lg hover:bg-gray-100 transition-colors">
                <Eye className="h-4 w-4" />
              </button>
              <button className="text-gray-400 hover:text-gray-600 p-2 rounded-lg hover:bg-gray-100 transition-colors">
                <Download className="h-4 w-4" />
              </button>
              <button className="text-gray-400 hover:text-gray-600 p-2 rounded-lg hover:bg-gray-100 transition-colors">
                <Share className="h-4 w-4" />
              </button>
            </div>
          </div>

          <div className="h-80 flex items-center justify-center bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 rounded-xl border-2 border-dashed border-gray-200">
            <div className="text-center">
              <ChartBar className="h-16 w-16 text-blue-300 mx-auto mb-4" weight="bold" />
              <p className="text-gray-500 font-medium mb-2">Interactive Chart Coming Soon</p>
              <p className="text-sm text-gray-400">Integration with Chart.js, D3.js, or similar</p>
              <div className="flex justify-center mt-4 space-x-2">
                <div className="h-2 w-8 bg-blue-200 rounded-full"></div>
                <div className="h-2 w-6 bg-indigo-200 rounded-full"></div>
                <div className="h-2 w-10 bg-purple-200 rounded-full"></div>
                <div className="h-2 w-4 bg-pink-200 rounded-full"></div>
              </div>
            </div>
          </div>
        </div>

        {/* Enhanced Recent Activity */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center space-x-3">
              <div className="h-10 w-10 bg-gradient-to-r from-green-500 to-emerald-600 rounded-xl flex items-center justify-center">
                <ChartLine className="h-5 w-5 text-white" weight="bold" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-gray-900">Recent Activity</h3>
                <p className="text-gray-600 text-sm">Latest updates and changes</p>
              </div>
            </div>
            <button className="text-blue-600 hover:text-blue-800 text-sm font-semibold transition-colors">
              View All
            </button>
          </div>

          <div className="space-y-4">
            {recentActivities.map((activity) => {
              const Icon = activity.icon;
              return (
                <div key={activity.id} className="flex items-start space-x-3 p-3 rounded-xl hover:bg-gray-50 transition-colors group">
                  <div className={`h-10 w-10 rounded-xl ${activity.bgColor} flex items-center justify-center group-hover:scale-110 transition-transform duration-200`}>
                    <Icon className={`h-5 w-5 ${activity.color}`} weight="bold" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold text-gray-900 truncate">{activity.action}</p>
                    <p className="text-sm text-gray-600 truncate">{activity.item}</p>
                    <div className="flex items-center mt-1">
                      <Clock className="h-3 w-3 text-gray-400 mr-1" />
                      <span className="text-xs text-gray-500">{activity.time}</span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-6 pt-4 border-t border-gray-100">
            <button className="w-full text-center text-sm text-blue-600 hover:text-blue-800 font-semibold transition-colors">
              View Complete Activity Log →
            </button>
          </div>
        </div>
      </div>

      {/* Enhanced Quick Actions */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center space-x-3">
            <div className="h-10 w-10 bg-gradient-to-r from-purple-500 to-pink-600 rounded-xl flex items-center justify-center">
              <Lightning className="h-5 w-5 text-white" weight="bold" />
            </div>
            <div>
              <h3 className="text-xl font-bold text-gray-900">Quick Actions</h3>
              <p className="text-gray-600 text-sm">Frequently used operations</p>
            </div>
          </div>
          <button className="text-gray-400 hover:text-gray-600 p-2 rounded-lg hover:bg-gray-100 transition-colors">
            <Gear className="h-5 w-5" />
          </button>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            {
              label: 'Add Product',
              icon: Plus,
              color: 'bg-blue-500 hover:bg-blue-600',
              description: 'New inventory item'
            },
            {
              label: 'Create Order',
              icon: ShoppingCart,
              color: 'bg-emerald-500 hover:bg-emerald-600',
              description: 'Purchase request'
            },
            {
              label: 'View Reports',
              icon: ChartBar,
              color: 'bg-purple-500 hover:bg-purple-600',
              description: 'Analytics & insights'
            },
            {
              label: 'Manage Suppliers',
              icon: Users,
              color: 'bg-orange-500 hover:bg-orange-600',
              description: 'Vendor management'
            },
          ].map((action, index) => {
            const Icon = action.icon;
            return (
              <button
                key={index}
                className={`group p-6 rounded-xl text-white transition-all duration-300 hover:shadow-xl transform hover:-translate-y-2 ${action.color} relative overflow-hidden`}
              >
                <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-10 transition-all duration-300"></div>
                <div className="relative z-10 flex flex-col items-center space-y-3">
                  <Icon className="h-8 w-8 group-hover:scale-110 transition-transform duration-300" weight="bold" />
                  <div className="text-center">
                    <span className="text-base font-bold block">{action.label}</span>
                    <span className="text-xs opacity-90 block">{action.description}</span>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
