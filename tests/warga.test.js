'use strict';
const { validasiWarga, formatRupiah, peringkatWarga } = require('../src/warga');

const wargaValid = { nama: 'Siti Aminah', email: 'siti@mail.com', noHp: '081234567890' };

describe('validasiWarga', () => {
  test('menerima data yang lengkap', () => {
    // Arrange
    const data = { ...wargaValid };
    // Act
    const hasil = validasiWarga(data);
    // Assert
    expect(hasil).toEqual({ valid: true, galat: [] });
  });

  test('menolak data kosong', () => {
    // Arrange, Act
    const hasil = validasiWarga(null);
    // Assert
    expect(hasil.valid).toBe(false);
    expect(hasil.galat).toContain('Data warga wajib diisi');
  });

  test('mengumpulkan semua kesalahan sekaligus', () => {
    // Arrange
    const data = { nama: ' a ', email: 'salah', noHp: '62812' };
    // Act
    const hasil = validasiWarga(data);
    // Assert
    expect(hasil.valid).toBe(false);
    expect(hasil.galat).toHaveLength(3);
  });

  test('menganggap field yang hilang sebagai tidak valid', () => {
    // Arrange & Act
    const hasil = validasiWarga({});
    // Assert
    expect(hasil.galat).toEqual([
      'Nama minimal 3 karakter',
      'Format email tidak valid',
      'Nomor HP harus diawali 08 dan 10-13 digit',
    ]);
  });
});

describe('formatRupiah', () => {
  test.each([
    [0, 'Rp0'],
    [1500, 'Rp1.500'],
    [1250000, 'Rp1.250.000'],
    [-7500, '-Rp7.500'],
    [999.6, 'Rp1.000'],
  ])('memformat %p menjadi %p', (angka, harapan) => {
    // Act & Assert
    expect(formatRupiah(angka)).toBe(harapan);
  });

  test('menolak nilai bukan angka', () => {
    // Arrange & Act
    const aksi = () => formatRupiah(Infinity);
    // Assert
    expect(aksi).toThrow('Nilai harus berupa angka');
  });
});

describe('peringkatWarga', () => {
  test('mengurutkan poin terbesar dan nama secara alfabet bila seri', () => {
    // Arrange
    const daftar = [
      { nama: 'Budi', poin: 40 },
      { nama: 'Ani', poin: 90 },
      { nama: 'Citra', poin: 40 },
    ];
    // Act
    const hasil = peringkatWarga(daftar);
    // Assert
    expect(hasil.map((w) => `${w.peringkat}.${w.nama}`)).toEqual(['1.Ani', '2.Budi', '3.Citra']);
    expect(daftar[0].nama).toBe('Budi');
  });
});
