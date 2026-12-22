/* ==========================================================================
   BelajarPas — Data Gaya Belajar & Bank Pertanyaan
   Dipisahkan dari app.js agar konten mudah dibaca dan diubah.
   Menggunakan namespace window.BelajarPasData agar tetap bisa dibuka
   langsung lewat protokol file:// tanpa local server.
   ========================================================================== */

(function () {
  "use strict";

  const STYLE_META = {
    visual: {
      key: "visual",
      label: "Visual",
      chipClass: "bp-chip-visual",
      heroClass: "bp-result-hero--visual",
      barClass: "bp-bar-visual",
      tipCardClass: "bp-tip-card--visual",
      dotBg: "#dbeafe",
      dotColor: "#1e40af",
      summary:
        "Kamu cenderung lebih nyaman memahami materi ketika informasi bisa dilihat secara jelas—misalnya lewat bagan, warna, peta konsep, atau contoh tertulis yang rapi.",
      tips: [
        "Ubah catatan panjang menjadi ringkasan visual seperti peta konsep, tabel perbandingan, atau bagan alur.",
        "Gunakan stabilo atau kode warna sederhana (maksimal 2–3 warna) untuk memisahkan definisi, contoh, dan poin penting.",
        "Tutup catatan lalu coba gambarkan ulang kerangka materinya di kertas kosong untuk mengecek bagian yang masih lupa."
      ]
    },
    auditori: {
      key: "auditori",
      label: "Auditori",
      chipClass: "bp-chip-auditori",
      heroClass: "bp-result-hero--auditori",
      barClass: "bp-bar-auditori",
      tipCardClass: "bp-tip-card--auditori",
      dotBg: "#ccfbf1",
      dotColor: "#115e59",
      summary:
        "Kamu cenderung lebih mudah menangkap materi lewat penjelasan lisan, diskusi bersama teman, atau ketika mendengar kembali inti bahasan dengan suaramu sendiri.",
      tips: [
        "Setelah membaca satu subbab, coba jelaskan ulang isinya dengan suara pelan menggunakan bahasamu sendiri.",
        "Ajak teman belajar bareng untuk saling tanya-jawab singkat atau bertukar penjelasan tentang bagian yang sulit.",
        "Rekam rangkuman singkat berdurasi 2–3 menit di ponsel, lalu putar ulang saat santai atau sebelum latihan soal."
      ]
    },
    kinestetik: {
      key: "kinestetik",
      label: "Kinestetik",
      chipClass: "bp-chip-kinestetik",
      heroClass: "bp-result-hero--kinestetik",
      barClass: "bp-bar-kinestetik",
      tipCardClass: "bp-tip-card--kinestetik",
      dotBg: "#ffedd5",
      dotColor: "#9a3412",
      summary:
        "Kamu cenderung lebih cepat paham saat langsung terlibat aktif—seperti mencoba latihan soal, menulis ulang poin kunci, atau mempraktikkan konsep secara nyata.",
      tips: [
        "Belajar dalam sesi pendek (misalnya 25 menit fokus, 5 menit berdiri atau peregangan) agar energi tetap terjaga.",
        "Buat kartu belajar (flashcard) atau catatan kecil yang bisa kamu susun ulang sambil menguji diri sendiri.",
        "Perbanyak latihan soal atau praktik langsung segera setelah membaca konsep dasar, jangan menumpuk teori terlalu lama."
      ]
    }
  };

  const QUESTIONS = [
    {
      text: "Saat guru atau dosen menjelaskan materi baru yang cukup rumit, cara apa yang paling membantumu paham?",
      options: [
        {
          style: "visual",
          text: "Melihat diagram, skema, atau catatan poin-poin di papan tulis maupun layar."
        },
        {
          style: "auditori",
          text: "Menyimak penjelasan lisan sambil sesekali ikut berdiskusi atau bertanya."
        },
        {
          style: "kinestetik",
          text: "Langsung mencoba contoh soal, praktik, atau mencatat ulang dengan bahasaku sendiri."
        }
      ]
    },
    {
      text: "Ketika harus menghafal istilah atau rumus untuk ujian minggu depan, apa yang paling sering kamu lakukan?",
      options: [
        {
          style: "visual",
          text: "Menandai bagian penting dengan warna berbeda dan membayangkan letaknya di catatan."
        },
        {
          style: "auditori",
          text: "Mengucapkannya berulang kali dengan suara pelan atau menceritakannya ke teman."
        },
        {
          style: "kinestetik",
          text: "Membuat kartu belajar, menulis ulang berkali-kali, atau menghafal sambil berjalan pelan."
        }
      ]
    },
    {
      text: "Kamu baru dapat tugas proyek kelompok. Bagian mana yang paling bikin kamu merasa nyaman?",
      options: [
        {
          style: "visual",
          text: "Merancang tampilan slide presentasi, infografis, atau peta alur proyek."
        },
        {
          style: "auditori",
          text: "Memimpin obrolan curah pendapat, berdiskusi, atau menjadi pembicara saat presentasi."
        },
        {
          style: "kinestetik",
          text: "Membuat prototipe, menyiapkan alat bahan, atau langsung mengeksekusi bagian teknisnya."
        }
      ]
    },
    {
      text: "Saat mencari tutorial di internet untuk belajar hal baru, format apa yang biasanya kamu buka duluan?",
      options: [
        {
          style: "visual",
          text: "Artikel bergambar, bagan langkah demi langkah, atau video dengan ilustrasi jelas."
        },
        {
          style: "auditori",
          text: "Podcast, rekaman penjelasan, atau video yang narasinya enak didengarkan."
        },
        {
          style: "kinestetik",
          text: "Panduan praktik langsung yang bisa langsung kutiru di tempat."
        }
      ]
    },
    {
      text: "Kalau tiba-tiba bingung saat mengerjakan latihan soal di rumah, apa langkah pertamamu?",
      options: [
        {
          style: "visual",
          text: "Membuka contoh penyelesaian yang rapi lalu membandingkan pola langkah-langkahnya."
        },
        {
          style: "auditori",
          text: "Menghubungi teman atau membaca ulang soal dengan suara pelan agar lebih mudah dicerna."
        },
        {
          style: "kinestetik",
          text: "Mencorat-coret berbagai cara di kertas buram sampai menemukan langkah yang cocok."
        }
      ]
    },
    {
      text: "Suasana belajar seperti apa yang biasanya bikin kamu paling betah?",
      options: [
        {
          style: "visual",
          text: "Meja belajar rapi dengan pencahayaan terang dan pandangan yang bersih dari gangguan."
        },
        {
          style: "auditori",
          text: "Ruangan tenang untuk membaca bersuara pelan, atau ditemani musik latar ringan yang akrab."
        },
        {
          style: "kinestetik",
          text: "Tempat yang leluasa supaya bisa ganti posisi duduk, meregangkan badan, atau sesekali bergerak."
        }
      ]
    },
    {
      text: "Saat teman memintamu menjelaskan arah ke tempat baru, cara apa yang paling natural kamu pilih?",
      options: [
        {
          style: "visual",
          text: "Menggambar peta sederhana atau menyebutkan patokan warna dan bentuk bangunan."
        },
        {
          style: "auditori",
          text: "Menceritakan arah secara runtut dengan menyebutkan nama jalan dan belokan demi belokan."
        },
        {
          style: "kinestetik",
          text: "Memperagakan arah belokan dengan tangan atau mengajaknya berjalan bersama."
        }
      ]
    },
    {
      text: "Sehari sebelum presentasi di depan kelas, bagaimana cara utamamu mempersiapkan diri?",
      options: [
        {
          style: "visual",
          text: "Mengecek ulang urutan slide, merapikan poin kunci di catatan, dan membayangkan alurnya."
        },
        {
          style: "auditori",
          text: "Melatih penyampaian dengan suara lantang agar intonasi dan jeda kalimat terdengar pas."
        },
        {
          style: "kinestetik",
          text: "Berlatih sambil berdiri, mengatur gerak tangan, dan mensimulasikan pergantian slide langsung."
        }
      ]
    }
  ];

  window.BelajarPasData = {
    STYLE_META,
    QUESTIONS,
    STYLE_ORDER: ["visual", "auditori", "kinestetik"],
    OPTION_LETTERS: ["A", "B", "C"]
  };
})();
