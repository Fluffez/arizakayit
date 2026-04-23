// Supabase Configuration
const SUPABASE_URL = 'https://wmpvckbtixysxqkttdje.supabase.co';
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6IndtcHZja2J0aXh5c3hxa3R0ZGplIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzU5NjY0NDksImV4cCI6MjA5MTU0MjQ0OX0.pBfYMVzprjT-AtF_79ehnfCFimQzEkCJmDVblrEijmA';

// DB objesini en başta tanımla ki "not defined" hatası vermesin
window.db = {};

// Supabase client değişkeni
let supabase;

function initializeSupabase() {
    const isPlaceholder = SUPABASE_URL.includes('YOUR_SUPABASE_URL') || SUPABASE_ANON_KEY.includes('YOUR_SUPABASE_ANON_KEY');
    
    if (typeof window.supabase !== 'undefined' && !isPlaceholder) {
        try {
            const { createClient } = window.supabase;
            supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
            window.supabaseClient = supabase;
            setupDbHelpers();
            console.log('✅ Supabase bağlantısı hazır');
        } catch (e) {
            console.error('❌ Supabase başlatma hatası, Demo Modu aktif:', e);
            setupMockDbHelpers();
        }
    } else {
        const reason = isPlaceholder ? 'Anahtarlar girilmemiş' : 'Supabase SDK yüklenemedi';
        console.warn(`⚠️ ${reason}. Demo Modu (Local Storage) başlatılıyor...`);
        setupMockDbHelpers();
    }
}

function setupMockDbHelpers() {
    console.log('🚀 Demo Modu: Veriler tarayıcı hafızasına (localStorage) kaydedilecek.');
    
    // Mock verileri yükle
    const getStorage = (key) => JSON.parse(localStorage.getItem(key) || '[]');
    const setStorage = (key, val) => localStorage.setItem(key, JSON.stringify(val));

    Object.assign(window.db, {
        async getArizalar() {
            return getStorage('mock_arizalar');
        },
        async addAriza(ariza) {
            const list = getStorage('mock_arizalar');
            const newAriza = { ...ariza, id: 'demo-' + Math.random().toString(36).substr(2, 9) };
            list.unshift(newAriza);
            setStorage('mock_arizalar', list);
            return newAriza;
        },
        async updateAriza(id, updates) {
            const list = getStorage('mock_arizalar');
            const index = list.findIndex(a => a.id === id);
            if (index !== -1) {
                list[index] = { ...list[index], ...updates };
                setStorage('mock_arizalar', list);
                return list[index];
            }
        },
        async deleteAriza(id) {
            const list = getStorage('mock_arizalar').filter(a => a.id !== id);
            setStorage('mock_arizalar', list);
        },
        async getMudurlukler() {
            let list = getStorage('mock_mudurlukler');
            if (list.length === 0) {
                list = [{id: '1', name: 'ÖRNEK MÜDÜRLÜK (DEMO)'}];
                setStorage('mock_mudurlukler', list);
            }
            return list;
        },
        async getCalisanlar() {
            let list = getStorage('mock_calisanlar');
            if (list.length === 0) {
                list = [{id: '1', name: 'Örnek Personel'}];
                setStorage('mock_calisanlar', list);
            }
            return list;
        },
        async getTeknisyenler() {
            return [{id: '1', name: 'Demo Teknisyen'}];
        },
        async logFailedLogin() {},
        async getFailedLogins() { return []; }
    });

    // Başlangıç verileri
    const initialArizalar = getStorage('mock_arizalar');
    if (initialArizalar.length === 0) {
        setStorage('mock_arizalar', [{
            id: 'demo-1',
            birim: 'BİLGİ İŞLEM (DEMO)',
            cihazTuru: 'Bilgisayar',
            arizaTuru: 'Yazılım',
            aciklama: 'Bu bir demo kaydıdır. Veritabanı bağlı olmadığında görünür.',
            durum: 'beklemede',
            tarih: new Date().toLocaleDateString('tr-TR'),
            timestamp: Date.now()
        }]);
    }
}

