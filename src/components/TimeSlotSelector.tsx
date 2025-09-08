import React from 'react';
import { TimeSlot } from '../types';

interface TimeSlotSelectorProps {
  slots: TimeSlot[];
  selectedSlot: TimeSlot | null;
  onSelectSlot: (slot: TimeSlot) => void;
}

const TimeSlotSelector: React.FC<TimeSlotSelectorProps> = ({ 
  slots, 
  selectedSlot, 
  onSelectSlot 
}) => {
  if (slots.length === 0) {
    return (
      <div className="text-center p-6 bg-lightGray rounded-md">
        <p className="text-gray-600">Bu tarih için uygun saat bulunamadı.</p>
        <p className="text-gray-500 text-sm mt-1">Lütfen başka bir tarih seçin.</p>
      </div>
    );
  }

  return (
    <div className="mb-6">
      <h3 className="text-sm font-medium text-gray-700 mb-3">Uygun Saatler</h3>
      <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 gap-2">
        {slots.map((slot) => (
          <button
            key={slot.id}
            onClick={() => slot.isAvailable && onSelectSlot(slot)}
            disabled={!slot.isAvailable}
            className={`
              py-2 px-3 text-center text-sm rounded-md transition-colors
              ${!slot.isAvailable 
                ? 'slot-filled' 
                : selectedSlot?.id === slot.id 
                  ? 'slot-selected'
                  : 'slot-empty'
              }
            `}
          >
            {slot.time}
          </button>
        ))}
      </div>
    </div>
  );
};

export default TimeSlotSelector;
