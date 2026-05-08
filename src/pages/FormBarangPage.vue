<!-- src/pages/FormBarangPage.vue -->
<template>
  <div>
    <!-- Header -->
    <div class="page-header">
      <div style="display:flex;align-items:center;gap:14px">
        <button class="back-link" @click="router.back()">‹ Kembali</button>
        <h1>{{ isEdit ? 'Edit Barang' : 'Tambah Barang Baru' }}</h1>
      </div>
    </div>

    <div v-if="fetchLoading" class="loading">
      <div class="spinner"></div>
    </div>

    <div v-else class="form-card">
      <div v-if="errorMsg" class="alert alert-error">{{ errorMsg }}</div>

      <!-- Photo Upload -->
      <div style="margin-bottom:22px">
        <div class="form-label" style="margin-bottom:8px">Foto Barang</div>
        <div
          class="photo-upload"
          @click="$refs.fotoInput.click()"
          @dragover.prevent
          @drop.prevent="onDrop"
        >
          <img v-if="photoPreview" :src="photoPreview" class="photo-preview" />
          <template v-else>
            <div class="upload-icon">🖼️</div>
            <p>Klik untuk memilih foto, atau seret file ke sini</p>
            <small>Format JPG, PNG — Maks. 2 MB</small>
          </template>
          <button class="btn btn-outline btn-sm" style="margin-top:12px" type="button">Pilih Foto</button>
        </div>
        <input
          ref="fotoInput"
          type="file"
          accept="image/*"
          style="display:none"
          @change="onFileChange"
        />
        <button
          v-if="photoPreview"
          class="btn btn-outline btn-sm"
          style="margin-top:6px"
          type="button"
          @click="removePhoto"
        >✕ Hapus Foto</button>
      </div>

      <!-- Form Fields -->
      <div class="form-grid">
        <div class="form-group full">
          <label class="form-label">Nama Barang <span class="req">*</span></label>
          <input v-model="form.nama_barang" type="text" placeholder="Ayam nugget crispy" />
        </div>
        <div class="form-group">
          <label class="form-label">Kategori <span class="req">*</span></label>
          <select v-model="form.kategori_id">
            <option value="">Pilih kategori</option>
            <option v-for="k in kategoris" :key="k.id" :value="k.id">{{ k.nama_kategori }}</option>
          </select>
        </div>
        <div class="form-group">
          <label class="form-label">Satuan <span class="req">*</span></label>
          <input v-model="form.satuan" type="text" placeholder="pcs / pack / kg ..." />
        </div>
        <div class="form-group">
          <label class="form-label">Jumlah Stok <span class="req">*</span></label>
          <input v-model.number="form.jumlah_stok" type="number" min="0" placeholder="0" />
        </div>
        <div class="form-group">
          <label class="form-label">Stok Minimum</label>
          <input v-model.number="form.stok_minimum" type="number" min="0" placeholder="20" />
        </div>
        <div class="form-group">
          <label class="form-label">Harga Jual (Rp)</label>
          <input v-model.number="form.harga_jual" type="number" min="0" placeholder="35000" />
        </div>
        <div class="form-group">
          <label class="form-label">Harga Beli (Rp)</label>
          <input v-model.number="form.harga_beli" type="number" min="0" placeholder="28000" />
        </div>
        <div class="form-group">
          <label class="form-label">Berat / Ukuran</label>
          <input v-model="form.berat_ukuran" type="text" placeholder="500 gram" />
        </div>
        <div class="form-group">
          <label class="form-label">Lokasi Simpan</label>
          <input v-model="form.lokasi_simpan" type="text" placeholder="Rak A-3" />
        </div>
        <div class="form-group full">
          <label class="form-label">Deskripsi</label>
          <textarea v-model="form.deskripsi" rows="3" placeholder="Deskripsi barang..."></textarea>
        </div>
      </div>

      <div class="form-actions">
        <button class="btn btn-outline" type="button" @click="router.back()">Batal</button>
        <button class="btn btn-primary" :disabled="saving" @click="submit">
          {{ saving ? 'Menyimpan...' : 'Simpan Barang' }}
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive, computed, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { getBarangById, createBarang, updateBarang } from '../api/barang'
import { getKategori } from '../api/kategori'

const route  = useRoute()
const router = useRouter()

const isEdit     = computed(() => !!route.params.id && route.name === 'edit-barang')
const fetchLoading = ref(false)
const saving     = ref(false)
const errorMsg   = ref('')
const kategoris  = ref([])
const fotoInput  = ref(null)
const fotoFile   = ref(null)
const photoPreview = ref('')

const form = reactive({
  nama_barang:  '',
  kategori_id:  '',
  jumlah_stok:  0,
  stok_minimum: '',
  satuan:       '',
  harga_jual:   '',
  harga_beli:   '',
  berat_ukuran: '',
  lokasi_simpan:'',
  deskripsi:    '',
})

function onFileChange(e) {
  const file = e.target.files[0]
  if (!file) return
  fotoFile.value = file
  photoPreview.value = URL.createObjectURL(file)
}

function onDrop(e) {
  const file = e.dataTransfer.files[0]
  if (!file) return
  fotoFile.value = file
  photoPreview.value = URL.createObjectURL(file)
}

function removePhoto() {
  fotoFile.value = null
  photoPreview.value = ''
  if (fotoInput.value) fotoInput.value.value = ''
}

async function submit() {
  errorMsg.value = ''
  if (!form.nama_barang || !form.satuan || form.jumlah_stok === '') {
    errorMsg.value = 'Nama barang, satuan, dan jumlah stok wajib diisi.'
    return
  }
  saving.value = true
  try {
    const fd = new FormData()
    Object.entries(form).forEach(([k, v]) => {
      if (v !== '' && v !== null && v !== undefined) fd.append(k, v)
    })
    if (fotoFile.value) fd.append('foto', fotoFile.value)

    if (isEdit.value) {
      await updateBarang(route.params.id, fd)
    } else {
      await createBarang(fd)
    }
    router.push('/')
  } catch (err) {
    errorMsg.value = err.friendlyMessage || 'Gagal menyimpan data.'
  } finally {
    saving.value = false
  }
}

onMounted(async () => {
  const { data } = await getKategori()
  kategoris.value = data

  if (isEdit.value) {
    fetchLoading.value = true
    try {
      const { data: b } = await getBarangById(route.params.id)
      Object.keys(form).forEach(k => { if (b[k] !== undefined) form[k] = b[k] ?? '' })
      if (b.foto) photoPreview.value = `/storage/${b.foto}`
    } finally {
      fetchLoading.value = false
    }
  }
})
</script>
