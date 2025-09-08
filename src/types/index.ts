export interface Service {
  id: string;
  name: string;
  price: number;
  duration: number; // in minutes
  description?: string;
}

export interface Staff {
  id: string;
  name: string;
  position: string;
  image?: string;
  services?: string[]; // Service IDs that this staff member can perform
}

export interface TimeSlot {
  id: string;
  time: string; // format "HH:MM"
  isAvailable: boolean;
}

export interface Appointment {
  id: string;
  customerId?: string;
  customerName: string;
  customerPhone: string;
  serviceId: string;
  serviceName: string;
  staffId?: string;
  staffName?: string;
  date: string; // format "YYYY-MM-DD"
  time: string; // format "HH:MM"
  status: 'pending' | 'confirmed' | 'completed' | 'cancelled';
  createdAt: string; // ISO date string
}

export interface Customer {
  id: string;
  name: string;
  phone: string;
  email?: string;
  appointments?: string[]; // Appointment IDs
}

export interface SalonInfo {
  name: string;
  logo: string;
  address: string;
  phone: string;
  email: string;
  workingHours: {
    [key: string]: { // day of week
      open: string; // format "HH:MM"
      close: string; // format "HH:MM"
      isClosed: boolean;
    }
  };
}
