// src/api/kategori.js
// Semua endpoint yang berhubungan dengan Kategori

import client from './client'

/**
 * Ambil semua kategori (opsional: filter by nama)
 * @param {string|null} search
 */
export function getKategori(search = null) {
  return client.get('/kategori', { params: search ? { search } : {} })
}

/**
 * Ambil detail satu kategori
 * @param {number} id
 */
export function getKategoriById(id) {
  return client.get(`/kategori/${id}`)
}

/**
 * Simpan kategori baru
 * @param {{ nama_kategori: string, deskripsi?: string }} data
 */
export function createKategori(data) {
  return client.post('/kategori', data)
}

/**
 * Update kategori yang ada
 * @param {number} id
 * @param {{ nama_kategori?: string, deskripsi?: string }} data
 */
export function updateKategori(id, data) {
  return client.put(`/kategori/${id}`, data)
}

/**
 * Hapus kategori
 * @param {number} id
 */
export function deleteKategori(id) {
  return client.delete(`/kategori/${id}`)
}
