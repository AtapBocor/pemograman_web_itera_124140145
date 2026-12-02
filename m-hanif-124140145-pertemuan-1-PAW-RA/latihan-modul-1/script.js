
// ==================================================
// PRAKTIKUM JAVASCRIPT
// MATERI 1: VARIABEL DAN KONDISIONAL
// ==================================================

(() => {
  const result = document.getElementById("result");

  // 1. Variabel
  var nama = "Budi";
  let usia = 20;
  const TAHUN_LAHIR = 2004;

  console.log("Nama:", nama);
  console.log("Usia:", usia);
  console.log("Tahun Lahir:", TAHUN_LAHIR);

  result.innerHTML = `
    <h2>Materi 1: Variabel dan Kondisional</h2>
    <h3>1. Mengenal Variabel</h3>
    <p>Nama: <strong>${nama}</strong></p>
    <p>Usia: <strong>${usia}</strong></p>
    <p>Tahun Lahir: <strong>${TAHUN_LAHIR}</strong></p>
  `;

  // 2. If-else
  let nilai = 85;
  let grade = "";

  if (nilai >= 90) {
    grade = "A";
  } else if (nilai >= 80) {
    grade = "B";
  } else if (nilai >= 70) {
    grade = "C";
  } else if (nilai >= 60) {
    grade = "D";
  } else {
    grade = "E";
  }

  result.innerHTML += `
    <h3>2. Kondisional If-Else</h3>
    <p>Nilai: ${nilai}</p>
    <p>Grade: <strong>${grade}</strong></p>
  `;

  // 3. Ternary Operator
  let status = nilai >= 60 ? "Lulus" : "Tidak Lulus";

  result.innerHTML += `
    <p>Status: <strong>${status}</strong></p>
  `;

  // 4. Switch Case
  let hari = new Date().getDay();
  let namaHari = "";

  switch (hari) {
    case 0:
      namaHari = "Minggu";
      break;
    case 1:
      namaHari = "Senin";
      break;
    case 2:
      namaHari = "Selasa";
      break;
    case 3:
      namaHari = "Rabu";
      break;
    case 4:
      namaHari = "Kamis";
      break;
    case 5:
      namaHari = "Jumat";
      break;
    case 6:
      namaHari = "Sabtu";
      break;
    default:
      namaHari = "Hari tidak valid";
  }

  result.innerHTML += `
    <p>Hari ini: <strong>${namaHari}</strong></p>
  `;

  // 5. Latihan Data Diri
  const namaMahasiswa = "M. Hanif";
  let umur = 21;
  const kotaAsal = "Lampung";

  result.innerHTML += `
    <hr>
    <h3>Latihan: Data Diri</h3>
    <p>Nama: ${namaMahasiswa}</p>
    <p>Umur: ${umur} tahun</p>
    <p>Kota Asal: ${kotaAsal}</p>
  `;

  // 6. Pengecekan Kelulusan
  let nilaiUjian = 75;
  let hasilUjian = nilaiUjian >= 70 ? "Lulus" : "Tidak Lulus";

  // 7. Kategori Umur
  let kategoriUmur = "";

  if (umur < 12) {
    kategoriUmur = "Anak-anak";
  } else if (umur <= 17) {
    kategoriUmur = "Remaja";
  } else if (umur <= 59) {
    kategoriUmur = "Dewasa";
  } else {
    kategoriUmur = "Lansia";
  }

  // 8. Konversi Angka Hari ke Bahasa Inggris
  let angkaHari = 3;
  let hariInggris = "";

  switch (angkaHari) {
    case 1:
      hariInggris = "Monday";
      break;
    case 2:
      hariInggris = "Tuesday";
      break;
    case 3:
      hariInggris = "Wednesday";
      break;
    case 4:
      hariInggris = "Thursday";
      break;
    case 5:
      hariInggris = "Friday";
      break;
    case 6:
      hariInggris = "Saturday";
      break;
    case 7:
      hariInggris = "Sunday";
      break;
    default:
      hariInggris = "Angka hari tidak valid";
  }

  result.innerHTML += `
    <p>Nilai ujian: ${nilaiUjian} - ${hasilUjian}</p>
    <p>Kategori umur: ${kategoriUmur}</p>
    <p>Hari ke-${angkaHari}: ${hariInggris}</p>
  `;


  // ==================================================
  // MATERI 2: LOOP DAN FUNGSI
  // ==================================================

  result.innerHTML += `
    <hr>
    <h2>Materi 2: Loop dan Fungsi</h2>
    <h3>1. For Loop - Daftar Nilai Siswa</h3>
    <ul id="daftar-nilai"></ul>
    <p id="rata-rata"></p>

    <h3>2. While Loop - Countdown</h3>
    <div id="countdown"></div>

    <h3>3. For...of Loop</h3>
    <div id="nilai-of"></div>
  `;

  // 1. For Loop
  let nilaiSiswa = [85, 92, 78, 90, 88];
  let totalNilai = 0;

  for (let i = 0; i < nilaiSiswa.length; i++) {
    totalNilai += nilaiSiswa[i];

    document.getElementById("daftar-nilai").innerHTML += `
      <li>Siswa ${i + 1}: ${nilaiSiswa[i]}</li>
    `;
  }

  let rataRata = totalNilai / nilaiSiswa.length;

  document.getElementById("rata-rata").innerHTML =
    `Rata-rata nilai: <strong>${rataRata.toFixed(2)}</strong>`;

  // 2. While Loop
  let hitungMundur = 5;

  while (hitungMundur > 0) {
    document.getElementById("countdown").innerHTML +=
      `<span>${hitungMundur} </span>`;

    hitungMundur--;
  }

  // 3. For...of Loop
  for (let nilaiItem of nilaiSiswa) {
    let statusNilai = nilaiItem >= 80 ? "Lulus" : "Perlu belajar lagi";

    document.getElementById("nilai-of").innerHTML += `
      <p>Nilai ${nilaiItem}: ${statusNilai}</p>
    `;
  }

  // 4. Fungsi Sapaan
  function sapaNama(namaPengguna) {
    return `Halo, ${namaPengguna}! Selamat belajar JavaScript!`;
  }

  document.getElementById("sapa-button").addEventListener("click", function () {
    let namaInput = document.getElementById("nama-input").value.trim();
    let output = document.getElementById("sapa-output");

    if (namaInput === "") {
      output.textContent = "Silakan masukkan nama terlebih dahulu.";
    } else {
      output.textContent = sapaNama(namaInput);
    }
  });

  // 5. Fungsi Kalkulator
  function hitungKalkulator(angka1, angka2, operasi) {
    switch (operasi) {
      case "tambah":
        return angka1 + angka2;
      case "kurang":
        return angka1 - angka2;
      case "kali":
        return angka1 * angka2;
      case "bagi":
        if (angka2 === 0) {
          return "Tidak bisa membagi dengan nol";
        }
        return angka1 / angka2;
      default:
        return "Operasi tidak valid";
    }
  }

  function jalankanKalkulator(operasi, simbol) {
    let angka1 = parseFloat(document.getElementById("angka1").value);
    let angka2 = parseFloat(document.getElementById("angka2").value);
    let output = document.getElementById("hasil-kalkulator");

    if (isNaN(angka1) || isNaN(angka2)) {
      output.textContent = "Masukkan kedua angka terlebih dahulu.";
      return;
    }

    let hasil = hitungKalkulator(angka1, angka2, operasi);

    output.textContent =
      `Hasil: ${angka1} ${simbol} ${angka2} = ${hasil}`;
  }

  document.getElementById("btn-tambah").addEventListener("click", () => {
    jalankanKalkulator("tambah", "+");
  });

  document.getElementById("btn-kurang").addEventListener("click", () => {
    jalankanKalkulator("kurang", "-");
  });

  document.getElementById("btn-kali").addEventListener("click", () => {
    jalankanKalkulator("kali", "×");
  });

  document.getElementById("btn-bagi").addEventListener("click", () => {
    jalankanKalkulator("bagi", "÷");
  });

  // 6. Latihan Tabel Perkalian
  let angkaPilihan = 5;

  result.innerHTML += `
    <h3>Latihan: Tabel Perkalian ${angkaPilihan}</h3>
    <div id="tabel-perkalian"></div>
  `;

  for (let i = 1; i <= 10; i++) {
    document.getElementById("tabel-perkalian").innerHTML += `
      <p>${angkaPilihan} x ${i} = ${angkaPilihan * i}</p>
    `;
  }

  // 7. Fungsi Faktorial
  function faktorial(angka) {
    if (angka < 0 || !Number.isInteger(angka)) {
      return "Masukkan bilangan bulat tidak negatif";
    }

    let hasil = 1;

    for (let i = 1; i <= angka; i++) {
      hasil *= i;
    }

    return hasil;
  }

  result.innerHTML += `
    <p>Faktorial 5 = ${faktorial(5)}</p>
  `;

  // 8. Fungsi Bilangan Prima
  function cekPrima(angka) {
    if (!Number.isInteger(angka) || angka < 2) {
      return false;
    }

    for (let i = 2; i <= Math.sqrt(angka); i++) {
      if (angka % i === 0) {
        return false;
      }
    }

    return true;
  }

  result.innerHTML += `
    <p>Apakah 7 bilangan prima? ${cekPrima(7) ? "Ya" : "Tidak"}</p>
  `;

  // 9. Kalkulator BMI
  result.innerHTML += `
    <h3>Latihan: Kalkulator BMI</h3>
    <input type="number" id="berat" placeholder="Berat badan (kg)">
    <input type="number" id="tinggi" placeholder="Tinggi badan (cm)">
    <button id="btn-bmi">Hitung BMI</button>
    <p id="hasil-bmi"></p>
  `;

  function hitungBMI(berat, tinggi) {
    let tinggiMeter = tinggi / 100;
    return berat / (tinggiMeter * tinggiMeter);
  }

  document.getElementById("btn-bmi").addEventListener("click", function () {
    let berat = parseFloat(document.getElementById("berat").value);
    let tinggi = parseFloat(document.getElementById("tinggi").value);
    let output = document.getElementById("hasil-bmi");

    if (isNaN(berat) || isNaN(tinggi) || berat <= 0 || tinggi <= 0) {
      output.textContent = "Masukkan berat dan tinggi yang valid.";
      return;
    }

    let bmi = hitungBMI(berat, tinggi);
    let kategori = "";

    if (bmi < 18.5) {
      kategori = "Berat badan kurang";
    } else if (bmi < 25) {
      kategori = "Berat badan normal";
    } else if (bmi < 30) {
      kategori = "Berat badan berlebih";
    } else {
      kategori = "Obesitas";
    }

    output.textContent =
      `BMI: ${bmi.toFixed(2)} - ${kategori}`;
  });

  // 10. FizzBuzz
  console.log("Latihan FizzBuzz:");

  for (let i = 1; i <= 100; i++) {
    if (i % 3 === 0 && i % 5 === 0) {
      console.log("FizzBuzz");
    } else if (i % 3 === 0) {
      console.log("Fizz");
    } else if (i % 5 === 0) {
      console.log("Buzz");
    } else {
      console.log(i);
    }
  }


  // ==================================================
  // MATERI 3: ARRAY DAN OBJEK
  // ==================================================

  result.innerHTML += `
    <hr>
    <h2>Materi 3: Array dan Objek</h2>

    <h3>1. Manipulasi Array</h3>
    <div id="array-demo"></div>

    <h3>2. Manipulasi Objek</h3>
    <div id="objek-demo"></div>

    <h3>3. Tabel Data Mahasiswa</h3>
    <div id="mahasiswa-table"></div>

    <h3>4. Pencarian Nilai Tertinggi</h3>
    <div id="nilai-tertinggi"></div>
    <div id="nilai-diatas-rata"></div>

    <h3>5. Pengurutan Mahasiswa</h3>
    <button id="urut-asc">Nama A-Z</button>
    <button id="urut-desc">Nama Z-A</button>
    <div id="hasil-urutan"></div>

    <hr>
    <h3>6. CRUD Data Mahasiswa</h3>
    <input type="text" id="input-nama" placeholder="Nama mahasiswa">
    <input type="text" id="input-nim" placeholder="NIM">
    <input type="text" id="input-jurusan" placeholder="Jurusan">
    <input type="number" id="input-nilai" placeholder="Nilai">
    <button id="btn-simpan-mahasiswa">Tambah Mahasiswa</button>
    <p id="pesan-mahasiswa"></p>
    <div id="crud-table"></div>
  `;

  // 1. Manipulasi Array
  const buah = ["Apel", "Jeruk", "Mangga", "Pisang", "Anggur"];

  document.getElementById("array-demo").innerHTML = `
    <p>Array awal: ${buah.join(", ")}</p>
  `;

  buah.push("Durian");

  document.getElementById("array-demo").innerHTML += `
    <p>Setelah push: ${buah.join(", ")}</p>
  `;

  let itemDihapus = buah.pop();

  document.getElementById("array-demo").innerHTML += `
    <p>Setelah pop: ${buah.join(", ")}</p>
    <p>Item yang dihapus: ${itemDihapus}</p>
  `;

  buah.sort();

  document.getElementById("array-demo").innerHTML += `
    <p>Setelah sort: ${buah.join(", ")}</p>
  `;

  const hargaBuah = [10000, 8000, 15000, 5000, 20000];

  const daftarHarga = hargaBuah.map(harga =>
    "Rp" + harga.toLocaleString("id-ID")
  );

  const buahMahal = hargaBuah.filter(harga => harga > 10000);
  const totalHargaBuah = hargaBuah.reduce((total, harga) => total + harga, 0);

  document.getElementById("array-demo").innerHTML += `
    <p>Daftar harga: ${daftarHarga.join(", ")}</p>
    <p>Harga di atas Rp10.000: ${buahMahal.join(", ")}</p>
    <p>Total harga: Rp${totalHargaBuah.toLocaleString("id-ID")}</p>
  `;

  // 2. Manipulasi Objek
  const mahasiswa = {
    nama: "Budi Santoso",
    nim: "20210001",
    jurusan: "Teknik Informatika",
    nilai: {
      algoritma: 85,
      basisData: 90,
      web: 88
    },
    hobi: ["Coding", "Membaca", "Futsal"],

    tampilkanInfo: function () {
      return `${this.nama} (${this.nim}) - ${this.jurusan}`;
    },

    hitungRataRata: function () {
      let nilaiArray = Object.values(this.nilai);
      let total = nilaiArray.reduce((sum, nilai) => sum + nilai, 0);
      return (total / nilaiArray.length).toFixed(2);
    }
  };

  document.getElementById("objek-demo").innerHTML = `
    <p>Informasi: ${mahasiswa.tampilkanInfo()}</p>
    <p>Rata-rata nilai: ${mahasiswa.hitungRataRata()}</p>
    <p>Hobi: ${mahasiswa.hobi.join(", ")}</p>
  `;

  mahasiswa.email = "budi@example.com";
  mahasiswa.nilai.web = 92;
  delete mahasiswa.hobi;

  document.getElementById("objek-demo").innerHTML += `
    <p>Email: ${mahasiswa.email}</p>
    <p>Nilai Web setelah diubah: ${mahasiswa.nilai.web}</p>
    <p>Hobi setelah dihapus: ${mahasiswa.hobi ? mahasiswa.hobi.join(", ") : "Tidak ada data hobi"}</p>
  `;

  // 3. Array Berisi Objek Mahasiswa
  const daftarMahasiswa = [
    { nama: "Andi", nim: "101", jurusan: "Informatika", nilai: 85 },
    { nama: "Budi", nim: "102", jurusan: "Informatika", nilai: 90 },
    { nama: "Citra", nim: "103", jurusan: "Sistem Informasi", nilai: 88 },
    { nama: "Dina", nim: "104", jurusan: "Informatika", nilai: 75 },
    { nama: "Eko", nim: "105", jurusan: "Sistem Informasi", nilai: 95 }
  ];

  function tampilkanMahasiswa(data) {
    document.getElementById("mahasiswa-table").innerHTML = `
      <table border="1" cellpadding="8">
        <tr>
          <th>Nama</th>
          <th>NIM</th>
          <th>Jurusan</th>
          <th>Nilai</th>
        </tr>
        ${data.map(m => `
          <tr>
            <td>${m.nama}</td>
            <td>${m.nim}</td>
            <td>${m.jurusan}</td>
            <td>${m.nilai}</td>
          </tr>
        `).join("")}
      </table>
    `;
  }

  tampilkanMahasiswa(daftarMahasiswa);

  // 4. Nilai Tertinggi
  function cariNilaiTertinggi(data) {
    if (data.length === 0) return null;

    return data.reduce((tertinggi, mahasiswa) =>
      mahasiswa.nilai > tertinggi.nilai ? mahasiswa : tertinggi
    );
  }

  let mahasiswaTerbaik = cariNilaiTertinggi(daftarMahasiswa);

  document.getElementById("nilai-tertinggi").textContent =
    mahasiswaTerbaik
      ? `${mahasiswaTerbaik.nama} dengan nilai ${mahasiswaTerbaik.nilai}`
      : "Belum ada data mahasiswa.";

  // 5. Filter Nilai di Atas Rata-rata
  let rataRataMahasiswa =
    daftarMahasiswa.reduce((total, m) => total + m.nilai, 0) /
    daftarMahasiswa.length;

  let mahasiswaDiAtasRata = daftarMahasiswa.filter(
    m => m.nilai > rataRataMahasiswa
  );

  document.getElementById("nilai-diatas-rata").innerHTML = `
    <p>Rata-rata kelas: ${rataRataMahasiswa.toFixed(2)}</p>
    <p>Mahasiswa di atas rata-rata:
      ${mahasiswaDiAtasRata.map(m => m.nama).join(", ") || "Tidak ada"}
    </p>
  `;

  // 6. Pengurutan Mahasiswa
  function tampilkanUrutan(data) {
    document.getElementById("hasil-urutan").innerHTML =
      data.map(m => `<p>${m.nama} - ${m.nilai}</p>`).join("");
  }

  document.getElementById("urut-asc").addEventListener("click", function () {
    let hasil = [...daftarMahasiswa].sort((a, b) =>
      a.nama.localeCompare(b.nama)
    );
    tampilkanUrutan(hasil);
  });

  document.getElementById("urut-desc").addEventListener("click", function () {
    let hasil = [...daftarMahasiswa].sort((a, b) =>
      b.nama.localeCompare(a.nama)
    );
    tampilkanUrutan(hasil);
  });

  tampilkanUrutan(daftarMahasiswa);

  // 7. CRUD Data Mahasiswa dengan LocalStorage
  let dataCRUD = JSON.parse(localStorage.getItem("dataMahasiswa")) || [
    {
      nama: "Hanif",
      nim: "124140145",
      jurusan: "Teknik Informatika",
      nilai: 90
    }
  ];

  function simpanDataCRUD() {
    localStorage.setItem("dataMahasiswa", JSON.stringify(dataCRUD));
  }

  function tampilkanCRUD() {
    let tabel = document.getElementById("crud-table");

    if (dataCRUD.length === 0) {
      tabel.innerHTML = "<p>Belum ada data mahasiswa.</p>";
      return;
    }

    tabel.innerHTML = `
      <table border="1" cellpadding="8">
        <tr>
          <th>Nama</th>
          <th>NIM</th>
          <th>Jurusan</th>
          <th>Nilai</th>
          <th>Aksi</th>
        </tr>
        ${dataCRUD.map((m, index) => `
          <tr>
            <td>${m.nama}</td>
            <td>${m.nim}</td>
            <td>${m.jurusan}</td>
            <td>${m.nilai}</td>
            <td>
              <button data-edit="${index}">Edit</button>
              <button data-delete="${index}">Hapus</button>
            </td>
          </tr>
        `).join("")}
      </table>
    `;
  }

  document.getElementById("btn-simpan-mahasiswa").addEventListener("click", function () {
    let namaBaru = document.getElementById("input-nama").value.trim();
    let nimBaru = document.getElementById("input-nim").value.trim();
    let jurusanBaru = document.getElementById("input-jurusan").value.trim();
    let nilaiBaru = Number(document.getElementById("input-nilai").value);
    let pesan = document.getElementById("pesan-mahasiswa");

    if (namaBaru.length < 3 || nimBaru === "" || jurusanBaru === "") {
      pesan.textContent = "Lengkapi data dan masukkan nama minimal 3 karakter.";
      return;
    }

    if (document.getElementById("input-nilai").value === "" ||
        !Number.isFinite(nilaiBaru) || nilaiBaru < 0 || nilaiBaru > 100) {
      pesan.textContent = "Nilai harus berada di antara 0 sampai 100.";
      return;
    }

    if (dataCRUD.some(m => m.nim === nimBaru)) {
      pesan.textContent = "NIM sudah terdaftar.";
      return;
    }

    dataCRUD.push({
      nama: namaBaru,
      nim: nimBaru,
      jurusan: jurusanBaru,
      nilai: nilaiBaru
    });

    simpanDataCRUD();
    tampilkanCRUD();

    document.getElementById("input-nama").value = "";
    document.getElementById("input-nim").value = "";
    document.getElementById("input-jurusan").value = "";
    document.getElementById("input-nilai").value = "";

    pesan.textContent = "Data mahasiswa berhasil ditambahkan.";
  });

  document.getElementById("crud-table").addEventListener("click", function (event) {
    let indexHapus = event.target.dataset.delete;
    let indexEdit = event.target.dataset.edit;

    if (indexHapus !== undefined) {
      dataCRUD.splice(Number(indexHapus), 1);
      simpanDataCRUD();
      tampilkanCRUD();
    }

    if (indexEdit !== undefined) {
      let index = Number(indexEdit);
      let mahasiswaEdit = dataCRUD[index];

      let namaEdit = prompt("Nama baru:", mahasiswaEdit.nama);
      if (namaEdit === null) return;

      let nimEdit = prompt("NIM baru:", mahasiswaEdit.nim);
      if (nimEdit === null) return;

      let jurusanEdit = prompt("Jurusan baru:", mahasiswaEdit.jurusan);
      if (jurusanEdit === null) return;

      let nilaiEdit = prompt("Nilai baru:", mahasiswaEdit.nilai);
      if (nilaiEdit === null) return;

      let nilaiAngka = Number(nilaiEdit);

      if (namaEdit.trim().length < 3 ||
          nimEdit.trim() === "" ||
          jurusanEdit.trim() === "" ||
          nilaiEdit.trim() === "" ||
          !Number.isFinite(nilaiAngka) ||
          nilaiAngka < 0 ||
          nilaiAngka > 100) {
        alert("Data tidak valid.");
        return;
      }

      let nimDipakai = dataCRUD.some((m, i) =>
        m.nim === nimEdit.trim() && i !== index
      );

      if (nimDipakai) {
        alert("NIM sudah digunakan mahasiswa lain.");
        return;
      }

      dataCRUD[index] = {
        nama: namaEdit.trim(),
        nim: nimEdit.trim(),
        jurusan: jurusanEdit.trim(),
        nilai: nilaiAngka
      };

      simpanDataCRUD();
      tampilkanCRUD();
    }
  });

  tampilkanCRUD();


  // ==================================================
  // MATERI 4: DOM DAN API
  // ==================================================

  result.innerHTML += `
    <hr>
    <h2>Materi 4: DOM dan API</h2>

    <h3>1. Manipulasi DOM</h3>
    <div id="dom-output"></div>
    <button id="btn-tambah-item">Tambah Item</button>
    <button id="btn-hapus-item">Hapus Item</button>
    <button id="btn-ubah-warna">Ubah Warna</button>

    <h3>2. Fetch API</h3>
    <button id="btn-fetch">Ambil Data</button>
    <div id="api-output"></div>
  `;

  // 1. Manipulasi DOM
  const domOutput = document.getElementById("dom-output");
  let itemCount = 0;

  document.getElementById("btn-tambah-item").addEventListener("click", function () {
    itemCount++;

    let itemBaru = document.createElement("div");
    itemBaru.textContent = `Item ${itemCount}`;
    itemBaru.style.padding = "10px";
    itemBaru.style.margin = "5px";
    itemBaru.style.backgroundColor = "#eeeeee";

    domOutput.appendChild(itemBaru);
  });

  document.getElementById("btn-hapus-item").addEventListener("click", function () {
    if (domOutput.lastElementChild) {
      domOutput.removeChild(domOutput.lastElementChild);
    }
  });

  document.getElementById("btn-ubah-warna").addEventListener("click", function () {
    const warna = ["lightblue", "lightgreen", "lightyellow", "pink"];
    const warnaAcak = warna[Math.floor(Math.random() * warna.length)];

    domOutput.style.backgroundColor = warnaAcak;
  });


  // ==================================================
  // LATIHAN TAMBAHAN: FETCH API, SEARCH, DAN PAGINATION
  // ==================================================

  result.innerHTML += `
    <hr>
    <h2>Latihan: Fetch API, Search, dan Pagination</h2>

    <button id="btn-fetch">Ambil Data dari API</button>
    <br><br>

    <input type="text" id="search-post" placeholder="Cari judul postingan">
    <div id="api-output"></div>

    <button id="btn-previous">Previous</button>
    <span id="nomor-halaman"></span>
    <button id="btn-next">Next</button>
  `;

  let semuaPost = [];
  let halamanSekarang = 1;
  const jumlahPerHalaman = 5;

  async function ambilDataAPI() {
    const output = document.getElementById("api-output");

    output.textContent = "Sedang mengambil data...";

    try {
      let response = await fetch(
        "https://jsonplaceholder.typicode.com/posts"
      );

      if (!response.ok) {
        throw new Error("Gagal mengambil data dari server.");
      }

      semuaPost = await response.json();
      halamanSekarang = 1;

      tampilkanPost();
    } catch (error) {
      output.textContent = `Terjadi kesalahan: ${error.message}`;
    }
  }

  function tampilkanPost() {
    let kataKunci = document.getElementById("search-post").value.toLowerCase();

    let hasilPencarian = semuaPost.filter(post =>
      post.title.toLowerCase().includes(kataKunci)
    );

    let totalHalaman = Math.max(
      1,
      Math.ceil(hasilPencarian.length / jumlahPerHalaman)
    );

    halamanSekarang = Math.min(halamanSekarang, totalHalaman);

    let awal = (halamanSekarang - 1) * jumlahPerHalaman;
    let dataHalaman = hasilPencarian.slice(
      awal,
      awal + jumlahPerHalaman
    );

    let output = document.getElementById("api-output");

    if (dataHalaman.length === 0) {
      output.textContent = "Postingan tidak ditemukan.";
    } else {
      output.innerHTML = dataHalaman.map(post => `
        <div style="border:1px solid #ccc; padding:10px; margin:8px 0;">
          <h4>${post.title}</h4>
          <p>${post.body}</p>
        </div>
      `).join("");
    }

    document.getElementById("nomor-halaman").textContent =
      `Halaman ${halamanSekarang} dari ${totalHalaman}`;

    document.getElementById("btn-previous").disabled =
      halamanSekarang === 1;

    document.getElementById("btn-next").disabled =
      halamanSekarang === totalHalaman;
  }

  document.getElementById("btn-fetch").addEventListener("click", ambilDataAPI);

  document.getElementById("search-post").addEventListener("input", function () {
    halamanSekarang = 1;
    tampilkanPost();
  });

  document.getElementById("btn-previous").addEventListener("click", function () {
    if (halamanSekarang > 1) {
      halamanSekarang--;
      tampilkanPost();
    }
  });

  document.getElementById("btn-next").addEventListener("click", function () {
    halamanSekarang++;
    tampilkanPost();
  });


  // ==================================================
  // LATIHAN TAMBAHAN: DARK MODE
  // ==================================================

  result.innerHTML += `
    <hr>
    <h2>Latihan: Dark Mode</h2>
    <button id="btn-dark-mode">Aktifkan Dark Mode</button>
  `;

  let darkModeAktif = localStorage.getItem("darkMode") === "true";

  function aturDarkMode() {
    document.body.style.backgroundColor =
      darkModeAktif ? "#222222" : "#ffffff";

    document.body.style.color =
      darkModeAktif ? "#ffffff" : "#000000";

    document.getElementById("btn-dark-mode").textContent =
      darkModeAktif ? "Nonaktifkan Dark Mode" : "Aktifkan Dark Mode";

    localStorage.setItem("darkMode", darkModeAktif);
  }

  document.getElementById("btn-dark-mode").addEventListener("click", function () {
    darkModeAktif = !darkModeAktif;
    aturDarkMode();
  });

  aturDarkMode();


  // ==================================================
  // LATIHAN TAMBAHAN: TODO LIST DENGAN LOCALSTORAGE
  // ==================================================

  result.innerHTML += `
    <hr>
    <h2>Latihan: Todo List</h2>

    <input type="text" id="todo-input" placeholder="Masukkan kegiatan">
    <button id="btn-tambah-todo">Tambah Kegiatan</button>

    <ul id="todo-list"></ul>
  `;

  let daftarTodo = JSON.parse(localStorage.getItem("daftarTodo")) || [];

  function simpanTodo() {
    localStorage.setItem("daftarTodo", JSON.stringify(daftarTodo));
  }

  function tampilkanTodo() {
    let todoList = document.getElementById("todo-list");

    todoList.innerHTML = daftarTodo.map((todo, index) => `
      <li style="margin:8px 0;">
        <span style="${todo.selesai ? "text-decoration:line-through;" : ""}">
          ${todo.nama}
        </span>

        <button data-selesai="${index}">
          ${todo.selesai ? "Batalkan" : "Selesai"}
        </button>

        <button data-hapus-todo="${index}">Hapus</button>
      </li>
    `).join("");
  }

  document.getElementById("btn-tambah-todo").addEventListener("click", function () {
    let input = document.getElementById("todo-input");
    let namaTodo = input.value.trim();

    if (namaTodo === "") {
      alert("Kegiatan tidak boleh kosong.");
      return;
    }

    daftarTodo.push({
      nama: namaTodo,
      selesai: false
    });

    simpanTodo();
    tampilkanTodo();

    input.value = "";
  });

  document.getElementById("todo-list").addEventListener("click", function (event) {
    let indexSelesai = event.target.dataset.selesai;
    let indexHapus = event.target.dataset.hapusTodo;

    if (indexSelesai !== undefined) {
      let index = Number(indexSelesai);
      daftarTodo[index].selesai = !daftarTodo[index].selesai;
    }

    if (indexHapus !== undefined) {
      daftarTodo.splice(Number(indexHapus), 1);
    }

    simpanTodo();
    tampilkanTodo();
  });

  tampilkanTodo();

  console.log("Seluruh materi JavaScript berhasil dijalankan.");

})();
