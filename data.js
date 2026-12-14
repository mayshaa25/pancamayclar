"use strict";
/* Semua konten ada di file ini. Ubah teks di sini tanpa menyentuh logika. */
const SYMBOLS = {
  star: '<polygon points="50,6 61,38 95,38 67,58 78,92 50,71 22,92 33,58 5,38 39,38" fill="currentColor"/>',
  chain: '<g fill="none" stroke="currentColor" stroke-width="9"><rect x="10" y="33" width="46" height="34" rx="17"/><rect x="44" y="33" width="46" height="34" rx="17"/></g>',
  tree: '<g fill="currentColor"><circle cx="50" cy="32" r="22"/><circle cx="28" cy="48" r="16"/><circle cx="72" cy="48" r="16"/><rect x="45" y="48" width="10" height="36"/></g><path d="M50 84L28 95M50 84V96M50 84L72 95" stroke="currentColor" stroke-width="5" fill="none"/>',
  bull: '<g fill="currentColor"><path d="M18 18C4 20 2 42 22 50L25 40C16 36 14 28 18 18ZM82 18C96 20 98 42 78 50L75 40C84 36 86 28 82 18Z"/><path d="M24 38Q50 26 76 38L71 72Q50 94 29 72Z"/></g>',
  grain: '<g stroke="currentColor" stroke-width="4" fill="none"><path d="M30 94C29 62 33 40 40 12"/><path d="M62 94C65 64 70 46 78 20"/></g><g fill="currentColor"><ellipse cx="35" cy="28" rx="6" ry="11" transform="rotate(-12 35 28)"/><ellipse cx="41" cy="48" rx="6" ry="11" transform="rotate(-12 41 48)"/><circle cx="68" cy="28" r="9"/><circle cx="77" cy="46" r="9"/><circle cx="63" cy="47" r="8"/></g>'
};
const sym = (k, cls) => `<svg viewBox="0 0 100 100" class="${cls || ""}" aria-hidden="true" focusable="false">${SYMBOLS[k]}</svg>`;
 
const VIDEO = { src: "assets/intro.mp4", poster: "assets/poster.jpg" };
 
