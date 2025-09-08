import React from 'react';
import { Service } from '../types';

interface ServiceCardProps {
  service: Service;
  onClick: (service: Service) => void;
  isSelected?: boolean;
}

const ServiceCard: React.FC<ServiceCardProps> = ({ service, onClick, isSelected = false }) => {
  const formatPrice = (price: number) => {
    return `${price.toLocaleString('tr-TR')}₺`;
  };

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

  return (
    <div 
      className={`card border-2 transition-all cursor-pointer hover:shadow-lg ${
        isSelected ? 'border-gold bg-gold bg-opacity-5' : 'border-transparent hover:border-gold'
      }`}
      onClick={() => onClick(service)}
    >
      <h3 className="font-playfair text-xl font-semibold mb-2">{service.name}</h3>
      
      {service.description && (
        <p className="text-gray-600 text-sm mb-4">{service.description}</p>
      )}
      
      <div className="flex justify-between items-center">
        <span className="text-gold font-bold text-lg">{formatPrice(service.price)}</span>
        <span className="text-gray-500 text-sm">{formatDuration(service.duration)}</span>
      </div>
      
      {isSelected && (
        <div className="mt-3 pt-3 border-t border-gold border-opacity-30">
          <div className="flex justify-end">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gold" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
            </svg>
          </div>
        </div>
      )}
    </div>
  );
};

export default ServiceCard;
