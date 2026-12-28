// Ganti dua nilai ini dengan milik project Supabase Anda.
// Publishable key memang boleh ada di browser. JANGAN pakai secret key.
const SUPABASE_URL = 'https://mhyaouceabhncnxytjmz.supabase.co/rest/v1/';
const SUPABASE_KEY = 'sb_publishable_KhJqTrLDZusW27_F6zmrCQ_uGYFtM5T';

const AspirasDB = (() => {
    const db = supabase.createClient(SUPABASE_URL, SUPABASE_KEY);

    function bacaLokal(kunci, awal) {
        try { return JSON.parse(localStorage.getItem(kunci)) ?? awal; } catch { return awal; }
    }

    let pengunjung = bacaLokal('pengunjung', null);
    if (!pengunjung) {
        pengunjung = crypto.randomUUID();
        localStorage.setItem('pengunjung', JSON.stringify(pengunjung));
    }
    const didukung = new Set(bacaLokal('didukung', []));

    function ubahBentuk(row) {
        const timestamp = Date.parse(row.created_at);
        const waktu = new Date(timestamp).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' });
        return { ...row, timestamp, waktu, didukung: didukung.has(row.id) };
    }

    async function all() {
        const { data, error } = await db.from('aspirasi').select('*')
            .order('created_at', { ascending: false });
        if (error) throw error;
        return data.map(ubahBentuk);
    }

    async function tambah(isian) {
        const { data, error } = await db.from('aspirasi').insert(isian).select().single();
        if (error) throw error;
        return ubahBentuk(data);
    }

    async function dukung(id, naik) {
        const { data, error } = await db.rpc('ubah_dukungan',
            { p_id: id, p_pengunjung: pengunjung, p_dukung: naik });
        if (error) throw error;
        naik ? didukung.add(id) : didukung.delete(id);
        localStorage.setItem('didukung', JSON.stringify([...didukung]));
        return data;
    }

    return { all, tambah, dukung };
})();
