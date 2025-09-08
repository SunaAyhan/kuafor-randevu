import React from 'react';

interface CustomerInfoFormProps {
  name: string;
  setName: (name: string) => void;
  phone: string;
  setPhone: (phone: string) => void;
}

const CustomerInfoForm: React.FC<CustomerInfoFormProps> = ({
  name,
  setName,
  phone,
  setPhone
}) => {
  // Format phone number as user types
  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value.replace(/\D/g, ''); // Remove non-digits
    if (value.length <= 10) {
      setPhone(value);
    }
  };

  // Format the phone for display
  const formatPhoneForDisplay = (phone: string) => {
    if (phone.length <= 3) return phone;
    if (phone.length <= 6) return `${phone.slice(0, 3)} ${phone.slice(3)}`;
    return `${phone.slice(0, 3)} ${phone.slice(3, 6)} ${phone.slice(6)}`;
  };

  return (
    <div className="mb-6">
      <h3 className="text-sm font-medium text-gray-700 mb-3">Kişisel Bilgiler</h3>
      <div className="space-y-4">
        <div>
          <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">
            İsim Soyisim
          </label>
          <input
            type="text"
            id="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-gold focus:border-transparent"
            placeholder="İsim Soyisim"
            required
          />
        </div>
        
        <div>
          <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-1">
            Telefon Numarası
          </label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
              <span className="text-gray-500">+90</span>
            </div>
            <input
              type="tel"
              id="phone"
              value={formatPhoneForDisplay(phone)}
              onChange={handlePhoneChange}
              className="w-full p-3 pl-12 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-gold focus:border-transparent"
              placeholder="555 123 4567"
              required
            />
          </div>
          <p className="mt-1 text-xs text-gray-500">
            Onay mesajı ve hatırlatma bu numaraya gönderilecektir
          </p>
        </div>
      </div>
    </div>
  );
};

export default CustomerInfoForm;
