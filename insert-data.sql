-- Kurumsal Arıza Takip Sistemi - Müdürlükler ve Çalışanlar Veritabanı
-- Bu SQL dosyasını Supabase SQL Editor'de çalıştırın

-- =====================================================
-- MÜDÜRLÜKLER TABLOSU
-- =====================================================

INSERT INTO mudurlukler (name) VALUES
('HALKLA İLİŞKİLER'),
('RUHSAT VE DENETİM MÜDÜRLÜĞÜ'),
('EVRAK KAYIT'),
('ZABITA MÜDÜRLÜĞÜ'),
('GELİRLER MÜDÜRLÜĞÜ'),
('SAĞLIK İŞLERİ MÜDÜRLÜĞÜ'),
('İMAR VE ŞEHİRCİLİK MÜDÜRLÜĞÜ'),
('PLAN VE PROJE MÜDÜRLÜĞÜ'),
('BİLGİ İŞLEM MÜDÜRLÜĞÜ'),
('FEN İŞLERİ MÜDÜRLÜĞÜ'),
('MALİ HİZMETLER MÜDÜRLÜĞÜ'),
('YAZI İŞLERİ MÜDÜRLÜĞÜ'),
('BASIN YAYIN VE HALKLA İLİŞKİLER MÜDÜRLÜĞÜ'),
('DESTEK HİZMETLER MÜDÜRLÜĞÜ'),
('İNSAN KAYNAKLARI VE EĞİTİM MÜDÜRLÜĞÜ'),
('EMLAK VE İSTİMLAK MÜDÜRLÜĞÜ'),
('MUHTARLIK İŞLERİ MÜDÜRLÜĞÜ'),
('FEN İŞLERİ MÜDÜRLÜĞÜ (TEKNİK)'),
('ÖZEL KALEM MÜDÜRLÜĞÜ'),
('İKLİM DEĞİŞİKLİĞİ VE SIFIR ATIK'),
('AFET İŞLERİ MÜDÜRLÜĞÜ'),
('HUKUK İŞLERİ MÜDÜRLÜĞÜ'),
('DİĞER')
ON CONFLICT DO NOTHING;

-- =====================================================
-- ÇALIŞANLAR TABLOSU (Örnek Veriler)
-- =====================================================

INSERT INTO calisanlar (name) VALUES
-- HALKLA İLİŞKİLER
('1001 - Personel 1'),
('1002 - Personel 2'),
('1003 - Personel 3'),
('1010 - Personel 4'),
('1011 - Personel 5'),

-- RUHSAT VE DENETİM MÜDÜRLÜĞÜ
('1020 - Personel 6'),
('1021 - Personel 7'),
('1022 - Personel 8'),

-- EVRAK KAYIT
('1030 - Personel 9'),

-- ZABITA MÜDÜRLÜĞÜ
('1040 - Personel 10'),
('1041 - Personel 11'),

-- GELİRLER MÜDÜRLÜĞÜ
('1060 - Personel 12'),
('1061 - Personel 13'),

-- BİLGİ İŞLEM MÜDÜRLÜĞÜ
('1150 - Personel 14'),
('1151 - Personel 15'),
('1152 - Personel 16'),

-- DİĞER
('1395 - Çay Ocağı')
ON CONFLICT DO NOTHING;

-- =====================================================
-- VERİ KONTROLÜ
-- =====================================================

SELECT COUNT(*) as mudurluk_sayisi FROM mudurlukler;
SELECT COUNT(*) as calisan_sayisi FROM calisanlar;
