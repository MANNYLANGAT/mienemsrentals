import React, { useState, useEffect } from 'react';
import { Tenant, Property } from '../types';
import { XIcon } from './icons';

interface TenantFormProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (tenant: Tenant) => void;
  properties: Property[];
  initialData?: Tenant | null;
}

const TenantForm: React.FC<TenantFormProps> = ({ isOpen, onClose, onSave, properties, initialData }) => {
  const getInitialState = () => ({
    name: '', email: '', phone: '', propertyId: properties[0]?.id || '', 
    moveInDate: new Date().toISOString().split('T')[0], 
    leaseEndDate: '', 
    deposit: 0, 
    depositRefunded: false,
  });

  const [tenant, setTenant] = useState<Omit<Tenant, 'id'>>(getInitialState());

  useEffect(() => {
    if (isOpen) {
        if (initialData) {
            setTenant(initialData);
        } else {
            setTenant(getInitialState());
        }
    }
  }, [initialData, isOpen, properties]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    const isNumberField = name === 'deposit';
    setTenant(prev => ({ ...prev, [name]: isNumberField ? Number(value) : value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (initialData) {
        onSave({ ...initialData, ...tenant });
    } else {
        onSave({ ...tenant, id: `tenant_${Date.now()}`, depositRefunded: false });
    }
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-20 p-4">
      <div className="bg-white rounded-lg shadow-xl w-full max-w-lg max-h-full overflow-y-auto">
        <div className="p-6">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-bold text-gray-800">{initialData ? 'Edit Tenant' : 'Add New Tenant'}</h2>
            <button onClick={onClose} className="text-gray-500 hover:text-gray-800">
              <XIcon className="w-6 h-6" />
            </button>
          </div>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-gray-700">Full Name</label>
              <input type="text" name="name" id="name" value={tenant.name} onChange={handleChange} required className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500" />
            </div>
             <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-700">Email</label>
                <input type="email" name="email" id="email" value={tenant.email} onChange={handleChange} required className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500" />
              </div>
              <div>
                <label htmlFor="phone" className="block text-sm font-medium text-gray-700">Phone</label>
                <input type="tel" name="phone" id="phone" value={tenant.phone} onChange={handleChange} required className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500" />
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="propertyId" className="block text-sm font-medium text-gray-700">Property</label>
                <select name="propertyId" id="propertyId" value={tenant.propertyId} onChange={handleChange} required className="mt-1 block w-full px-3 py-2 border border-gray-300 bg-white rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500">
                  <option value="" disabled>Select a property</option>
                  {properties.map(p => (
                    <option key={p.id} value={p.id}>{p.address}, #{p.houseNumber} (${p.rentAmount}/mo)</option>
                  ))}
                </select>
              </div>
               <div>
                <label htmlFor="deposit" className="block text-sm font-medium text-gray-700">Deposit Amount</label>
                <input type="number" name="deposit" id="deposit" value={tenant.deposit} onChange={handleChange} required min="0" className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500" />
            </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="moveInDate" className="block text-sm font-medium text-gray-700">Move-in Date</label>
                <input type="date" name="moveInDate" id="moveInDate" value={tenant.moveInDate} onChange={handleChange} required className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500" />
              </div>
              <div>
                <label htmlFor="leaseEndDate" className="block text-sm font-medium text-gray-700">Lease End Date</label>
                <input type="date" name="leaseEndDate" id="leaseEndDate" value={tenant.leaseEndDate} onChange={handleChange} required className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500" />
              </div>
            </div>
            <div className="flex justify-end pt-4">
              <button type="button" onClick={onClose} className="bg-gray-200 text-gray-800 px-4 py-2 rounded-lg mr-2 hover:bg-gray-300">Cancel</button>
              <button type="submit" className="bg-indigo-600 text-white px-4 py-2 rounded-lg shadow-md hover:bg-indigo-700">Save Tenant</button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default TenantForm;