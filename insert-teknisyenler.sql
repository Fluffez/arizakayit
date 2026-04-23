-- Arıza Takip Sistemi - Teknisyenler (Bilgi İşlem Ekibi)
-- Bu SQL dosyasını Supabase SQL Editor'de çalıştırın

-- =====================================================
-- TEKNİSYENLER TABLOSU
-- =====================================================

INSERT INTO teknisyenler (name) VALUES
('Teknisyen 1'),
('Teknisyen 2'),
('Teknisyen 3'),
('Teknisyen 4'),
('Teknisyen 5'),
('Teknisyen 6'),
('Bilgi İşlem Ekibi') -- Genel atama için
ON CONFLICT DO NOTHING;

-- Teknisyen sayısını kontrol et
SELECT COUNT(*) as teknisyen_sayisi FROM teknisyenler;

-- Tüm teknisyenleri listele
SELECT * FROM teknisyenler ORDER BY name;