const SILA = [
  { n: 1, s: "Ketuhanan", bunyi: "Ketuhanan Yang Maha Esa", sym: "star", simbol: "Bintang di perisai tengah yang berlatar hitam: cahaya yang menjadi pegangan hidup dan landasan sila-sila lain.",
    makna: "Setiap orang bebas memeluk agama dan kepercayaannya, beribadah, dan wajib menghormati kebebasan yang sama pada orang lain.",
    nilai: ["Toleransi", "Kebebasan beragama", "Saling menghormati", "Ketakwaan"],
    contoh: "Kamu tidak berisik saat teman beribadah, dan memilih candaan yang tidak menyentuh keyakinan siapa pun.",
    forms: ["Menyepelekan ibadah sendiri tanpa alasan", "Bercanda yang merendahkan keyakinan orang lain", "Memaksa orang lain mengikuti keyakinanmu"],
    dampak: "Rasa aman antarumat hilang dan jarak antarteman melebar.",
    fix: "Tanyakan dan hormati jadwal ibadah temanmu. Pilih candaan yang tidak menyentuh keyakinan." },
  { n: 2, s: "Kemanusiaan", bunyi: "Kemanusiaan yang adil dan beradab", sym: "chain", simbol: "Rantai yang mata rantainya saling mengait: manusia saling terhubung dan saling menguatkan.",
    makna: "Memperlakukan semua orang sebagai manusia yang setara, tidak merendahkan, dan berani menolong yang diperlakukan tidak adil.",
    nilai: ["Kesetaraan", "Empati", "Tenggang rasa", "Keberanian membela"],
    contoh: "Teman diejek di grup chat. Kamu tidak ikut tertawa dan menghubunginya secara pribadi.",
    forms: ["Menyebar foto atau aib orang tanpa izin", "Diam saat ada yang di-bully", "Menghina lewat komentar karena merasa anonim"],
    dampak: "Korban bisa kehilangan percaya diri, menarik diri, dan terganggu kesehatan mentalnya.",
    fix: "Tanya dulu: bagaimana kalau aku yang di posisinya? Dekati korban, jangan hanya jadi penonton." },
  { n: 3, s: "Persatuan", bunyi: "Persatuan Indonesia", sym: "tree", simbol: "Pohon beringin: akarnya banyak, pohonnya satu, dan teduh bagi siapa saja.",
    makna: "Mencintai tanah air dan menjaga persatuan di tengah ratusan suku, bahasa, dan budaya.",
    nilai: ["Cinta tanah air", "Gotong royong", "Persaudaraan", "Bhinneka Tunggal Ika"],
    contoh: "Kamu tidak meneruskan broadcast yang memecah belah dan mau berteman dengan orang dari daerah mana pun.",
    forms: ["Meneruskan berita tanpa mengecek", "Meremehkan suku atau daerah tertentu", "Hanya bergaul dengan kelompok sendiri"],
    dampak: "Prasangka melebar dan kelompok saling curiga.",
    fix: "Cek sumber dan baca sampai habis sebelum membagikan. Kenali satu budaya baru tiap bulan." },
  { n: 4, s: "Kerakyatan", bunyi: "Kerakyatan yang dipimpin oleh hikmat kebijaksanaan dalam permusyawaratan/perwakilan", sym: "bull", simbol: "Kepala banteng: hewan sosial yang suka berkumpul, lambang kebersamaan dalam berunding.",
    makna: "Keputusan bersama diambil lewat musyawarah dengan akal sehat dan hati yang jernih, bukan paksaan atau suara paling keras.",
    nilai: ["Musyawarah", "Menghargai pendapat", "Tanggung jawab", "Kebijaksanaan"],
    contoh: "Dalam kerja kelompok semua diberi giliran bicara, lalu hasilnya disepakati dan dijalankan bersama.",
    forms: ["Memaksakan pendapat dan memotong pembicaraan", "Mengambil keputusan kelompok sendirian", "Hanya mau menerima hasil yang menguntungkan diri"],
    dampak: "Anggota merasa tidak dihargai dan keputusan sering tidak dijalankan.",
    fix: "Beri semua orang giliran bicara dan terima hasil musyawarah walau idemu tidak terpilih." },
  { n: 5, s: "Keadilan", bunyi: "Keadilan sosial bagi seluruh rakyat Indonesia", sym: "grain", simbol: "Padi dan kapas: pangan dan sandang yang cukup dan merata bagi semua.",
    makna: "Semua orang berhak atas kesempatan dan kesejahteraan yang adil, dan kita ikut menjaga hak orang lain serta lingkungan bersama.",
    nilai: ["Keadilan", "Kerja keras", "Kepedulian", "Hak dan kewajiban seimbang"],
    contoh: "Kamu membagi tugas kelompok dengan adil dan membuang sampah pada tempatnya.",
    forms: ["Menyerahkan tugas kelompok ke satu orang", "Membuang sampah sembarangan atau boros air dan listrik", "Curang, titip antre, atau memanfaatkan kenalan"],
    dampak: "Yang jujur dirugikan, lingkungan rusak, dan rasa percaya antarwarga turun.",
    fix: "Bagi tugas dengan adil, bertanggung jawab pada sampahmu, dan tolak jalan pintas yang merugikan orang lain." }
];
 
const EXTRAS = [
  { id: "pita", t: "Pita Bhinneka Tunggal Ika", p: "Pita yang dicengkeram kaki Garuda berisi semboyan Bhinneka Tunggal Ika: berbeda-beda tetapi tetap satu. Semboyan ini bersumber dari kakawin Sutasoma karya Mpu Tantular dan menjadi dasar Sila 3.", c: "Di mana kamu hari ini memilih berteman hanya dengan yang sama denganmu?" },
  { id: "bulu", t: "Jumlah bulu: 17, 8, 19, 45", p: "Jumlah bulu Garuda mengandung tanggal proklamasi: 17 pada tiap sayap, 8 pada ekor, 19 pada pangkal ekor, dan 45 pada leher. Jadi 17-8-1945.", c: "Pancasila dan kemerdekaan lahir berdekatan. Keduanya dijaga lewat perilaku, bukan hanya peringatan." }
];
 