function setupDbHelpers() {
    // Database helper fonksiyonlarını db objesine ekle
    Object.assign(window.db, {
        // Arızalar
        async getArizalar() {
            const { data, error } = await supabase
                .from('arizalar')
                .select('*')
                .order('timestamp', { ascending: false });
            
            if (error) throw error;
            return (data || []).map(ariza => ({
                id: ariza.id,
                birim: ariza.birim,
                cihazTuru: ariza.cihaz_turu,
                arizaTuru: ariza.ariza_turu,
                aciklama: ariza.aciklama,
                yapilanIsler: ariza.yapilan_isler,
                talepEden: ariza.talep_eden,
                atananKisi: ariza.atanan_kisi,
                durum: ariza.durum,
                tarih: ariza.tarih,
                timestamp: ariza.timestamp
            }));
        },

        async addAriza(ariza) {
            const { data, error } = await supabase
                .from('arizalar')
                .insert([ariza])
                .select();
            if (error) throw error;
            return data[0];
        },

        async updateAriza(id, updates) {
            const { data, error } = await supabase
                .from('arizalar')
                .update(updates)
                .eq('id', id)
                .select();
            if (error) throw error;
            return data[0];
        },

        async deleteAriza(id) {
            const { error } = await supabase.from('arizalar').delete().eq('id', id);
            if (error) throw error;
        },

        // Müdürlükler
        async getMudurlukler() {
            const { data, error } = await supabase.from('mudurlukler').select('*').order('name');
            if (error) throw error;
            return data || [];
        },

        async addMudurluk(name) {
            const { data, error } = await supabase.from('mudurlukler').insert([{ name }]).select();
            if (error) throw error;
            return data[0];
        },

        async updateMudurluk(id, name) {
            const { data, error } = await supabase.from('mudurlukler').update({ name }).eq('id', id).select();
            if (error) throw error;
            return data[0];
        },

        async deleteMudurluk(id) {
            const { error } = await supabase.from('mudurlukler').delete().eq('id', id);
            if (error) throw error;
        },

        // Çalışanlar
        async getCalisanlar() {
            const { data, error } = await supabase.from('calisanlar').select('*').order('name');
            if (error) throw error;
            return data || [];
        },

        async addCalisan(name) {
            const { data, error } = await supabase.from('calisanlar').insert([{ name }]).select();
            if (error) throw error;
            return data[0];
        },

        async updateCalisan(id, name) {
            const { data, error } = await supabase.from('calisanlar').update({ name }).eq('id', id).select();
            if (error) throw error;
            return data[0];
        },

        async deleteCalisan(id) {
            const { error } = await supabase.from('calisanlar').delete().eq('id', id);
            if (error) throw error;
        },

        // Teknisyenler
        async getTeknisyenler() {
            const { data, error } = await supabase.from('teknisyenler').select('*').order('name');
            if (error) throw error;
            return data || [];
        },

        async addTeknisyen(name) {
            const { data, error } = await supabase.from('teknisyenler').insert([{ name }]).select();
            if (error) throw error;
            return data[0];
        },

        async updateTeknisyen(id, name) {
            const { data, error } = await supabase.from('teknisyenler').update({ name }).eq('id', id).select();
            if (error) throw error;
            return data[0];
        },

        async deleteTeknisyen(id) {
            const { error } = await supabase.from('teknisyenler').delete().eq('id', id);
            if (error) throw error;
        },

        // Güvenlik
        async logFailedLogin(attempt) {
            await supabase.from('failed_logins').insert([attempt]);
        },

        async getFailedLogins() {
            const { data, error } = await supabase.from('failed_logins').select('*').order('timestamp', { ascending: false }).limit(100);
            if (error) throw error;
            return data || [];
        }
    });
}

// Başlat
initializeSupabase();
