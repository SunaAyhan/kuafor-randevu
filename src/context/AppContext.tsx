import React, { createContext, useContext, useState, ReactNode } from 'react';
import { Service, Staff, Appointment, SalonInfo, TimeSlot } from '../types';

interface AppContextType {
  // Data
  services: Service[];
  staff: Staff[];
  appointments: Appointment[];
  salonInfo: SalonInfo;
  
  // Appointment booking state
  selectedService: Service | null;
  setSelectedService: (service: Service | null) => void;
  selectedDate: Date | null;
  setSelectedDate: (date: Date | null) => void;
  selectedTimeSlot: TimeSlot | null;
  setSelectedTimeSlot: (slot: TimeSlot | null) => void;
  selectedStaff: Staff | null;
  setSelectedStaff: (staff: Staff | null) => void;
  customerName: string;
  setCustomerName: (name: string) => void;
  customerPhone: string;
  setCustomerPhone: (phone: string) => void;
  
  // Authentication
  isAuthenticated: boolean;
  login: (username: string, password: string) => boolean;
  logout: () => void;
  
  // Methods
  getAvailableTimeSlots: (date: Date, serviceId: string, staffId?: string) => TimeSlot[];
  createAppointment: () => Promise<Appointment | null>;
  resetBookingState: () => void;
  
  // Admin methods
  updateServices: (services: Service[]) => void;
  updateStaff: (staff: Staff[]) => void;
  updateSalonInfo: (info: SalonInfo) => void;
}

// Default salon information
const defaultSalonInfo: SalonInfo = {
  name: "Elegant Hair Salon",
  logo: "/logo.png", // This will be replaced with our Logo component
  address: "123 Güzellik Caddesi, Istanbul",
  phone: "+90 (212) 555-1234",
  email: "info@eleganthair.com",
  workingHours: {
    monday: { open: "09:00", close: "19:00", isClosed: false },
    tuesday: { open: "09:00", close: "19:00", isClosed: false },
    wednesday: { open: "09:00", close: "19:00", isClosed: false },
    thursday: { open: "09:00", close: "19:00", isClosed: false },
    friday: { open: "09:00", close: "20:00", isClosed: false },
    saturday: { open: "10:00", close: "18:00", isClosed: false },
    sunday: { open: "10:00", close: "16:00", isClosed: true },
  }
};

// Sample services data
const sampleServices: Service[] = [
  {
    id: "1",
    name: "Saç Kesimi",
    price: 200,
    duration: 30,
    description: "Profesyonel saç kesimi hizmeti"
  },
  {
    id: "2",
    name: "Boya",
    price: 600,
    duration: 90,
    description: "Tek renk boya uygulaması"
  },
  {
    id: "3",
    name: "Fön",
    price: 150,
    duration: 20,
    description: "Saç şekillendirme ve fön"
  },
  {
    id: "4",
    name: "Saç Bakımı",
    price: 350,
    duration: 45,
    description: "Saç bakım masajı ve özel bakım ürünleri"
  }
];

// Sample staff data
const sampleStaff: Staff[] = [
  {
    id: "1",
    name: "Ayşe Yılmaz",
    position: "Kıdemli Stilist",
    services: ["1", "2", "3", "4"]
  },
  {
    id: "2",
    name: "Mehmet Demir",
    position: "Renk Uzmanı",
    services: ["2", "3", "4"]
  },
  {
    id: "3",
    name: "Zeynep Kaya",
    position: "Saç Stilisti",
    services: ["1", "3", "4"]
  }
];

// Sample appointments data
const sampleAppointments: Appointment[] = [];

