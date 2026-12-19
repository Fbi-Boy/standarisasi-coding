'use strict';

const POLA_EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const POLA_HP = /^08\d{8,11}$/;

const ATURAN_WARGA = [
  { cek: (d) => typeof d.nama === 'string' && d.nama.trim().length >= 3, pesan: 'Nama minimal 3 karakter' },
  { cek: (d) => POLA_EMAIL.test(d.email || ''), pesan: 'Format email tidak valid' },
  { cek: (d) => POLA_HP.test(d.noHp || ''), pesan: 'Nomor HP harus diawali 08 dan 10-13 digit' },
];

function validasiWarga(data) {
  if (!data || typeof data !== 'object') {
    return { valid: false, galat: ['Data warga wajib diisi'] };
  }
  const galat = ATURAN_WARGA.filter((aturan) => !aturan.cek(data)).map((aturan) => aturan.pesan);
  return { valid: galat.length === 0, galat };
}

function formatRupiah(angka) {
  if (!Number.isFinite(angka)) {
    throw new Error('Nilai harus berupa angka');
  }
  const tanda = angka < 0 ? '-' : '';
  const teks = Math.abs(Math.round(angka))
    .toString()
    .replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  return `${tanda}Rp${teks}`;
}

function peringkatWarga(daftar) {
  return [...daftar]
    .sort((a, b) => b.poin - a.poin || a.nama.localeCompare(b.nama))
    .map((w, i) => ({ ...w, peringkat: i + 1 }));
}

module.exports = { validasiWarga, formatRupiah, peringkatWarga };
