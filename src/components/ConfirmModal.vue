<!-- src/components/ConfirmModal.vue -->
<template>
  <Teleport to="body">
    <div class="modal-backdrop" @click.self="$emit('cancel')">
      <div class="modal">
        <div class="modal-icon">⚠️</div>
        <h3>{{ title }}</h3>
        <p>{{ message }}</p>
        <div class="modal-actions">
          <button class="btn btn-outline" @click="$emit('cancel')">Batal</button>
          <button class="btn btn-danger" :disabled="loading" @click="$emit('confirm')">
            {{ loading ? 'Menghapus...' : 'Ya, Hapus' }}
          </button>
        </div>
      </div>
    </div>
  </Teleport>
</template>

<script setup>
defineProps({
  title:   { type: String, default: 'Hapus data?' },
  message: { type: String, default: 'Data akan dihapus secara permanen.' },
  loading: { type: Boolean, default: false },
})
defineEmits(['confirm', 'cancel'])
</script>
