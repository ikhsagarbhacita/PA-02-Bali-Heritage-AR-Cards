// Materi lanjutan sesuai urutan COLLECTIONS.
const HeritageMaterial = [
  [
    "Bilah, hulu, dan warangka",
    "Bilah keris dapat lurus atau berlekuk. Pamor adalah pola pada permukaan bilah yang muncul dari susunan logam saat penempaan. Hulu adalah bagian yang digenggam, sedangkan warangka melindungi bilah saat disimpan.",
    "UNESCO mencatat keris Indonesia sebagai warisan budaya takbenda. Fungsi keris mencakup pusaka, pelengkap busana, dan bagian dari kegiatan upacara sesuai tradisi setempat. Amati bentuk bilah dan sambungan ke hulu pada model.",
    "https://ich.unesco.org/en/RL/sanskrit-00112"
  ],
  [
    "Ragam Barong dan konteks pementasan",
    "Barong hadir dalam beberapa bentuk, antara lain Barong Ket, Barong Bangkal, dan Barong Macan. Bentuk kepala, bahan penutup tubuh, dan cara bergerak memberi petunjuk untuk membedakan jenisnya.",
    "Barong Ket dalam lakon Kuntisraya tercantum dalam contoh Balih-balihan pada dokumentasi tari Bali. Makna dan tata cara pementasan bergantung pada komunitas, jenis Barong, serta konteks pertunjukan.",
    "https://www.indonesia.travel/id/id/travel-ideas/heritage/tari-tradisional-bali"
  ],
  [
    "Pendet upacara dan penyambutan",
    "Pendet Wali dicatat sebagai salah satu contoh tarian sakral dalam dokumentasi tari Bali. Pendet juga dikenal melalui bentuk penyambutan. Konteks penyajian membantu memahami fungsi tarian yang sedang diamati.",
    "Amati cara sosok pada model menempatkan tangan dan membawa wadah. Pada pertunjukan, makna gerak juga dibentuk oleh urutan koreografi, iringan, dan konteks acara.",
    "https://ich.unesco.org/en/RL/three-genres-of-traditional-dance-in-bali-00617"
  ],
  [
    "Bentuk gerbang dan susunan ruang",
    "Candi Bentar dikenali melalui dua bagian gerbang yang terbelah dengan ruang lewat terbuka di tengah. Dalam tata ruang pura yang dibahas pada kajian Gewang, gerbang ini menjadi akses dari halaman luar menuju bagian tengah.",
    "Kori Agung merupakan bentuk gerbang lain yang dijumpai dalam kompleks pura dan dapat menandai akses ke bagian dalam. Pada model, amati profil bertingkat dan ruang lewat yang membagi kedua bagian gerbang.",
    "https://ejurnal.undana.ac.id/index.php/gewang/article/view/2225"
  ],
  [
    "Sanggah Kemulan dan tiga ruang",
    "Sanggah Rong Tiga, yang dikenal pula sebagai Sanggah Kemulan, merupakan salah satu bentuk arsitektur suci Hindu di Bali. Istilah rong merujuk pada ruang pada bagian bangunan.",
    "Amati urutan kaki, badan, dan bagian atas serta letak ruang pada model. Kajian Hastagina menelaah hubungan antara bentuk, ornamen, dan konstruksi bangunan ini. Ragam bentuk dapat dijumpai dalam praktik setempat.",
    "https://jurnal2.isi-dps.ac.id/index.php/hastagina/id/article/view/68"
  ],
  [
    "Peran Sugriwa dalam Ramayana",
    "Dalam kisah Ramayana, Sugriwa menjalin persekutuan dengan Rama. Hanuman mempertemukan mereka. Rama membantu Sugriwa dalam perselisihannya dengan Subali, sementara Sugriwa membantu pencarian Sita.",
    "Amati pose, raut wajah, dan unsur pahatan pada model. Kisah persekutuan memberi konteks untuk membaca tokohnya. Atribut dan cara penggambaran dapat berbeda antarkarya.",
    "https://divinity-adhoc.library.yale.edu/RG310-Hein/9780691206868.pdf#page=24"
  ]
].map(([title, first, second, source]) =>
  `<section class="material-extra"><h3>${title}</h3><p>${first}</p><p>${second}</p><a href="${source}" target="_blank" rel="noopener noreferrer">Baca rujukan</a></section>`
);


