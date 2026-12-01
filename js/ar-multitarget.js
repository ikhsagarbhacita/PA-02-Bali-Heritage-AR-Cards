
// ======================================================
// BALI HERITAGE AR CARDS
// Multi Image Target Integration
// File: js/ar-multitarget.js
// ======================================================

(() => {
  "use strict";

  const anchors = [];
  let currentTarget = -1;

  // Pengaturan orientasi awal masing-masing model.
  // Dapat disesuaikan setelah pengujian.
  const MODEL_ROTATIONS = [
    "90 0 0",   // Keris
    "90 0 0",   // Barong
    "90 0 0",   // Pendet
    "90 0 0",   // Candi Bentar
    "90 0 0",   // Rong Tiga
    "90 0 0"    // Sugriwa
  ];

  const TARGET_NAMES = [
    "Keris Bali",
    "Barong",
    "Tari Pendet",
    "Candi Bentar",
    "Rong Tiga",
    "Patung Sugriwa"
  ];

  // Sembunyikan pemilihan koleksi manual.
  const selector = $("collectionSelect");

  selector.hidden = true;
  selector.disabled = true;

  const collectionLabel =
    document.querySelector(".bottom-panel label");

  if (collectionLabel) {
    collectionLabel.textContent =
      "DETECTED CULTURAL HERITAGE";
  }

  // Membatasi pelacakan menjadi satu target aktif.
  scene.setAttribute(
    "mindar-image",
    "maxTrack",
    1
  );

  // Target pertama sudah tersedia di index.html.
  anchors.push(target);

  // Membuat targetIndex 1 sampai 5.
  for (let i = 1; i < COLLECTIONS.length; i++) {

    const anchor =
      document.createElement("a-entity");

    anchor.id = "heritage-target-" + i;

    anchor.setAttribute(
      "mindar-image-target",
      "targetIndex: " + i
    );

    scene.appendChild(anchor);

    anchors.push(anchor);
  }

  function setControlsEnabled(enabled) {

    [
      "rotateLeft",
      "rotateRight",
      "zoomOut",
      "zoomIn",
      "resetBtn",
      "infoBtn"
    ].forEach(id => {

      const button = $(id);

      if (button) {
        button.disabled = !enabled;
      }

    });
  }

  function showScanningState() {

    currentTarget = -1;
    tracking = false;

    pivot.setAttribute("visible", false);

    $("objectName").textContent =
      "Pindai Kartu Edukasi";

    $("objectCategory").textContent =
      "Arahkan kamera ke salah satu dari 6 kartu";

    $("status").textContent =
      "Menunggu marker terdeteksi...";

    $("scanGuide").hidden = false;

    setControlsEnabled(false);
  }

  function activateTarget(index) {

    if (!active) return;

    currentTarget = index;
    tracking = true;

    const anchor = anchors[index];

    // Pindahkan objek ke koordinat marker aktif.
    anchor.appendChild(pivot);

    pivot.setAttribute(
      "position",
      "0 0 0.08"
    );

    pivot.setAttribute("visible", true);

    // Menggunakan fungsi pemilihan koleksi
    // yang sudah tersedia di index.html.
    selectCollection(index);

    selector.value = String(index);

    model.setAttribute(
      "rotation",
      MODEL_ROTATIONS[index]
    );

    $("scanGuide").hidden = true;

    $("status").textContent =
      "Kartu terdeteksi, " +
      TARGET_NAMES[index];

    setControlsEnabled(true);

    console.log(
      "[Bali Heritage AR] Target detected:",
      index,
      TARGET_NAMES[index]
    );
  }

  function deactivateTarget(index) {

    // Abaikan event dari target yang bukan
    // merupakan target aktif.
    if (currentTarget !== index) return;

    showScanningState();

    console.log(
      "[Bali Heritage AR] Target lost:",
      index
    );
  }

  // Mendaftarkan event untuk seluruh marker.
  anchors.forEach((anchor, index) => {

    anchor.addEventListener(
      "targetFound",
      () => activateTarget(index)
    );

    anchor.addEventListener(
      "targetLost",
      () => deactivateTarget(index)
    );

  });

  // Reset UI saat kamera berhasil dimulai.
  scene.addEventListener("arReady", () => {

    showScanningState();

  });

  // Reset ketika kembali ke Main Menu.
  $("backBtn").addEventListener("click", () => {

    showScanningState();

  });

  // Informasi daftar kartu.
  $("collectionBtn").onclick = () => {

    openModal(
      "Koleksi Kartu Edukasi",
      COLLECTIONS.map((item, index) => `
        <div class="collection-item">
          <strong>
            ${String(index + 1).padStart(2, "0")}
            , ${item.name}
          </strong>
          <small>${item.category}</small>
          <p style="font-size:12px">
            Pindai kartu yang sesuai untuk
            menampilkan objek 3D.
          </p>
        </div>
      `).join("")
    );

  };

  // Panduan penggunaan versi multi-marker.
  $("helpBtn").onclick = () => {

    openModal(
      "Panduan Penggunaan",
      `
        <ol>
          <li>Siapkan salah satu kartu edukasi.</li>
          <li>Pilih Mulai AR Experience.</li>
          <li>Izinkan akses kamera.</li>
          <li>Arahkan kamera ke gambar kartu.</li>
          <li>Tunggu hingga objek 3D muncul.</li>
          <li>Gunakan rotasi dan zoom untuk
              mengamati objek.</li>
          <li>Pilih Pelajari Objek Budaya
              untuk membaca materi edukasi.</li>
          <li>Pindai kartu lainnya untuk
              menampilkan koleksi berbeda.</li>
        </ol>

        <p>
          Pastikan pencahayaan cukup dan
          gambar kartu terlihat jelas.
        </p>
      `
    );

  };

  // Menampilkan status awal.
  showScanningState();

  console.log(
    "[Bali Heritage AR] Multi-target initialized."
  );

})();