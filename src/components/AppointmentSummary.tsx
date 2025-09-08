import React from 'react';
import { Service, Staff, TimeSlot } from '../types';
import { format } from 'date-fns';
import { tr } from 'date-fns/locale';

interface AppointmentSummaryProps {
  service: Service;
  date: Date;
  timeSlot: TimeSlot;
  staff: Staff | null;
  customerName: string;
  customerPhone: string;
}

const AppointmentSummary: React.FC<AppointmentSummaryProps> = ({
  service,
  date,
  timeSlot,
  staff,
  customerName,
  customerPhone
}) => {
  // Format price
  const formatPrice = (price: number) => {
    return `${price.toLocaleString('tr-TR')}₺`;
  };

  // Format duration
  const formatDuration = (minutes: number) => {
    if (minutes < 60) {
      return `${minutes}dk`;
    }
    
    const hours = Math.floor(minutes / 60);
    const remainingMinutes = minutes % 60;
    
    if (remainingMinutes === 0) {
      return `${hours} saat`;
    }
    
    return `${hours} saat ${remainingMinutes}dk`;
  };

  // Format date
  const formatDate = (date: Date) => {
    return format(date, 'd MMMM yyyy EEEE', { locale: tr });
  };

  // Format phone for display
  const formatPhoneForDisplay = (phone: string) => {
    return `+90 ${phone.slice(0, 3)} ${phone.slice(3, 6)} ${phone.slice(6)}`;
  };

  return (
    <div className="mb-6">
      <h3 className="text-lg font-playfair font-semibold mb-4">Randevu Özeti</h3>
      
      <div className="bg-lightGray p-4 rounded-lg mb-4">
        <div className="space-y-3">
          <div className="flex justify-between">
            <span className="text-gray-600">Hizmet:</span>
            <span className="font-medium">{service.name}</span>
          </div>
          
          <div className="flex justify-between">
            <span className="text-gray-600">Ücret:</span>
            <span className="font-medium text-gold">{formatPrice(service.price)}</span>
          </div>
          
          <div className="flex justify-between">
            <span className="text-gray-600">Süre:</span>
            <span className="font-medium">{formatDuration(service.duration)}</span>
          </div>
          
          <div className="flex justify-between">
            <span className="text-gray-600">Tarih:</span>
            <span className="font-medium">{formatDate(date)}</span>
          </div>
          
          <div className="flex justify-between">
            <span className="text-gray-600">Saat:</span>
            <span className="font-medium">{timeSlot.time}</span>
          </div>
          
          {staff && (
            <div className="flex justify-between">
              <span className="text-gray-600">Personel:</span>
              <span className="font-medium">{staff.name}</span>
            </div>
          )}
          
          <div className="border-t border-gray-300 my-2 pt-2">
            <div className="flex justify-between">
              <span className="text-gray-600">Ad Soyad:</span>
              <span className="font-medium">{customerName}</span>
            </div>
            
            <div className="flex justify-between">
              <span className="text-gray-600">Telefon:</span>
              <span className="font-medium">{formatPhoneForDisplay(customerPhone)}</span>
            </div>
          </div>
        </div>
      </div>
      
      <div className="bg-white border border-mediumGray p-4 rounded-lg">
        <h4 className="font-medium mb-2">İptal Politikası</h4>
        <p className="text-sm text-gray-600">
          Randevunuzu 24 saat öncesine kadar ücretsiz olarak iptal edebilirsiniz. 
          Daha geç iptal işlemleri veya randevuya gelmeme durumunda hizmet bedelinin %50'si tahsil edilir.
        </p>
      </div>
    </div>
  );
};

export default AppointmentSummary;
