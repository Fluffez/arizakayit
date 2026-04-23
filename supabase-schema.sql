-- Arıza Takip Sistemi - Ana Veritabanı Şeması

-- Tabloları oluştur
CREATE TABLE IF NOT EXISTS mudurlukler (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name TEXT UNIQUE NOT NULL
);

CREATE TABLE IF NOT EXISTS calisanlar (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name TEXT UNIQUE NOT NULL
);

CREATE TABLE IF NOT EXISTS teknisyenler (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name TEXT UNIQUE NOT NULL
);

CREATE TABLE IF NOT EXISTS users (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    username TEXT UNIQUE NOT NULL,
    password_hash TEXT NOT NULL,
    display_name TEXT,
    role TEXT DEFAULT 'user'
);

CREATE TABLE IF NOT EXISTS arizalar (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    birim TEXT,
    cihaz_turu TEXT,
    ariza_turu TEXT,
    aciklama TEXT,
    yapilan_isler TEXT,
    talep_eden TEXT,
    atanan_kisi TEXT,
    durum TEXT DEFAULT 'beklemede',
    tarih TEXT,
    timestamp BIGINT DEFAULT extract(epoch from now())
);

-- RLS Politikaları
ALTER TABLE arizalar ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Enable all for authenticated" ON arizalar FOR ALL USING (true);
