// src/api/client.js
// Base axios instance — semua request lewat sini

import axios from 'axios'

// Selalu pakai /api — request akan diforward ke backend oleh Vite proxy
// sehingga tidak ada masalah CORS sama sekali
const client = axios.create({
  baseURL: '/api',
  headers: {
    'Accept': 'application/json',
  },
})

// Response interceptor untuk error handling global
client.interceptors.response.use(
  (response) => response,
  (error) => {
    const message =
      error.response?.data?.message ||
      error.response?.data?.error ||
      'Terjadi kesalahan. Coba lagi.'
    return Promise.reject({ ...error, friendlyMessage: message })
  }
)

export default client
