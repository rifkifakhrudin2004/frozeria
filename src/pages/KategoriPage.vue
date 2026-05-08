<!-- src/pages/KategoriPage.vue -->
<template>
  <div>
    <!-- Header -->
    <div class="page-header">
      <h1>Daftar Kategori</h1>
      <router-link to="/kategori/tambah">
        <button class="btn btn-primary">＋ Tambah Kategori</button>
      </router-link>
    </div>

    <!-- Search -->
    <div class="filter-bar">
      <div class="input-wrap">
        <span class="input-icon">🔍</span>
        <input v-model="search" type="text" placeholder="Cari kategori..." @input="fetchKategoris" />
      </div>
    </div>

    <!-- Table -->
    <div class="table-wrap">
      <div v-if="loading" class="loading">
        <div class="spinner"></div>
        Memuat...
      </div>
      <template v-else>
        <table>
          <thead>
            <tr>
              <th>Nama Kategori</th>
              <th>Jumlah Barang</th>
              <th>Dibuat</th>
              <th>Aksi</th>
            </tr>
          </thead>
          <tbody>
            <tr v-if="kategoris.length === 0">
              <td colspan="4">
                <div class="empty">
                  <div class="empty-icon">🏷️</div>
                  <p>Belum ada kategori.</p>
                </div>
              </td>
            </tr>
            <tr v-for="k in kategoris" :key="k.id">
              <td style="font-weight:600">{{ k.nama_kategori }}</td>
              <td><span class="badge">{{ k.barangs_count }} barang</span></td>
              <td>{{ formatDate(k.created_at) }}</td>
              <td>
                <div style="display:flex;gap:6px">
                  <router-link :to="`/kategori/${k.id}/edit`">
                    <button class="btn btn-outline btn-sm">Edit</button>
                  </router-link>
                  <button class="btn btn-danger btn-sm" @click="confirmDelete(k)">Hapus</button>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
        <div style="padding:12px 16px;font-size:12.5px;color:var(--text-muted);border-top:1px solid var(--border)">
          {{ kategoris.length }} kategori terdaftar
        </div>
      </template>
    </div>

    <!-- Confirm Delete -->
    <ConfirmModal
      v-if="deleteTarget"
      :title="`Hapus kategori?`"
      :message="`Kategori '${deleteTarget.nama_kategori}' akan dihapus. Barang dalam kategori ini akan menjadi tidak berkategori.`"
      :loading="deleteLoading"
      @confirm="doDelete"
      @cancel="deleteTarget = null"
    />
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { getKategori, deleteKategori } from '../api/kategori'
import ConfirmModal from '../components/ConfirmModal.vue'

const kategoris   = ref([])
const loading     = ref(false)
const search      = ref('')
const deleteTarget  = ref(null)
const deleteLoading = ref(false)

function formatDate(str) {
  if (!str) return '—'
  return new Date(str).toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' })
}

async function fetchKategoris() {
  loading.value = true
  try {
    const { data } = await getKategori(search.value || null)
    kategoris.value = data
  } finally {
    loading.value = false
  }
}

function confirmDelete(k) { deleteTarget.value = k }

async function doDelete() {
  deleteLoading.value = true
  try {
    await deleteKategori(deleteTarget.value.id)
    deleteTarget.value = null
    fetchKategoris()
  } finally {
    deleteLoading.value = false
  }
}

onMounted(fetchKategoris)
</script>
