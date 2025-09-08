import React from 'react';
import ReactDatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';
import styled from 'styled-components';
import { tr } from 'date-fns/locale';
import { useAppContext } from '../context/AppContext';

interface DatePickerProps {
  selectedDate: Date | null;
  onChange: (date: Date | null) => void;
}

// Custom styling for the date picker
const StyledDatePickerContainer = styled.div`
  .react-datepicker-wrapper,
  .react-datepicker__input-container {
    display: block;
    width: 100%;
  }

  .react-datepicker {
    font-family: 'Inter', sans-serif;
    border-radius: 0.5rem;
    border: 1px solid #e5e7eb;
    box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06);
  }

  .react-datepicker__header {
    background-color: white;
    border-bottom: 1px solid #e5e7eb;
  }

  .react-datepicker__day--selected, 
  .react-datepicker__day--keyboard-selected {
    background-color: #C6A15B !important;
    border-radius: 50%;
  }

  .react-datepicker__day:hover {
    background-color: rgba(198, 161, 91, 0.2);
    border-radius: 50%;
  }

  .react-datepicker__day--disabled {
    color: #ccc;
  }

  .react-datepicker__navigation {
    top: 10px;
  }

  .react-datepicker__day-name, 
  .react-datepicker__day {
    width: 2rem;
    line-height: 2rem;
    margin: 0.2rem;
  }

  .react-datepicker__current-month {
    font-family: 'Playfair Display', serif;
    font-size: 1rem;
    padding: 0.5rem 0;
  }
`;

const DatePicker: React.FC<DatePickerProps> = ({ selectedDate, onChange }) => {
  const { salonInfo } = useAppContext();
  
  const isWeekday = (date: Date) => {
    const day = date.getDay();
    const dayName = ['sunday', 'monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday'][day];
    return !salonInfo.workingHours[dayName].isClosed;
  };

  // Handle date change with the correct typing
  const handleDateChange = (date: Date | null) => {
    onChange(date);
  };

  return (
    <div className="mb-6">
      <label htmlFor="date-picker" className="block text-sm font-medium text-gray-700 mb-1">
        Tarih Seçin
      </label>
      <StyledDatePickerContainer>
        <ReactDatePicker
          id="date-picker"
          selected={selectedDate}
          onChange={handleDateChange}
          minDate={new Date()}
          locale={tr}
          dateFormat="dd MMMM yyyy"
          filterDate={isWeekday}
          placeholderText="Randevu tarihinizi seçin"
          className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-gold focus:border-transparent"
        />
      </StyledDatePickerContainer>
    </div>
  );
};

export default DatePicker;
