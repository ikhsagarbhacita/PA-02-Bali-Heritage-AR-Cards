// Bali Heritage AR - UI and Background Music

(() => {
  "use strict";

  const images = [
    "keris.jpg",
    "barong.jpg",
    "pendet.jpg",
    "candi_bentar.jpg",
    "rong_tiga.jpg",
    "sugriwa.jpg"
  ];

  const cards = [
    "Card AR (Keris).png", "Card AR (Barong).png", "Card AR (Tari Pendet).png",
    "Card AR (Gapura Candi Bentar).png", "Card AR (Rong Tiga).png", "Card AR (Patung Sugriwa).png"
  ].map(file => "./assets/cards/" + encodeURIComponent(file));

  const get = id => document.getElementById(id);

  // MAIN MENU

  const menuContent =
    document.querySelector(".menu-content");

  const details = document.createElement("div");
  details.className = "menu-details";

  while (menuContent.firstChild) {
    details.appendChild(menuContent.firstChild);
  }

  const cover = document.createElement("div");
  cover.className = "menu-cover";
  cover.innerHTML = '<div class="cover-caption">Jelajahi Koleksi Budaya Bali</div>';
  const deck = document.createElement("div");
  deck.className = "cover-deck";
  for (const index of [0, 1, 5]) {
    const photo = document.createElement("img");
    photo.src = cards[index];
    photo.alt = "Kartu " + COLLECTIONS[index].name;
    deck.append(photo);
  }
  cover.prepend(deck);

  menuContent.append(cover, details);

  get("startBtn").textContent = "Mulai Pemindaian";

  // BACKGROUND MUSIC

  const music = new Audio(
    "./assets/audios/spirit_of_bali.mp3"
  );

  music.loop = true;
  music.volume = 0.18;
  music.preload = "none";

  let musicEnabled = true;
  let narrating = false;
  let waitingForGesture = true;

  const musicButton = document.createElement("button");
  musicButton.className = "music-toggle";
  musicButton.textContent = "Musik: On";

  details.appendChild(musicButton);

  const arMusicButton = document.createElement("button");
  arMusicButton.textContent = "Musik: On";

  const actions = document.createElement("div");
  actions.className = "ar-actions";

  const backButton = get("backBtn");

  backButton.parentNode.insertBefore(
    actions,
    backButton
  );

  actions.append(arMusicButton, backButton);

  function updateMusicButtons() {
    const label = musicEnabled
      ? (waitingForGesture ? "Putar Musik" : "Musik Aktif")
      : "Musik: Off";

    musicButton.textContent = label;
    arMusicButton.textContent = label;
  }

  async function playMusic() {
    if (!musicEnabled || narrating || document.hidden) return;

    try {
      await music.play();
      waitingForGesture = false;
      updateMusicButtons();
    } catch (error) {
      console.warn("Audio belum dapat diputar:", error);
      if (error.name === "NotAllowedError") {
        waitingForGesture = true;
        updateMusicButtons();
        return;
      }
      if (error.name === "AbortError") return;
      musicEnabled = false;
      updateMusicButtons();
    }
  }

  function toggleMusic() {
    musicEnabled = waitingForGesture || !musicEnabled;

    if (musicEnabled) {
      playMusic();
    } else {
      music.pause();
    }

    updateMusicButtons();
  }

  musicButton.onclick = toggleMusic;
  arMusicButton.onclick = toggleMusic;

  get("startBtn").addEventListener(
    "click",
    playMusic
  );

  document.addEventListener("heritage-narration", event => {
    narrating = event.detail.speaking;
    if (narrating) music.pause();
    else playMusic();
  });
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) music.pause();
    else playMusic();
  });
  new MutationObserver(() => {
    if (get("modal").hidden) {
      HeritageAudio.stop();
      get("modalBody").querySelector("model-viewer")?.remove();
    }
  }).observe(get("modal"), { attributes: true, attributeFilter: ["hidden"] });

  document.addEventListener("click", event => {
    if (waitingForGesture && ![musicButton, arMusicButton].includes(event.target)) playMusic();
  }, true);
  playMusic();

  const explore = document.createElement("button");
  explore.type = "button";
  explore.textContent = "Lihat 3D";
  explore.hidden = true;
  get("infoBtn").after(explore);
  explore.onclick = () => showModel(selected, false);

  function showModel(index, fromGallery) {
    const item = COLLECTIONS[index];
    if (!item) return;
    openModal("Lihat 3D · " + item.name, `
      <p>Geser untuk melihat sisi lain. Gunakan gulir atau cubit untuk mengatur zoom.</p>
      <model-viewer camera-controls touch-action="pan-y" alt="Model tiga dimensi ${item.name}"
        poster="./assets/images/${images[index]}" src="./assets/models/${encodeURIComponent(item.file)}"></model-viewer>
      <p id="modelPreviewStatus" role="status">Menyiapkan penampil 3D…</p>
      <button type="button" id="modelBack">Kembali ke Materi</button>
    `);
    const body = get("modalBody");
    const viewer = body.querySelector("model-viewer");
    const status = get("modelPreviewStatus");
    viewer.addEventListener("load", () => { status.textContent = ""; });
    viewer.addEventListener("error", () => { status.textContent = "Model gagal dimuat. Cek koneksi atau buka kembali." });
    const timer = setTimeout(() => {
      if (!customElements.get("model-viewer")) status.textContent = "Penampil 3D belum tersedia. Periksa koneksi.";
    }, 10000);
    customElements.whenDefined("model-viewer").then(() => {
      clearTimeout(timer);
      if (status.textContent) status.textContent = "Memuat model 3D…";
    });
    get("modelBack").onclick = () => showArticle(index, fromGallery);
  }

  // AR SCANNING INTERFACE

  const bottomPanel =
    document.querySelector(".bottom-panel");

  function updateScanningUI() {
    const scanning = get("infoBtn").disabled;
    explore.hidden = scanning;

    bottomPanel.classList.toggle(
      "is-scanning",
      scanning
    );

    const label =
      bottomPanel.querySelector("label");

    if (label) {
      label.textContent = scanning
        ? "PEMINDAIAN KARTU"
        : "KOLEKSI TERDETEKSI";
    }
  }

  const observer = new MutationObserver(
    updateScanningUI
  );

  observer.observe(get("infoBtn"), {
    attributes: true,
    attributeFilter: ["disabled"]
  });

  updateScanningUI();

  // COLLECTION GALLERY

  get("collectionBtn").onclick = () => {
    openModal(
      "Daftar Kartu",

      COLLECTIONS.map((item, index) => `
        <div class="collection-item">

          <img
            src="${cards[index]}"
            alt="${item.name}"
            onerror="this.hidden=true"
          >

          <div>
            <small>
              KOLEKSI ${String(index + 1).padStart(2, "0")}
            </small>

            <strong>${item.name}</strong>

            <small>${item.category}</small>

            <p>
              Pindai kartu untuk mengamati objek 3D.
            </p>
            <button type="button" data-read-collection="${index}">Pelajari Koleksi</button>
            <div class="card-downloads"><a href="${cards[index]}" download>Unduh Kartu</a> <a href="./assets/images/${images[index]}" download>Unduh Foto Marker</a></div>
          </div>

        </div>
      `).join("")
    );
  };

  // CULTURAL INFORMATION PANEL

  function showArticle(index, fromGallery = false) {
    const item = COLLECTIONS[index];
    if (!item) return;

    openModal(
      "Informasi Objek Budaya",

      `
        <div class="object-preview">

          <img
            src="./assets/images/${images[index]}"
            alt="${item.name}"
            onerror="this.hidden=true"
          >

          <div>
            <small>
              KOLEKSI
              ${String(index + 1).padStart(2, "0")}
            </small>

            <strong>${item.name}</strong>

            <small>${item.category}</small>
          </div>

        </div>

        <button type="button" id="articleModel">Lihat 3D</button>
        <div class="article-text">${item.description}${HeritageMaterial[index]}${HeritageObservation[index]}</div>
        ${fromGallery ? '<button type="button" id="backToCollections">Daftar Koleksi</button>' : ""}
      `
    );
    const body = get("modalBody");
    get("articleModel").onclick = () => showModel(index, fromGallery);
    const article = body.querySelector(".article-text");
    const words = [item.name, ...Array.from(article.querySelectorAll("h3, h4, p, li"), el => el.textContent.trim())];
    HeritageAudio.controls(body, words);
    const back = get("backToCollections");
    if (back) back.onclick = () => get("collectionBtn").click();
  }

  get("modalBody").addEventListener("click", event => {
    const button = event.target.closest("[data-read-collection]");
    if (button) showArticle(Number(button.dataset.readCollection), true);
  });

  get("infoBtn").onclick = () => {
    if (tracking) showArticle(selected);
  };

  // GUIDE

  get("helpBtn").onclick = () => {
    openModal(
      "Panduan Penggunaan",
      `
        <ol>
          <li>Siapkan salah satu kartu edukasi.</li>
          <li>Tekan Mulai Pemindaian.</li>
          <li>Izinkan browser menggunakan kamera.</li>
          <li>Arahkan kamera ke gambar pada kartu. Dengan webcam laptop, pegang kartu miring dengan seluruh gambar terlihat. Coba sekitar 30–45° dari posisi menghadap langsung ke kamera.</li>
          <li>Tunggu hingga objek 3D muncul.</li>
          <li>Gunakan tombol rotasi dan zoom. Jika posisi webcam sulit diatur, pilih Lihat 3D untuk memutar model dengan mouse atau sentuhan.</li>
          <li>Tekan Pelajari Objek Budaya untuk
              membaca informasi.</li>
          <li>Ganti kartu untuk melihat koleksi lain.</li>
        </ol>

        <h3>Tips Pemindaian</h3>

        <p>
          Gunakan pencahayaan yang cukup dan arahkan kamera ke foto objek di tengah kartu. Jika sulit terbaca, unduh Foto Marker dari Daftar Kartu lalu cetak atau tampilkan di layar lain.
          Hindari pantulan cahaya pada kartu dan
          pastikan keempat sudut kartu terlihat. Untuk Keris dan Patung Sugriwa, coba Foto Marker dari Daftar Kartu, jaga kamera tetap sejajar, dan dekatkan perlahan hingga gambar tajam. Pada HP, buka situs melalui HTTPS dan izinkan kamera.
        </p>
      `
    );
  };

  // MODAL INTERACTION

  get("closeModal").textContent = "Kembali";

  get("modal").addEventListener("click", event => {
    if (event.target === get("modal")) {
      get("modal").hidden = true;
    }
  });

  document.addEventListener("keydown", event => {
    if (event.key === "Escape") {
      get("modal").hidden = true;
    }
  });

  console.log("[Bali Heritage AR] UI initialized.");

})();

