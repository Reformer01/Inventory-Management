import React, { useState } from 'react';
import { Search, Hash, Calendar, MapPin, User, AlertTriangle, Package } from 'lucide-react';
import { mockSerialNumbers, mockBatches } from '../data/mockData';
import { SerialNumber, Batch } from '../types';

export default function TrackingTab() {
  const [serialNumbers] = useState<SerialNumber[]>(mockSerialNumbers);
  const [batches] = useState<Batch[]>(mockBatches);
  const [searchTerm, setSearchTerm] = useState('');
  const [activeTab, setActiveTab] = useState<'serial' | 'batch'>('serial');

  const filteredSerialNumbers = serialNumbers.filter(serial => 
    serial.serialNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
    serial.productName.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const filteredBatches = batches.filter(batch => 
    batch.batchNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
    batch.productName.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getStatusColor = (status: string) => {
    const colors = {
      available: 'bg-green-100 text-green-800',
      sold: 'bg-blue-100 text-blue-800',
      returned: 'bg-yellow-100 text-yellow-800',
      defective: 'bg-red-100 text-red-800',
      active: 'bg-green-100 text-green-800',
      expired: 'bg-red-100 text-red-800',
      recalled: 'bg-red-100 text-red-800'
    };
    return colors[status as keyof typeof colors] || 'bg-gray-100 text-gray-800';
  };

  const getStatusLabel = (status: string) => {
    return status.charAt(0).toUpperCase() + status.slice(1);
  };

  const isExpiringSoon = (expirationDate: string) => {
    const expDate = new Date(expirationDate);
    const today = new Date();
    const daysUntilExpiry = Math.ceil((expDate.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
    return daysUntilExpiry <= 30 && daysUntilExpiry > 0;
  };

  const isExpired = (expirationDate: string) => {
    const expDate = new Date(expirationDate);
    const today = new Date();
    return expDate < today;
  };

  return (
    <div className="p-6">
      {/* Header */}
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-900">Serial & Batch Tracking</h2>
        <p className="text-gray-600">Track individual items and monitor batch expiration dates</p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-sm font-medium text-gray-600">Serial Numbers</h3>
              <p className="text-2xl font-bold text-gray-900 mt-1">{serialNumbers.length}</p>
            </div>
            <Hash className="h-8 w-8 text-blue-600" />
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-sm font-medium text-gray-600">Active Batches</h3>
              <p className="text-2xl font-bold text-gray-900 mt-1">
                {batches.filter(b => b.status === 'active').length}
              </p>
            </div>
            <Package className="h-8 w-8 text-green-600" />
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-sm font-medium text-gray-600">Expiring Soon</h3>
              <p className="text-2xl font-bold text-gray-900 mt-1">
                {batches.filter(b => isExpiringSoon(b.expirationDate)).length}
              </p>
            </div>
            <AlertTriangle className="h-8 w-8 text-amber-600" />
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-sm font-medium text-gray-600">Items Sold</h3>
              <p className="text-2xl font-bold text-gray-900 mt-1">
                {serialNumbers.filter(s => s.status === 'sold').length}
              </p>
            </div>
            <User className="h-8 w-8 text-purple-600" />
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 mb-6">
        <div className="border-b border-gray-200">
          <nav className="flex space-x-8 px-6">
            <button
              onClick={() => setActiveTab('serial')}
              className={`py-4 px-1 border-b-2 font-medium text-sm ${
                activeTab === 'serial'
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              Serial Numbers ({serialNumbers.length})
            </button>
            <button
              onClick={() => setActiveTab('batch')}
              className={`py-4 px-1 border-b-2 font-medium text-sm ${
                activeTab === 'batch'
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              Batch Tracking ({batches.length})
            </button>
          </nav>
        </div>

        {/* Search */}
        <div className="p-6">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
            <input
              type="text"
              placeholder={`Search ${activeTab === 'serial' ? 'serial numbers' : 'batches'} by number or product...`}
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
        </div>
      </div>

      {/* Content */}
      {activeTab === 'serial' ? (
        <div className="space-y-4">
          {filteredSerialNumbers.map((serial) => (
            <div key={serial.id} className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow">
              <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
                <div className="flex-1">
                  <div className="flex items-center space-x-4 mb-2">
                    <Hash className="h-5 w-5 text-gray-400" />
                    <h3 className="text-lg font-semibold text-gray-900">{serial.serialNumber}</h3>
                    <span className={`px-3 py-1 text-sm font-medium rounded-full ${getStatusColor(serial.status)}`}>
                      {getStatusLabel(serial.status)}
                    </span>
                  </div>
                  <p className="text-gray-600 mb-3">{serial.productName}</p>
                  
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                    <div className="flex items-center space-x-2">
                      <MapPin className="h-4 w-4 text-gray-400" />
                      <div>
                        <span className="text-gray-500">Location:</span>
                        <span className="ml-1 text-gray-900">{serial.location}</span>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Calendar className="h-4 w-4 text-gray-400" />
                      <div>
                        <span className="text-gray-500">Received:</span>
                        <span className="ml-1 text-gray-900">{new Date(serial.receivedDate).toLocaleDateString()}</span>
                      </div>
                    </div>
                    {serial.soldDate && (
                      <div className="flex items-center space-x-2">
                        <Calendar className="h-4 w-4 text-gray-400" />
                        <div>
                          <span className="text-gray-500">Sold:</span>
                          <span className="ml-1 text-gray-900">{new Date(serial.soldDate).toLocaleDateString()}</span>
                        </div>
                      </div>
                    )}
                  </div>

                  {serial.customerName && (
                    <div className="mt-3 pt-3 border-t border-gray-200">
                      <div className="flex items-center space-x-2">
                        <User className="h-4 w-4 text-gray-400" />
                        <span className="text-sm text-gray-500">Customer:</span>
                        <span className="text-sm font-medium text-gray-900">{serial.customerName}</span>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="space-y-4">
          {filteredBatches.map((batch) => (
            <div key={batch.id} className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow">
              <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
                <div className="flex-1">
                  <div className="flex items-center space-x-4 mb-2">
                    <Package className="h-5 w-5 text-gray-400" />
                    <h3 className="text-lg font-semibold text-gray-900">{batch.batchNumber}</h3>
                    <span className={`px-3 py-1 text-sm font-medium rounded-full ${getStatusColor(batch.status)}`}>
                      {getStatusLabel(batch.status)}
                    </span>
                    {isExpiringSoon(batch.expirationDate) && (
                      <span className="inline-flex items-center px-2 py-1 text-xs font-medium bg-amber-50 text-amber-700 rounded-full">
                        <AlertTriangle className="h-3 w-3 mr-1" />
                        Expiring Soon
                      </span>
                    )}
                    {isExpired(batch.expirationDate) && (
                      <span className="inline-flex items-center px-2 py-1 text-xs font-medium bg-red-50 text-red-700 rounded-full">
                        <AlertTriangle className="h-3 w-3 mr-1" />
                        Expired
                      </span>
                    )}
                  </div>
                  <p className="text-gray-600 mb-3">{batch.productName}</p>
                  
                  <div className="grid grid-cols-1 md:grid-cols-4 gap-4 text-sm">
                    <div className="flex items-center space-x-2">
                      <Package className="h-4 w-4 text-gray-400" />
                      <div>
                        <span className="text-gray-500">Available:</span>
                        <span className="ml-1 font-medium text-gray-900">{batch.availableQuantity}</span>
                        <span className="text-gray-500">/{batch.quantity}</span>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <MapPin className="h-4 w-4 text-gray-400" />
                      <div>
                        <span className="text-gray-500">Location:</span>
                        <span className="ml-1 text-gray-900">{batch.location}</span>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Calendar className="h-4 w-4 text-gray-400" />
                      <div>
                        <span className="text-gray-500">Received:</span>
                        <span className="ml-1 text-gray-900">{new Date(batch.receivedDate).toLocaleDateString()}</span>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <AlertTriangle className={`h-4 w-4 ${isExpired(batch.expirationDate) ? 'text-red-500' : isExpiringSoon(batch.expirationDate) ? 'text-amber-500' : 'text-gray-400'}`} />
                      <div>
                        <span className="text-gray-500">Expires:</span>
                        <span className={`ml-1 ${isExpired(batch.expirationDate) ? 'text-red-700 font-medium' : isExpiringSoon(batch.expirationDate) ? 'text-amber-700 font-medium' : 'text-gray-900'}`}>
                          {new Date(batch.expirationDate).toLocaleDateString()}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Quantity Progress Bar */}
                  <div className="mt-3">
                    <div className="flex justify-between text-sm text-gray-600 mb-1">
                      <span>Quantity Used</span>
                      <span>{batch.quantity - batch.availableQuantity} / {batch.quantity}</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div 
                        className="bg-blue-500 h-2 rounded-full transition-all duration-300" 
                        style={{ width: `${((batch.quantity - batch.availableQuantity) / batch.quantity) * 100}%` }}
                      ></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {(activeTab === 'serial' ? filteredSerialNumbers : filteredBatches).length === 0 && (
        <div className="text-center py-12">
          {activeTab === 'serial' ? (
            <Hash className="h-12 w-12 text-gray-400 mx-auto mb-4" />
          ) : (
            <Package className="h-12 w-12 text-gray-400 mx-auto mb-4" />
          )}
          <h3 className="text-lg font-medium text-gray-900 mb-2">
            No {activeTab === 'serial' ? 'serial numbers' : 'batches'} found
          </h3>
          <p className="text-gray-600">Try adjusting your search criteria</p>
        </div>
      )}
    </div>
  );
}