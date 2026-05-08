<!-- src/pages/DashboardPage.vue -->
<template>
  <div>
    <!-- Header -->
    <div class="page-header">
      <h1>Dashboard</h1>
      <router-link to="/barang/tambah">
        <button class="btn btn-primary">＋ Tambah Barang</button>
      </router-link>
    </div>

    <!-- Stat Cards -->
    <div class="stat-grid">
      <div class="stat-card">
        <div class="stat-label">Total Barang</div>
        <div class="stat-value">{{ stats.total_barang ?? '—' }}</div>
      </div>
      <div class="stat-card accent">
        <div class="stat-label">Total Kategori</div>
        <div class="stat-value">{{ stats.total_kategori ?? '—' }}</div>
      </div>
      <div class="stat-card warning">
        <div class="stat-label">Stok Menipis</div>
        <div class="stat-value">{{ stats.stok_menipis ?? '—' }}</div>
      </div>
      <div class="stat-card danger">
        <div class="stat-label">Stok Habis</div>
        <div class="stat-value">{{ stats.stok_habis ?? '—' }}</div>
      </div>
    </div>

    <!-- Filter Bar -->
    <div class="filter-bar">
      <div class="input-wrap" style="flex:2">
        <span class="input-icon">🔍</span>
        <input
          v-model="searchInput"
          type="text"
          placeholder="Cari nama barang..."
          @keyup.enter="doSearch"
        />
      </div>
      <select v-model="filterKategori" @change="doSearch" style="width:180px">
        <option value="">Semua kategori</option>
        <option v-for="k in kategoris" :key="k.id" :value="k.id">{{ k.nama_kategori }}</option>
      </select>
      <button class="btn btn-primary" @click="doSearch">Cari</button>
    </div>

    <!-- Table -->
    <div class="table-wrap">
      <div v-if="loading" class="loading">
        <div class="spinner"></div>
        Memuat data...
      </div>
      <template v-else>
        <table>
          <thead>
            <tr>
              <th>Nama Barang</th>
              <th>Kategori</th>
              <th>Stok</th>
              <th>Satuan</th>
              <th>Harga Jual</th>
              <th>Aksi</th>
            </tr>
          </thead>
          <tbody>
            <tr v-if="barangs.length === 0">
              <td colspan="6">
                <div class="empty">
                  <div class="empty-icon">📦</div>
                  <p>Tidak ada barang ditemukan.</p>
                </div>
              </td>
            </tr>
            <tr v-for="item in barangs" :key="item.id">
              <td style="font-weight:600">{{ item.nama_barang }}</td>
              <td>
                <span class="badge">{{ item.kategori?.nama_kategori ?? '—' }}</span>
              </td>
              <td>
                <span
                  class="badge"
                  :class="{
                    danger: item.jumlah_stok === 0,
                    warning: item.jumlah_stok > 0 && item.jumlah_stok < 20,
                    success: item.jumlah_stok >= 20
                  }"
                >{{ item.jumlah_stok }}</span>
              </td>
              <td>{{ item.satuan }}</td>
              <td>{{ formatRp(item.harga_jual) }}</td>
              <td>
                <div style="display:flex;gap:6px">
                  <router-link :to="`/barang/${item.id}`">
                    <button class="btn btn-outline btn-sm">Detail</button>
                  </router-link>
                  <router-link :to="`/barang/${item.id}/edit`">
                    <button class="btn btn-outline btn-sm">Edit</button>
                  </router-link>
                  <button class="btn btn-danger btn-sm" @click="confirmDelete(item)">Hapus</button>
                </div>
              </td>
            </tr>
          </tbody>
        </table>

        <!-- Pagination -->
        <div class="pagination" v-if="meta.total > 0">
          <span class="table-info">
            Menampilkan {{ meta.from }}–{{ meta.to }} dari {{ meta.total }} barang
          </span>
          <div class="pagination-btns">
            <button class="page-btn" :disabled="meta.current_page <= 1" @click="goPage(meta.current_page - 1)">‹ Prev</button>
            <button
              v-for="p in totalPages"
              :key="p"
              class="page-btn"
              :class="{ active: p === meta.current_page }"
              @click="goPage(p)"
            >{{ p }}</button>
            <button class="page-btn" :disabled="meta.current_page >= totalPages" @click="goPage(meta.current_page + 1)">Next ›</button>
          </div>
        </div>
      </template>
    </div>

    <!-- Confirm Delete Modal -->
    <ConfirmModal
      v-if="deleteTarget"
      :title="`Hapus barang?`"
      :message="`Data ${deleteTarget.nama_barang} akan dihapus secara permanen dari sistem. Tindakan ini tidak dapat dibatalkan.`"
      :loading="deleteLoading"
      @confirm="doDelete"
      @cancel="deleteTarget = null"
    />
  </div>
</template>

<script setup>
import { ref, onMounted, computed } from 'vue'
import { getBarang, getBarangStats, deleteBarang } from '../api/barang'
import { getKategori } from '../api/kategori'
import ConfirmModal from '../components/ConfirmModal.vue'

// ── State ──
const barangs       = ref([])
const stats         = ref({})
const kategoris     = ref([])
const loading       = ref(false)
const searchInput   = ref('')
const filterKategori = ref('')
const currentPage   = ref(1)
const meta          = ref({ total: 0, from: 0, to: 0, current_page: 1, last_page: 1 })
const deleteTarget  = ref(null)
const deleteLoading = ref(false)

const totalPages = computed(() => meta.value.last_page || 1)

// ── Helpers ──
function formatRp(val) {
  if (!val) return '—'
  return 'Rp ' + Number(val).toLocaleString('id-ID')
}

// ── Data fetching ──
async function fetchStats() {
  try {
    const { data } = await getBarangStats()
    stats.value = data
  } catch (err) {
    console.error('[fetchStats]', err?.friendlyMessage ?? err)
  }
}

async function fetchKategoris() {
  try {
    const { data } = await getKategori()
    kategoris.value = data
  } catch (err) {
    console.error('[fetchKategoris]', err?.friendlyMessage ?? err)
  }
}

async function fetchBarang() {
  loading.value = true
  try {
    const { data } = await getBarang({
      search:      searchInput.value || undefined,
      kategori_id: filterKategori.value || undefined,
      page:        currentPage.value,
    })
    barangs.value = data.data ?? []
    meta.value = {
      total:        data.total        ?? 0,
      from:         data.from         ?? 0,
      to:           data.to           ?? 0,
      current_page: data.current_page ?? 1,
      last_page:    data.last_page    ?? 1,
    }
  } catch (err) {
    console.error('[fetchBarang]', err?.friendlyMessage ?? err)
  } finally {
    loading.value = false
  }
}

function doSearch() {
  currentPage.value = 1
  fetchBarang()
}

function goPage(p) {
  currentPage.value = p
  fetchBarang()
}

// ── Delete ──
function confirmDelete(item) {
  deleteTarget.value = item
}

async function doDelete() {
  deleteLoading.value = true
  try {
    await deleteBarang(deleteTarget.value.id)
    deleteTarget.value = null
    await Promise.all([fetchBarang(), fetchStats()])
  } finally {
    deleteLoading.value = false
  }
}

// ── Init ──
onMounted(() => {
  fetchStats()
  fetchKategoris()
  fetchBarang()
})
</script>
