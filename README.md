# Vekalet Ücreti Hesaplama Aracı 2026

🔗 **Canlı Demo:** [https://vekaletucretihesaplama2026.vercel.app/](https://vekaletucretihesaplama2026.vercel.app/)

📖 **Resmi Kaynak:** [2026 Avukatlık Asgari Ücret Tarifesi - Resmi Gazete](https://www.resmigazete.gov.tr/eskiler/2025/11/20251104-9.htm)

## 📋 Proje Hakkında

Bu proje, Türkiye'de avukatlık hizmetleri için belirlenen vekalet ücretlerinin hesaplanmasını kolaylaştıran modern bir web uygulamasıdır. 3 Kasım 2025 tarihli Resmi Gazete'de yayımlanan **2026 Avukatlık Asgari Ücret Tarifesi (AAÜT)** baz alınarak geliştirilmiştir.

**Not:** Bu proje [v0.dev](https://v0.dev) tarafından geliştirilen yapay zeka destekli araçlar kullanılarak oluşturulmuştur.

## ✨ Özellikler

### 🎯 Üç Farklı Hesaplama Modu

1. **Konusu Para Olan Davalar**
   - 8 farklı mahkeme türü desteği
   - Dilimli yüzde hesaplama sistemi (%16'dan %1'e kadar)
   - Otomatik maktu asgari ücret kontrolü
   - Dava değerinin %25 sınırı kontrolü

2. **İcra Takipleri**
   - Doğrudan nispi ücret hesaplama
   - Hızlı ve pratik hesaplama arayüzü
   - Dilimli tarife sistemi ile hassas sonuçlar

3. **Maktu Ücretler (Konusu Para Olmayan Davalar)**
   - 30+ farklı dava/iş türü
   - Sabit ücret tarifesi
   - Gelişmiş arama özelliği ile hızlı bulma

### 🏛️ Desteklenen Mahkeme Türleri

- İcra Mahkemeleri
- Sulh Hukuk Mahkemeleri
- Sulh Ceza / İnfaz Hakimlikleri
- Asliye Mahkemeleri
- Tüketici Mahkemeleri
- Fikri ve Sınai Haklar Mahkemeleri
- İdare ve Vergi Mahkemeleri (Duruşmalı/Duruşmasız)

### 💡 Gelişmiş Hesaplama Özellikleri

- **Ek Yüzde Hesaplama**: Tarife ücreti üzerine ekstra yüzde ekleme imkanı
- **Otomatik Sınır Kontrolü**: Dava değerinin %25'ini aşan ücretler için otomatik uyarı
- **Detaylı Döküm**: Dilim dilim hesaplama sonuçları
- **Kuruş hassasiyeti**: Virgüllü sayı desteği (örn: 1.234.567,89)
- **Maksimum/Minimum Ücret Gösterimi**: Hukuki sınırlar hakkında bilgilendirme

### 🎨 Kullanıcı Arayüzü

- Modern ve responsive tasarım
- Koyu/Açık tema desteği
- Mobil uyumlu arayüz
- Animasyonlu geçişler
- Sezgisel form elemanları
- Anında sonuç görüntüleme

## 🛠️ Teknoloji

### Frontend Framework
- **Next.js 15** - React tabanlı modern web framework
- **React 19** - Kullanıcı arayüzü kütüphanesi
- **TypeScript** - Tip güvenli geliştirme

### UI Kütüphaneleri
- **Tailwind CSS v4** - Utility-first CSS framework
- **shadcn/ui** - Yeniden kullanılabilir komponent kütüphanesi
- **Lucide Icons** - Modern ikon seti
- **Radix UI** - Erişilebilir UI primitifleri

### Özellikler ve Araçlar
- **Vercel Analytics** - Performans ve kullanım analizi
- **Next.js App Router** - Modern yönlendirme sistemi
- **Server Components** - Performans optimizasyonu

### Geliştirme Araçları
- **ESLint** - Kod kalitesi kontrolü
- **Prettier** - Kod formatlama
- **Git** - Versiyon kontrolü
- **v0.dev** - AI destekli geliştirme platformu

## 📊 Hesaplama Mantığı

### Nispi Ücret Hesaplama (Dilimli Sistem)

Uygulama, 2026 AAÜT'ye göre aşağıdaki dilimleri kullanır:

\`\`\`
İlk 500.000,00 TL için           → %16
Sonra gelen 600.000,00 TL için   → %15
Sonra gelen 1.200.000,00 TL için → %14
Sonra gelen 1.200.000,00 TL için → %13
Sonra gelen 1.800.000,00 TL için → %11
Sonra gelen 2.400.000,00 TL için → %8
Sonra gelen 3.000.000,00 TL için → %5
Sonra gelen 3.600.000,00 TL için → %3
Sonra gelen 4.200.000,00 TL için → %2
18.600.000,00 TL'den yukarısı    → %1
\`\`\`

### Maktu Ücret Tarifesi

Mahkeme türüne göre belirlenen sabit asgari ücretler:

\`\`\`
İcra Mahkemeleri                  → 18.000,00 TL
Sulh Hukuk Mahkemeleri           → 30.000,00 TL
Sulh Ceza                        → 18.000,00 TL
Asliye Mahkemeleri               → 45.000,00 TL
Tüketici Mahkemeleri             → 22.500,00 TL
Fikri ve Sınai Haklar Mah.       → 55.000,00 TL
İdare ve Vergi (Duruşmalı)       → 40.000,00 TL
İdare ve Vergi (Duruşmasız)      → 30.000,00 TL
\`\`\`

### Hukuki Kurallar

1. **Asgari Ücret Kuralı**: Hesaplanan ücret, AAÜT'den az olamaz
2. **Maksimum Ücret Kuralı**: Nispi ücret, dava değerinin %25'ini geçemez
3. **Serbest Anlaşma**: Taraflar bu sınırlar içinde serbestçe anlaşabilir
4. **Maktu Ücrette Sınır Yok**: Konusu para olmayan davalarda %25 sınırı geçerli değildir

## 🚀 Kurulum ve Çalıştırma

### Gereksinimler

- Node.js 18.x veya üzeri
- npm, yarn, pnpm veya bun paket yöneticisi

### Yerel Ortamda Çalıştırma
\`\`\`

1. **Bağımlılıkları yükleyin:**
\`\`\`bash
npm install
# veya
yarn install
# veya
pnpm install
\`\`\`

2. **Geliştirme sunucusunu başlatın:**
\`\`\`bash
npm run dev
# veya
yarn dev
# veya
pnpm dev
\`\`\`

3. **Tarayıcıda açın:**
\`\`\`
http://localhost:3000
\`\`\`

### Production Build

\`\`\`bash
npm run build
npm run start
\`\`\`

## 📁 Proje Yapısı

\`\`\`
├── app/
│   ├── layout.tsx          # Ana layout komponenti
│   ├── page.tsx            # Ana sayfa
│   └── globals.css         # Global stiller ve tema
├── components/
│   ├── vekalet-calculator.tsx  # Ana hesaplama komponenti
│   └── ui/                     # shadcn/ui komponentleri
│       ├── button.tsx
│       ├── card.tsx
│       ├── input.tsx
│       ├── label.tsx
│       └── ...
├── lib/
│   └── utils.ts            # Yardımcı fonksiyonlar
├── public/                 # Statik dosyalar
├── next.config.mjs         # Next.js konfigürasyonu
├── package.json            # Proje bağımlılıkları
├── tailwind.config.ts      # Tailwind CSS ayarları
└── tsconfig.json           # TypeScript ayarları
\`\`\`

## 🔧 Konfigürasyon

### Environment Variables

Proje için özel environment variable gerekmemektedir. Vercel Analytics otomatik olarak çalışır.

## ⚖️ Yasal Uyarı

Bu uygulama **bilgilendirme amaçlıdır** ve resmi bir hukuki danışmanlık yerine geçmez. Kesin ücret hesaplaması için mutlaka bir avukata danışmanız önerilir. 

Hesaplamalar, 3 Kasım 2025 tarihli Resmi Gazete'de yayımlanan [2026 Avukatlık Asgari Ücret Tarifesi](https://www.resmigazete.gov.tr/eskiler/2025/11/20251104-9.htm)'ne göre yapılmaktadır.

## 🌐 Deploy

Proje, [Vercel](https://vercel.com) üzerinde deploy edilmiştir ve sürekli entegrasyon (CI/CD) ile otomatik olarak güncellenmektedir.

**Canlı Link:** [https://vekaletucretihesaplama2026.vercel.app/](https://vekaletucretihesaplama2026.vercel.app/)

## 🤖 Geliştirme

Bu proje, [v0.dev](https://v0.dev) platformu kullanılarak yapay zeka destekli geliştirme teknikleriyle oluşturulmuştur.

---

**Not**: Bu araç düzenli olarak güncellenmekte ve Türk hukuk sistemindeki değişikliklere göre adapte edilmektedir.

## Developer
Celal Aydın
