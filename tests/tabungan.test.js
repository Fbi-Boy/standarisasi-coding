'use strict';
const { hitungNilaiSetoran, totalSetoran, cairkanSaldo, HARGA_PER_KG } = require('../src/tabungan');

describe('hitungNilaiSetoran', () => {
  test.each(Object.entries(HARGA_PER_KG))('menghitung nilai %s per kg', (jenis, harga) => {
    // Arrange
    const berat = 2;
    // Act
    const nilai = hitungNilaiSetoran(jenis, berat);
    // Assert
    expect(nilai).toBe(harga * 2);
  });

  test('membulatkan ke bawah untuk berat pecahan', () => {
    // Arrange
    const berat = 1.33;
    // Act
    const nilai = hitungNilaiSetoran('kertas', berat);
    // Assert
    expect(nilai).toBe(1995);
  });

  test('menolak jenis sampah yang tidak terdaftar', () => {
    // Arrange
    const jenis = 'organik';
    // Act
    const aksi = () => hitungNilaiSetoran(jenis, 1);
    // Assert
    expect(aksi).toThrow('Jenis sampah tidak valid: organik');
  });

  test('menolak properti bawaan objek sebagai jenis sampah', () => {
    // Arrange & Act
    const aksi = () => hitungNilaiSetoran('toString', 1);
    // Assert
    expect(aksi).toThrow('Jenis sampah tidak valid');
  });

  test.each([0, -1, Number.NaN, '3'])('menolak berat tidak valid: %p', (berat) => {
    // Arrange & Act
    const aksi = () => hitungNilaiSetoran('plastik', berat);
    // Assert
    expect(aksi).toThrow('Berat harus berupa angka positif');
  });
});

describe('totalSetoran', () => {
  test('menjumlahkan beberapa setoran', () => {
    // Arrange
    const daftar = [
      { jenis: 'plastik', beratKg: 1 },
      { jenis: 'logam', beratKg: 0.5 },
    ];
    // Act
    const total = totalSetoran(daftar);
    // Assert
    expect(total).toBe(6500);
  });

  test('mengembalikan 0 untuk daftar kosong', () => {
    // Arrange, Act, Assert
    expect(totalSetoran([])).toBe(0);
  });

  test('menolak input bukan array', () => {
    // Arrange & Act
    const aksi = () => totalSetoran(null);
    // Assert
    expect(aksi).toThrow('Daftar setoran harus berupa array');
  });
});

describe('cairkanSaldo', () => {
  test('mengurangi saldo sesuai nominal', () => {
    // Arrange
    const saldo = 50000;
    // Act
    const sisa = cairkanSaldo(saldo, 20000);
    // Assert
    expect(sisa).toBe(30000);
  });

  test('menolak nominal di bawah minimal', () => {
    // Arrange & Act
    const aksi = () => cairkanSaldo(50000, 5000);
    // Assert
    expect(aksi).toThrow('Minimal pencairan Rp10000');
  });

  test('menolak bila saldo tidak cukup', () => {
    // Arrange & Act
    const aksi = () => cairkanSaldo(15000, 20000);
    // Assert
    expect(aksi).toThrow('Saldo tidak mencukupi');
  });
});
