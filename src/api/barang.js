// src/api/barang.js
// Semua endpoint yang berhubungan dengan Barang

import client from './client'

/**
 * Ambil daftar barang dengan pagination + filter opsional
 * @param {Object} params - { search, kategori_id, page }
 */
export function getBarang(params = {}) {
  return client.get('/barang', { params })
}

/**
 * Ambil statistik dashboard (total barang, kategori, stok menipis, habis)
 */
export function getBarangStats() {
  return client.get('/barang/stats')
}

/**
 * Ambil detail satu barang beserta relasi kategori
 * @param {number} id
 */
export function getBarangById(id) {
  return client.get(`/barang/${id}`)
}

/**
 * Simpan barang baru (multipart/form-data karena ada foto)
 * @param {FormData} formData
 */
export function createBarang(formData) {
  return client.post('/barang', formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  })
}

/**
 * Update barang yang ada (gunakan POST + _method=PUT agar foto tetap bisa diupload)
 * @param {number} id
 * @param {FormData} formData
 */
export function updateBarang(id, formData) {
  // Laravel tidak bisa baca multipart/form-data via PUT,
  // jadi kita spoof method-nya
  formData.append('_method', 'PUT')
  return client.post(`/barang/${id}`, formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  })
}

/**
 * Hapus barang
 * @param {number} id
 */
export function deleteBarang(id) {
  return client.delete(`/barang/${id}`)
}
