# 📊 Veritabanı Kurulum Rehberi

Kurumsal Arıza Takip Sistemi için veritabanı kurulum adımları.

## 🚀 Hızlı Başlangıç

### 1. Supabase'e Giriş Yapın
- [Supabase Dashboard](https://app.supabase.com) adresine gidin
- Projenizi seçin

### 2. SQL Editor'ü Açın
- Sol menüden **SQL Editor** sekmesine tıklayın
- **New Query** butonuna tıklayın

### 3. Veritabanı Şemasını Oluşturun

**İlk adım:** `supabase-schema.sql` dosyasını çalıştırın
```sql
-- Bu dosya tabloları oluşturur:
-- - arizalar
-- - mudurlukler
-- - calisanlar
-- - teknisyenler
-- - users
```

### 4. Müdürlükler ve Çalışanları Ekleyin

**İkinci adım:** `insert-data.sql` dosyasını çalıştırın. Bu dosya sistemdeki departmanları ve personelleri tanımlar.

### 5. Teknisyenleri Ekleyin

**Üçüncü adım:** `insert-teknisyenler.sql` dosyasını çalıştırın. Bilgi işlem ekibini sisteme dahil eder.

### 6. Kullanıcıları Oluşturun

**Dördüncü adım:** `users-schema.sql` dosyasını çalıştırın.

**Varsayılan Kullanıcılar:**
- **Admin:** `admin` / `sifre123`
- **Normal:** `kullanici` / `sifre123`

⚠️ **ÖNEMLİ:** Canlı ortama geçmeden önce bu şifreleri mutlaka değiştirin!

## 📋 Dosya Açıklamaları

| Dosya | Açıklama | Sıra |
|-------|----------|------|
| `supabase-schema.sql` | Tablo yapılarını oluşturur | 1️⃣ |
| `insert-data.sql` | Müdürlükler ve çalışanları ekler | 2️⃣ |
| `insert-teknisyenler.sql` | Teknisyenleri ekler | 3️⃣ |
| `users-schema.sql` | Kullanıcıları oluşturur | 4️⃣ |

## 🔄 Verileri Güncelleme

Eğer verileri güncellemek isterseniz SQL Editor üzerinden standart `INSERT`, `UPDATE`, `DELETE` komutlarını kullanabilirsiniz.

---

**Son Güncelleme:** 2024-04-23
**Versiyon:** 2.1.0
