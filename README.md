# Kuaför Randevu Sistemi

Bu proje, kuaför ve güzellik salonları için modern ve kullanıcı dostu bir online randevu sistemidir. Mobil uyumlu, React ve TypeScript ile geliştirilmiştir.

## Özellikler

### Müşteri Tarafı
- Salon bilgileri (isim, adres, iletişim) görüntüleme
- Hizmet listesi (kart tasarımıyla)
- Randevu akışı:
  - Hizmet seçimi
  - Tarih seçimi (takvim)
  - Uygun saat slotları görüntüleme
  - Personel seçimi (opsiyonel)
  - Kişisel bilgileri girme
  - Randevu özeti ve onaylama

### Yönetici Tarafı
- Dashboard özeti (randevu sayısı, doluluk oranı, vb.)
- Günlük/haftalık randevu listesi
- Randevu durumu takibi (Bekliyor/Onaylı/Tamamlandı/İptal)
- Müşteri geçmişi

## Kullanılan Teknolojiler

- React
- TypeScript
- React Router (sayfa yönlendirmeleri için)
- TailwindCSS (stil için)
- Styled Components (özel komponent stilleri için)
- React DatePicker (tarih seçimi için)
- date-fns (tarih formatlama için)

## Kurulum

1. Repoyu klonlayın:
```
git clone https://github.com/yourusername/kuafor-randevu.git
```

2. Proje dizinine gidin:
```
cd kuafor-randevu
```

3. Bağımlılıkları yükleyin:
```
npm install
```

4. Uygulamayı başlatın:
```
npm start
```

## Dizin Yapısı

```
src/
├── assets/        # Görseller ve diğer statik dosyalar
├── components/    # Yeniden kullanılabilir komponentler
├── context/       # React context
├── hooks/         # Özel React hooks
├── pages/         # Sayfalar
├── types/         # TypeScript tip tanımlamaları
└── utils/         # Yardımcı fonksiyonlar
```

## Tasarım Detayları

### Renk Paleti
- Altın: #C6A15B
- Siyah: #111111
- Açık Gri: #F6F7F9
- Orta Gri: #E5E7EB

### Tipografi
- Başlıklar: Playfair Display
- Metin: Inter

## Lisans

Bu proje [MIT lisansı](LICENSE) altında lisanslanmıştır.
