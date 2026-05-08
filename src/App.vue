<template>
  <div class="layout">
    <!-- Sidebar Navigation -->
    <aside class="sidebar">
      <div class="sidebar-brand">
        <div class="brand-name">🧊 Frozeria</div>
        <div class="brand-sub">Sistem Stok Opname</div>
      </div>
      <nav class="sidebar-nav">
        <router-link
          v-for="item in navItems"
          :key="item.to"
          :to="item.to"
          custom
          v-slot="{ navigate, isActive }"
        >
          <button
            class="nav-item"
            :class="{ active: isActive }"
            @click="navigate"
          >
            <span class="nav-icon">{{ item.icon }}</span>
            {{ item.label }}
          </button>
        </router-link>
      </nav>
    </aside>

    <!-- Main Content Area -->
    <main class="main-content">
      <router-view />
    </main>
  </div>
</template>

<script setup>
const navItems = [
  { to: '/',          icon: '📊', label: 'Dashboard' },
  { to: '/kategori',  icon: '🏷️',  label: 'Kategori' },
  { to: '/bantuan',   icon: '❓', label: 'Bantuan' },
]
</script>
