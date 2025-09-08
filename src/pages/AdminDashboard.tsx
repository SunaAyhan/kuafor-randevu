import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';
import { Appointment, Service, Staff, SalonInfo } from '../types';
import { format } from 'date-fns';
import { tr } from 'date-fns/locale';

const AdminDashboard: React.FC = () => {
  const { appointments, services, staff, salonInfo, updateServices, updateStaff, updateSalonInfo, logout } = useAppContext();
  const navigate = useNavigate();
  const [view, setView] = useState<'daily' | 'weekly' | 'services' | 'staff' | 'hours'>('daily');
  
  // Editing state
  const [editingService, setEditingService] = useState<Service | null>(null);
  const [editingStaff, setEditingStaff] = useState<Staff | null>(null);
  const [editingHours, setEditingHours] = useState(false);
  const [tempServices, setTempServices] = useState<Service[]>(services);
  const [tempStaff, setTempStaff] = useState<Staff[]>(staff);
  const [tempSalonInfo, setTempSalonInfo] = useState<SalonInfo>(salonInfo);
  
  // Handle logout
  const handleLogout = () => {
    logout();
    navigate('/admin/login');
  };
  
  // Mock statistics for demonstration
  const stats = {
    totalAppointments: appointments.length,
    completedAppointments: appointments.filter(a => a.status === 'completed').length,
    cancelledAppointments: appointments.filter(a => a.status === 'cancelled').length,
    noShowAppointments: 2, // Mock data
    occupancyRate: appointments.length > 0 ? 75 : 0, // Mock data
  };
  
  // Get today's appointments
  const today = new Date().toISOString().split('T')[0];
  const todayAppointments = appointments.filter(appointment => appointment.date === today);
  
  // Get this week's appointments
  const getWeekStart = () => {
    const now = new Date();
    const dayOfWeek = now.getDay(); // 0 = Sunday, 1 = Monday, etc.
    const diff = now.getDate() - dayOfWeek + (dayOfWeek === 0 ? -6 : 1); // Adjust for starting on Monday
    return new Date(now.setDate(diff)).toISOString().split('T')[0];
  };
  
  const weekStart = getWeekStart();
  const weekAppointments = appointments.filter(appointment => appointment.date >= weekStart);
  
  // Format date
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return format(date, 'd MMMM yyyy', { locale: tr });
  };
  
  // Get status badge class
  const getStatusBadgeClass = (status: string) => {
    switch (status) {
      case 'pending':
        return 'bg-yellow-100 text-yellow-800';
      case 'confirmed':
        return 'bg-blue-100 text-blue-800';
      case 'completed':
        return 'bg-green-100 text-green-800';
      case 'cancelled':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  // Handle service changes
  const handleServiceChange = (id: string, field: keyof Service, value: any) => {
    setTempServices(prevServices => 
      prevServices.map(service => 
        service.id === id ? { ...service, [field]: field === 'price' || field === 'duration' ? Number(value) : value } : service
      )
    );
  };

  // Handle staff changes
  const handleStaffChange = (id: string, field: keyof Staff, value: any) => {
    setTempStaff(prevStaff => 
      prevStaff.map(staffMember => 
        staffMember.id === id ? { ...staffMember, [field]: value } : staffMember
      )
    );
  };

  // Handle working hours changes
  const handleHoursChange = (day: string, field: 'open' | 'close' | 'isClosed', value: any) => {
    setTempSalonInfo(prevInfo => ({
      ...prevInfo,
      workingHours: {
        ...prevInfo.workingHours,
        [day]: {
          ...prevInfo.workingHours[day],
          [field]: field === 'isClosed' ? value === 'true' : value
        }
      }
    }));
  };

  // Save changes for services
  const saveServicesChanges = () => {
    updateServices(tempServices);
    setEditingService(null);
  };

  // Save changes for staff
  const saveStaffChanges = () => {
    updateStaff(tempStaff);
    setEditingStaff(null);
  };

  // Save changes for working hours
  const saveHoursChanges = () => {
    updateSalonInfo(tempSalonInfo);
    setEditingHours(false);
  };

  // Add new service
  const addNewService = () => {
    const newService: Service = {
      id: Date.now().toString(),
      name: "Yeni Hizmet",
      price: 0,
      duration: 30,
      description: "Hizmet açıklaması"
    };
    setTempServices([...tempServices, newService]);
    setEditingService(newService);
  };

  // Add new staff
  const addNewStaff = () => {
    const newStaff: Staff = {
      id: Date.now().toString(),
      name: "Yeni Personel",
      position: "Pozisyon",
      services: []
    };
    setTempStaff([...tempStaff, newStaff]);
    setEditingStaff(newStaff);
  };

  // Delete service
  const deleteService = (id: string) => {
    setTempServices(tempServices.filter(service => service.id !== id));
  };

  // Delete staff
  const deleteStaff = (id: string) => {
    setTempStaff(tempStaff.filter(staffMember => staffMember.id !== id));
  };

  // Cancel editing
  const cancelEditing = () => {
    setTempServices(services);
    setTempStaff(staff);
    setTempSalonInfo(salonInfo);
    setEditingService(null);
    setEditingStaff(null);
    setEditingHours(false);
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-playfair font-bold text-dark">Yönetici Paneli</h1>
        <button
          onClick={handleLogout}
          className="px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700 focus:outline-none"
        >
          Çıkış Yap
        </button>
      </div>
      
      {/* Navigation Tabs */}
      <div className="flex flex-wrap mb-8 border-b border-gray-200">
        <button
          onClick={() => setView('daily')}
          className={`px-4 py-2 font-medium ${view === 'daily' ? 'text-gold border-b-2 border-gold' : 'text-gray-500 hover:text-gold'}`}
        >
          Günlük Randevular
        </button>
        <button
          onClick={() => setView('weekly')}
          className={`px-4 py-2 font-medium ${view === 'weekly' ? 'text-gold border-b-2 border-gold' : 'text-gray-500 hover:text-gold'}`}
        >
          Haftalık Randevular
        </button>
        <button
          onClick={() => setView('services')}
          className={`px-4 py-2 font-medium ${view === 'services' ? 'text-gold border-b-2 border-gold' : 'text-gray-500 hover:text-gold'}`}
        >
          Hizmetler ve Ücretler
        </button>
        <button
          onClick={() => setView('staff')}
          className={`px-4 py-2 font-medium ${view === 'staff' ? 'text-gold border-b-2 border-gold' : 'text-gray-500 hover:text-gold'}`}
        >
          Personel
        </button>
        <button
          onClick={() => setView('hours')}
          className={`px-4 py-2 font-medium ${view === 'hours' ? 'text-gold border-b-2 border-gold' : 'text-gray-500 hover:text-gold'}`}
        >
          Çalışma Saatleri
        </button>
      </div>
      
      {/* Stats Cards */}
      {(view === 'daily' || view === 'weekly') && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-white p-6 rounded-lg shadow-md">
            <div className="text-sm text-gray-500 mb-1">Toplam Randevu</div>
            <div className="text-2xl font-bold">{stats.totalAppointments}</div>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-md">
            <div className="text-sm text-gray-500 mb-1">Tamamlanan</div>
            <div className="text-2xl font-bold text-green-600">{stats.completedAppointments}</div>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-md">
            <div className="text-sm text-gray-500 mb-1">İptal Edilen</div>
            <div className="text-2xl font-bold text-red-600">{stats.cancelledAppointments}</div>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-md">
            <div className="text-sm text-gray-500 mb-1">Doluluk Oranı</div>
            <div className="text-2xl font-bold text-blue-600">{stats.occupancyRate}%</div>
          </div>
        </div>
      )}
      
      {/* Daily Appointments View */}
      {view === 'daily' && (
        <div className="bg-white rounded-lg shadow-md overflow-hidden">
          <div className="px-6 py-4 bg-gray-50 border-b border-gray-200">
            <h2 className="text-xl font-semibold">Günlük Randevular</h2>
            <p className="text-sm text-gray-600">{formatDate(today)}</p>
          </div>
          
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Müşteri</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Hizmet</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Personel</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Saat</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Durum</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">İşlemler</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {todayAppointments.length > 0 ? (
                  todayAppointments.map((appointment) => (
                    <tr key={appointment.id}>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="font-medium text-gray-900">{appointment.customerName}</div>
                        <div className="text-sm text-gray-500">{appointment.customerPhone}</div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm text-gray-900">{appointment.serviceName}</div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm text-gray-900">{appointment.staffName}</div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm text-gray-900">{appointment.time}</div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${getStatusBadgeClass(appointment.status)}`}>
                          {appointment.status === 'pending' && 'Bekliyor'}
                          {appointment.status === 'confirmed' && 'Onaylandı'}
                          {appointment.status === 'completed' && 'Tamamlandı'}
                          {appointment.status === 'cancelled' && 'İptal Edildi'}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                        <button className="text-indigo-600 hover:text-indigo-900 mr-3">Düzenle</button>
                        <button className="text-red-600 hover:text-red-900">İptal Et</button>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={6} className="px-6 py-4 text-center text-gray-500">
                      Bugün için randevu bulunamadı.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}
      
      {/* Weekly Appointments View */}
      {view === 'weekly' && (
        <div className="bg-white rounded-lg shadow-md overflow-hidden">
          <div className="px-6 py-4 bg-gray-50 border-b border-gray-200">
            <h2 className="text-xl font-semibold">Haftalık Randevular</h2>
            <p className="text-sm text-gray-600">Başlangıç: {formatDate(weekStart)}</p>
          </div>
          
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Tarih</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Müşteri</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Hizmet</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Personel</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Saat</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Durum</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {weekAppointments.length > 0 ? (
                  weekAppointments.map((appointment) => (
                    <tr key={appointment.id}>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm text-gray-900">{formatDate(appointment.date)}</div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="font-medium text-gray-900">{appointment.customerName}</div>
                        <div className="text-sm text-gray-500">{appointment.customerPhone}</div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm text-gray-900">{appointment.serviceName}</div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm text-gray-900">{appointment.staffName}</div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm text-gray-900">{appointment.time}</div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${getStatusBadgeClass(appointment.status)}`}>
                          {appointment.status === 'pending' && 'Bekliyor'}
                          {appointment.status === 'confirmed' && 'Onaylandı'}
                          {appointment.status === 'completed' && 'Tamamlandı'}
                          {appointment.status === 'cancelled' && 'İptal Edildi'}
                        </span>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={6} className="px-6 py-4 text-center text-gray-500">
                      Bu hafta için randevu bulunamadı.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}
      
      {/* Services Management View */}
      {view === 'services' && (
        <div className="bg-white rounded-lg shadow-md overflow-hidden">
          <div className="px-6 py-4 bg-gray-50 border-b border-gray-200 flex justify-between items-center">
            <h2 className="text-xl font-semibold">Hizmetler ve Ücretler</h2>
            <button 
              onClick={addNewService}
              className="px-4 py-2 bg-gold text-white rounded-md hover:bg-gold-dark"
            >
              Yeni Hizmet Ekle
            </button>
          </div>
          
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Hizmet Adı</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Ücret (₺)</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Süre (dk)</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Açıklama</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">İşlemler</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {tempServices.map((service) => (
                  <tr key={service.id}>
                    <td className="px-6 py-4 whitespace-nowrap">
                      {editingService && editingService.id === service.id ? (
                        <input
                          type="text"
                          value={service.name}
                          onChange={(e) => handleServiceChange(service.id, 'name', e.target.value)}
                          className="border border-gray-300 rounded-md px-3 py-1 w-full"
                        />
                      ) : (
                        <div className="text-sm text-gray-900">{service.name}</div>
                      )}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      {editingService && editingService.id === service.id ? (
                        <input
                          type="number"
                          value={service.price}
                          onChange={(e) => handleServiceChange(service.id, 'price', e.target.value)}
                          className="border border-gray-300 rounded-md px-3 py-1 w-full"
                        />
                      ) : (
                        <div className="text-sm text-gray-900">{service.price}</div>
                      )}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      {editingService && editingService.id === service.id ? (
                        <input
                          type="number"
                          value={service.duration}
                          onChange={(e) => handleServiceChange(service.id, 'duration', e.target.value)}
                          className="border border-gray-300 rounded-md px-3 py-1 w-full"
                        />
                      ) : (
                        <div className="text-sm text-gray-900">{service.duration}</div>
                      )}
                    </td>
                    <td className="px-6 py-4">
                      {editingService && editingService.id === service.id ? (
                        <textarea
                          value={service.description || ''}
                          onChange={(e) => handleServiceChange(service.id, 'description', e.target.value)}
                          className="border border-gray-300 rounded-md px-3 py-1 w-full"
                          rows={2}
                        />
                      ) : (
                        <div className="text-sm text-gray-900">{service.description}</div>
                      )}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                      {editingService && editingService.id === service.id ? (
                        <>
                          <button 
                            onClick={saveServicesChanges} 
                            className="text-green-600 hover:text-green-900 mr-3"
                          >
                            Kaydet
                          </button>
                          <button 
                            onClick={cancelEditing} 
                            className="text-gray-600 hover:text-gray-900"
                          >
                            İptal
                          </button>
                        </>
                      ) : (
                        <>
                          <button 
                            onClick={() => setEditingService(service)} 
                            className="text-indigo-600 hover:text-indigo-900 mr-3"
                          >
                            Düzenle
                          </button>
                          <button 
                            onClick={() => deleteService(service.id)} 
                            className="text-red-600 hover:text-red-900"
                          >
                            Sil
                          </button>
                        </>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
      
      {/* Staff Management View */}
      {view === 'staff' && (
        <div className="bg-white rounded-lg shadow-md overflow-hidden">
          <div className="px-6 py-4 bg-gray-50 border-b border-gray-200 flex justify-between items-center">
            <h2 className="text-xl font-semibold">Personel Yönetimi</h2>
            <button 
              onClick={addNewStaff}
              className="px-4 py-2 bg-gold text-white rounded-md hover:bg-gold-dark"
            >
              Yeni Personel Ekle
            </button>
          </div>
          
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Personel Adı</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Pozisyon</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Verdiği Hizmetler</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">İşlemler</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {tempStaff.map((staffMember) => (
                  <tr key={staffMember.id}>
                    <td className="px-6 py-4 whitespace-nowrap">
                      {editingStaff && editingStaff.id === staffMember.id ? (
                        <input
                          type="text"
                          value={staffMember.name}
                          onChange={(e) => handleStaffChange(staffMember.id, 'name', e.target.value)}
                          className="border border-gray-300 rounded-md px-3 py-1 w-full"
                        />
                      ) : (
                        <div className="text-sm text-gray-900">{staffMember.name}</div>
                      )}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      {editingStaff && editingStaff.id === staffMember.id ? (
                        <input
                          type="text"
                          value={staffMember.position}
                          onChange={(e) => handleStaffChange(staffMember.id, 'position', e.target.value)}
                          className="border border-gray-300 rounded-md px-3 py-1 w-full"
                        />
                      ) : (
                        <div className="text-sm text-gray-900">{staffMember.position}</div>
                      )}
                    </td>
                    <td className="px-6 py-4">
                      {editingStaff && editingStaff.id === staffMember.id ? (
                        <div className="flex flex-wrap gap-2">
                          {services.map(service => (
                            <label key={service.id} className="flex items-center space-x-2">
                              <input
                                type="checkbox"
                                checked={staffMember.services?.includes(service.id) || false}
                                onChange={(e) => {
                                  const currentServices = staffMember.services || [];
                                  const updatedServices = e.target.checked
                                    ? [...currentServices, service.id]
                                    : currentServices.filter(id => id !== service.id);
                                  handleStaffChange(staffMember.id, 'services', updatedServices);
                                }}
                                className="form-checkbox h-4 w-4 text-gold"
                              />
                              <span className="text-sm">{service.name}</span>
                            </label>
                          ))}
                        </div>
                      ) : (
                        <div className="text-sm text-gray-900">
                          {staffMember.services?.map(serviceId => {
                            const service = services.find(s => s.id === serviceId);
                            return service ? service.name : '';
                          }).join(', ')}
                        </div>
                      )}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                      {editingStaff && editingStaff.id === staffMember.id ? (
                        <>
                          <button 
                            onClick={saveStaffChanges} 
                            className="text-green-600 hover:text-green-900 mr-3"
                          >
                            Kaydet
                          </button>
                          <button 
                            onClick={cancelEditing} 
                            className="text-gray-600 hover:text-gray-900"
                          >
                            İptal
                          </button>
                        </>
                      ) : (
                        <>
                          <button 
                            onClick={() => setEditingStaff(staffMember)} 
                            className="text-indigo-600 hover:text-indigo-900 mr-3"
                          >
                            Düzenle
                          </button>
                          <button 
                            onClick={() => deleteStaff(staffMember.id)} 
                            className="text-red-600 hover:text-red-900"
                          >
                            Sil
                          </button>
                        </>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
      
      {/* Working Hours Management View */}
      {view === 'hours' && (
        <div className="bg-white rounded-lg shadow-md overflow-hidden">
          <div className="px-6 py-4 bg-gray-50 border-b border-gray-200 flex justify-between items-center">
            <h2 className="text-xl font-semibold">Çalışma Saatleri</h2>
            {!editingHours ? (
              <button 
                onClick={() => setEditingHours(true)}
                className="px-4 py-2 bg-gold text-white rounded-md hover:bg-gold-dark"
              >
                Saatleri Düzenle
              </button>
            ) : (
              <div className="space-x-2">
                <button 
                  onClick={saveHoursChanges}
                  className="px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700"
                >
                  Kaydet
                </button>
                <button 
                  onClick={cancelEditing}
                  className="px-4 py-2 bg-gray-300 text-gray-700 rounded-md hover:bg-gray-400"
                >
                  İptal
                </button>
              </div>
            )}
          </div>
          
          <div className="p-6">
            <table className="w-full border-collapse">
              <thead className="bg-gray-50">
                <tr>
                  <th className="border px-4 py-2 text-left">Gün</th>
                  <th className="border px-4 py-2 text-left">Açılış</th>
                  <th className="border px-4 py-2 text-left">Kapanış</th>
                  <th className="border px-4 py-2 text-left">Kapalı mı?</th>
                </tr>
              </thead>
              <tbody>
                {Object.entries(tempSalonInfo.workingHours).map(([day, hours]) => (
                  <tr key={day}>
                    <td className="border px-4 py-2">
                      {day === 'monday' && 'Pazartesi'}
                      {day === 'tuesday' && 'Salı'}
                      {day === 'wednesday' && 'Çarşamba'}
                      {day === 'thursday' && 'Perşembe'}
                      {day === 'friday' && 'Cuma'}
                      {day === 'saturday' && 'Cumartesi'}
                      {day === 'sunday' && 'Pazar'}
                    </td>
                    <td className="border px-4 py-2">
                      {editingHours ? (
                        <input
                          type="time"
                          value={hours.open}
                          onChange={(e) => handleHoursChange(day, 'open', e.target.value)}
                          className="border border-gray-300 rounded-md px-3 py-1"
                          disabled={hours.isClosed}
                        />
                      ) : (
                        <span>{hours.isClosed ? '—' : hours.open}</span>
                      )}
                    </td>
                    <td className="border px-4 py-2">
                      {editingHours ? (
                        <input
                          type="time"
                          value={hours.close}
                          onChange={(e) => handleHoursChange(day, 'close', e.target.value)}
                          className="border border-gray-300 rounded-md px-3 py-1"
                          disabled={hours.isClosed}
                        />
                      ) : (
                        <span>{hours.isClosed ? '—' : hours.close}</span>
                      )}
                    </td>
                    <td className="border px-4 py-2">
                      {editingHours ? (
                        <select
                          value={hours.isClosed.toString()}
                          onChange={(e) => handleHoursChange(day, 'isClosed', e.target.value)}
                          className="border border-gray-300 rounded-md px-3 py-1"
                        >
                          <option value="false">Hayır</option>
                          <option value="true">Evet</option>
                        </select>
                      ) : (
                        <span>{hours.isClosed ? 'Evet' : 'Hayır'}</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminDashboard;
