const STORAGE_KEY = "miniPosKeranjang";

const formBarang = document.getElementById("form-barang");
const inputNama = document.getElementById("nama-barang");
const inputHarga = document.getElementById("harga-barang");
const inputQty = document.getElementById("qty-barang");
const inputBayar = document.getElementById("uang-bayar");
const daftarKeranjang = document.getElementById("daftar-keranjang");

let keranjang = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];

function formatRupiah(angka) {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0
  }).format(angka);
}

function simpanKeranjang() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(keranjang));
}

function tampilkanError(id, pesan, input) {
  document.getElementById(id).textContent = pesan;
  input.classList.toggle("invalid", pesan !== "");
}

function bersihkanError() {
  tampilkanError("error-nama", "", inputNama);
  tampilkanError("error-harga", "", inputHarga);
  tampilkanError("error-qty", "", inputQty);
}

function validasiBarang(nama, harga, qty) {
  let valid = true;

  if (nama.length < 3) {
    tampilkanError("error-nama", "Nama barang wajib diisi minimal 3 karakter.", inputNama);
    valid = false;
  } else {
    tampilkanError("error-nama", "", inputNama);
  }

  if (!Number.isFinite(harga) || harga < 500) {
    tampilkanError("error-harga", "Harga harus berupa angka minimal Rp500.", inputHarga);
    valid = false;
  } else {
    tampilkanError("error-harga", "", inputHarga);
  }

  if (!Number.isInteger(qty) || qty < 1) {
    tampilkanError("error-qty", "Jumlah harus berupa angka bulat minimal 1.", inputQty);
    valid = false;
  } else {
    tampilkanError("error-qty", "", inputQty);
  }

  return valid;
}

function hitungRingkasan() {
  const totalBelanja = keranjang.reduce((total, barang) => {
    return total + barang.harga * barang.qty;
  }, 0);

  const diskon = totalBelanja >= 50000 ? totalBelanja * 0.10 : 0;
  const totalAkhir = totalBelanja - diskon;

  document.getElementById("total-belanja").textContent = formatRupiah(totalBelanja);
  document.getElementById("total-diskon").textContent = formatRupiah(diskon);
  document.getElementById("total-akhir").textContent = formatRupiah(totalAkhir);
  document.getElementById("jumlah-item").textContent = `${keranjang.length} barang`;

  hitungKembalian(totalAkhir);
}

function hitungKembalian(totalAkhir) {
  const uangBayar = Number(inputBayar.value);
  const nilaiKembalian = document.getElementById("nilai-kembalian");
  const status = document.getElementById("status-pembayaran");

  if (keranjang.length === 0 || inputBayar.value === "") {
    nilaiKembalian.textContent = formatRupiah(0);
    status.textContent = "Masukkan uang pembayaran.";
    status.className = "payment-status";
    return;
  }

  if (uangBayar < totalAkhir) {
    nilaiKembalian.textContent = formatRupiah(0);
    status.textContent = `Uang belum mencukupi. Kurang ${formatRupiah(totalAkhir - uangBayar)}.`;
    status.className = "payment-status error-text";
  } else {
    nilaiKembalian.textContent = formatRupiah(uangBayar - totalAkhir);
    status.textContent = "Pembayaran mencukupi. Kembalian berhasil dihitung.";
    status.className = "payment-status success";
  }
}

function tampilkanKeranjang() {
  if (keranjang.length === 0) {
    daftarKeranjang.innerHTML = '<tr><td colspan="6" class="empty-state">Keranjang masih kosong.</td></tr>';
  } else {
    daftarKeranjang.innerHTML = keranjang.map((barang, index) => {
      const subtotal = barang.harga * barang.qty;
      return `
        <tr>
          <td>${index + 1}</td>
          <td>${escapeHTML(barang.nama)}</td>
          <td>${formatRupiah(barang.harga)}</td>
          <td>${barang.qty}</td>
          <td>${formatRupiah(subtotal)}</td>
          <td><button type="button" class="button button-delete" data-index="${index}">Hapus</button></td>
        </tr>
      `;
    }).join("");
  }

  hitungRingkasan();
}

function escapeHTML(teks) {
  return teks.replace(/[&<>"']/g, karakter => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;"
  })[karakter]);
}

formBarang.addEventListener("submit", function(event) {
  event.preventDefault();

  const nama = inputNama.value.trim();
  const harga = Number(inputHarga.value);
  const qty = Number(inputQty.value);

  if (!validasiBarang(nama, harga, qty)) return;

  keranjang.push({ nama, harga, qty });
  simpanKeranjang();
  formBarang.reset();
  bersihkanError();
  tampilkanKeranjang();
  inputNama.focus();
});

daftarKeranjang.addEventListener("click", function(event) {
  const tombolHapus = event.target.closest("[data-index]");
  if (!tombolHapus) return;

  const index = Number(tombolHapus.dataset.index);
  keranjang.splice(index, 1);
  simpanKeranjang();
  tampilkanKeranjang();
});

inputBayar.addEventListener("input", function() {
  const totalAkhir = keranjang.reduce((total, barang) => {
    return total + barang.harga * barang.qty;
  }, 0);
  const diskon = totalAkhir >= 50000 ? totalAkhir * 0.10 : 0;
  hitungKembalian(totalAkhir - diskon);
});

document.getElementById("btn-transaksi-baru").addEventListener("click", function() {
  if (keranjang.length > 0 && !confirm("Yakin ingin mengosongkan keranjang dan memulai transaksi baru?")) {
    return;
  }

  keranjang = [];
  localStorage.removeItem(STORAGE_KEY);
  formBarang.reset();
  inputBayar.value = "";
  bersihkanError();
  tampilkanKeranjang();
});

tampilkanKeranjang();
