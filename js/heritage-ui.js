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
  cover.textContent = "Warisan Budaya Bali";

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
      ? "Musik: On"
      : "Musik: Off";

    musicButton.textContent = label;
    arMusicButton.textContent = label;
  }

  async function playMusic() {
    if (!musicEnabled) return;

    try {
      await music.play();
    } catch (error) {
      console.warn("Audio belum dapat diputar:", error);
      musicEnabled = false;
      updateMusicButtons();
    }
  }

  function toggleMusic() {
    musicEnabled = !musicEnabled;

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

  // AR SCANNING INTERFACE

  const bottomPanel =
    document.querySelector(".bottom-panel");

  function updateScanningUI() {
    const scanning = get("infoBtn").disabled;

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
      "Koleksi Budaya Bali",

      COLLECTIONS.map((item, index) => `
        <div class="collection-item">

          <img
            src="./assets/images/${images[index]}"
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
          </div>

        </div>
      `).join("")
    );
  };

  // CULTURAL INFORMATION PANEL

  get("infoBtn").onclick = () => {
    const item = COLLECTIONS[selected];

    if (!item || !tracking) return;

    openModal(
      "Informasi Objek Budaya",

      `
        <div class="object-preview">

          <img
            src="./assets/images/${images[selected]}"
            alt="${item.name}"
            onerror="this.hidden=true"
          >

          <div>
            <small>
              KOLEKSI
              ${String(selected + 1).padStart(2, "0")}
            </small>

            <strong>${item.name}</strong>

            <small>${item.category}</small>
          </div>

        </div>

        ${item.description}
      `
    );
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
          <li>Arahkan kamera ke gambar pada kartu.</li>
          <li>Tunggu hingga objek 3D muncul.</li>
          <li>Gunakan tombol rotasi dan zoom.</li>
          <li>Tekan Pelajari Objek Budaya untuk
              membaca informasi.</li>
          <li>Ganti kartu untuk melihat koleksi lain.</li>
        </ol>

        <h3>Tips Pemindaian</h3>

        <p>
          Gunakan pencahayaan yang cukup.
          Hindari pantulan cahaya pada kartu dan
          pastikan gambar tidak tertutup.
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