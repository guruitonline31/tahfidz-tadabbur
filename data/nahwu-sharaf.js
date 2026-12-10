/**
 * ============================================================================
 * DATA KURIKULUM NAHWU & SHARAF PRAKTIS AL-QUR'AN (DASAR - MENENGAH - MAHIR)
 * ============================================================================
 * File ini terhubung otomatis ke index.html melalui variabel global:
 * window.NAHWU_SHARAF_DATA
 * Lokasi simpan yang disarankan: data/nahwu-sharaf.js
 */

window.NAHWU_SHARAF_DATA = [
  // ==========================================================================
  // TINGKAT 1: DASAR (AL-MUBTADI)
  // ==========================================================================
  {
    id: "ns-dasar-01",
    order: 1,
    level: "dasar",
    branch: "nahwu",
    title: "Mengenal 3 Jenis Kata Arab (Isim, Fi'il, Huruf)",
    subtitle: "Pondasi utama membedah setiap kata di dalam Al-Qur'an",
    summary: "Setiap kata di dalam Al-Qur'an pasti termasuk salah satu dari 3 kelompok: Isim (Kata Benda/Sifat), Fi'il (Kata Kerja), atau Huruf (Kata Tugas/Sambung).",
    formula: "Al-Kalimah (Kata) = Isim (الاسْمُ) + Fi'il (الْفِعْلُ) + Huruf (الْحَرْفُ)",
    points: [
      {
        heading: "1. Isim (الاسْمُ) — Kata Benda, Nama, Sifat & Keterangan",
        detail: "Ciri khas paling mudah dikenali di mushaf: berawalan الـ (Alif Lam), berakhiran tanwin (ـً ـٍ ـٌ), atau didahului huruf jar (seperti بِـ, فِي, مِنْ)."
      },
      {
        heading: "2. Fi'il (الْفِعْلُ) — Kata Kerja Terikat Waktu",
        detail: "Terbagi 3 waktu: Fi'il Madhi (lampau, contoh: خَلَقَ), Fi'il Mudhari' (sedang/akan, diawali أ ن ي ت seperti أَعُوذُ), dan Fi'il Amr (perintah, seperti قُلْ)."
      },
      {
        heading: "3. Huruf (الْحَرْفُ) — Kata Tugas Penghubung",
        detail: "Tidak punya makna sempurna jika berdiri sendiri, seperti بِـ (dengan/kepada), فِي (di dalam), وَ (dan), إِلَى (ke)."
      }
    ],
    tableHeaders: ["Jenis Kata", "Ciri Utama di Mushaf", "Contoh dari Al-Qur'an"],
    tableRows: [
      ["Isim (الاسم)", "Ada الـ atau Tanwin atau Kasrah setelah Huruf Jar", "النَّاسِ ، رَبِّ ، مَلِكِ"],
      ["Fi'il (الفعل)", "Menunjukkan aktivitas & waktu (Madhi/Mudhari'/Amr)", "قُلْ (Amr) ، أَعُوذُ (Mudhari')"],
      ["Huruf (الحرف)", "Kata pendek penghubung, harakat akhirnya tetap (Mabni)", "بِـ ، مِنْ ، فِي ، وَ"]
    ],
    quranExamples: [
      {
        surahRef: "QS. An-Nās : 1",
        arabic: "قُلْ أَعُوذُ بِرَبِّ النَّاسِ",
        analysis: "قُلْ (Fi'il Amr) • أَعُوذُ (Fi'il Mudhari') • بِـ (Huruf Jar) • رَبِّ (Isim) • النَّاسِ (Isim berciri الـ)."
      }
    ],
    quizzes: [
      {
        question: "Manakah di antara kata berikut yang termasuk ISIM karena diawali Alif Lam (الـ)?",
        options: ["قُلْ (Katakanlah)", "النَّاسِ (Manusia)", "أَعُوذُ (Aku berlindung)", "مِنْ (Dari)"],
        answerIndex: 1,
        explanation: "Kata النَّاسِ diawali الـ dan berharakat akhir kasrah, keduanya adalah ciri mutlak Isim."
      },
      {
        question: "Kata 'قُلْ' (Katakanlah) termasuk jenis kata apa?",
        options: ["Isim", "Fi'il Amr (Kata Kerja Perintah)", "Huruf Jar", "Isim Sifat"],
        answerIndex: 1,
        explanation: "قُلْ adalah kata kerja perintah (Fi'il Amr) yang bermakna 'Katakanlah!'."
      }
    ]
  },

  {
    id: "ns-dasar-02",
    order: 2,
    level: "dasar",
    branch: "nahwu",
    title: "Mu'rab vs Mabni & 4 Tanda I'rab Utama",
    subtitle: "Memahami mengapa harakat akhir kata Arab berubah-ubah",
    summary: "Kata Mu'rab adalah kata yang harakat akhirnya berubah sesuai kedudukan dalam kalimat (I'rab), sedangkan kata Mabni harakat akhirnya selalu tetap.",
    formula: "4 Status I'rab: Rafa' (ـُ) • Nashab (ـَ) • Jar (ـِ) • Jazm (ـْ)",
    points: [
      {
        heading: "1. Status Rafa' (مَرْفُوعٌ) — Tanda Asli: Dhammah (ـُ)",
        detail: "Umumnya dimiliki oleh Subjek (Fa'il / Mubtada') dan Predikat (Khabar). Contoh: اللهُ (Allāhu)."
      },
      {
        heading: "2. Status Nashab (مَنْصُوبٌ) — Tanda Asli: Fathah (ـَ)",
        detail: "Umumnya dimiliki oleh Objek (Maf'ul Bih) atau kata yang didahului huruf nashab seperti إِنَّ. Contoh: اللهَ (Allāha)."
      },
      {
        heading: "3. Status Jar / Khafadh (مَجْرُورٌ) — Tanda Asli: Kasrah (ـِ)",
        detail: "Khusus untuk Isim yang didahului Huruf Jar (بِـ، مِنْ، فِي) atau berposisi sebagai Mudhaf Ilaih. Contoh: بِرَبِّ النَّاسِ."
      },
      {
        heading: "4. Status Jazm (مَجْزُومٌ) — Tanda Asli: Sukun (ـْ)",
        detail: "Khusus untuk Fi'il Mudhari' yang didahului huruf penjazm seperti لَمْ (tidak). Contoh: لَمْ يَلِدْ وَلَمْ يُولَدْ."
      }
    ],
    tableHeaders: ["Status I'rab", "Tanda Asli", "Berlaku Pada", "Contoh Al-Qur'an"],
    tableRows: [
      ["Rafa' (الرفع)", "Dhammah (ـُ)", "Isim & Fi'il Mudhari'", "قُلْ هُوَ اللَّهُ أَحَدٌ"],
      ["Nashab (النصب)", "Fathah (ـَ)", "Isim & Fi'il Mudhari'", "إِنَّا أَعْطَيْنَاكَ الْكَوْثَرَ"],
      ["Jar (الجر)", "Kasrah (ـِ)", "Isim Saja", "بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ"],
      ["Jazm (الجزم)", "Sukun (ـْ)", "Fi'il Mudhari' Saja", "لَمْ يَلِدْ وَلَمْ يُولَدْ"]
    ],
    quranExamples: [
      {
        surahRef: "QS. Al-Ikhlāṣ : 3",
        arabic: "لَمْ يَلِدْ وَلَمْ يُولَدْ",
        analysis: "لَمْ (Huruf Jazm) membuat Fi'il Mudhari' يَلِدْ dan يُولَدْ berstatus Majzum dengan tanda akhir Sukun (ـْ)."
      }
    ],
    quizzes: [
      {
        question: "Apa tanda asli untuk status I'rab JAR (مجرور) pada kata benda tunggal?",
        options: ["Dhammah (ـُ)", "Fathah (ـَ)", "Kasrah (ـِ)", "Sukun (ـْ)"],
        answerIndex: 2,
        explanation: "Tanda asli I'rab Jar adalah Kasrah (ـِ), dan hanya masuk pada Isim."
      }
    ]
  },

  {
    id: "ns-dasar-03",
    order: 3,
    level: "dasar",
    branch: "nahwu",
    title: "Jenis & Jumlah Isim (Mudzakkar-Mu'annats & Mufrad-Mutsanna-Jamak)",
    subtitle: "Mengenali gender kata dan perubahan dari tunggal ke jamak",
    summary: "Setiap Isim dalam bahasa Arab memiliki klasifikasi gender (Laki-laki/Perempuan) dan jumlah (Tunggal, Ganda/Dua, atau Jamak/Banyak).",
    formula: "Jumlah Isim: Mufrad (1) → Mutsanna (+انِ / +يْنِ) → Jamak (+ونَ / +ينَ / +اتٌ)",
    points: [
      {
        heading: "1. Mudzakkar (Maskulin) vs Mu'annats (Feminin)",
        detail: "Ciri paling umum kata Mu'annats adalah berakhiran Ta Marbuthah (ـة / ة), seperti رَحْمَةٌ (rahmat), صَلَاةٌ (shalat), atau berpasangan seperti شَمْسٌ (matahari)."
      },
      {
        heading: "2. Mufrad (Tunggal) & Mutsanna (Ganda / Dua)",
        detail: "Mufrad menunjukkan satu (مُؤْمِنٌ = 1 mukmin). Mutsanna menunjukkan dua dengan tambahan انِ atau يْنِ di akhir (مُؤْمِنَانِ / مُؤْمِنَيْنِ = 2 mukmin)."
      },
      {
        heading: "3. Jamak (Banyak: 3 atau lebih)",
        detail: "Terbagi 3: Jamak Mudzakkar Salim (+ونَ / +ينَ seperti الْمُؤْمِنُونَ), Jamak Mu'annats Salim (+اتٌ seperti الْمُؤْمِنَاتُ), dan Jamak Taksir (perubahan tak beraturan seperti رَسُولٌ → رُسُلٌ)."
      }
    ],
    tableHeaders: ["Bentuk Jumlah", "Pola Akhiran", "Contoh Kata", "Arti"],
    tableRows: [
      ["Mufrad (1)", "Asli", "مُسْلِمٌ / مُسْلِمَةٌ", "Seorang muslim (lk/pr)"],
      ["Mutsanna (2)", "ـَانِ / ـَيْنِ", "مُسْلِمَانِ / مُسْلِمَيْنِ", "Dua orang muslim"],
      ["Jamak Mudzakkar (3+)", "ـُونَ / ـِينَ", "الْكَافِرُونَ / الْمُؤْمِنِينَ", "Orang-orang kafir / mukmin"],
      ["Jamak Mu'annats (3+)", "ـَاتٌ / ـَاتٍ", "الصَّالِحَاتُ", "Wanita-wanita shalihah"]
    ],
    quranExamples: [
      {
        surahRef: "QS. Al-Kāfirūn : 1",
        arabic: "قُلْ يَا أَيُّهَا الْكَافِرُونَ",
        analysis: "الْكَافِرُونَ adalah Jamak Mudzakkar Salim (banyak orang kafir) dari bentuk tunggal الْكَافِرُ."
      }
    ],
    quizzes: [
      {
        question: "Kata 'الْمُؤْمِنُونَ' termasuk dalam bentuk jumlah apa?",
        options: ["Mufrad (Tunggal)", "Mutsanna (Dua)", "Jamak Mudzakkar Salim", "Jamak Mu'annats Salim"],
        answerIndex: 2,
        explanation: "Akhiran ـُونَ pada isim menunjukkan Jamak Mudzakkar Salim dalam keadaan Rafa'."
      }
    ]
  },

  {
    id: "ns-dasar-04",
    order: 4,
    level: "dasar",
    branch: "sharaf",
    title: "Mizan Sharfi (Timbangan Kata ف - ع - ل) & 3 Jenis Fi'il",
    subtitle: "Cara melacak akar kata Arab dan membentuk kata baru",
    summary: "Ilmu Sharaf menggunakan 3 huruf dasar ف - ع - ل sebagai timbangan (Wazan) untuk mengetahui akar kata (Mauzun) serta perubahan bentuknya.",
    formula: "Wazan Dasar = فَعَلَ (Fa = Huruf ke-1, 'Ain = Huruf ke-2, Lam = Huruf ke-3)",
    points: [
      {
        heading: "1. Konsep Wazan (Timbangan) & Mauzun (Kata yang Ditimbang)",
        detail: "Contoh kata خَلَقَ (menciptakan) memiliki akar huruf خ - ل - ق yang sejajar dengan pola ف - ع - ل. Jika diubah ke pola فَاعِلٌ (Pelaku), maka خَلَقَ menjadi خَالِقٌ (Pencipta)."
      },
      {
        heading: "2. Fi'il Madhi (Kata Kerja Lampau)",
        detail: "Menunjukkan kejadian yang telah berlalu. Contoh: نَصَرَ (telah menolong), كَتَبَ (telah menulis)."
      },
      {
        heading: "3. Fi'il Mudhari' (Sedang / Akan Terjadi)",
        detail: "Selalu diawali salah satu dari 4 huruf Mudhara'ah (أَ - نَ - يَ - تَ). Contoh: يَنْصُرُ (sedang/akan menolong), أَعُوذُ (aku berlindung)."
      },
      {
        heading: "4. Fi'il Amr (Kata Kerja Perintah)",
        detail: "Menunjukkan perintah langsung kepada lawan bicara. Contoh: اُنْصُرْ (tolonglah!), قُلْ (katakanlah!), اِقْرَأْ (bacalah!)."
      }
    ],
    tableHeaders: ["Jenis Kata", "Wazan (Pola)", "Mauzun (Contoh)", "Makna"],
    tableRows: [
      ["Fi'il Madhi (Lampau)", "فَعَلَ", "عَلِمَ / خَلَقَ", "Telah mengetahui / mencipta"],
      ["Fi'il Mudhari' (Kini/Nanti)", "يَفْعَلُ", "يَعْلَمُ / يَخْلُقُ", "Sedang/akan mengetahui / mencipta"],
      ["Fi'il Amr (Perintah)", "اِفْعَلْ", "اِعْلَمْ / اِقْرَأْ", "Ketahuilah! / Bacalah!"],
      ["Isim Fa'il (Pelaku)", "فَاعِلٌ", "عَالِمٌ / خَالِقٌ", "Yang Maha Mengetahui / Pencipta"]
    ],
    quranExamples: [
      {
        surahRef: "QS. Al-'Alaq : 1",
        arabic: "اقْرَأْ بِاسْمِ رَبِّكَ الَّذِي خَلَقَ",
        analysis: "اقْرَأْ adalah Fi'il Amr (perintah membaca) dari akar ق - ر - أ, sedangkan خَلَقَ adalah Fi'il Madhi (telah menciptakan) dari akar خ - ل - ق."
      }
    ],
    quizzes: [
      {
        question: "Jika akar katanya adalah 'ع - ل - م' (Ilmu) dan dimasukkan ke dalam pola Isim Fa'il 'فَاعِلٌ', maka hasilnya adalah...",
        options: ["مَعْلُومٌ", "عَالِمٌ", "عِلْمٌ", "يَعْلَمُ"],
        answerIndex: 1,
        explanation: "Mengikuti wazan فَاعِلٌ, huruf pertama (ع) dipanjangkan dengan alif dan huruf kedua (ل) dikasrah sehingga menjadi عَالِمٌ (Orang yang berilmu)."
      }
    ]
  },

  // ==========================================================================
  // TINGKAT 2: MENENGAH (AL-MUTAWASSITH)
  // ==========================================================================
  {
    id: "ns-menengah-05",
    order: 5,
    level: "menengah",
    branch: "nahwu",
    title: "Jumlah Ismiyyah (Struktur Mubtada' & Khabar)",
    subtitle: "Memahami kalimat nominal (Subjek + Predikat) dalam Al-Qur'an",
    summary: "Jumlah Ismiyyah adalah kalimat yang diawali oleh Isim. Unsur utamanya ada dua: Mubtada' (Subjek/Topik) dan Khabar (Predikat/Keterangan), keduanya wajib Rafa' (Marfu').",
    formula: "Jumlah Ismiyyah = Mubtada' (Marfu') + Khabar (Marfu')",
    points: [
      {
        heading: "1. Mubtada' (الْمُبْتَدَأُ) — Pokok Kalimat",
        detail: "Umumnya berupa Isim Ma'rifah (definitif, seperti berawalan الـ, nama orang, atau kata ganti هُوَ / أَنَا) di awal kalimat dan berstatus Rafa'."
      },
      {
        heading: "2. Khabar (الْخَبَرُ) — Keterangan tentang Mubtada'",
        detail: "Umumnya berupa Isim Nakirah (tanpa الـ / bertanwin) yang menyempurnakan makna kalimat dan menyesuaikan gender serta jumlah Mubtada'."
      },
      {
        heading: "3. Kesesuaian Mubtada' dan Khabar",
        detail: "Jika Mubtada' tunggal & maskulin, Khabar juga tunggal & maskulin. Contoh: اللَّهُ سَمِيعٌ (Allah Maha Mendengar)."
      }
    ],
    tableHeaders: ["Kalimat Al-Qur'an", "Mubtada' (Subjek)", "Khabar (Predikat)", "Terjemahan"],
    tableRows: [
      ["اللَّهُ الصَّمَدُ", "اللَّهُ (Marfu')", "الصَّمَدُ (Marfu')", "Allah tempat bergantung"],
      ["وَاللَّهُ غَفُورٌ رَحِيمٌ", "اللَّهُ (Marfu')", "غَفُورٌ (Marfu')", "Dan Allah Maha Pengampun"],
      ["أُولَٰئِكَ هُمُ الْمُفْلِحُونَ", "أُولَٰئِكَ (Mabni)", "هُمُ الْمُفْلِحُونَ", "Mereka itulah orang-orang yang beruntung"]
    ],
    quranExamples: [
      {
        surahRef: "QS. Al-Ikhlāṣ : 2",
        arabic: "اللَّهُ الصَّمَدُ",
        analysis: "اللَّهُ adalah Mubtada' (Marfu' dengan dhammah), dan الصَّمَدُ adalah Khabar (Marfu' dengan dhammah)."
      }
    ],
    quizzes: [
      {
        question: "Pada kalimat 'اللَّهُ غَفُورٌ' (Allah Maha Pengampun), apa kedudukan kata 'غَفُورٌ'?",
        options: ["Mubtada'", "Khabar (Marfu')", "Fa'il", "Maf'ul Bih"],
        answerIndex: 1,
        explanation: "غَفُورٌ adalah Khabar (predikat) yang menerangkan Mubtada' (اللَّهُ), sehingga berstatus Marfu' dengan dhammah tanwin."
      }
    ]
  },

  {
    id: "ns-menengah-06",
    order: 6,
    level: "menengah",
    branch: "nahwu",
    title: "Jumlah Fi'liyyah (Fi'il, Fa'il, dan Maf'ul Bih)",
    subtitle: "Membedah kalimat aktif: Kata Kerja + Pelaku + Objek",
    summary: "Jumlah Fi'liyyah adalah kalimat yang diawali oleh Fi'il (Kata Kerja). Pelaku (Fa'il) selalu berstatus Rafa', sedangkan Objek (Maf'ul Bih) selalu berstatus Nashab.",
    formula: "Jumlah Fi'liyyah = Fi'il (Kata Kerja) + Fa'il (Marfu' / ـُ) + Maf'ul Bih (Manshub / ـَ)",
    points: [
      {
        heading: "1. Fa'il (الْفَاعِلُ) — Pelaku Pekerjaan (Wajib Rafa')",
        detail: "Selalu terletak setelah Fi'il Ma'lum (aktif). Bisa berupa isim yang tampak jelas (seperti اللَّهُ) atau tersembunyi di dalam Fi'il (Dhamir Mustatir)."
      },
      {
        heading: "2. Maf'ul Bih (الْمَفْعُولُ بِهِ) — Objek Penderita (Wajib Nashab)",
        detail: "Isim yang dikenai pekerjaan oleh Fa'il. Tanda aslinya berharakat Fathah (ـَ)."
      },
      {
        heading: "3. Perhatikan Harakat untuk Menentukan Pelaku & Objek!",
        detail: "Dalam bahasa Arab, urutan kata bisa dibolak-balik, namun harakat akhir (Dhammah = Pelaku, Fathah = Objek) yang menentukan siapa melakukan apa."
      }
    ],
    tableHeaders: ["Komponen", "Hukum I'rab", "Tanda Asli", "Contoh: خَلَقَ اللَّهُ الإِنْسَانَ"],
    tableRows: [
      ["Fi'il (Kata Kerja)", "Sesuai jenis Fi'il", "Fathah (Madhi)", "خَلَقَ (Telah menciptakan)"],
      ["Fa'il (Pelaku)", "Marfu' (Rafa')", "Dhammah (ـُ)", "اللَّهُ (Allah - Pelaku)"],
      ["Maf'ul Bih (Objek)", "Manshub (Nashab)", "Fathah (ـَ)", "الإِنْسَانَ (Manusia - Objek)"]
    ],
    quranExamples: [
      {
        surahRef: "QS. Al-Fīl : 1",
        arabic: "أَلَمْ تَرَ كَيْفَ فَعَلَ رَبُّكَ بِأَصْحَابِ الْفِيلِ",
        analysis: "فَعَلَ (Fi'il Madhi), رَبُّكَ (رَبُّ adalah Fa'il Marfu' dengan dhammah karena Dialah pelaku yang bertindak)."
      }
    ],
    quizzes: [
      {
        question: "Pada kalimat 'نَصَرَ اللَّهُ الْمُؤْمِنِينَ' (Allah menolong orang-orang mukmin), mengapa lafaz 'اللَّهُ' berharakat akhir Dhammah?",
        options: ["Karena menjadi Maf'ul Bih (Objek)", "Karena menjadi Fa'il (Pelaku) yang berstatus Marfu'", "Karena didahului Huruf Jar", "Karena menjadi Khabar"],
        answerIndex: 1,
        explanation: "اللَّهُ adalah Fa'il (subjek pelaku) dari kata kerja نَصَرَ, sehingga wajib Marfu' dengan Dhammah."
      }
    ]
  },

  {
    id: "ns-menengah-07",
    order: 7,
    level: "menengah",
    branch: "nahwu",
    title: "Idhafah (Kata Majemuk) & Na'at-Man'ut (Kata Sifat)",
    subtitle: "Dua frasa paling sering muncul di setiap halaman Al-Qur'an",
    summary: "Idhafah adalah penyandaran dua kata benda (seperti 'Tuhan manusia'), sedangkan Na'at-Man'ut adalah gabungan kata benda dan sifatnya (seperti 'jalan yang lurus').",
    formula: "Idhafah = Mudhaf (Tanpa الـ & Tanwin) + Mudhaf Ilaih (Wajib Kasrah/Jar)",
    points: [
      {
        heading: "1. Struktur Idhafah (الْإِضَافَةُ) — Frasa Kepemilikan/Sandaran",
        detail: "Kata pertama disebut Mudhaf (tidak boleh pakai الـ dan tidak boleh bertanwin). Kata kedua disebut Mudhaf Ilaih (wajib Majrur / berharakat Kasrah). Contoh: رَبِّ النَّاسِ (Tuhan manusia), يَوْمِ الدِّينِ (Hari pembalasan)."
      },
      {
        heading: "2. Struktur Na'at & Man'ut (النَّعْتُ وَالْمَنْعُوتُ) — Sifat & Yang Disifati",
        detail: "Na'at (kata sifat) selalu mengikuti Man'ut (kata yang disifati) dalam 4 hal: I'rab (harakat), Gender, Jumlah, dan Ma'rifah/Nakirah-nya."
      },
      {
        heading: "3. Cara Mudah Membedakan Idhafah vs Na'at-Man'ut",
        detail: "Jika kata pertama tanpa الـ dan kata kedua ber-الـ serta kasrah (مَلِكِ النَّاسِ), itu Idhafah. Jika keduanya sama-sama ber-الـ dan harakat akhirnya sama (الصِّرَاطَ الْمُسْتَقِيمَ), itu Na'at-Man'ut."
      }
    ],
    tableHeaders: ["Jenis Frasa", "Aturan Bentuk", "Contoh di Al-Qur'an", "Arti"],
    tableRows: [
      ["Idhafah", "Kata 1 tanpa الـ/Tanwin + Kata 2 Kasrah", "بِرَبِّ الْفَلَقِ", "Dengan Tuhan waktu subuh"],
      ["Idhafah", "Kata 1 tanpa الـ/Tanwin + Kata 2 Kasrah", "مَالِكِ يَوْمِ الدِّينِ", "Pemilik hari pembalasan"],
      ["Na'at - Man'ut", "Keduanya sama harakat & sama الـ / Tanwin", "الصِّرَاطَ الْمُسْتَقِيمَ", "Jalan yang lurus"],
      ["Na'at - Man'ut", "Keduanya sama harakat & sama الـ / Tanwin", "مِنْ شَرِّ الْوَسْوَاسِ الْخَنَّاسِ", "Dari kejahatan bisikan yang bersembunyi"]
    ],
    quranExamples: [
      {
        surahRef: "QS. An-Nās : 4",
        arabic: "مِنْ شَرِّ الْوَسْوَاسِ الْخَنَّاسِ",
        analysis: "شَرِّ الْوَسْوَاسِ adalah Idhafah (شَرِّ Mudhaf, الْوَسْوَاسِ Mudhaf Ilaih kasrah). Lalu الْخَنَّاسِ adalah Na'at (sifat) bagi الْوَسْوَاسِ sehingga ikut ber-الـ dan kasrah."
      }
    ],
    quizzes: [
      {
        question: "Pada frasa 'يَوْمِ الدِّينِ' (Hari pembalasan), mengapa kata 'الدِّينِ' berharakat akhir Kasrah?",
        options: ["Karena merupakan Fi'il Amr", "Karena berkedudukan sebagai Mudhaf Ilaih", "Karena menjadi Fa'il", "Karena menjadi Na'at dari kata berharakat dhammah"],
        answerIndex: 1,
        explanation: "يَوْمِ adalah Mudhaf dan الدِّينِ adalah Mudhaf Ilaih, dan hukum Mudhaf Ilaih adalah selalu Majrur (Kasrah)."
      }
    ]
  },

  {
    id: "ns-menengah-08",
    order: 8,
    level: "menengah",
    branch: "sharaf",
    title: "Tashrif Lughawi (Konjugasi Dhamir) & Tashrif Istilahi",
    subtitle: "Menguasai perubahan kata kerja sesuai pelaku dan turunan maknanya",
    summary: "Tashrif dibagi menjadi dua: Tashrif Istilahi (perubahan bentuk kata menjadi jenis kata lain seperti Pelaku/Objek) dan Tashrif Lughawi (perubahan kata kerja menyesuaikan 14 kata ganti pelaku).",
    formula: "Tashrif Fi'il Madhi: فَعَلَ (Dia) • فَعَلُوا (Mereka) • فَعَلْتَ (Kamu) • فَعَلْتُ (Saya) • فَعَلْنَا (Kami)",
    points: [
      {
        heading: "1. Tashrif Lughawi pada Fi'il Madhi (Akhiran Penanda Pelaku)",
        detail: "Pelaku pada Fi'il Madhi ditandai di bagian AKHIR kata: فَعَلَ (dia lk), فَعَلَتْ (dia pr), فَعَلُوا (mereka lk), فَعَلْتَ (kamu lk), فَعَلْتِ (kamu pr), فَعَلْتُ (saya), فَعَلْنَا (kami)."
      },
      {
        heading: "2. Tashrif Lughawi pada Fi'il Mudhari' (Awalan & Akhiran)",
        detail: "Awalan يَـ untuk orang ketiga (يَعْبُدُ = dia menyembah), تَـ untuk kamu (تَعْبُدُونَ = kalian menyembah), أَـ untuk saya (أَعْبُدُ = aku menyembah), نَـ untuk kami (نَعْبُدُ = kami menyembah)."
      },
      {
        heading: "3. Tashrif Istilahi (Rangkaian Turunan Makna)",
        detail: "Dari satu akar ك - ت - ب lahir: كَتَبَ (menulis) → يَكْتُبُ (sedang menulis) → كِتَابَةً (tulisan) → كَاتِبٌ (penulis) → مَكْتُوبٌ (yang ditulis) → اُكْتُبْ (tulislah!) → مَكْتَبٌ (meja/tempat menulis)."
      }
    ],
    tableHeaders: ["Dhamir (Kata Ganti)", "Fi'il Madhi", "Fi'il Mudhari'", "Contoh di Al-Qur'an"],
    tableRows: [
      ["هُوَ (Dia lk)", "فَعَلَ", "يَفْعَلُ", "خَلَقَ (Dia menciptakan)"],
      ["هُمْ (Mereka lk)", "فَعَلُوا", "يَفْعَلُونَ", "آمَنُوا (Mereka beriman)"],
      ["أَنْتُمْ (Kalian lk)", "فَعَلْتُمْ", "تَفْعَلُونَ", "تَعْبُدُونَ (Kalian sembah)"],
      ["أَنَا (Saya)", "فَعَلْتُ", "أَفْعَلُ", "أَعْبُدُ (Aku sembah)"],
      ["نَحْنُ (Kami)", "فَعَلْنَا", "نَفْعَلُ", "نَعْبُدُ / نَسْتَعِينُ (Kami sembah / mohon tolong)"]
    ],
    quranExamples: [
      {
        surahRef: "QS. Al-Fātiḥah : 5",
        arabic: "إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ",
        analysis: "Awalan huruf Nun (نَـ) pada نَعْبُدُ dan نَسْتَعِينُ menunjukkan pelaku Dhamir نَحْنُ (Kami) dalam bentuk Fi'il Mudhari'."
      }
    ],
    quizzes: [
      {
        question: "Pada kata 'تَعْبُدُونَ' (kalian menyembah), siapakah pelaku (Dhamir) yang ditunjukkan oleh awalan تَـ dan akhiran ـُونَ?",
        options: ["هُوَ (Dia seorang laki-laki)", "أَنَا (Saya)", "أَنْتُمْ (Kalian laki-laki)", "نَحْنُ (Kami)"],
        answerIndex: 2,
        explanation: "Awalan تَـ dengan akhiran ـُونَ pada Fi'il Mudhari' adalah ciri khas Dhamir أَنْتُمْ (Kalian laki-laki)."
      }
    ]
  },

  // ==========================================================================
  // TINGKAT 3: MAHIR (AL-MUTAQADDIM)
  // ==========================================================================
  {
    id: "ns-mahir-09",
    order: 9,
    level: "mahir",
    branch: "nahwu",
    title: "Amil Nawasikh (Inna & Kaana beserta Saudaranya)",
    subtitle: "Kata-kata yang mengubah hukum asli Mubtada' dan Khabar",
    summary: "Amil Nawasikh adalah kata yang masuk ke dalam Jumlah Ismiyyah dan merombak hukum I'rab Mubtada' dan Khabar. Dua kelompok utamanya adalah Inna (إِنَّ) dan Kaana (كَانَ).",
    formula: "إِنَّ + Isim Inna (Nashab/ـَ) + Khabar Inna (Rafa'/ـُ)  |  كَانَ + Isim Kaana (Rafa'/ـُ) + Khabar Kaana (Nashab/ـَ)",
    points: [
      {
        heading: "1. Kelompok إِنَّ وَأَخَوَاتُهَا (Inna dan Saudaranya)",
        detail: "Anggotanya: إِنَّ (sesungguhnya), أَنَّ (bahwasanya), كَأَنَّ (seakan-akan), لَٰكِنَّ (akan tetapi), لَيْتَ (seandainya), لَعَلَّ (semoga/agar). Fungsinya: Menashabkan Mubtada' dan Merafa'kan Khabar."
      },
      {
        heading: "2. Kelompok كَانَ وَأَخَوَاتُهَا (Kaana dan Saudaranya)",
        detail: "Anggotanya: كَانَ (adalah/dahulu), أَصْبَحَ (menjadi di waktu pagi), أَمْسَى (di waktu sore), ظَلَّ (senantiasa), لَيْسَ (bukan/tidak). Fungsinya: Merafa'kan Mubtada' dan Menashabkan Khabar (kebalikan Inna)."
      },
      {
        heading: "3. Penerapan pada Sifat Allah di Akhir Ayat",
        detail: "Dalam Al-Qur'an sering kita jumpai: وَكَانَ اللَّهُ غَفُورًا رَحِيمًا. Lafaz اللَّهُ Rafa' karena Isim Kaana, sedangkan غَفُورًا Nashab karena Khabar Kaana."
      }
    ],
    tableHeaders: ["Amil", "Isim-nya (Subjek)", "Khabar-nya (Predikat)", "Contoh Ayat Al-Qur'an"],
    tableRows: [
      ["إِنَّ (Sesungguhnya)", "Manshub (Fathah)", "Marfu' (Dhammah)", "إِنَّ اللَّهَ عَلِيمٌ خَبِيرٌ"],
      ["لَعَلَّ (Agar/Semoga)", "Manshub (Dhammah/Dhamir)", "Marfu' (ـُونَ)", "لَعَلَّكُمْ تَتَّقُونَ"],
      ["كَانَ (Adalah/Maha)", "Marfu' (Dhammah)", "Manshub (Fathah)", "وَكَانَ اللَّهُ سَمِيعًا بَصِيرًا"],
      ["لَيْسَ (Bukan)", "Marfu' (Dhammah)", "Manshub (Fathah)", "لَيْسَ الْبِرَّ أَنْ تُوَلُّوا..."]
    ],
    quranExamples: [
      {
        surahRef: "QS. Al-Kautsar : 1 & 3",
        arabic: "إِنَّا أَعْطَيْنَاكَ الْكَوْثَرَ ... إِنَّ شَانِئَكَ هُوَ الْأَبْتَرُ",
        analysis: "Pada إِنَّ شَانِئَكَ، kata شَانِئَ berharakat Fathah (Manshub) karena menjadi Isim Inna."
      }
    ],
    quizzes: [
      {
        question: "Pada ayat 'وَكَانَ اللَّهُ غَفُورًا رَحِيمًا', mengapa kata 'غَفُورًا' berharakat Fathah Tanwin (Manshub)?",
        options: ["Karena menjadi Isim Inna", "Karena menjadi Khabar Kaana", "Karena menjadi Fa'il", "Karena menjadi Mudhaf Ilaih"],
        answerIndex: 1,
        explanation: "كَانَ merafa'kan isimnya (اللَّهُ) dan menashabkan khabarnya (غَفُورًا)."
      }
    ]
  },

  {
    id: "ns-mahir-10",
    order: 10,
    level: "mahir",
    branch: "nahwu",
    title: "I'rab Fi'il Mudhari' (Marfu', Manshub, dan Majzum)",
    subtitle: "Menganalisis perubahan akhir kata kerja masa kini/depan",
    summary: "Berbeda dengan Fi'il Madhi dan Amr yang Mabni (tetap), Fi'il Mudhari' adalah kata kerja yang Mu'rab: bisa Marfu', Manshub (jika ada huruf Nashab), atau Majzum (jika ada huruf Jazm).",
    formula: "Kosong Amil → Marfu' (يَفْعَلُ) | Ada أَنْ/لَنْ/كَيْ → Manshub (يَفْعَلَ) | Ada لَمْ/لَا النَّاهِيَة → Majzum (يَفْعَلْ)",
    points: [
      {
        heading: "1. Fi'il Mudhari' Marfu' (Kondisi Normal)",
        detail: "Jika tidak didahului huruf nashab maupun jazm, ia berharakat Dhammah (يَعْلَمُ) atau tetapnya huruf Nun pada Af'alul Khamsah (يَعْلَمُونَ)."
      },
      {
        heading: "2. Fi'il Mudhari' Manshub (Didahului Amil Nashab)",
        detail: "Amil Nashab: أَنْ (bahwa/untuk), لَنْ (tidak akan), كَيْ / لِكَيْ (supaya). Tanda nashabnya Fathah (لَنْ نَصْبِرَ) atau hilangnya huruf Nun (لَنْ تَنَالُوا الْبِرَّ)."
      },
      {
        heading: "3. Fi'il Mudhari' Majzum (Didahului Amil Jazm / Syarat)",
        detail: "Amil Jazm 1 fi'il: لَمْ (tidak), لَمَّا (belum), لَا النَّاهِيَة (larangan: jangan!). Amil Jazm 2 fi'il (Syarat & Jawab): إِنْ (jika), مَنْ (barangsiapa), مَا (apa saja). Tanda jazmnya Sukun atau hilangnya huruf Illat/Nun."
      }
    ],
    tableHeaders: ["Status Fi'il Mudhari'", "Pemicu (Amil)", "Tanda I'rab", "Contoh Al-Qur'an"],
    tableRows: [
      ["Marfu'", "Tidak ada amil", "Dhammah / Tetap Nun", "يَعْلَمُ مَا فِي السَّمَاوَاتِ"],
      ["Manshub", "أَنْ ، لَنْ ، كَيْ ، حَتَّى", "Fathah / Hapus Nun", "لَنْ تَنَالُوا الْبِرَّ حَتَّىٰ تُنْفِقُوا"],
      ["Majzum (1 Fi'il)", "لَمْ ، لَمَّا ، لَا النَّاهِيَة", "Sukun / Hapus Nun & Illat", "فَلَا تَقُلْ لَهُمَا أُفٍّ"],
      ["Majzum (Syarat)", "إِنْ ، مَنْ ، مَا", "Menjazmkan 2 Fi'il", "مَنْ يَعْمَلْ سُوءًا يُجْزَ بِهِ"]
    ],
    quranExamples: [
      {
        surahRef: "QS. Āli 'Imrān : 92",
        arabic: "لَنْ تَنَالُوا الْبِرَّ حَتَّىٰ تُنْفِقُوا مِمَّا تُحِبُّونَ",
        analysis: "تَنَالُوا dan تُنْفِقُوا asalnya تَنَالُونَ dan تُنْفِقُونَ. Huruf Nun-nya hilang karena dimasuki Amil Nashab لَنْ dan حَتَّىٰ, sedangkan تُحِبُّونَ tetap ada Nun karena Marfu'."
      }
    ],
    quizzes: [
      {
        question: "Mengapa huruf Nun pada kata 'تَنَالُوا' (asalnya تَنَالُونَ) dihilangkan dalam ayat 'لَنْ تَنَالُوا الْبِرَّ'?",
        options: ["Karena menjadi Fi'il Amr", "Karena berstatus Manshub setelah dimasuki huruf لَنْ", "Karena menjadi Mudhaf", "Karena menunjukkan tunggal"],
        answerIndex: 1,
        explanation: "تَنَالُونَ termasuk Af'alul Khamsah; tanda I'rab Nashab-nya (setelah لَنْ) adalah dengan membuang huruf Nun."
      }
    ]
  },

  {
    id: "ns-mahir-11",
    order: 11,
    level: "mahir",
    branch: "sharaf",
    title: "Kaidah I'lal & Fi'il Mu'tal (Huruf Illat: ا ، و ، ي)",
    subtitle: "Membongkar asal-usul kata kerja yang huruf aslinya hilang atau berubah",
    summary: "Fi'il Mu'tal adalah kata kerja yang salah satu akar hurufnya berupa huruf penyakit (Illat: Alif, Wawu, atau Ya). Melalui kaidah I'lal, kita dapat melacak bentuk asli kata seperti قَالَ dan قُلْ.",
    formula: "قَوَلَ (Qawala) → I'lal → قَالَ (Qaala) → Fi'il Amr → قُلْ (Qul)",
    points: [
      {
        heading: "1. Mengapa Terjadi I'lal (الْإِعْلَالُ)?",
        detail: "Lidah orang Arab menghindari pengucapan harakat berat pada huruf Wawu dan Ya. Maka huruf Illat sering diubah menjadi Alif, disukunkan, atau dibuang demi keringanan bunyi."
      },
      {
        heading: "2. Bedah Kata قَالَ dan قُلْ (QS. Al-Ikhlāṣ & Al-Falaq & An-Nās)",
        detail: "Akar katanya adalah ق - و - ل. Bentuk Madhi aslinya قَوَلَ (Wawu berharakat setelah fathah diubah menjadi Alif → قَالَ). Bentuk Amr aslinya اُقْوُلْ; karena bertemu dua sukun (Wawu sukun & Lam sukun), Wawu dibuang dan Hamzah Washal tidak dibutuhkan lagi sehingga menjadi قُلْ!"
      },
      {
        heading: "3. Jenis-Jenis Fi'il Mu'tal",
        detail: "Mitsal (Illat di awal: وَعَدَ), Ajwaf (Illat di tengah: قَالَ / عَاذَ), Naqish (Illat di akhir: دَعَا / هَدَى)."
      }
    ],
    tableHeaders: ["Kata di Mushaf", "Akar 3 Huruf", "Bentuk Asli Sebelum I'lal", "Proses Perubahan (I'lal)"],
    tableRows: [
      ["قَالَ (Telah berkata)", "ق - و - ل", "قَوَلَ", "Wawu berharakat setelah fathah diganti Alif"],
      ["قُلْ (Katakanlah)", "ق - و - ل", "اُقْوُلْ", "Wawu dibuang karena bertemu dua sukun"],
      ["أَعُوذُ (Aku berlindung)", "ع - و - ذ", "أَعْوُذُ", "Dhammah pada Wawu dipindah ke 'Ain (I'lal Naql)"],
      ["هَدَى (Memberi petunjuk)", "هـ - د - ي", "هَدَيَ", "Ya berharakat setelah fathah diganti Alif Maqshurah"]
    ],
    quranExamples: [
      {
        surahRef: "QS. An-Nās : 1",
        arabic: "قُلْ أَعُوذُ بِرَبِّ النَّاسِ",
        analysis: "Kedua kata kerja pertama dalam ayat ini (قُلْ dari ق-و-ل dan أَعُوذُ dari ع-و-ذ) adalah Fi'il Mu'tal Ajwaf yang mengalami proses I'lal."
      }
    ],
    quizzes: [
      {
        question: "Apa akar 3 huruf asli dari kata 'قُلْ' (Katakanlah) dan 'قَالَ' (Telah berkata)?",
        options: ["ق - ل - ل", "ق - و - ل", "ق - ي - ل", "أ - ق - ل"],
        answerIndex: 1,
        explanation: "Akar huruf aslinya adalah ق - و - ل. Huruf Wawu berubah menjadi Alif pada قَالَ dan dibuang pada قُلْ karena pertemuan dua sukun."
      }
    ]
  },

  {
    id: "ns-mahir-12",
    order: 12,
    level: "mahir",
    branch: "nahwu",
    title: "Praktik Bedah I'rab Lengkap Ayat Al-Qur'an (Studi Kasus)",
    subtitle: "Menerapkan seluruh kaidah Nahwu & Sharaf pada teks ayat utuh",
    summary: "Tingkat mahir ditandai dengan kemampuan menguraikan jabatan setiap kata (I'rab), tanda harakatnya, serta asal bentuk katanya (Sharaf) secara utuh dan sistematis.",
    formula: "Langkah I'rab: 1. Tentukan Jenis Kata → 2. Tentukan Kedudukan (Jabatan) → 3. Sebutkan Hukum & Tanda Harakatnya",
    points: [
      {
        heading: "Langkah 1: Identifikasi Jenis Kata (Isim / Fi'il / Huruf)",
        detail: "Pisahkan kata kerja, kata benda, dan kata tugas agar jelas apakah kalimat tersebut Jumlah Ismiyyah atau Jumlah Fi'liyyah."
      },
      {
        heading: "Langkah 2: Tentukan Jabatan Kata & Amil yang Memengaruhinya",
        detail: "Cek apakah ada Huruf Jar, Amil Nashab, Amil Jazm, atau hubungan Idhafah dan Na'at-Man'ut."
      },
      {
        heading: "Langkah 3: Nyatakan Status I'rab & Alasan Tanda Akhirnya",
        detail: "Misalnya: Marfu' dengan Dhammah karena Mufrad, atau Majzum dengan Sukun karena dimasuki لَمْ."
      }
    ],
    tableHeaders: ["Lafaz Ayat", "Jenis & Sharaf", "Kedudukan Nahwu & Tanda I'rab"],
    tableRows: [
      ["قُلْ", "Fi'il Amr (Akar: ق-و-ل)", "Fi'il Amr Mabni atas Sukun, Fa'il-nya Dhamir Mustatir (أَنْتَ)"],
      ["هُوَ", "Isim Dhamir Munfashil", "Mubtada' pertama, Mabni atas Fathah pada posisi Rafa'"],
      ["اللَّهُ", "Lafzhul Jalalah (Isim)", "Mubtada' kedua, Marfu' dengan Dhammah"],
      ["أَحَدٌ", "Isim Nakirah (Akar: أ-ح-د)", "Khabar dari Mubtada' kedua (اللَّهُ), Marfu' dengan Dhammah"],
      ["اللَّهُ الصَّمَدُ", "Jumlah Ismiyyah", "اللَّهُ Mubtada' (Marfu'), الصَّمَدُ Khabar (Marfu')"]
    ],
    quranExamples: [
      {
        surahRef: "QS. Al-Ikhlāṣ : 1–4 (Bedah I'rab Utuh)",
        arabic: "قُلْ هُوَ اللَّهُ أَحَدٌ ۝ اللَّهُ الصَّمَدُ ۝ لَمْ يَلِدْ وَلَمْ يُولَدْ ۝ وَلَمْ يَكُنْ لَهُ كُفُوًا أَحَدٌ",
        analysis: "Ayat 1: قُلْ (Fi'il Amr) + kalimat Jumlah Ismiyyah (هُوَ اللَّهُ أَحَدٌ). Ayat 3: لَمْ menjazmkan Fi'il Mudhari' aktif (يَلِدْ) dan pasif/majhul (يُولَدْ). Ayat 4: يَكُنْ adalah Fi'il Mudhari' Majzum dari كَانَ (asalnya يَكُونُ), أَحَدٌ adalah Isim Yakun (Marfu'), dan كُفُوًا adalah Khabar Yakun (Manshub) yang didahulukan."
      }
    ],
    quizzes: [
      {
        question: "Pada ayat 'وَلَمْ يَكُنْ لَهُ كُفُوًا أَحَدٌ' (QS. Al-Ikhlāṣ: 4), mengapa kata 'كُفُوًا' berharakat Fathah Tanwin (Manshub)?",
        options: ["Karena menjadi Fa'il", "Karena menjadi Khabar dari 'يَكُنْ' (كَانَ) yang didahulukan", "Karena menjadi Mudhaf Ilaih", "Karena menjadi Mubtada'"],
        answerIndex: 1,
        explanation: "يَكُنْ adalah bentuk Fi'il Mudhari' Majzum dari كَانَ. Kata أَحَدٌ adalah Isim Yakun (Marfu'), sedangkan كُفُوًا adalah Khabar Yakun sehingga wajib berstatus Manshub."
      }
    ]
  }
];