// Create context with default value
const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  // Data state
  const [services, setServices] = useState<Service[]>(sampleServices);
  const [staff, setStaff] = useState<Staff[]>(sampleStaff);
  const [appointments, setAppointments] = useState<Appointment[]>(sampleAppointments);
  const [salonInfo, setSalonInfo] = useState<SalonInfo>(defaultSalonInfo);
  
  // Authentication state
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  
  // Admin credentials - in a real app, these would be securely stored on a server
  const adminCredentials = {
    username: "admin",
    password: "1234"
  };
  
  // Appointment booking state
  const [selectedService, setSelectedService] = useState<Service | null>(null);
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [selectedTimeSlot, setSelectedTimeSlot] = useState<TimeSlot | null>(null);
  const [selectedStaff, setSelectedStaff] = useState<Staff | null>(null);
  const [customerName, setCustomerName] = useState<string>('');
  const [customerPhone, setCustomerPhone] = useState<string>('');
  
  // Authentication methods
  const login = (username: string, password: string): boolean => {
    if (username === adminCredentials.username && password === adminCredentials.password) {
      setIsAuthenticated(true);
      return true;
    }
    return false;
  };
  
  const logout = () => {
    setIsAuthenticated(false);
  };
  
  // Generate available time slots based on selected date, service, and staff
  const getAvailableTimeSlots = (date: Date, serviceId: string, staffId?: string): TimeSlot[] => {
    // This is a simplified implementation
    // In a real application, this would check against existing appointments
    
    const dayOfWeekMap: { [key: number]: string } = {
      0: 'sunday',
      1: 'monday',
      2: 'tuesday',
      3: 'wednesday',
      4: 'thursday',
      5: 'friday',
      6: 'saturday'
    };
    
    const dayOfWeek = dayOfWeekMap[date.getDay()];
    const { open, close, isClosed } = salonInfo.workingHours[dayOfWeek];
    
    if (isClosed) {
      return [];
    }
    
    const slots: TimeSlot[] = [];
    const openHour = parseInt(open.split(':')[0]);
    const closeHour = parseInt(close.split(':')[0]);
    
    for (let hour = openHour; hour < closeHour; hour++) {
      const time = `${hour.toString().padStart(2, '0')}:00`;
      slots.push({
        id: `${date.toISOString().split('T')[0]}-${time}`,
        time,
        isAvailable: Math.random() > 0.3 // Randomly mark some slots as unavailable
      });
      
      if (hour !== closeHour - 1) {
        const halfHourTime = `${hour.toString().padStart(2, '0')}:30`;
        slots.push({
          id: `${date.toISOString().split('T')[0]}-${halfHourTime}`,
          time: halfHourTime,
          isAvailable: Math.random() > 0.3
        });
      }
    }
    
    return slots;
  };
  
  // Create a new appointment
  const createAppointment = async (): Promise<Appointment | null> => {
    if (!selectedService || !selectedDate || !selectedTimeSlot || !customerName || !customerPhone) {
      return null;
    }
    
    const newAppointment: Appointment = {
      id: Date.now().toString(),
      customerName,
      customerPhone,
      serviceId: selectedService.id,
      serviceName: selectedService.name,
      staffId: selectedStaff?.id,
      staffName: selectedStaff?.name,
      date: selectedDate.toISOString().split('T')[0],
      time: selectedTimeSlot.time,
      status: 'pending',
      createdAt: new Date().toISOString()
    };
    
    // In a real app, you would save this to a database
    setAppointments([...appointments, newAppointment]);
    
    return newAppointment;
  };
  
  // Reset booking state after appointment is created
  const resetBookingState = () => {
    setSelectedService(null);
    setSelectedDate(null);
    setSelectedTimeSlot(null);
    setSelectedStaff(null);
    setCustomerName('');
    setCustomerPhone('');
  };
  
  // Admin methods for updating data
  const updateServices = (updatedServices: Service[]) => {
    setServices(updatedServices);
  };
  
  const updateStaff = (updatedStaff: Staff[]) => {
    setStaff(updatedStaff);
  };
  
  const updateSalonInfo = (updatedInfo: SalonInfo) => {
    setSalonInfo(updatedInfo);
  };
  
  return (
    <AppContext.Provider value={{
      // Data
      services,
      staff,
      appointments,
      salonInfo,
      
      // Authentication
      isAuthenticated,
      login,
      logout,
      
      // Appointment booking state
      selectedService,
      setSelectedService,
      selectedDate,
      setSelectedDate,
      selectedTimeSlot,
      setSelectedTimeSlot,
      selectedStaff,
      setSelectedStaff,
      customerName,
      setCustomerName,
      customerPhone,
      setCustomerPhone,
      
      // Methods
      getAvailableTimeSlots,
      createAppointment,
      resetBookingState,
      
      // Admin methods
      updateServices,
      updateStaff,
      updateSalonInfo
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useAppContext = (): AppContextType => {
  const context = useContext(AppContext);
  
  if (context === undefined) {
    throw new Error('useAppContext must be used within an AppProvider');
  }
  
  return context;
};
