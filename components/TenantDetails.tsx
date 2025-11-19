import React from 'react';
import { Tenant, Property, Payment } from '../types';
import { EditIcon, TrashIcon, PlusIcon } from './icons';

interface TenantDetailsProps {
  tenant: Tenant;
  property: Property | undefined;
  payments: Payment[];
  onBack: () => void;
  onEdit: (tenant: Tenant) => void;
  onDelete: (tenantId: string) => void;
  onAddPayment: (tenantId: string) => void;
  onToggleDepositStatus: (tenantId: string, refunded: boolean) => void;
}

const TenantDetails: React.FC<TenantDetailsProps> = ({ tenant, property, payments, onBack, onEdit, onDelete, onAddPayment, onToggleDepositStatus }) => {
  const tenantPayments = payments.filter(p => p.tenantId === tenant.id).sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  
  const totalPaid = tenantPayments.reduce((acc, p) => acc + p.amount, 0);

  return (
    <div className="p-4 sm:p-6 lg:p-8">
      <div className="flex justify-between items-center mb-6">
        <button onClick={onBack} className="text-indigo-600 hover:text-indigo-800 font-medium">
          &larr; Back to Tenants
        </button>
        <div className="flex space-x-2">
            <button onClick={() => onEdit(tenant)} className="p-2 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-full transition-colors">
                <EditIcon className="w-5 h-5"/>
            </button>
            <button onClick={() => onDelete(tenant.id)} className="p-2 text-red-500 hover:text-red-700 hover:bg-red-100 rounded-full transition-colors">
                <TrashIcon className="w-5 h-5"/>
            </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Tenant Info */}
        <div className="lg:col-span-1 bg-white p-6 rounded-lg shadow-md self-start">
          <h3 className="text-xl font-bold text-gray-800 mb-4">{tenant.name}</h3>
          <div className="space-y-3 text-sm">
            <p><strong className="text-gray-600">Email:</strong> <span className="text-gray-800">{tenant.email}</span></p>
            <p><strong className="text-gray-600">Phone:</strong> <span className="text-gray-800">{tenant.phone}</span></p>
            <p><strong className="text-gray-600">Property:</strong> <span className="text-gray-800">{property ? `${property.address}, #${property.houseNumber}` : 'N/A'}</span></p>
            <p><strong className="text-gray-600">Rent:</strong> <span className="text-gray-800">${property?.rentAmount.toLocaleString() || 'N/A'} / month</span></p>
            <p><strong className="text-gray-600">Move-in Date:</strong> <span className="text-gray-800">{new Date(tenant.moveInDate).toLocaleDateString()}</span></p>
            <p><strong className="text-gray-600">Lease End Date:</strong> <span className="text-gray-800">{new Date(tenant.leaseEndDate).toLocaleDateString()}</span></p>
          </div>
          <div className="border-t mt-4 pt-4">
             <p className="text-sm"><strong className="text-gray-600">Deposit Paid:</strong> <span className="text-gray-800 font-semibold">${tenant.deposit.toLocaleString()}</span></p>
            <div className="flex items-center justify-between mt-2">
                <p className="text-sm font-medium text-gray-600">Deposit Status:</p>
                <span className={`px-2 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${
                    tenant.depositRefunded ? 'bg-blue-100 text-blue-800' : 'bg-yellow-100 text-yellow-800'
                }`}>
                    {tenant.depositRefunded ? 'Refunded' : 'Held'}
                </span>
            </div>
            <button 
                onClick={() => onToggleDepositStatus(tenant.id, !tenant.depositRefunded)}
                className="w-full mt-4 text-sm font-medium text-indigo-600 hover:text-indigo-800 bg-indigo-50 hover:bg-indigo-100 py-2 px-4 rounded-lg transition-colors"
            >
                {tenant.depositRefunded ? 'Mark as Held' : 'Mark as Refunded'}
            </button>
          </div>
        </div>

        {/* Payment History */}
        <div className="lg:col-span-2 bg-white p-6 rounded-lg shadow-md">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-xl font-bold text-gray-800">Payment History</h3>
            <button onClick={() => onAddPayment(tenant.id)} className="flex items-center bg-indigo-600 text-white px-4 py-2 rounded-lg shadow-md hover:bg-indigo-700 transition-colors">
              <PlusIcon className="w-5 h-5 mr-2" />
              Record Payment
            </button>
          </div>
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Date</th>
                  <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Amount</th>
                  <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Notes</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {tenantPayments.length > 0 ? (
                  tenantPayments.map(p => (
                    <tr key={p.id}>
                      <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-700">{new Date(p.date).toLocaleDateString()}</td>
                      <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-700 font-medium">${p.amount.toLocaleString()}</td>
                      <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-500">{p.notes || '-'}</td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={3} className="text-center py-10 text-gray-500">No payments recorded.</td>
                  </tr>
                )}
              </tbody>
               <tfoot className="bg-gray-50">
                  <tr>
                    <td className="px-4 py-3 text-right font-bold text-gray-600">Total Paid:</td>
                    <td className="px-4 py-3 font-bold text-gray-800">${totalPaid.toLocaleString()}</td>
                    <td></td>
                  </tr>
                </tfoot>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TenantDetails;