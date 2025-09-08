import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';
import ServiceCard from '../components/ServiceCard';
import DatePicker from '../components/DatePicker';
import TimeSlotSelector from '../components/TimeSlotSelector';
import StaffSelector from '../components/StaffSelector';
import CustomerInfoForm from '../components/CustomerInfoForm';
import AppointmentSummary from '../components/AppointmentSummary';
import { TimeSlot } from '../types';

enum BookingStep {
  SERVICE_SELECTION = 0,
  DATE_SELECTION = 1,
  TIME_SELECTION = 2,
  STAFF_SELECTION = 3,
  CUSTOMER_INFO = 4,
  SUMMARY = 5,
  CONFIRMATION = 6
}

const AppointmentPage: React.FC = () => {
  const navigate = useNavigate();
  const {
    services,
    staff,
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
    getAvailableTimeSlots,
    createAppointment,
    resetBookingState
  } = useAppContext();
  
  const [currentStep, setCurrentStep] = useState<BookingStep>(BookingStep.SERVICE_SELECTION);
  const [availableSlots, setAvailableSlots] = useState<TimeSlot[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  
  // Handle service selection
  const handleServiceSelect = (service: any) => {
    setSelectedService(service);
    setCurrentStep(BookingStep.DATE_SELECTION);
  };
  
  // Handle date selection
  const handleDateSelect = (date: Date | null) => {
    setSelectedDate(date);
    
    if (date && selectedService) {
      const slots = getAvailableTimeSlots(date, selectedService.id, selectedStaff?.id);
      setAvailableSlots(slots);
      
      if (slots.length > 0) {
        setCurrentStep(BookingStep.TIME_SELECTION);
      }
    }
  };
  
  // Handle time slot selection
  const handleTimeSlotSelect = (slot: TimeSlot) => {
    setSelectedTimeSlot(slot);
    setCurrentStep(BookingStep.STAFF_SELECTION);
  };
  
  // Handle staff selection
  const handleStaffSelect = (staff: any) => {
    setSelectedStaff(staff);
    setCurrentStep(BookingStep.CUSTOMER_INFO);
  };
  
  // Handle submission of customer info
  const handleCustomerInfoSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!customerName.trim()) {
      setError('Lütfen isim ve soyisim giriniz');
      return;
    }
    
    if (customerPhone.length < 10) {
      setError('Lütfen geçerli bir telefon numarası giriniz');
      return;
    }
    
    setError(null);
    setCurrentStep(BookingStep.SUMMARY);
  };
  
  // Handle appointment confirmation
  const handleConfirmAppointment = async () => {
    if (!selectedService || !selectedDate || !selectedTimeSlot || !customerName || !customerPhone) {
      setError('Tüm bilgileri doldurduğunuzdan emin olun');
      return;
    }
    
    setIsSubmitting(true);
    setError(null);
    
    try {
      const appointment = await createAppointment();
      
      if (appointment) {
        setCurrentStep(BookingStep.CONFIRMATION);
      } else {
        setError('Randevu oluşturulurken bir hata oluştu');
      }
    } catch (err) {
      setError('Bir hata oluştu, lütfen tekrar deneyin');
      console.error(err);
    } finally {
      setIsSubmitting(false);
    }
  };
  
  // Handle booking another appointment
  const handleBookAnother = () => {
    resetBookingState();
    setCurrentStep(BookingStep.SERVICE_SELECTION);
  };
  
  // Handle going back to home
  const handleGoToHome = () => {
    resetBookingState();
    navigate('/');
  };
  
  // Render current step content
  const renderStepContent = () => {
    switch (currentStep) {
      case BookingStep.SERVICE_SELECTION:
        return (
          <div>
            <h2 className="text-2xl font-playfair font-semibold mb-6">Hizmet Seçin</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {services.map((service) => (
                <ServiceCard
                  key={service.id}
                  service={service}
                  onClick={handleServiceSelect}
                  isSelected={selectedService?.id === service.id}
                />
              ))}
            </div>
          </div>
        );
      
      case BookingStep.DATE_SELECTION:
      case BookingStep.TIME_SELECTION:
        return (
          <div>
            <button 
              onClick={() => setCurrentStep(BookingStep.SERVICE_SELECTION)}
              className="flex items-center text-gold mb-6"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-1" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M9.707 14.707a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414l4-4a1 1 0 011.414 1.414L7.414 9H15a1 1 0 110 2H7.414l2.293 2.293a1 1 0 010 1.414z" clipRule="evenodd" />
              </svg>
              Hizmet seçimine dön
            </button>
            
            <h2 className="text-2xl font-playfair font-semibold mb-6">
              Tarih ve Saat Seçin
            </h2>
            
            <div className="bg-white rounded-lg p-6 shadow-sm border border-gray-100">
              <div className="mb-4">
                <h3 className="font-medium">Seçilen Hizmet:</h3>
                <div className="flex justify-between items-center mt-1">
                  <span>{selectedService?.name}</span>
                  <span className="text-gold font-bold">{selectedService?.price.toLocaleString('tr-TR')}₺</span>
                </div>
              </div>
              
              <DatePicker
                selectedDate={selectedDate}
                onChange={handleDateSelect}
              />
              
              {currentStep === BookingStep.TIME_SELECTION && (
                <TimeSlotSelector
                  slots={availableSlots}
                  selectedSlot={selectedTimeSlot}
                  onSelectSlot={handleTimeSlotSelect}
                />
              )}
            </div>
          </div>
        );
      
      case BookingStep.STAFF_SELECTION:
        return (
          <div>
            <button 
              onClick={() => setCurrentStep(BookingStep.TIME_SELECTION)}
              className="flex items-center text-gold mb-6"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-1" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M9.707 14.707a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414l4-4a1 1 0 011.414 1.414L7.414 9H15a1 1 0 110 2H7.414l2.293 2.293a1 1 0 010 1.414z" clipRule="evenodd" />
              </svg>
              Tarih ve saat seçimine dön
            </button>
            
            <h2 className="text-2xl font-playfair font-semibold mb-6">
              Personel Seçin
            </h2>
            
            <div className="bg-white rounded-lg p-6 shadow-sm border border-gray-100">
              <StaffSelector
                staff={staff}
                selectedStaff={selectedStaff}
                onSelectStaff={handleStaffSelect}
                serviceId={selectedService?.id || ''}
              />
            </div>
          </div>
        );
      
      case BookingStep.CUSTOMER_INFO:
        return (
          <div>
            <button 
              onClick={() => setCurrentStep(BookingStep.STAFF_SELECTION)}
              className="flex items-center text-gold mb-6"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-1" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M9.707 14.707a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414l4-4a1 1 0 011.414 1.414L7.414 9H15a1 1 0 110 2H7.414l2.293 2.293a1 1 0 010 1.414z" clipRule="evenodd" />
              </svg>
              Personel seçimine dön
            </button>
            
            <h2 className="text-2xl font-playfair font-semibold mb-6">
              İletişim Bilgileriniz
            </h2>
            
            <div className="bg-white rounded-lg p-6 shadow-sm border border-gray-100">
              <form onSubmit={handleCustomerInfoSubmit}>
                <CustomerInfoForm
                  name={customerName}
                  setName={setCustomerName}
                  phone={customerPhone}
                  setPhone={setCustomerPhone}
                />
                
                {error && (
                  <div className="mb-4 p-3 bg-red-50 text-red-700 rounded-md">
                    {error}
                  </div>
                )}
                
                <button 
                  type="submit"
                  className="btn btn-primary w-full"
                >
                  Devam Et
                </button>
              </form>
            </div>
          </div>
        );
      
      case BookingStep.SUMMARY:
        if (!selectedService || !selectedDate || !selectedTimeSlot) {
          return <div>Hata: Eksik bilgiler</div>;
        }
        
        return (
          <div>
            <button 
              onClick={() => setCurrentStep(BookingStep.CUSTOMER_INFO)}
              className="flex items-center text-gold mb-6"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-1" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M9.707 14.707a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414l4-4a1 1 0 011.414 1.414L7.414 9H15a1 1 0 110 2H7.414l2.293 2.293a1 1 0 010 1.414z" clipRule="evenodd" />
              </svg>
              Bilgilerinizi düzenleyin
            </button>
            
            <h2 className="text-2xl font-playfair font-semibold mb-6">
              Randevu Bilgilerinizi Onaylayın
            </h2>
            
            <div className="bg-white rounded-lg p-6 shadow-sm border border-gray-100">
              <AppointmentSummary
                service={selectedService}
                date={selectedDate}
                timeSlot={selectedTimeSlot}
                staff={selectedStaff}
                customerName={customerName}
                customerPhone={customerPhone}
              />
              
              {error && (
                <div className="mb-4 p-3 bg-red-50 text-red-700 rounded-md">
                  {error}
                </div>
              )}
              
              <button 
                onClick={handleConfirmAppointment}
                disabled={isSubmitting}
                className="btn btn-primary w-full"
              >
                {isSubmitting ? 'İşleniyor...' : 'Randevuyu Onayla'}
              </button>
            </div>
          </div>
        );
      
      case BookingStep.CONFIRMATION:
        return (
          <div className="text-center py-8">
            <div className="bg-green-50 rounded-full h-20 w-20 flex items-center justify-center mx-auto mb-6">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-green-500" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
              </svg>
            </div>
            
            <h2 className="text-2xl font-playfair font-semibold mb-2">
              Randevunuz Oluşturuldu!
            </h2>
            
            <p className="text-gray-600 mb-8">
              Randevu onayınız SMS ile gönderilecektir.
            </p>
            
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <button 
                onClick={handleBookAnother}
                className="btn btn-outline"
              >
                Başka Randevu Al
              </button>
              
              <button 
                onClick={handleGoToHome}
                className="btn btn-primary"
              >
                Ana Sayfaya Dön
              </button>
            </div>
          </div>
        );
      
      default:
        return null;
    }
  };
  
  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      {renderStepContent()}
    </div>
  );
};

export default AppointmentPage;
