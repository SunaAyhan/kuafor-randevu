import React from 'react';
import { Link } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';
import ServiceCard from '../components/ServiceCard';

const HomePage: React.FC = () => {
  const { services, salonInfo } = useAppContext();

  // Show only featured services (first 3)
  const featuredServices = services.slice(0, 3);

  return (
    <div>
      {/* Hero Section */}
      <section className="relative h-[500px] bg-black bg-opacity-60 flex items-center">
        <div 
          className="absolute inset-0 bg-cover bg-center z-0" 
          style={{ 
            backgroundImage: 'url(https://images.unsplash.com/photo-1560066984-138dadb4c035?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1774&q=80)',
            opacity: 0.6
          }}
        />
        
        <div className="container mx-auto px-4 z-10 text-center">
          <h1 className="text-4xl md:text-5xl font-playfair font-bold text-white mb-4">
            {salonInfo.name}
          </h1>
          <p className="text-xl text-white mb-8 max-w-2xl mx-auto">
            Profesyonel kuaför ve güzellik hizmetleriyle kendinizi şımartın. Online randevu sistemiyle kolayca rezervasyon yapın.
          </p>
          <Link to="/appointment" className="btn btn-primary text-lg px-8 py-4">
            Hemen Randevu Al
          </Link>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-16 bg-lightGray">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-playfair font-bold mb-4">Hizmetlerimiz</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Saç kesimi, boya ve bakım hizmetlerimizle yeni bir görünüme kavuşun. Profesyonel ekibimiz ile kaliteli hizmet sunuyoruz.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {featuredServices.map((service) => (
              <ServiceCard
                key={service.id}
                service={service}
                onClick={() => {}}
                isSelected={false}
              />
            ))}
          </div>
          
          <div className="text-center mt-10">
            <Link to="/appointment" className="btn btn-outline">
              Tüm Hizmetleri Gör
            </Link>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center gap-10">
            <div className="md:w-1/2">
              <div className="rounded-lg overflow-hidden h-[400px]">
                <img 
                  src="https://images.unsplash.com/photo-1600948836101-f9ffda59d250?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1036&q=80" 
                  alt="Salon interior" 
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
            
            <div className="md:w-1/2">
              <h2 className="text-3xl font-playfair font-bold mb-4">Hakkımızda</h2>
              <p className="text-gray-600 mb-6">
                {salonInfo.name} olarak, 10 yılı aşkın süredir müşterilerimize en kaliteli kuaför ve güzellik hizmetlerini sunmaktayız. Deneyimli ekibimiz ve kaliteli ürünlerimizle her zaman memnuniyet odaklı çalışıyoruz.
              </p>
              <p className="text-gray-600 mb-6">
                Modern ve rahat salonumuzda, en son trendleri takip ederek size özel hizmet sunuyoruz. Amacımız, her müşterimizin salonumuzdan mutlu ve kendine güvenen bir şekilde ayrılmasını sağlamaktır.
              </p>
              
              <div className="flex items-center">
                <div className="flex flex-col mr-8">
                  <span className="text-gold font-bold text-2xl">10+</span>
                  <span className="text-gray-500 text-sm">Yıllık Deneyim</span>
                </div>
                <div className="flex flex-col mr-8">
                  <span className="text-gold font-bold text-2xl">5000+</span>
                  <span className="text-gray-500 text-sm">Mutlu Müşteri</span>
                </div>
                <div className="flex flex-col">
                  <span className="text-gold font-bold text-2xl">15+</span>
                  <span className="text-gray-500 text-sm">Uzman Personel</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-16 bg-dark text-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-playfair font-bold mb-4">İletişim</h2>
            <p className="text-gray-300 max-w-2xl mx-auto">
              Sorularınız için bize ulaşın veya online randevu sistemimizi kullanarak kolayca rezervasyon yapın.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <div className="text-center p-6">
              <div className="bg-gold bg-opacity-20 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-gold" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-medium mb-2">Adres</h3>
              <p className="text-gray-300">{salonInfo.address}</p>
            </div>
            
            <div className="text-center p-6">
              <div className="bg-gold bg-opacity-20 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-gold" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
              </div>
              <h3 className="text-xl font-medium mb-2">Telefon</h3>
              <p className="text-gray-300">{salonInfo.phone}</p>
            </div>
            
            <div className="text-center p-6">
              <div className="bg-gold bg-opacity-20 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-gold" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </div>
              <h3 className="text-xl font-medium mb-2">E-posta</h3>
              <p className="text-gray-300">{salonInfo.email}</p>
            </div>
          </div>
          
          <div className="text-center mt-12">
            <Link to="/appointment" className="btn btn-primary">
              Randevu Al
            </Link>
          </div>
        </div>
      </section>

      {/* Working Hours */}
      <section className="py-16 bg-lightGray">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-playfair font-bold mb-4">Çalışma Saatlerimiz</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Size en uygun zamanı seçerek online randevu alabilirsiniz.
            </p>
          </div>
          
          <div className="bg-white rounded-lg shadow-md overflow-hidden">
            <table className="w-full">
              <tbody>
                {Object.entries(salonInfo.workingHours).map(([day, hours]) => {
                  const dayNames: Record<string, string> = {
                    monday: 'Pazartesi',
                    tuesday: 'Salı',
                    wednesday: 'Çarşamba',
                    thursday: 'Perşembe',
                    friday: 'Cuma',
                    saturday: 'Cumartesi',
                    sunday: 'Pazar'
                  };
                  
                  return (
                    <tr key={day} className="border-b border-gray-100 last:border-0">
                      <td className="py-4 px-6 font-medium">{dayNames[day]}</td>
                      <td className="py-4 px-6 text-right">
                        {hours.isClosed ? (
                          <span className="text-red-500">Kapalı</span>
                        ) : (
                          <span>{hours.open} - {hours.close}</span>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
