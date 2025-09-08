import React from 'react';
import { Staff } from '../types';

interface StaffSelectorProps {
  staff: Staff[];
  selectedStaff: Staff | null;
  onSelectStaff: (staff: Staff | null) => void;
  serviceId: string;
}

const StaffSelector: React.FC<StaffSelectorProps> = ({ 
  staff, 
  selectedStaff, 
  onSelectStaff,
  serviceId
}) => {
  // Filter staff members who can perform the selected service
  const availableStaff = staff.filter(
    (member) => !serviceId || member.services?.includes(serviceId)
  );

  if (availableStaff.length === 0) {
    return (
      <div className="text-center p-6 bg-lightGray rounded-md">
        <p className="text-gray-600">Bu hizmet için uygun personel bulunamadı.</p>
      </div>
    );
  }

  return (
    <div className="mb-6">
      <div className="flex justify-between items-center mb-3">
        <h3 className="text-sm font-medium text-gray-700">Personel Seçin (Opsiyonel)</h3>
        <button 
          className="text-xs text-gold underline"
          onClick={() => onSelectStaff(null)}
        >
          Fark etmez
        </button>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
        {availableStaff.map((member) => (
          <div
            key={member.id}
            onClick={() => onSelectStaff(member)}
            className={`
              border rounded-lg p-4 cursor-pointer transition-all
              ${selectedStaff?.id === member.id 
                ? 'border-gold bg-gold bg-opacity-5' 
                : 'border-gray-200 hover:border-gold'
              }
            `}
          >
            <div className="flex items-center">
              <div className="flex-shrink-0 h-12 w-12 bg-gray-200 rounded-full overflow-hidden">
                {member.image ? (
                  <img 
                    src={member.image} 
                    alt={member.name} 
                    className="h-full w-full object-cover"
                    onError={(e) => {
                      // Fallback if image doesn't load
                      (e.target as HTMLImageElement).src = 'https://via.placeholder.com/48?text=S';
                    }}
                  />
                ) : (
                  <div className="h-full w-full flex items-center justify-center bg-gray-300 text-gray-600 font-medium">
                    {member.name.charAt(0)}
                  </div>
                )}
              </div>
              <div className="ml-3">
                <h4 className="text-sm font-medium text-gray-900">{member.name}</h4>
                <p className="text-xs text-gray-500">{member.position}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default StaffSelector;
