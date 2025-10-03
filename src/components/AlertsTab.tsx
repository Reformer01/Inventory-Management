import React, { useState } from 'react';
import { AlertTriangle, CheckCircle, X, Package, Clock } from 'lucide-react';
import { mockAlerts } from '../data/mockData';
import { InventoryAlert } from '../types';

export default function AlertsTab() {
  const [alerts, setAlerts] = useState<InventoryAlert[]>(mockAlerts);

  const dismissAlert = (alertId: string) => {
    setAlerts(alerts.filter(alert => alert.id !== alertId));
  };

  const getSeverityColor = (severity: string) => {
    const colors = {
      'out-of-stock': 'border-red-200 bg-red-50',
      'critical': 'border-amber-200 bg-amber-50',
      'low': 'border-yellow-200 bg-yellow-50'
    };
    return colors[severity as keyof typeof colors] || 'border-gray-200 bg-gray-50';
  };

  const getSeverityIcon = (severity: string) => {
    const iconClass = "h-5 w-5";
    switch (severity) {
      case 'out-of-stock':
        return <AlertTriangle className={`${iconClass} text-red-500`} />;
      case 'critical':
        return <AlertTriangle className={`${iconClass} text-amber-500`} />;
      case 'low':
        return <Clock className={`${iconClass} text-yellow-500`} />;
      default:
        return <AlertTriangle className={`${iconClass} text-gray-500`} />;
    }
  };

  const getSeverityLabel = (severity: string) => {
    const labels = {
      'out-of-stock': 'Out of Stock',
      'critical': 'Critical Low',
      'low': 'Low Stock'
    };
    return labels[severity as keyof typeof labels] || severity;
  };

  const groupedAlerts = alerts.reduce((groups, alert) => {
    const severity = alert.severity;
    if (!groups[severity]) {
      groups[severity] = [];
    }
    groups[severity].push(alert);
    return groups;
  }, {} as Record<string, InventoryAlert[]>);

  const severityOrder = ['out-of-stock', 'critical', 'low'];

  return (
    <div className="p-6">
      {/* Header */}
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Inventory Alerts</h2>
        <p className="text-gray-600">Monitor stock levels and receive alerts for low inventory</p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-red-50 border border-red-200 rounded-xl p-6">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-lg font-semibold text-red-900">Out of Stock</h3>
              <p className="text-2xl font-bold text-red-700 mt-2">
                {groupedAlerts['out-of-stock']?.length || 0}
              </p>
            </div>
            <div className="p-3 bg-red-100 rounded-lg">
              <AlertTriangle className="h-6 w-6 text-red-600" />
            </div>
          </div>
        </div>

        <div className="bg-amber-50 border border-amber-200 rounded-xl p-6">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-lg font-semibold text-amber-900">Critical Low</h3>
              <p className="text-2xl font-bold text-amber-700 mt-2">
                {groupedAlerts['critical']?.length || 0}
              </p>
            </div>
            <div className="p-3 bg-amber-100 rounded-lg">
              <AlertTriangle className="h-6 w-6 text-amber-600" />
            </div>
          </div>
        </div>

        <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-6">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-lg font-semibold text-yellow-900">Low Stock</h3>
              <p className="text-2xl font-bold text-yellow-700 mt-2">
                {groupedAlerts['low']?.length || 0}
              </p>
            </div>
            <div className="p-3 bg-yellow-100 rounded-lg">
              <Clock className="h-6 w-6 text-yellow-600" />
            </div>
          </div>
        </div>
      </div>

      {/* Alerts by Severity */}
      {alerts.length > 0 ? (
        <div className="space-y-6">
          {severityOrder.map(severity => {
            const severityAlerts = groupedAlerts[severity];
            if (!severityAlerts || severityAlerts.length === 0) return null;

            return (
              <div key={severity}>
                <h3 className="text-lg font-semibold text-gray-900 mb-4">
                  {getSeverityLabel(severity)} ({severityAlerts.length})
                </h3>
                <div className="space-y-3">
                  {severityAlerts.map((alert) => (
                    <div
                      key={alert.id}
                      className={`border rounded-xl p-6 ${getSeverityColor(alert.severity)} transition-all hover:shadow-sm`}
                    >
                      <div className="flex items-start justify-between">
                        <div className="flex items-start space-x-4 flex-1">
                          <div className="flex-shrink-0">
                            {getSeverityIcon(alert.severity)}
                          </div>
                          <div className="flex-1 min-w-0">
                            <h4 className="text-lg font-medium text-gray-900 mb-2">
                              {alert.productName}
                            </h4>
                            <p className="text-gray-700 mb-3">{alert.message}</p>
                            
                            <div className="flex items-center space-x-6 text-sm">
                              <div className="flex items-center space-x-2">
                                <Package className="h-4 w-4 text-gray-400" />
                                <span className="text-gray-600">
                                  Current Stock: <span className="font-medium text-gray-900">{alert.currentStock}</span>
                                </span>
                              </div>
                              <div className="flex items-center space-x-2">
                                <AlertTriangle className="h-4 w-4 text-gray-400" />
                                <span className="text-gray-600">
                                  Minimum: <span className="font-medium text-gray-900">{alert.minimumStock}</span>
                                </span>
                              </div>
                            </div>
                          </div>
                        </div>
                        
                        <div className="flex items-center space-x-2 ml-4">
                          <button className="inline-flex items-center px-3 py-2 text-sm font-medium text-blue-700 bg-blue-100 rounded-lg hover:bg-blue-200 transition-colors">
                            <Package className="h-4 w-4 mr-2" />
                            Reorder
                          </button>
                          <button
                            onClick={() => dismissAlert(alert.id)}
                            className="p-2 text-gray-400 hover:text-gray-600 hover:bg-white rounded-lg transition-colors"
                          >
                            <X className="h-4 w-4" />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="text-center py-12">
          <div className="mx-auto w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mb-4">
            <CheckCircle className="h-12 w-12 text-green-500" />
          </div>
          <h3 className="text-lg font-medium text-gray-900 mb-2">All Good!</h3>
          <p className="text-gray-600">No inventory alerts at the moment. Your stock levels look healthy.</p>
        </div>
      )}
    </div>
  );
}