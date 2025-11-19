import React, { useState } from 'react';
import { Property, Tenant, Payment } from './types';
import { useLocalStorage } from './hooks/useLocalStorage';
import Header from './components/Header';
import Dashboard from './components/Dashboard';
import TenantList from './components/TenantList';
import TenantDetails from './components/TenantDetails';
import TenantForm from './components/TenantForm';
import PaymentForm from './components/PaymentForm';

const initialProperties: Property[] = [
  { id: 'prop1', address: '123 Maple St, Springfield', houseNumber: 'A1', type: 'Bedsitter', rentAmount: 1200, imageUrl: 'https://picsum.photos/seed/prop1/800/600' },
  { id: 'prop2', address: '123 Maple St, Springfield', houseNumber: 'A2', type: 'Single Room', rentAmount: 950, imageUrl: 'https://picsum.photos/seed/prop2/800/600' },
  { id: 'prop3', address: '456 Oak Ave, Shelbyville', houseNumber: 'B1', type: 'Bedsitter', rentAmount: 1550, imageUrl: 'https://picsum.photos/seed/prop3/800/600' },
  { id: 'prop4', address: '456 Oak Ave, Shelbyville', houseNumber: 'B2', type: 'Bedsitter', rentAmount: 1550, imageUrl: 'https://picsum.photos/seed/prop4/800/600' },
  { id: 'prop5', address: '789 Pine Ln, Capital City', houseNumber: 'C1', type: 'Single Room', rentAmount: 1000, imageUrl: 'https://picsum.photos/seed/prop5/800/600' },
];


const App: React.FC = () => {
  const [properties] = useState<Property[]>(initialProperties);
  const [tenants, setTenants] = useLocalStorage<Tenant[]>('tenants', []);
  const [payments, setPayments] = useLocalStorage<Payment[]>('payments', []);

  const [currentView, setCurrentView] = useState('dashboard'); // dashboard, tenants, tenantDetails
  const [selectedTenant, setSelectedTenant] = useState<Tenant | null>(null);

  const [isTenantFormOpen, setIsTenantFormOpen] = useState(false);
  const [editingTenant, setEditingTenant] = useState<Tenant | null>(null);

  const [isPaymentFormOpen, setIsPaymentFormOpen] = useState(false);
  const [paymentForTenantId, setPaymentForTenantId] = useState<string | null>(null);

  // Tenant handlers
  const handleAddTenantClick = () => {
    setEditingTenant(null);
    setIsTenantFormOpen(true);
  };
  
  const handleEditTenantClick = (tenant: Tenant) => {
    setEditingTenant(tenant);
    setIsTenantFormOpen(true);
  };

  const handleSaveTenant = (tenantData: Tenant) => {
    if (editingTenant) {
      setTenants(prev => prev.map(t => t.id === tenantData.id ? tenantData : t));
    } else {
      setTenants(prev => [...prev, tenantData]);
    }
    setIsTenantFormOpen(false);
    setEditingTenant(null);
    // If we were on a detail page for an edited tenant, update it
    if(selectedTenant && selectedTenant.id === tenantData.id) {
        setSelectedTenant(tenantData);
    }
  };
  
  const handleDeleteTenant = (tenantId: string) => {
    if(window.confirm("Are you sure you want to delete this tenant and all their payments? This cannot be undone.")){
        setTenants(prev => prev.filter(t => t.id !== tenantId));
        setPayments(prev => prev.filter(p => p.tenantId !== tenantId));
        setCurrentView('tenants');
        setSelectedTenant(null);
    }
  };

  const handleToggleDepositStatus = (tenantId: string, refunded: boolean) => {
    const updatedTenants = tenants.map(t => 
      t.id === tenantId ? { ...t, depositRefunded: refunded } : t
    );
    setTenants(updatedTenants);

    if (selectedTenant && selectedTenant.id === tenantId) {
      setSelectedTenant(prev => prev ? { ...prev, depositRefunded: refunded } : null);
    }
  };


  // Payment handlers
  const handleAddPaymentClick = (tenantId: string) => {
    setPaymentForTenantId(tenantId);
    setIsPaymentFormOpen(true);
  };

  const handleSavePayment = (payment: Payment) => {
    setPayments(prev => [...prev, payment]);
    setIsPaymentFormOpen(false);
    setPaymentForTenantId(null);
  };

  // View navigation
  const handleViewTenant = (tenant: Tenant) => {
    setSelectedTenant(tenant);
    setCurrentView('tenantDetails');
  };

  const handleBackToTenants = () => {
    setSelectedTenant(null);
    setCurrentView('tenants');
  };

  const renderContent = () => {
    switch (currentView) {
      case 'tenants':
        return <TenantList 
            tenants={tenants} 
            properties={properties} 
            payments={payments}
            onAddTenant={handleAddTenantClick}
            onViewTenant={handleViewTenant}
        />;
      case 'tenantDetails':
        if (selectedTenant) {
            return <TenantDetails 
                tenant={selectedTenant}
                property={properties.find(p => p.id === selectedTenant.propertyId)}
                payments={payments}
                onBack={handleBackToTenants}
                onEdit={handleEditTenantClick}
                onDelete={handleDeleteTenant}
                onAddPayment={handleAddPaymentClick}
                onToggleDepositStatus={handleToggleDepositStatus}
            />;
        }
        return null;
      case 'dashboard':
      default:
        return <Dashboard tenants={tenants} properties={properties} payments={payments} />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 font-sans">
      <Header currentView={currentView} setCurrentView={setCurrentView} />
      <main className="container mx-auto px-4 sm:px-6 lg:px-8 pb-20 md:pb-0">
          {renderContent()}
      </main>

      <TenantForm 
        isOpen={isTenantFormOpen}
        onClose={() => setIsTenantFormOpen(false)}
        onSave={handleSaveTenant}
        properties={properties}
        initialData={editingTenant}
      />
      
      <PaymentForm
        isOpen={isPaymentFormOpen}
        onClose={() => setIsPaymentFormOpen(false)}
        onSave={handleSavePayment}
        tenantId={paymentForTenantId}
      />
    </div>
  );
};

export default App;