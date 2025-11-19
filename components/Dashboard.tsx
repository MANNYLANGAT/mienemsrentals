import React from 'react';
import { Tenant, Property, Payment } from '../types';
import { UsersIcon, DollarSignIcon, BuildingIcon, AlertIcon, ShieldCheckIcon } from './icons';

interface DashboardProps {
  tenants: Tenant[];
  properties: Property[];
  payments: Payment[];
}

const Dashboard: React.FC<DashboardProps> = ({ tenants, properties, payments }) => {
  const totalTenants = tenants.length;
  const occupiedProperties = new Set(tenants.map(t => t.propertyId)).size;

  const totalMonthlyIncome = tenants.reduce((acc, tenant) => {
    const property = properties.find(p => p.id === tenant.propertyId);
    return acc + (property?.rentAmount || 0);
  }, 0);
  
  const totalDepositsHeld = tenants
    .filter(t => !t.depositRefunded)
    .reduce((acc, t) => acc + t.deposit, 0);

  const getMonthYear = (date: Date) => `${date.getMonth() + 1}-${date.getFullYear()}`;
  const currentMonthYear = getMonthYear(new Date());

  const rentCollectedThisMonth = payments
    .filter(p => getMonthYear(new Date(p.date)) === currentMonthYear)
    .reduce((acc, p) => acc + p.amount, 0);

  const tenantsWithOverdueRent = tenants.filter(tenant => {
    const property = properties.find(p => p.id === tenant.propertyId);
    if (!property) return false;

    const paymentsThisMonth = payments
      .filter(p => p.tenantId === tenant.id && getMonthYear(new Date(p.date)) === currentMonthYear)
      .reduce((acc, p) => acc + p.amount, 0);

    return paymentsThisMonth < property.rentAmount;
  }).length;
  
  const stats = [
    { title: 'Total Tenants', value: totalTenants, icon: <UsersIcon className="w-8 h-8 text-blue-500" /> },
    { title: 'Occupied Properties', value: `${occupiedProperties} / ${properties.length}`, icon: <BuildingIcon className="w-8 h-8 text-green-500" /> },
    { title: 'Rent Collected (This Month)', value: `$${rentCollectedThisMonth.toLocaleString()}`, icon: <DollarSignIcon className="w-8 h-8 text-yellow-500" /> },
    { title: 'Overdue Rent', value: tenantsWithOverdueRent, icon: <AlertIcon className="w-8 h-8 text-red-500" /> },
    { title: 'Deposits Held', value: `$${totalDepositsHeld.toLocaleString()}`, icon: <ShieldCheckIcon className="w-8 h-8 text-cyan-500" /> },
  ];

  return (
    <div className="p-4 sm:p-6 lg:p-8">
      <h2 className="text-2xl font-bold text-gray-800 mb-6">Dashboard</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
        {stats.map((stat) => (
          <div key={stat.title} className="bg-white p-6 rounded-lg shadow-md flex items-center space-x-4 transform hover:scale-105 transition-transform duration-200">
            <div className="bg-gray-100 p-3 rounded-full">{stat.icon}</div>
            <div>
              <p className="text-sm text-gray-500">{stat.title}</p>
              <p className="text-2xl font-bold text-gray-800">{stat.value}</p>
            </div>
          </div>
        ))}
      </div>

       <div className="mt-8 bg-white p-6 rounded-lg shadow-md">
            <h3 className="text-xl font-semibold text-gray-700 mb-4">Properties Overview</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {properties.map(property => {
                    const tenant = tenants.find(t => t.propertyId === property.id);
                    return (
                        <div key={property.id} className="border border-gray-200 rounded-lg overflow-hidden">
                            <img src={property.imageUrl} alt={property.address} className="w-full h-40 object-cover" />
                            <div className="p-4">
                                <p className="font-bold text-gray-800">{property.address}, #{property.houseNumber}</p>
                                <p className="text-sm text-gray-600">{property.type}</p>
                                <p className="text-sm font-semibold text-indigo-600 mt-1">Rent: ${property.rentAmount.toLocaleString()}</p>
                                <div className={`mt-2 text-sm font-medium px-2 py-1 inline-block rounded-full ${
                                    tenant ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                                }`}>
                                    {tenant ? `Occupied by ${tenant.name}` : 'Vacant'}
                                </div>
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    </div>
  );
};

export default Dashboard;