const STORY = [
  { time: "06.40", sila: 0, title: "Jadwal yang bertabrakan", chat: [["Rani", "Kerja kelompok jam 4 ya? Aku ada ibadah sore."], ["Rio", "Ribet amat. Geser aja ibadahnya."], ["Kamu", "…", 1]], text: "Siapa yang seharusnya menyesuaikan?" },
  { time: "09.15", sila: 1, title: "Foto yang beredar", chat: [["Dimas", "Siapa yang foto aku lagi tidur?!"], ["Sari", "wkwkwk jadiin stiker aja!"], ["Dimas", "Hapus dong… jangan disebar."]], text: "Lucu bagi yang menonton, bukan bagi yang difoto." },
  { time: "12.30", sila: 2, title: "Broadcast dari tante", chat: [["Broadcast", "SEBARKAN! Warga pendatang bikin onar di daerah kita!"], ["Sari", "Fotonya kok kayak bukan di sini ya…"], ["Kamu", "…", 1]], text: "Satu tombol teruskan, ratusan orang panik." },
  { time: "15.00", sila: 3, title: "Rapat yang sudah “fix”", chat: [["Ketua", "Rencananya sudah fix, tinggal setuju."], ["Rani", "Tapi ada yang kebagian terlalu berat…"], ["Ketua", "Waktunya mepet, ayo lanjut."]], text: "Keputusan cepat belum tentu keputusan bersama." },
  { time: "20.45", sila: 4, title: "Tugas kelompok malam hari", chat: [["Sari", "Aku masih ngerjain slide ke-12 ya…"], ["Rio", "Sip, namaku tetap dicantumkan kan?"], ["Sari", "…"]], text: "Nama tercantum lima orang, yang bekerja satu orang." },
  { time: "Malam", sila: null, end: true, title: "Tidak ada penjahat", chat: [], text: "Hanya lima keputusan kecil yang terasa biasa. Bagaimana kalau kamu yang ada di sana?" }
];
 
const SEJARAH = [
  { d: "29 Mei – 1 Juni 1945", t: "Sidang BPUPKI membahas dasar negara", p: "Badan Penyelidik Usaha-usaha Persiapan Kemerdekaan Indonesia bersidang. Beberapa tokoh, di antaranya Muhammad Yamin, Soepomo, dan Soekarno, menyampaikan usulan tentang dasar negara.", k: "Dasar negara lahir dari perdebatan dan musyawarah, bukan paksaan satu pihak. Itu inti Sila 4." },
  { d: "1 Juni 1945", t: "Soekarno menyebut lima dasar: Pancasila", p: "Dalam pidatonya, Soekarno mengusulkan lima dasar negara dan menamainya Pancasila. Tanggal ini kini diperingati sebagai Hari Lahir Pancasila.", k: "Lima nilai yang sama kamu uji di “Satu hari, lima pilihan”." },
  { d: "22 Juni 1945", t: "Panitia Sembilan menyusun Piagam Jakarta", p: "Sembilan tokoh merumuskan naskah yang memuat rancangan dasar negara. Rumusannya kemudian dibahas lagi sebelum menjadi final.", k: "Perbedaan pandangan dibicarakan sampai ada titik temu. Persatuan tidak muncul begitu saja." },
  { d: "17 Agustus 1945", t: "Proklamasi kemerdekaan", p: "Soekarno dan Mohammad Hatta memproklamasikan kemerdekaan Indonesia di Jakarta.", k: "Angka 17-8-45 juga tersimpan di bulu Garuda Pancasila." },
  { d: "18 Agustus 1945", t: "PPKI mengesahkan UUD 1945 dan Pancasila", p: "Sehari setelah proklamasi, PPKI mengesahkan UUD 1945. Rumusan Pancasila dalam Pembukaan, dengan sila pertama “Ketuhanan Yang Maha Esa”, menjadi rumusan yang berlaku sampai sekarang.", k: "Inilah rumusan resmi yang kamu pelajari di bagian Lima sila." },
  { d: "1 Oktober", t: "Hari Kesaktian Pancasila", p: "Setiap tahun, 1 Oktober diperingati sebagai Hari Kesaktian Pancasila untuk mengingat pentingnya menjaga Pancasila sebagai dasar negara.", k: "Menjaganya bukan hanya saat upacara, tapi di keputusan kecil tiap hari." }
];
 
