function validasiJadwal(ruang, mulai, selesai) {
    if (selesai <= mulai) {
        return { valid: false, pesan: 'Gagal: Jam selesai harus lebih besar dari jam mulai.' };
    }
    if (ruang === 'R.3.2-1' && mulai < '11:00' && selesai > '09:00') {
        return { valid: false, pesan: 'Jadwal Bentrok! Ruang R.3.2-1 dipakai pukul 09:00 - 11:00.' };
    }
    return { valid: true, pesan: 'Berhasil! Jadwal tersedia dan pengajuan disimpan.' };
}