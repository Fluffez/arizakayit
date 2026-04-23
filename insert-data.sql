-- Arıza Takip Sistemi - Örnek Veriler

INSERT INTO mudurlukler (name) VALUES
('BİLGİ İŞLEM MÜDÜRLÜĞÜ'),
('DESTEK MASASI'),
('MALİ HİZMETLER MÜDÜRLÜĞÜ'),
('İNSAN KAYNAKLARI'),
('ZABITA MÜDÜRLÜĞÜ')
ON CONFLICT (name) DO NOTHING;

INSERT INTO calisanlar (name) VALUES
('1001 - Personel 1'),
('1002 - Personel 2'),
('1003 - Personel 3')
ON CONFLICT (name) DO NOTHING;

INSERT INTO teknisyenler (name) VALUES
('Teknisyen 1'),
('Teknisyen 2'),
('Bilgi İşlem Ekibi')
ON CONFLICT (name) DO NOTHING;
