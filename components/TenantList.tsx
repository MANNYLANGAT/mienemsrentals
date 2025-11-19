import React, { useState, useMemo } from 'react';
import { Tenant, Property, Payment } from '../types';
import { PlusIcon, ChevronRightIcon } from './icons';

interface TenantListProps {
  tenants: Tenant[];
  properties: Property[];
  payments: Payment[];
  onAddTenant: () => void;
  onViewTenant: (tenant: Tenant) => void;
}

const TenantList: React.FC<TenantListProps> = ({ tenants, properties, payments, onAddTenant, onViewTenant }) => {
  const [searchTerm, setSearchTerm] = useState('');

  const getTenantStatus = (tenant: Tenant) => {
    const property = properties.find(p => p.id === tenant.propertyId);
    if (!property) return { text: 'No Property', color: 'gray' };

    const currentMonth = new Date().getMonth();
    const currentYear = new Date().getFullYear();

    const paymentsThisMonth = payments
      .filter(p => {
        const paymentDate = new Date(p.date);
        return p.tenantId === tenant.id && paymentDate.getMonth() === currentMonth && paymentDate.getFullYear() === currentYear;
      })
      .reduce((sum, p) => sum + p.amount, 0);

    if (paymentsThisMonth >= property.rentAmount) {
      return { text: 'Paid', color: 'green' };
    }
    if (paymentsThisMonth > 0) {
      return { text: 'Partially Paid', color: 'yellow' };
    }
    return { text: 'Overdue', color: 'red' };
  };

  const filteredTenants = useMemo(() => {
    return tenants.filter(tenant =>
      tenant.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      tenant.email.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [tenants, searchTerm]);

  const statusColors = {
    green: 'bg-green-100 text-green-800',
    yellow: 'bg-yellow-100 text-yellow-800',
    red: 'bg-red-100 text-red-800',
    gray: 'bg-gray-100 text-gray-800',
  };

  return (
    <div className="p-4 sm:p-6 lg:p-8">
      <div className="flex flex-col sm:flex-row justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-gray-800 mb-4 sm:mb-0">Tenants</h2>
        <div className="w-full sm:w-auto flex items-center space-x-4">
          <input
            type="text"
            placeholder="Search tenants..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full sm:w-64 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
          <button
            onClick={onAddTenant}
            className="flex items-center justify-center bg-indigo-600 text-white px-4 py-2 rounded-lg shadow-md hover:bg-indigo-700 transition-colors"
          >
            <PlusIcon className="w-5 h-5 mr-2" />
            Add Tenant
          </button>
        </div>
      </div>
      <div className="bg-white shadow-md rounded-lg overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Name</th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Property</th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Rent Status</th>
                <th scope="col" className="relative px-6 py-3">
                  <span className="sr-only">View</span>
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {filteredTenants.length > 0 ? (
                filteredTenants.map((tenant) => {
                  const property = properties.find(p => p.id === tenant.propertyId);
                  const status = getTenantStatus(tenant);
                  return (
                    <tr key={tenant.id} className="hover:bg-gray-50 transition-colors">
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm font-medium text-gray-900">{tenant.name}</div>
                        <div className="text-sm text-gray-500">{tenant.email}</div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{property ? `${property.address}, #${property.houseNumber}` : 'N/A'}</td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${statusColors[status.color]}`}>
                          {status.text}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                        <button onClick={() => onViewTenant(tenant)} className="text-indigo-600 hover:text-indigo-900 flex items-center">
                          View <ChevronRightIcon className="w-4 h-4 ml-1" />
                        </button>
                      </td>
                    </tr>
                  );
                })
              ) : (
                <tr>
                    <td colSpan={4} className="text-center py-10 text-gray-500">
                        No tenants found.
                    </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default TenantList;