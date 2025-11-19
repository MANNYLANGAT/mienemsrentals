export interface Property {
  id: string;
  address: string;
  houseNumber: string;
  type: 'Bedsitter' | 'Single Room';
  rentAmount: number;
  imageUrl: string;
}

export interface Tenant {
  id: string;
  name: string;
  email: string;
  phone: string;
  propertyId: string;
  moveInDate: string; 
  leaseEndDate: string;
  deposit: number;
  depositRefunded: boolean;
}

export interface Payment {
  id: string;
  tenantId: string;
  amount: number;
  date: string; 
  notes?: string;
}