<!-- src/pages/BantuanPage.vue -->
<template>
  <div>
    <div class="page-header">
      <h1>Bantuan</h1>
    </div>

    <div style="max-width:700px;display:flex;flex-direction:column;gap:16px">

      <!-- Section 1 -->
      <div class="help-section">
        <h3>📦 Cara menambah barang baru</h3>
        <div class="help-steps">
          <div class="help-step">
            <div class="step-num">1</div>
            <div class="step-text">Buka halaman <strong>Dashboard</strong>, klik tombol <strong>+ Tambah Barang</strong> di kanan atas.</div>
          </div>
          <div class="help-step">
            <div class="step-num">2</div>
            <div class="step-text">Unggah foto barang (opsional), lalu isi formulir: nama, kategori, satuan, jumlah stok, harga, dan lainnya.</div>
          </div>
          <div class="help-step">
            <div class="step-num">3</div>
            <div class="step-text">Klik <strong>Simpan Barang</strong>. Barang akan muncul di daftar dashboard.</div>
          </div>
        </div>
      </div>

      <!-- Section 2 -->
      <div class="help-section">
        <h3>🔄 Cara update stok barang masuk</h3>
        <div class="help-steps">
          <div class="help-step">
            <div class="step-num">1</div>
            <div class="step-text">Temukan barang di dashboard menggunakan kolom pencarian atau filter kategori.</div>
          </div>
          <div class="help-step">
            <div class="step-num">2</div>
            <div class="step-text">Klik tombol <strong>Edit</strong> pada baris barang tersebut.</div>
          </div>
          <div class="help-step">
            <div class="step-num">3</div>
            <div class="step-text">Ubah nilai <strong>Jumlah Stok</strong> sesuai kondisi saat ini, lalu klik <strong>Simpan Barang</strong>.</div>
          </div>
        </div>
      </div>

      <!-- Section 3 -->
      <div class="help-section">
        <h3>🏷️ Cara mengelola kategori</h3>
        <div class="help-steps">
          <div class="help-step">
            <div class="step-num">1</div>
            <div class="step-text">Buka halaman <strong>Kategori</strong> dari navigasi samping.</div>
          </div>
          <div class="help-step">
            <div class="step-num">2</div>
            <div class="step-text">Tambah, edit, atau hapus kategori sesuai kebutuhan toko.</div>
          </div>
          <div class="help-step">
            <div class="step-num">3</div>
            <div class="step-text">Menghapus kategori tidak akan menghapus barang — barang akan menjadi tidak berkategori.</div>
          </div>
        </div>
      </div>

      <!-- Info note -->
      <div class="help-section" style="background:#f0f7ff;border-color:#bfdbfe">
        <p style="font-size:13.5px;color:#1e40af">
          ℹ️ <strong>Satuan barang</strong> diisi bebas sesuai kebutuhan — misalnya:
          <strong>pcs</strong>, <strong>pack</strong>, <strong>box</strong>, <strong>kg</strong>, <strong>liter</strong>, dan lain-lain.
        </p>
      </div>

      <!-- Developer Info -->
      <div class="dev-info">
        <h3>Informasi Developer</h3>
        <div class="dev-row"><span class="lbl">Nama</span><span class="val">[ Nama Anda ]</span></div>
        <div class="dev-row"><span class="lbl">NIM</span><span class="val">[ NIM Anda ]</span></div>
        <div class="dev-row"><span class="lbl">Kelas</span><span class="val">[ Kelas Anda ]</span></div>
        <div class="dev-row"><span class="lbl">Alamat</span><span class="val">[ Alamat Anda ]</span></div>
        <div class="dev-row"><span class="lbl">No. Telepon</span><span class="val">[ No. HP Anda ]</span></div>
        <div class="dev-row"><span class="lbl">Email</span><span class="val">[ Email Anda ]</span></div>
      </div>

    </div>
  </div>
</template>
