<!-- src/pages/FormKategoriPage.vue -->
<template>
  <div>
    <!-- Header -->
    <div class="page-header">
      <div style="display:flex;align-items:center;gap:14px">
        <button class="back-link" @click="router.back()">‹ Kembali</button>
        <h1>{{ isEdit ? 'Edit Kategori' : 'Tambah Kategori' }}</h1>
      </div>
    </div>

    <div v-if="fetchLoading" class="loading"><div class="spinner"></div></div>

    <div v-else class="form-card" style="max-width:520px">
      <div v-if="errorMsg" class="alert alert-error">{{ errorMsg }}</div>

      <div class="form-group" style="margin-bottom:16px">
        <label class="form-label">Nama Kategori <span class="req">*</span></label>
        <input v-model="form.nama_kategori" type="text" placeholder="Ayam" />
      </div>
      <div class="form-group">
        <label class="form-label">Deskripsi (opsional)</label>
        <textarea v-model="form.deskripsi" rows="3" placeholder="Produk berbahan dasar ayam beku..."></textarea>
      </div>

      <div class="form-actions">
        <button class="btn btn-outline" @click="router.back()">Batal</button>
        <button class="btn btn-primary" :disabled="saving" @click="submit">
          {{ saving ? 'Menyimpan...' : 'Simpan Kategori' }}
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive, computed, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { getKategoriById, createKategori, updateKategori } from '../api/kategori'

const route  = useRoute()
const router = useRouter()

const isEdit     = computed(() => !!route.params.id && route.name === 'edit-kategori')
const fetchLoading = ref(false)
const saving     = ref(false)
const errorMsg   = ref('')

const form = reactive({ nama_kategori: '', deskripsi: '' })

async function submit() {
  errorMsg.value = ''
  if (!form.nama_kategori.trim()) {
    errorMsg.value = 'Nama kategori wajib diisi.'
    return
  }
  saving.value = true
  try {
    if (isEdit.value) {
      await updateKategori(route.params.id, { ...form })
    } else {
      await createKategori({ ...form })
    }
    router.push('/kategori')
  } catch (err) {
    errorMsg.value = err.friendlyMessage || 'Gagal menyimpan.'
  } finally {
    saving.value = false
  }
}

onMounted(async () => {
  if (isEdit.value) {
    fetchLoading.value = true
    try {
      const { data } = await getKategoriById(route.params.id)
      form.nama_kategori = data.nama_kategori ?? ''
      form.deskripsi     = data.deskripsi     ?? ''
    } finally {
      fetchLoading.value = false
    }
  }
})
</script>
