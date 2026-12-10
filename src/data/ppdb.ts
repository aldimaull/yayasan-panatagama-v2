/**
 * Data SPMB (Seleksi Penerimaan Murid Baru) TA 2027/2028.
 * Tanggal PLACEHOLDER — samakan dengan SK panitia SPMB sebelum publish.
 *
 * CATATAN: informasi biaya, potongan, dan skema pembayaran bersifat rahasia dan
 * tidak boleh ditampilkan di website. Semua pertanyaan biaya diarahkan ke
 * panitia SPMB lewat WhatsApp. Jangan menambahkan nominal apa pun di berkas ini.
 */

export const waves = [
  {
    name: "Gelombang 1",
    period: "19 Agustus – Desember 2026",
    highlight: "Dapatkan diskon khusus",
    status: "Dibuka",
    perks: [],
  },
  {
    name: "Gelombang 2",
    period: "Januari - April 2027",
    highlight: "Segera",
    status: "Akan datang",
    perks: [],
  },
  {
    name: "Gelombang 3",
    period: "Mei – Juni",
    highlight: "Segera",
    status: "Akan datang",
    perks: [],
  },
];

export const steps = [
  {
    n: "01",
    icon: "file-pen",
    title: "Hubungi Panitia SPMB",
    desc: "Isi formulir singkat di halaman ini atau hubungi WhatsApp admin jenjang yang dituju untuk memulai pendaftaran.",
  },
  {
    n: "02",
    icon: "folder-check",
    title: "Mengisi Formulir Pendaftaran",
    desc: "Lengkapi formulir pendaftaran yang diberikan oleh admin WhatsApp jenjang yang dituju.",
  },
  {
    n: "03",
    icon: "users",
    title: "Melengkapi Berkas Persyaratan",
    desc: "Melengkapi dokumen persyaratan yang telah ditentukan (FC Akta lahir, KTP orangtua, kartu keluarga, FC Biodata Rapor Akademik)",
  },
  {
    n: "04",
    icon: "badge-check",
    title: "Konfirmasi Kuota & Administrasi",
    desc: "Konfirmasi ketersediaan kuota rombongan belajar dan rincian administrasi langsung bersama panitia SPMB unit sekolah yang dituju.",
  },
  {
    n: "05",
    icon: "wallet",
    title: "Asesmen Diagnostik & Wawancara",
    desc: "Menunggu informasi jadwal pelaksanaan asesmen diagnostik (kemampuan membaca dan hafalan Al-Qur’an, asesmen kemampuan berbahasa Inggris, asesmen literasi baca dan numerasi) serta wawancara orang tua calon murid.",
  },
  {
    n: "06",
    icon: "party-popper",
    title: "Daftar Ulang & Pengisian Lembar Komitmen",
    desc: "Melakukan pendaftaran ulang dan mengisi lembar komitmen orangtua murid.",
  },
];

export const requirements = [
  {
    unit: "KB & TK",
    age: "KB 3–4 th · TK A 4–5 th · TK B 5–6 th (per 1 Juli)",
    docs: [
      "Fotokopi Akta Kelahiran",
      "Fotokopi Kartu Keluarga",
      "Fotokopi KTP kedua orang tua",
      "Pas foto 3×4 sebanyak 3 lembar",
      "Kartu imunisasi (bila ada)",
    ],
  },
  {
    unit: "SD",
    age: "Minimal 6 tahun per 1 Juli tahun ajaran berjalan",
    docs: [
      "Fotokopi Akta Kelahiran",
      "Fotokopi Kartu Keluarga",
      "Fotokopi KTP kedua orang tua",
      "Surat keterangan lulus TK / rapor TK B",
      "Pas foto 3×4 sebanyak 3 lembar",
    ],
  },
  {
    unit: "SMP",
    age: "Lulusan SD/MI tahun berjalan atau maksimal 1 tahun sebelumnya",
    docs: [
      "Fotokopi Akta Kelahiran & Kartu Keluarga",
      "Fotokopi KTP kedua orang tua",
      "Fotokopi rapor SD kelas 4–6",
      "Fotokopi ijazah / SKL",
      "Pas foto 3×4 sebanyak 3 lembar",
    ],
  },
  {
    unit: "Panatagama Course",
    age: "Siswa SD & SMP dari sekolah mana pun",
    docs: [
      "Formulir pendaftaran kursus",
      "Fotokopi kartu pelajar / akta kelahiran",
      "Hasil asesmen diagnostik (dilakukan di tempat)",
    ],
  },
];

export const ppdbFaq = [
  {
    q: "Apakah pendaftaran bisa dilakukan sepenuhnya secara online?",
    a: "Bisa. Pendaftaran dan pengiriman berkas dilakukan melalui WhatsApp panitia SPMB. Kehadiran fisik hanya diperlukan saat observasi anak, wawancara orang tua, dan pengukuran seragam.",
  },
  {
    q: "Apakah ada tes calistung untuk masuk SD?",
    a: "Tidak ada tes calistung. Kami melakukan observasi kesiapan belajar untuk memetakan kebutuhan pendampingan anak, bukan untuk menyaring atau memberi peringkat.",
  },
  {
    q: "Berapa lama proses dari pendaftaran sampai pengumuman?",
    a: "Umumnya sekitar satu sampai dua pekan, tergantung jadwal observasi yang Anda pilih. Hasil disampaikan maksimal 7 hari kerja setelah observasi melalui WhatsApp panitia.",
  },
  {
    q: "Apakah kuota bisa habis sebelum gelombang berakhir?",
    a: "Bisa. Setiap jenjang punya kuota rombongan belajar yang tetap, dan pendaftaran ditutup begitu kuota terpenuhi meskipun periode gelombang belum selesai. Karena itu kami menganjurkan mendaftar lebih awal.",
  },
  {
    q: "Bagaimana jika anak berkebutuhan khusus?",
    a: "Kami menerima dengan pertimbangan kesiapan sekolah dan kebutuhan anak. Silakan berkonsultasi lebih dulu dengan tim bimbingan konseling agar dapat dinilai bersama.",
  },
  {
    q: "Apakah bisa berkunjung ke sekolah sebelum mendaftar?",
    a: "Sangat kami anjurkan. Jadwalkan kunjungan lewat WhatsApp, dan tim kami akan mengantar berkeliling melihat kelas serta fasilitas sekolah.",
  },
];
