// src/router/index.js

import { createRouter, createWebHistory } from 'vue-router'

import DashboardPage    from '../pages/DashboardPage.vue'
import DetailBarangPage from '../pages/DetailBarangPage.vue'
import FormBarangPage   from '../pages/FormBarangPage.vue'
import KategoriPage     from '../pages/KategoriPage.vue'
import FormKategoriPage from '../pages/FormKategoriPage.vue'
import BantuanPage      from '../pages/BantuanPage.vue'

const routes = [
  { path: '/',                    component: DashboardPage,    name: 'dashboard' },
  // Static routes HARUS di atas dynamic :id agar tidak salah match
  { path: '/barang/tambah',       component: FormBarangPage,   name: 'tambah-barang' },
  { path: '/barang/:id/edit',     component: FormBarangPage,   name: 'edit-barang' },
  { path: '/barang/:id',          component: DetailBarangPage, name: 'detail-barang' },
  { path: '/kategori',            component: KategoriPage,     name: 'kategori' },
  { path: '/kategori/tambah',     component: FormKategoriPage, name: 'tambah-kategori' },
  { path: '/kategori/:id/edit',   component: FormKategoriPage, name: 'edit-kategori' },
  { path: '/bantuan',             component: BantuanPage,      name: 'bantuan' },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

export default router
