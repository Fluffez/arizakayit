# Bilgi İşlem Arıza Takip Sistemi

Büyük kurumlar için hazırladığım, arıza süreçlerini dijitalleştiren bir takip sistemi. Firebase'den Supabase'e geçiş yaparak veritabanını daha güvenli ve ilişkisel hale getirdim.

### Neler Var?

*   **Arıza Yönetimi:** Kayıt açma, teknisyen atama ve durum takibi (Beklemede -> Devam Ediyor -> Çözüldü).
*   **Anlık Veri:** Supabase Realtime sayesinde sayfa yenilemeden veriler güncelleniyor.
*   **Raporlama:** Tek tıkla Excel veya PDF raporu alabiliyorsunuz. Grafiklerle istatistik takibi de var.
*   **Güvenlik:** RLS (Row Level Security) ile veritabanı seviyesinde koruma sağladım. Ayrıca rate limiting ve fingerprinting ile brute-force saldırılarını engelliyorum.
*   **Modern Arayüz:** Gece modu (Dark Mode) ve tamamen mobil uyumlu tasarım.

### Kurulum

1.  Supabase'de yeni proje açın.
2.  `supabase-schema.sql` dosyasını SQL Editor'de çalıştırarak tabloları oluşturun.
3.  Örnek veriler ve kullanıcılar için `insert-data.sql`, `insert-teknisyenler.sql` ve `users-schema.sql` dosyalarını sırayla çalıştırın.
4.  `js/supabase-config.js` dosyasına kendi API bilgilerinizi girin.
5.  Herhangi bir sunucuyla (Live Server vb.) `index.html` üzerinden başlatın.

### Giriş Bilgileri

*   **Admin:** `admin` / `admin123`
*   **Kullanıcı:** `kullanici` / `sifre123`

---
*Not: Bu proje kurumsal süreçler için bir şablondur, içindeki tüm veriler örnektir.*
