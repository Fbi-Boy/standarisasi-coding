'use strict';

const HARGA_PER_KG = Object.freeze({
  plastik: 3000,
  kertas: 1500,
  logam: 7000,
  kaca: 500,
});

const MIN_PENCAIRAN = 10000;

/**
 * Menghitung nilai rupiah dari sebuah setoran sampah.
 * @param {string} jenis jenis sampah
 * @param {number} beratKg berat dalam kilogram
 * @returns {number} nilai rupiah dibulatkan ke bawah
 */
function hitungNilaiSetoran(jenis, beratKg) {
  if (!Object.hasOwn(HARGA_PER_KG, jenis)) {
    throw new Error(`Jenis sampah tidak valid: ${jenis}`);
  }
  if (typeof beratKg !== 'number' || Number.isNaN(beratKg) || beratKg <= 0) {
    throw new Error('Berat harus berupa angka positif');
  }
  return Math.floor(HARGA_PER_KG[jenis] * beratKg);
}

/**
 * Menjumlahkan nilai seluruh setoran.
 * @param {{jenis: string, beratKg: number}[]} daftar
 * @returns {number}
 */
function totalSetoran(daftar) {
  if (!Array.isArray(daftar)) {
    throw new Error('Daftar setoran harus berupa array');
  }
  return daftar.reduce((jumlah, s) => jumlah + hitungNilaiSetoran(s.jenis, s.beratKg), 0);
}

/**
 * Memproses pencairan saldo dan mengembalikan sisa saldo.
 * @param {number} saldo
 * @param {number} nominal
 * @returns {number}
 */
function cairkanSaldo(saldo, nominal) {
  if (nominal < MIN_PENCAIRAN) {
    throw new Error(`Minimal pencairan Rp${MIN_PENCAIRAN}`);
  }
  if (nominal > saldo) {
    throw new Error('Saldo tidak mencukupi');
  }
  return saldo - nominal;
}

module.exports = { HARGA_PER_KG, MIN_PENCAIRAN, hitungNilaiSetoran, totalSetoran, cairkanSaldo };
