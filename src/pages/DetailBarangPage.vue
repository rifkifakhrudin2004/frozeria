  <!-- src/pages/DetailBarangPage.vue -->
  <template>
    <div>
      <!-- Header -->
      <div class="page-header">
        <div style="display:flex;align-items:center;gap:14px">
          <button class="back-link" @click="router.back()">‹ Kembali</button>
          <h1>Detail Barang</h1>
        </div>
        <div style="display:flex;gap:8px">
          <router-link :to="`/barang/${route.params.id}/edit`">
            <button class="btn btn-outline">Edit Barang</button>
          </router-link>
          <button class="btn btn-danger" @click="confirmingDelete = true">Hapus</button>
        </div>
      </div>

      <!-- Loading -->
      <div v-if="loading" class="loading">
        <div class="spinner"></div>
        Memuat detail...
      </div>

      <!-- Content -->
      <div v-else-if="barang" class="detail-card">
        <!-- Top section: foto + name -->
        <div class="detail-header-info">
          <div>
            <img
              v-if="barang.foto"
              :src="`/storage/${barang.foto}`"
              :alt="barang.nama_barang"
              class="detail-photo"
            />
            <div v-else class="detail-photo-placeholder">🖼️</div>
          </div>
          <div style="flex:1;padding-top:4px">
            <h2 style="font-size:20px;font-weight:700;letter-spacing:-.3px;margin-bottom:8px">
              {{ barang.nama_barang }}
            </h2>
            <span class="badge" v-if="barang.kategori">{{ barang.kategori.nama_kategori }}</span>
            <span class="badge" style="margin-left:6px" :class="{
              danger: barang.jumlah_stok === 0,
              warning: barang.jumlah_stok > 0 && barang.jumlah_stok < 20,
              success: barang.jumlah_stok >= 20
            }">
              {{ barang.jumlah_stok === 0 ? 'Stok Habis' : barang.jumlah_stok < 20 ? 'Stok Menipis' : 'Stok Tersedia' }}
            </span>
          </div>
        </div>

        <!-- Detail fields grid -->
        <div class="detail-grid">
          <div class="detail-field">
            <div class="field-label">Jumlah Stok</div>
            <div class="field-value">{{ barang.jumlah_stok }} {{ barang.satuan }}</div>
          </div>
          <div class="detail-field">
            <div class="field-label">Stok Minimum</div>
            <div class="field-value">{{ barang.stok_minimum ?? '—' }} {{ barang.stok_minimum ? barang.satuan : '' }}</div>
          </div>
          <div class="detail-field">
            <div class="field-label">Harga Jual</div>
            <div class="field-value">{{ formatRp(barang.harga_jual) }}</div>
          </div>
          <div class="detail-field">
            <div class="field-label">Harga Beli</div>
            <div class="field-value">{{ formatRp(barang.harga_beli) }}</div>
          </div>
          <div class="detail-field">
            <div class="field-label">Berat / Ukuran</div>
            <div class="field-value">{{ barang.berat_ukuran ?? '—' }}</div>
          </div>
          <div class="detail-field">
            <div class="field-label">Lokasi Simpan</div>
            <div class="field-value">{{ barang.lokasi_simpan ?? '—' }}</div>
          </div>
          <div class="detail-field full">
            <div class="field-label">Deskripsi</div>
            <div class="field-value" style="font-weight:400;font-size:14px;line-height:1.6">
              {{ barang.deskripsi ?? '—' }}
            </div>
          </div>
        </div>
      </div>

      <!-- Confirm Delete -->
      <ConfirmModal
        v-if="confirmingDelete"
        :title="`Hapus barang?`"
        :message="`Data ${barang?.nama_barang} akan dihapus secara permanen dari sistem. Tindakan ini tidak dapat dibatalkan.`"
        :loading="deleteLoading"
        @confirm="doDelete"
        @cancel="confirmingDelete = false"
      />
    </div>
  </template>

  <script setup>
  import { ref, onMounted } from 'vue'
  import { useRoute, useRouter } from 'vue-router'
  import { getBarangById, deleteBarang } from '../api/barang'
  import ConfirmModal from '../components/ConfirmModal.vue'

  const route  = useRoute()
  const router = useRouter()

  const barang          = ref(null)
  const loading         = ref(true)
  const confirmingDelete = ref(false)
  const deleteLoading   = ref(false)

  function formatRp(val) {
    if (!val) return '—'
    return 'Rp ' + Number(val).toLocaleString('id-ID')
  }

  async function fetchBarang() {
    loading.value = true
    try {
      const { data } = await getBarangById(route.params.id)
      barang.value = data
    } finally {
      loading.value = false
    }
  }

  async function doDelete() {
    deleteLoading.value = true
    try {
      await deleteBarang(barang.value.id)
      router.push('/')
    } finally {
      deleteLoading.value = false
    }
  }

  onMounted(fetchBarang)
  </script>
