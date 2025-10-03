import React from 'react';
import { 
  TrendingUp, 
  TrendingDown, 
  Package, 
  AlertTriangle, 
  DollarSign, 
  ShoppingCart,
  BarChart3
} from 'lucide-react';
import { mockProducts, mockPurchaseOrders, mockAlerts } from '../data/mockData';

export default function Dashboard() {
  const totalProducts = mockProducts.length;
  const lowStockItems = mockProducts.filter(p => p.currentStock <= p.minimumStock).length;
  const outOfStockItems = mockProducts.filter(p => p.currentStock === 0).length;
  const totalStockValue = mockProducts.reduce((sum, p) => sum + (p.currentStock * p.unitPrice), 0);
  
  const pendingOrders = mockPurchaseOrders.filter(o => o.status === 'pending').length;
  const totalOrderValue = mockPurchaseOrders.reduce((sum, o) => sum + o.totalAmount, 0);

  const recentAlerts = mockAlerts.slice(0, 3);

  const cards = [
    {
      title: 'Total Products',
      value: totalProducts,
      change: '+2.5%',
      trend: 'up',
      icon: Package,
      color: 'blue'
    },
    {
      title: 'Stock Value',
      value: `$${totalStockValue.toLocaleString()}`,
      change: '+5.2%',
      trend: 'up',
      icon: DollarSign,
      color: 'green'
    },
    {
      title: 'Low Stock Items',
      value: lowStockItems,
      change: `${outOfStockItems} out of stock`,
      trend: 'down',
      icon: AlertTriangle,
      color: 'amber'
    },
    {
      title: 'Pending Orders',
      value: pendingOrders,
      change: `$${totalOrderValue.toLocaleString()} total`,
      trend: 'up',
      icon: ShoppingCart,
      color: 'purple'
    }
  ];

  const colorClasses = {
    blue: 'bg-blue-50 text-blue-600',
    green: 'bg-green-50 text-green-600',
    amber: 'bg-amber-50 text-amber-600',
    purple: 'bg-purple-50 text-purple-600'
  };

  return (
    <div className="p-6 space-y-6">
      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {cards.map((card, index) => {
          const Icon = card.icon;
          const TrendIcon = card.trend === 'up' ? TrendingUp : TrendingDown;
          
          return (
            <div key={index} className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">{card.title}</p>
                  <p className="text-2xl font-bold text-gray-900 mt-1">{card.value}</p>
                </div>
                <div className={`p-3 rounded-lg ${colorClasses[card.color as keyof typeof colorClasses]}`}>
                  <Icon className="h-6 w-6" />
                </div>
              </div>
              <div className="flex items-center mt-4">
                <TrendIcon className={`h-4 w-4 ${card.trend === 'up' ? 'text-green-500' : 'text-red-500'}`} />
                <span className="text-sm text-gray-600 ml-1">{card.change}</span>
              </div>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Alerts */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-gray-900">Recent Alerts</h3>
            <AlertTriangle className="h-5 w-5 text-amber-500" />
          </div>
          
          <div className="space-y-4">
            {recentAlerts.map((alert) => (
              <div key={alert.id} className="flex items-start space-x-3 p-4 rounded-lg bg-gray-50">
                <div className={`p-2 rounded-full ${
                  alert.severity === 'out-of-stock' ? 'bg-red-100 text-red-600' :
                  alert.severity === 'critical' ? 'bg-amber-100 text-amber-600' :
                  'bg-yellow-100 text-yellow-600'
                }`}>
                  <AlertTriangle className="h-4 w-4" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-gray-900">{alert.productName}</p>
                  <p className="text-xs text-gray-600 mt-1">{alert.message}</p>
                  <div className="flex items-center mt-2 text-xs text-gray-500">
                    <span>Current: {alert.currentStock}</span>
                    <span className="mx-2">•</span>
                    <span>Min: {alert.minimumStock}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Quick Stats */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-gray-900">Inventory Overview</h3>
            <BarChart3 className="h-5 w-5 text-blue-500" />
          </div>
          
          <div className="space-y-6">
            <div>
              <div className="flex justify-between items-center mb-2">
                <span className="text-sm font-medium text-gray-600">Stock Health</span>
                <span className="text-sm text-gray-900">
                  {((totalProducts - lowStockItems) / totalProducts * 100).toFixed(1)}%
                </span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div 
                  className="bg-green-500 h-2 rounded-full" 
                  style={{ width: `${(totalProducts - lowStockItems) / totalProducts * 100}%` }}
                ></div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="text-center p-4 bg-green-50 rounded-lg">
                <p className="text-2xl font-bold text-green-600">
                  {totalProducts - lowStockItems}
                </p>
                <p className="text-sm text-green-600">Healthy Stock</p>
              </div>
              <div className="text-center p-4 bg-red-50 rounded-lg">
                <p className="text-2xl font-bold text-red-600">{lowStockItems}</p>
                <p className="text-sm text-red-600">Need Attention</p>
              </div>
            </div>

            <div className="pt-4 border-t border-gray-200">
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">Top Category</span>
                <span className="text-sm font-medium text-gray-900">Office Supplies</span>
              </div>
              <div className="flex justify-between items-center mt-2">
                <span className="text-sm text-gray-600">Avg. Order Value</span>
                <span className="text-sm font-medium text-gray-900">
                  ${(totalOrderValue / mockPurchaseOrders.length).toLocaleString()}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}