const DAY = [
  { time: "06.40", sila: 0, title: "Candaan di grup kelas", text: "Temanmu bercanda soal agama lain di grup dan semua tertawa.", opts: [["Ikut tertawa agar tidak canggung", 2], ["Diam dan scroll", 1], ["Tegur pelan lewat chat pribadi", 0]] },
  { time: "09.15", sila: 1, title: "Foto yang beredar", text: "Foto memalukan temanmu beredar di grup. Katanya cuma lucu-lucuan.", opts: [["Simpan, tapi tidak share", 1], ["Ikut share karena orang lain juga", 2], ["Minta yang menyebar menghapus, lalu hubungi temanmu", 0]] },
  { time: "12.30", sila: 2, title: "Broadcast dari tante", text: "Ada broadcast “daerah X penuh pembuat onar, sebarkan!” lengkap dengan foto yang tampak nyata.", opts: [["Share, fotonya tampak asli", 2], ["Share dengan catatan “belum tentu benar”", 1], ["Cari sumbernya, tidak share kalau tidak jelas", 0]] },
  { time: "15.00", sila: 3, title: "Rapat OSIS", text: "Ketua sudah punya rencana. Kamu melihat ada yang tidak adil di dalamnya.", opts: [["Setuju saja, takut dibilang menentang", 1], ["Bicarakan di belakang", 2], ["Sampaikan dengan data saat rapat", 0]] },
  { time: "20.45", sila: 4, title: "Tugas kelompok", text: "Satu anggota sibuk kerja paruh waktu dan jarang ikut. Deadline besok.", opts: [["Tetap cantumkan namanya, selesai", 1], ["Coret namanya", 2], ["Tanya kesulitannya, beri tugas yang pas", 0]] }
];
 
const QUIZ = [
  { q: "Simbol rantai pada perisai Garuda Pancasila melambangkan sila ...", o: ["Sila 1", "Sila 2", "Sila 3", "Sila 5"], a: 1, why: "Rantai melambangkan manusia yang saling terhubung: Sila 2, Kemanusiaan yang Adil dan Beradab." },
  { q: "Kamu meneruskan broadcast bernada SARA dengan niat “biar semua waspada”, tanpa dicek. Sila yang paling terlukai?", o: ["Sila 4", "Sila 5", "Sila 1", "Sila 3"], a: 3, why: "Niat baik tidak menghapus dampak. Hoaks bernada SARA memecah persatuan (Sila 3)." },
  { q: "Siswa mengkritik kebijakan sekolah dengan data dan bahasa sopan di forum resmi. Ini ...", o: ["Melanggar Sila 3 karena memecah kelas", "Tidak ada kaitannya dengan sila", "Sejalan dengan Sila 4, kritik sopan bagian dari musyawarah", "Melanggar Sila 1"], a: 2, why: "Menyampaikan pendapat secara beradab justru bagian dari kerakyatan dan musyawarah (Sila 4)." },
  { q: "Titip antre karena kenal petugas, padahal orang di belakangmu sudah lama menunggu. Sila yang paling dilanggar?", o: ["Sila 2", "Sila 5", "Sila 3", "Sila 4"], a: 1, why: "Aturan harus berlaku sama untuk semua. Itu inti keadilan sosial (Sila 5)." },
  { q: "Hari Lahir Pancasila diperingati setiap tanggal ...", o: ["17 Agustus", "18 Agustus", "29 Mei", "1 Juni"], a: 3, why: "1 Juni 1945, saat Soekarno menyampaikan gagasan lima dasar negara dalam sidang BPUPKI." },
  { q: "Kamu tidak ikut membully, tapi hanya diam saat temanmu diejek di depanmu. Penilaian paling tepat?", o: ["Aman, kamu tidak berbuat apa-apa", "Melanggar Sila 4", "Kurang sesuai Sila 2, membiarkan juga bisa melukai", "Melanggar Sila 5"], a: 2, why: "Kemanusiaan menuntut keberanian membela. Diam sering terbaca sebagai setuju." },
  { q: "Musyawarah yang benar menurut sila keempat adalah ...", o: ["Semua didengar, diputuskan bersama, dan hasilnya dihormati", "Suara terbanyak langsung diputuskan tanpa diskusi", "Ketua memutuskan karena paling tahu", "Yang paling lantang yang menang"], a: 0, why: "Musyawarah butuh hikmat kebijaksanaan: semua didengar dan hasilnya diterima bersama." },
  { q: "Pohon beringin pada perisai Garuda melambangkan ...", o: ["Ketuhanan Yang Maha Esa", "Keadilan sosial", "Persatuan Indonesia", "Kemanusiaan"], a: 2, why: "Beringin berakar banyak tetapi satu pohon: Persatuan Indonesia (Sila 3)." }
];