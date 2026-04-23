-- Firestore'dan Supabase'e Çalışan Import (Örnek Veri)
-- Bu SQL'i Supabase SQL Editor'de çalıştırın

INSERT INTO calisanlar (name) VALUES
('2.Kat Çay Ocağı - 1242'),
('İmar ve Şehircilik Müdürü - 1110'),
('Plan ve Proje Müdürü - 1121'),
('Muhtarlık İşleri Müdürü - 1247'),
('Personel A - 1123'),
('Personel B - 1007'),
('Personel C - 1140'),
('Fen İşleri Müdürü - 1154'),
('Yazı İşleri Servisi - 1205'),
('Bilgi İşlem Müdürü - 1148'),
('Halkla İlişkiler - 4444'),
('Güvenlik - 1044'),
('Santral - 1402'),
('Hukuk İşleri Müdürü - 1310'),
('Yazı İşleri Müdürü - 1202')
ON CONFLICT (name) DO NOTHING;

SELECT COUNT(*) as toplam_calisan FROM calisanlar;
SELECT 'Örnek çalışanlar başarıyla import edildi!' as mesaj;