const HeritageObservation = [
  [
    "Lihat video UNESCO tentang keris",
    "https://www.youtube.com/watch?v=uUBIkjRgO9c",
    "Bandingkan keris yang terlihat dalam video dengan model. Catat perbedaan bentuk bilah, posisi hulu, dan cara keris disimpan.",
    "Katalog Museum Negeri Provinsi Bali dapat dipakai untuk membandingkan variasi keris Bali dari sisi bahan, bentuk, dan pengerjaan.",
    "Katalog Keris Museum Bali",
    "https://repositori.kemenbud.go.id/id/eprint/4209/"
  ],
  [
    "Tonton pementasan Barong Bangkal",
    "https://education.asianart.org/resources/boar-barong-dance-performance/",
    "Perhatikan bagaimana bentuk topeng, iringan, dan gerakan tubuh bekerja bersama. Apa yang bisa kamu amati dari video yang tidak terlihat pada model diam?",
    "Dokumentasi Asian Art Museum menampilkan Barong berwujud babi dalam konteks Calonarang. Bandingkan dengan Barong Ket yang disebut dalam materi tari Bali.",
    "Video Barong di Batubulan",
    "https://jatim.antaranews.com/berita/304799/menikmati-tari-barong-di-batubulan-gianyar-video"
  ],
  [
    "Tonton dokumenter UNESCO tentang tari Bali",
    "https://ich.unesco.org/en/video/10367",
    "Perhatikan hubungan antara iringan gamelan, ekspresi wajah, dan gerak tangan. Untuk mengamati Pendet, perhatikan juga cara penari memegang wadah dan menyajikan bunga.",
    "Materi Kementerian Pariwisata menjelaskan Pendet dalam konteks persembahan di pura dan perkembangan bentuk penyambutan. Konteks acara membantu membedakan fungsi penyajiannya.",
    "Pendet dan genre tari Bali",
    "https://www.indonesia.travel/id/id/travel-ideas/heritage/tari-tradisional-bali"
  ],
  [
    "Lihat foto Candi Bentar dari berbagai sudut",
    "https://www.nusaheritage.id/objekmetadata/warisanberwujud/pura-gelang-agung/candi-bentar-sisi",
    "Putar model dari tampak depan ke samping. Bandingkan ruang lintasan di tengah, ketebalan setiap sisi, serta sambungan antara tangga dan badan gerbang.",
    "Museum Bali memberi contoh bagaimana gerbang dan tembok membagi halaman luar, tengah, dan dalam. Bandingkan contoh ruang tersebut dengan model gapura.",
    "Susunan halaman Museum Bali",
    "https://pariwisata.denpasarkota.go.id/artikel/museum-bali"
  ],
  [
    "Buka dokumentasi Rong Tiga di Pecatu",
    "https://nusaheritage.id/koleksi-warisan-berwujud-preview/pura-desa-adat-pecatu/rong-tiga",
    "Putar model hingga bagian depan terlihat jelas. Coba hitung ruang yang tampak, lalu bedakan bagian penyangga dari bagian tempat ruang berada.",
    "Dokumentasi Pecatu menjelaskan hubungan Rong Tiga dengan pemujaan leluhur dan Tri Murti pada objek yang dicatat. Pakai dokumentasi ini untuk memahami konteks arsitektur suci yang melengkapi pengamatan bentuk.",
    "Kajian bentuk dan konstruksi Rong Tiga",
    "https://jurnal2.isi-dps.ac.id/index.php/hastagina/id/article/view/68"
  ],
  [
    "Lihat dokumentasi 3D Patung Sugriwa Bali",
    "https://sketchfab.com/3d-models/patung-sugriwa-bali-547093b4ccc24368a13bbdbaf7c0c8e0",
    "Bandingkan wajah, sikap tubuh, dan tekstur pahatan dari depan dan samping. Sebutkan detail yang bisa dilihat langsung, lalu hubungkan dengan kisah Sugriwa melalui rujukan Ramayana.",
    "Dalam bagian Kiṣkindhā, perjanjian antara Rama dan Sugriwa menghubungkan dua tujuan dalam cerita. Rama membantu Sugriwa menghadapi Subali, sedangkan Sugriwa berjanji membantu pencarian Sita.",
    "Bacaan episode persekutuan Rama dan Sugriwa",
    "https://www.wisdomlib.org/hinduism/book/the-ramayana-of-valmiki/d/doc424178.html"
  ]
].map(([label, url, task, context, reading, reference]) => `
  <section class="material-extra learning-card">
    <h3>Amati dan Bandingkan</h3>
    <p>${context}</p>
    <p>${task}</p>
    <div class="resource-links">
      <a href="${url}" target="_blank" rel="noopener noreferrer">${label} ↗</a>
      <a href="${reference}" target="_blank" rel="noopener noreferrer">${reading} ↗</a>
    </div>
  </section>`
);

