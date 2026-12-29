import { PassageGroup } from '../types/exam';

export const PASSAGES_PART_2: PassageGroup[] = [
  {
    id: 'teks-4',
    label: 'Teks 4',
    title: 'Kebangkitan Acara Legendaris "Cerdas Tangkas Gelanggang"',
    topic: 'Media & Budaya Populer',
    sourceLabel: 'Diadaptasi dari rubrik sejarah pertelevisian dan hiburan klasik',
    questionRangeLabel: 'Soal 16 s.d. 20',
    introInstruction: 'Teks berikut digunakan untuk menjawab soal nomor 16 s.d. 20.',
    motivation: 'Jangan asal centang, masa depan bukan undian berhadiah!',
    paragraphs: [
      {
        id: 1,
        segments: [
          {
            text: 'Program kuis petualangan televisi asal Indonesia, ',
          },
          { text: 'Cerdas Tangkas Gelanggang', italic: true },
          {
            text: ', yang sempat mewarnai layar kaca nasional pada dekade 1990-an, resmi diproduksi ulang pada tahun 2025. Kali ini, penayangannya tidak lagi terbatas pada televisi terestrial, melainkan melalui layanan ',
          },
          { text: 'streaming', italic: true, lang: 'en-US' },
          {
            text: ' daring NusantaraPlay. Awalnya, acara ini mengudara perdana pada tahun 1992 hingga berakhir pada 1997. Popularitasnya menembus batas kawasan Asia Tenggara dan sempat diadaptasi oleh stasiun televisi di Malaysia, Thailand, hingga Korea Selatan. Meski sejak akhir dekade tersebut bermunculan puluhan program kompetisi sejenis dengan tata panggung megah, banyak penonton lintas generasi tetap menggemari format orisinal ',
          },
          { text: 'Cerdas Tangkas Gelanggang', italic: true },
          {
            text: ' yang penuh humor dan ketangkasan.',
          },
        ],
      },
      {
        id: 2,
        segments: [
          {
            text: 'Acara ikonik ini mempertemukan 80 peserta dari berbagai sekolah menengah untuk menaklukkan rangkaian teka-teki logika dan rintangan ketangkasan sebelum berhadapan dengan "Sang Maestro" di panggung utama. Seluruh babak dipandu oleh Pembawa Acara Darmawan Putra bersama sahabatnya, Profesor Larasati, yang bertindak sebagai komentator taktis. Keduanya kerap melontarkan dialog jenaka ketika mengamati strategi para peserta yang berjuang mencapai titik akhir. Di pinggir arena, seorang kapten penyemangat bernama Bayu Pratama bertugas menjaga semangat juang tim serta membacakan aturan tambahan sebelum babak dimulai.',
          },
        ],
      },
      {
        id: 3,
        segments: [
          {
            text: 'Terdapat lebih dari 15 pos tantangan yang wajib dilalui seluruh peserta dalam satu musim. Beberapa rintangan yang kerap dinilai paling menguras pikiran sekaligus tenaga oleh penonton antara lain ',
          },
          { text: 'Tangga Kata', italic: true },
          { text: ', ' },
          { text: 'Labirin Angka', italic: true },
          { text: ', ' },
          { text: 'Jembatan Imbang', italic: true },
          { text: ', ' },
          { text: 'Catur Kilat', italic: true },
          { text: ', dan ' },
          { text: 'Menara Sandi', italic: true },
          {
            text: '. Sebelum memasuki babak puncak, para finalis wajib melewati ',
          },
          { text: 'Pintu Eliminasi', italic: true },
          {
            text: ' sebagai tahap penyaringan terakhir. Pada tahap ini, setiap finalis harus memilih satu dari empat koridor bercahaya di balik panggung. Hanya satu koridor yang mengarah langsung ke arena Maestro; apabila salah memilih langkah, peserta akan langsung dihadang dua penjaga kuis bernama Rudi dan Siska yang melontarkan pertanyaan jebakan hingga peserta tereliminasi.',
          },
        ],
      },
      {
        id: 4,
        segments: [
          {
            text: 'Peserta yang berhasil melewati seluruh rintangan kemudian menantang Sang Maestro beserta panel pengujinya dalam babak final bertajuk ',
          },
          { text: 'Duel Strategi', italic: true },
          {
            text: '. Di sesi pamungkas ini, finalis harus menyusun kode kunci digital pada papan mekanis sebelum waktu habis sembari menjawab soal cepat dari panel penguji. Tantangan tersebut tergolong berat karena Sang Maestro terus memberi petunjuk pengecoh untuk menguji ketenangan peserta. Meski demikian, sejumlah peserta tercatat sukses memecahkan kode kunci dan menundukkan sang juara bertahan. Kemenangan itu selalu dirayakan dengan semburan konfeti emas serta hadiah beasiswa pendidikan senilai lima puluh juta rupiah. Ironisnya, tepat ketika rating acara mencapai puncaknya, tim produksi memutuskan untuk ',
          },
          {
            text: 'gantung mikrofon',
            bold: true,
          },
          {
            text: '. Episode terakhir musim klasik resmi disiarkan pada 24 November 1997.',
          },
        ],
      },
    ],
    questions: [
      {
        number: 16,
        passageId: 'teks-4',
        competency: 'Makna Ungkapan dalam Konteks',
        prompt: 'Ungkapan "gantung mikrofon" yang bercetak tebal pada paragraf 4 memiliki maksud....',
        options: [
          {
            key: 'A',
            text: 'tim produksi mengganti seluruh peralatan audio lama di studio utama.',
          },
          {
            key: 'B',
            text: 'acara Cerdas Tangkas Gelanggang resmi mengakhiri penayangannya setelah episode terakhir 1997.',
          },
          {
            key: 'C',
            text: 'acara tersebut berhenti karena pembawa acaranya kehilangan suara saat siaran langsung.',
          },
          {
            key: 'D',
            text: 'program hanya dihentikan sementara selama dua pekan untuk perbaikan arena lomba.',
          },
          {
            key: 'E',
            text: 'acara resmi dihentikan tepat setelah salah satu peserta gagal memecahkan kode kunci.',
          },
        ],
        correctOption: 'B',
        irt: { a: 1.15, b: -0.35, c: 0.2 },
        explanation: {
          stimulusAnalysis:
            'Kalimat setelah ungkapan "gantung mikrofon" berbunyi: "Episode terakhir musim klasik resmi disiarkan pada 24 November 1997."',
          reasoning:
            'Idiom "gantung mikrofon" bermakna kiasan "mengakhiri/berhenti dari aktivitas penyiaran". Cocokkan dengan konteks penutupan musim klasik 1997.',
          formal:
            'Secara kontekstual dan idiomatis, "gantung mikrofon" (sejajar dengan istilah gantung sepatu pada sepak bola) berarti berhenti berkarya atau mengakhiri masa tayang. Kalimat berikutnya langsung memperjelas makna tersebut dengan menyebutkan penyiaran episode terakhir musim klasik pada 24 November 1997.',
          fastStrategy:
            'Baca kalimat tepat sesudah kata bercetak tebal! Ada frasa "Episode terakhir... pada 24 November 1997" → langsung menuju opsi B.',
          whyCorrect:
            'Opsi B menjelaskan makna idiomatis "gantung mikrofon" secara tepat sesuai konteks kalimat penutup paragraf 4.',
          distractors: {
            A: 'Salah, memaknai ungkapan secara harfiah sebagai penggantian alat studio.',
            B: 'Benar — sesuai makna kiasan dan kalimat penjelas berikutnya.',
            C: 'Salah, tidak ada kejadian pembawa acara kehilangan suara.',
            D: 'Salah, bukan jeda sementara melainkan akhir musim klasik.',
            E: 'Salah, penghentian terjadi saat rating puncak, bukan karena peserta gagal.',
          },
          snbtTip:
            'Untuk soal idiom bercetak tebal, buang seluruh opsi yang mengartikan kata secara harfiah (teknis/benda asli).',
        },
      },
      {
        number: 17,
        passageId: 'teks-4',
        competency: 'Inferensi Alasan Fenomena',
        prompt:
          'Alasan paling mungkin yang melatarbelakangi diproduksi ulangnya Cerdas Tangkas Gelanggang pada tahun 2025 adalah....',
        options: [
          {
            key: 'A',
            text: 'seluruh acara kompetisi televisi lain sudah berhenti mengudara sejak 1997.',
          },
          {
            key: 'B',
            text: 'layanan streaming NusantaraPlay mewajibkan setiap stasiun televisi memproduksi ulang acara lama.',
          },
          {
            key: 'C',
            text: 'banyak penonton lintas generasi tetap menggemari format orisinal acara tersebut.',
          },
          {
            key: 'D',
            text: 'hadiah beasiswa lima puluh juta rupiah hanya dapat disalurkan melalui platform daring.',
          },
          {
            key: 'E',
            text: 'penonton di Korea Selatan menuntut penghentian seluruh format acara adaptasi.',
          },
        ],
        correctOption: 'C',
        irt: { a: 1.2, b: -0.2, c: 0.2 },
        explanation: {
          stimulusAnalysis:
            'Kalimat terakhir paragraf 1 menjelaskan: "Meski sejak akhir dekade tersebut bermunculan puluhan program kompetisi sejenis..., banyak penonton lintas generasi tetap menggemari format orisinal Cerdas Tangkas Gelanggang yang penuh humor dan ketangkasan."',
          reasoning:
            'Daya tarik bisnis dan kultural untuk memproduksi ulang sebuah acara klasik muncul karena loyalitas penonton lintas generasi terhadap format aslinya.',
          formal:
            'Berdasarkan paragraf 1, walaupun banyak program sejenis bermunculan, format orisinal Cerdas Tangkas Gelanggang tetap digemari lintas generasi. Fakta itulah yang menjadi dasar inferensi paling logis mengapa tim produksi berani menghidupkan kembali acara tersebut pada 2025.',
          fastStrategy:
            'Eliminasi pernyataan absolut/mengada-ada (seluruh acara berhenti, mewajibkan, tuntutan Korea). Tersisa alasan alami: tetap digemari (opsi C).',
          whyCorrect:
            'Opsi C didukung langsung oleh kalimat penutup paragraf 1 sebagai motivasi paling masuk akal.',
          distractors: {
            A: 'Salah — teks justru menyebut puluhan program kompetisi sejenis bermunculan.',
            B: 'Salah — tidak ada kewajiban dari NusantaraPlay.',
            C: 'Benar — minat kuat penonton lintas generasi adalah alasan paling relevan.',
            D: 'Salah — penyaluran beasiswa tidak bergantung pada platform daring.',
            E: 'Salah — tidak ada tuntutan penghentian dari Korea Selatan.',
          },
          snbtTip:
            'Pada soal "alasan paling mungkin", pilih inferensi yang paling langsung bersandar pada fakta positif di teks tanpa menambah aturan baru.',
        },
      },
      {
        number: 18,
        passageId: 'teks-4',
        competency: 'Identifikasi Pengecualian Tersurat',
        prompt:
          'Di antara lebih dari 15 pos tantangan, rintangan yang tidak disebutkan sebagai bagian dari daftar paling menguras pikiran sekaligus tenaga oleh penulis adalah....',
        options: [
          { key: 'A', text: 'Tangga Kata' },
          { key: 'B', text: 'Labirin Angka' },
          { key: 'C', text: 'Pintu Eliminasi' },
          { key: 'D', text: 'Catur Kilat' },
          { key: 'E', text: 'Menara Sandi' },
        ],
        correctOption: 'C',
        irt: { a: 1.25, b: 0.1, c: 0.2 },
        explanation: {
          stimulusAnalysis:
            'Kalimat kedua paragraf 3 secara eksplisit menyebut daftar rintangan paling menguras pikiran dan tenaga: Tangga Kata, Labirin Angka, Jembatan Imbang, Catur Kilat, dan Menara Sandi. Sementara Pintu Eliminasi disebut terpisah pada kalimat berikutnya sebagai tahap penyaringan terakhir.',
          reasoning:
            'Bandingkan lima nama tantangan dalam opsi secara teliti dengan kalimat kedua paragraf 3.',
          formal:
            'Penulis membedakan dua kelompok tantangan pada paragraf 3: (1) rintangan yang dinilai paling menguras pikiran sekaligus tenaga (Tangga Kata, Labirin Angka, Jembatan Imbang, Catur Kilat, Menara Sandi), dan (2) tahap penyaringan terakhir sebelum babak puncak (Pintu Eliminasi). Jadi, Pintu Eliminasi tidak termasuk dalam daftar yang pertama.',
          fastStrategy:
            'Cek satu kalimat saja: "Tangga Kata, Labirin Angka, Jembatan Imbang, Catur Kilat, dan Menara Sandi." Mana yang absen? Pintu Eliminasi!',
          whyCorrect:
            'Opsi C tepat karena Pintu Eliminasi dipisahkan perannya sebagai tahap penyaringan terakhir.',
          distractors: {
            A: 'Tercantum dalam daftar paling menguras pikiran dan tenaga.',
            B: 'Tercantum dalam daftar paling menguras pikiran dan tenaga.',
            C: 'Benar — disebut terpisah sebagai tahap penyaringan terakhir.',
            D: 'Tercantum dalam daftar paling menguras pikiran dan tenaga.',
            E: 'Tercantum dalam daftar paling menguras pikiran dan tenaga.',
          },
          snbtTip:
            'Bacalah pembatas kalimat dengan cermat — sebuah istilah bisa saja ada di paragraf yang sama namun masuk kategori kalimat berbeda!',
        },
      },
      {
        number: 19,
        passageId: 'teks-4',
        competency: 'Analisis Peran Tokoh',
        prompt: 'Peran yang dilakukan oleh Pembawa Acara Darmawan Putra sepanjang acara adalah sebagai berikut, kecuali....',
        options: [
          {
            key: 'A',
            text: 'memandu jalannya seluruh babak dalam acara.',
          },
          {
            key: 'B',
            text: 'berinteraksi melalui dialog jenaka bersama Profesor Larasati.',
          },
          {
            key: 'C',
            text: 'mengamati strategi para peserta yang berjuang menuju titik akhir.',
          },
          {
            key: 'D',
            text: 'membacakan aturan tambahan di pinggir arena sebelum babak dimulai.',
          },
          {
            key: 'E',
            text: 'tampil bersama komentator taktis selama penyelenggaraan kuis.',
          },
        ],
        correctOption: 'D',
        irt: { a: 1.2, b: -0.05, c: 0.2 },
        explanation: {
          stimulusAnalysis:
            'Paragraf 2 membagi peran tiga tokoh: Darmawan Putra (pembawa acara), Profesor Larasati (komentator taktis), dan Bayu Pratama (kapten penyemangat di pinggir arena yang membacakan aturan tambahan).',
          reasoning:
            'Cari satu tindakan yang sebenarnya dilakukan tokoh lain, bukan Darmawan Putra.',
          formal:
            'Pada paragraf 2 dijelaskan bahwa Darmawan Putra memandu seluruh babak bersama Profesor Larasati, melontarkan dialog jenaka, serta mengamati strategi peserta. Adapun tugas membacakan aturan tambahan di pinggir arena sebelum babak dimulai merupakan peran Bayu Pratama selaku kapten penyemangat.',
          fastStrategy:
            'Pindai nama tokoh di paragraf 2: kalimat terakhir menyebut "Bayu Pratama bertugas... membacakan aturan tambahan" → langsung pilih D!',
          whyCorrect:
            'Opsi D merupakan pengecualian yang benar karena merupakan tugas Bayu Pratama.',
          distractors: {
            A: 'Benar peran Darmawan Putra (kalimat 2, P2).',
            B: 'Benar peran Darmawan Putra bersama Profesor Larasati (kalimat 3, P2).',
            C: 'Benar peran Darmawan Putra (kalimat 3, P2).',
            D: 'Benar sebagai jawaban pengecualian — ini tugas Bayu Pratama.',
            E: 'Benar peran Darmawan Putra (kalimat 2, P2).',
          },
          snbtTip:
            'Jika satu paragraf memperkenalkan 3 tokoh sekaligus, catat singkat "siapa melakukan apa" di pikiran agar tidak tertukar saat membaca opsi.',
        },
      },
      {
        number: 20,
        passageId: 'teks-4',
        competency: 'Rekonstruksi Urutan Alur',
        prompt: 'Urutan penyelenggaraan tahapan Cerdas Tangkas Gelanggang yang tepat sesuai bacaan adalah....',
        options: [
          {
            key: 'A',
            text: '80 Peserta — Duel Strategi — Konfeti Emas — Pintu Eliminasi',
          },
          {
            key: 'B',
            text: '80 Peserta — Tangga Kata — Pintu Eliminasi — Duel Strategi',
          },
          {
            key: 'C',
            text: '80 Peserta — Rudi dan Siska — Labirin Angka — Beasiswa',
          },
          {
            key: 'D',
            text: '80 Peserta — Konfeti Emas — Catur Kilat — Gantung Mikrofon',
          },
          {
            key: 'E',
            text: '80 Peserta — Pintu Eliminasi — Menara Sandi — Duel Strategi',
          },
        ],
        correctOption: 'B',
        irt: { a: 1.35, b: 0.3, c: 0.2 },
        explanation: {
          stimulusAnalysis:
            'Alur runtut dalam paragraf 2–4 adalah: (1) 80 peserta masuk, (2) melewati pos rintangan seperti Tangga Kata/Labirin Angka/Menara Sandi, (3) penyaringan terakhir Pintu Eliminasi (bertemu Rudi dan Siska jika salah pilih koridor), (4) babak final Duel Strategi, (5) selebrasi konfeti emas & beasiswa.',
          reasoning:
            'Uji urutan kronologis setiap opsi berdasarkan struktur babak dari awal hingga akhir.',
          formal:
            'Hanya opsi B yang mempertahankan kronologi tahapan secara akurat: 80 peserta (P2) → melewati rintangan Tangga Kata (P3) → memasuki penyaringan terakhir Pintu Eliminasi (P3) → mencapai babak final Duel Strategi (P4). Opsi lain membalik tahap final sebelum penyaringan atau menempatkan selebrasi sebelum rintangan.',
          fastStrategy:
            'Patokan emas: Pintu Eliminasi PASTI sebelum Duel Strategi, dan rintangan biasa (Tangga Kata/Menara Sandi) PASTI sebelum Pintu Eliminasi!',
          whyCorrect:
            'Opsi B satu-satunya rangkaian tahapan yang patuh pada urutan paragraf 2–4.',
          distractors: {
            A: 'Terbalik: Duel Strategi dan Konfeti Emas tidak mungkin sebelum Pintu Eliminasi.',
            B: 'Benar — tepat mengikuti urutan awal hingga babak final.',
            C: 'Terbalik: penjaga Rudi dan Siska berada di Pintu Eliminasi (setelah Labirin Angka).',
            D: 'Terbalik: Konfeti Emas adalah perayaan kemenangan di akhir.',
            E: 'Terbalik: Menara Sandi termasuk rintangan sebelum Pintu Eliminasi.',
          },
          snbtTip:
            'Untuk soal urutan berformat "A — B — C — D", cukup cari 1 pasangan yang urutan waktunya tidak mungkin dibalik untuk mengeliminasi 3–4 opsi sekaligus.',
        },
      },
    ],
  },
  {
    id: 'teks-5',
    label: 'Teks 5',
    title: 'Kawasan Riset Semikonduktor dan Transformasi Industri Teknologi',
    topic: 'Ekonomi & Kebijakan Publik',
    sourceLabel: 'Diadaptasi dari artikel opini kebijakan industri dan riset nasional',
    questionRangeLabel: 'Soal 21 s.d. 25',
    introInstruction: 'Teks berikut digunakan untuk menjawab soal nomor 21 s.d. 25.',
    motivation: 'Literasi kuat, peluang menembus PTN impian makin hebat!',
    paragraphs: [
      {
        id: 1,
        segments: [
          {
            text: 'Pemerintah Indonesia melalui Peraturan Presiden tentang Fasilitasi Kawasan Riset Teknologi Strategis telah menyusun kerangka hukum yang cukup rinci bagi pendirian pusat riset semikonduktor lintas negara di dalam negeri. Regulasi tersebut mengalami beberapa penyempurnaan sejak konsep awalnya dirumuskan lima tahun lalu. Dalam aturan itu tercantum berbagai syarat, seperti standar kapasitas laboratorium, kemitraan wajib dengan universitas lokal, serta komitmen alih teknologi secara bertahap. Walaupun keberhasilan jangka panjangnya masih membutuhkan waktu pembuktian, langkah ini membuka peluang berharga bagi insinyur muda Indonesia untuk terlibat dalam rantai pasok cip global tanpa harus selalu bekerja di luar negeri.',
          },
        ],
      },
      {
        id: 2,
        segments: [
          {
            text: 'Penguatan ekosistem semikonduktor kini menjadi agenda prioritas dalam persaingan ekonomi digital dunia. Kehadiran laboratorium riset internasional di tanah air tentu akan memperkaya pengalaman praktis talenta teknik nasional. Namun, jika disandingkan dengan negara tetangga seperti Malaysia dan Vietnam, kesiapan Indonesia masih tampak tertinggal kendati pemerintah telah menjalankan sejumlah inisiatif dalam beberapa tahun terakhir—seperti program magang insinyur ke luar negeri, beasiswa magister bidang mikroelektronika, dan insentif pajak bagi perusahaan perancang cip. Skala dan jumlah tenaga ahli yang dihasilkan masih relatif terbatas dibandingkan kebutuhan industri kawasan.',
          },
        ],
      },
      {
        id: 3,
        segments: [
          {
            text: 'Kehadiran pusat riset semikonduktor asing di Indonesia diharapkan dapat membentuk ekosistem inovasi yang lebih kompetitif antarlaboratorium maupun perguruan tinggi nasional. Kondisi inilah yang akan ',
          },
          {
            text: 'memantik',
            bold: true,
          },
          {
            text: ' kampus dan industri dalam negeri untuk terus meningkatkan mutu riset serta kurikulum terapan mereka. Berdasarkan laporan indeks kesiapan semikonduktor kawasan tahun lalu, Indonesia masih berada di luar jajaran lima besar negara pemasok utama di Asia Tenggara. Meskipun peringkat indeks bukanlah satu-satunya tolok ukur kemajuan teknologi, capaian tersebut dapat dijadikan cermin untuk mempercepat daya saing nasional di panggung global.',
          },
        ],
      },
      {
        id: 4,
        segments: [
          {
            text: 'Hal yang tidak kalah menentukan adalah bagaimana perguruan tinggi dan pelaku industri nasional mampu memanfaatkan kehadiran pusat riset global tersebut sebagai pijakan untuk naik kelas. Melalui proyek penelitian bersama, pertukaran peneliti, serta penguatan laboratorium pengujian bersama, Indonesia berpeluang mendorong lahirnya inovasi lokal yang sesuai kebutuhan pasar domestik dan regional. Tanpa adanya sinergi dan persaingan sehat antarsemua pemangku kepentingan, impian membangun ekosistem teknologi kelas dunia hanya akan menjadi wacana.',
          },
        ],
      },
      {
        id: 5,
        segments: [
          {
            text: 'Dengan strategi pelaksanaan yang konsisten dan terukur, Indonesia seharusnya tidak hanya sekadar menjadi pasar pengguna perangkat elektronik impor, tetapi juga mampu mempercepat transformasi industri berteknologi tinggi di dalam negeri. Langkah ini pada akhirnya akan membuat ekosistem riset nasional lebih tangguh, mandiri, dan menarik bagi investasi maupun talenta terbaik dari dalam maupun luar negeri.',
          },
        ],
      },
    ],
    questions: [
      {
        number: 21,
        passageId: 'teks-5',
        competency: 'Simpulan Pandangan Penulis',
        prompt: 'Dapat disimpulkan bahwa pandangan penulis dalam bacaan di atas adalah....',
        options: [
          {
            key: 'A',
            text: 'kehadiran pusat riset semikonduktor asing semata-mata menjadi ancaman yang mematikan industri lokal.',
          },
          {
            key: 'B',
            text: 'pendirian pusat riset semikonduktor merupakan momentum strategis bagi Indonesia untuk meningkatkan daya saing dan mutu riset nasional.',
          },
          {
            key: 'C',
            text: 'Indonesia sebaiknya membatalkan seluruh kerja sama luar negeri hingga melampaui posisi Malaysia dan Vietnam.',
          },
          {
            key: 'D',
            text: 'insentif pajak perusahaan merupakan satu-satunya syarat yang menjamin Indonesia masuk lima besar Asia Tenggara.',
          },
          {
            key: 'E',
            text: 'peringkat indeks semikonduktor tidak memiliki manfaat apa pun bagi perencanaan kebijakan teknologi.',
          },
        ],
        correctOption: 'B',
        irt: { a: 1.25, b: 0.05, c: 0.2 },
        explanation: {
          stimulusAnalysis:
            'Dari paragraf 1 ("peluang berharga"), paragraf 3 ("meningkatkan mutu riset serta kurikulum terapan"), hingga paragraf 5 ("mempercepat transformasi industri berteknologi tinggi"), nada penulis konsisten optimistis-konstruktif.',
          reasoning:
            'Sintesis sikap penulis harus mencakup keseluruhan arah paragraf 1–5 secara proporsional, bukan membesarkan satu kekhawatiran atau pernyataan ekstrem.',
          formal:
            'Sepanjang bacaan, penulis memandang pendirian pusat riset semikonduktor lintas negara secara positif dan strategis. Ia menilai regulasi ini sebagai peluang berharga yang mampu membentuk kompetisi sehat, memperkuat mutu riset lokal, serta mempercepat transformasi industri teknologi tinggi Indonesia asalkan disertai sinergi semua pihak.',
          fastStrategy:
            'Perhatikan kata kunci nada penulis: "peluang berharga", "memantik... mutu riset", "mempercepat transformasi". Pilihan yang bernada konstruktif dan menyeluruh hanya B!',
          whyCorrect:
            'Opsi B paling akurat menyimpulkan pandangan utama penulis dari paragraf awal hingga akhir.',
          distractors: {
            A: 'Salah — penulis tidak menilai sebagai ancaman mematikan, justru peluang.',
            B: 'Benar — merangkum gagasan utama seluruh paragraf dengan tepat.',
            C: 'Salah — penulis justru mendorong kolaborasi dan proyek penelitian bersama.',
            D: 'Salah — bertentangan dengan pernyataan bahwa sinergi dan banyak langkah diperlukan.',
            E: 'Salah — indeks tersebut dinilai berguna sebagai "cermin untuk mempercepat daya saing".',
          },
          snbtTip:
            'Pada soal simpulan pandangan penulis di teks opini, baca paragraf pertama dan terakhir bersamaan untuk menangkap sikap utuhnya.',
        },
      },
      {
        number: 22,
        passageId: 'teks-5',
        competency: 'Identifikasi Argumen Manfaat',
        prompt: 'Menurut penulis, kehadiran pusat riset semikonduktor asing di Indonesia akan memberikan keuntungan karena....',
        options: [
          {
            key: 'A',
            text: 'secara otomatis menghapus kebutuhan beasiswa magister bidang mikroelektronika.',
          },
          {
            key: 'B',
            text: 'dapat menciptakan ekosistem inovasi kompetitif yang mendorong peningkatan mutu riset dan kurikulum lokal.',
          },
          {
            key: 'C',
            text: 'langsung menggeser dominasi Malaysia dan Vietnam dalam waktu kurang dari satu tahun.',
          },
          {
            key: 'D',
            text: 'memungkinkan Indonesia berhenti bekerja sama dengan seluruh universitas dalam negeri.',
          },
          {
            key: 'E',
            text: 'membuat peringkat indeks kawasan langsung menjadi satu-satunya penentu mutu industri.',
          },
        ],
        correctOption: 'B',
        irt: { a: 1.1, b: -0.3, c: 0.2 },
        explanation: {
          stimulusAnalysis:
            'Kalimat pertama dan kedua paragraf 3 menjelaskan langsung keuntungan ekosistem yang kompetitif.',
          reasoning:
            'Pilih alasan keuntungan yang benar-benar didukung oleh hubungan sebab-akibat pada paragraf 3.',
          formal:
            'Paragraf 3 menyatakan bahwa kehadiran pusat riset semikonduktor asing diharapkan membentuk ekosistem inovasi yang lebih kompetitif antarlaboratorium maupun perguruan tinggi nasional sehingga memantik kampus serta industri dalam negeri untuk terus meningkatkan mutu riset dan kurikulum terapan mereka.',
          fastStrategy:
            'Cari kata berlebihan pada distraktor: "otomatis menghapus", "kurang dari satu tahun", "berhenti bekerja sama", "satu-satunya penentu". Opsi B paling tepat dan presisi!',
          whyCorrect:
            'Opsi B merupakan parafrasa langsung dari kalimat 1–2 paragraf 3.',
          distractors: {
            A: 'Salah — beasiswa tetap disebut sebagai bagian inisiatif penguatan talenta.',
            B: 'Benar — tepat mencerminkan argumen keuntungan pada paragraf 3.',
            C: 'Salah — tidak ada klaim tenggat kurang dari satu tahun.',
            D: 'Salah — regulasi justru mewajibkan kemitraan dengan universitas lokal (P1).',
            E: 'Salah — teks menegaskan indeks bukanlah satu-satunya tolok ukur.',
          },
          snbtTip:
            'Dalam teks opini SNBT, opsi benar umumnya bernada proporsional dan kausal, sedangkan distraktor sering menyisipkan janji instan.',
        },
      },
      {
        number: 23,
        passageId: 'teks-5',
        competency: 'Evaluasi Kondisi Bersyarat',
        prompt: 'Menurut bacaan, upaya membangun ekosistem teknologi kelas dunia tidak akan terwujud atau hanya menjadi wacana apabila....',
        options: [
          {
            key: 'A',
            text: 'pemerintah terus melakukan penyempurnaan terhadap aturan kawasan riset strategis.',
          },
          {
            key: 'B',
            text: 'tidak ada sinergi dan persaingan sehat di antara seluruh pemangku kepentingan.',
          },
          {
            key: 'C',
            text: 'perguruan tinggi lokal menjalin kemitraan wajib dengan laboratorium lintas negara.',
          },
          {
            key: 'D',
            text: 'program pertukaran peneliti dilakukan secara berkelanjutan bersama industri.',
          },
          {
            key: 'E',
            text: 'jumlah insinyur mikroelektronika di dalam negeri meningkat secara bertahap.',
          },
        ],
        correctOption: 'B',
        irt: { a: 1.15, b: -0.25, c: 0.2 },
        explanation: {
          stimulusAnalysis:
            'Kalimat terakhir paragraf 4 secara eksplisit memuat syarat negatif: "Tanpa adanya sinergi dan persaingan sehat antarsemua pemangku kepentingan, impian membangun ekosistem teknologi kelas dunia hanya akan menjadi wacana."',
          reasoning:
            'Ubah klausa "Tanpa X, Y hanya menjadi wacana" menjadi "Y tidak akan terwujud apabila tidak ada X".',
          formal:
            'Kalimat penutup paragraf 4 secara langsung merumuskan syarat kegagalan tersebut. Tanpa adanya sinergi dan persaingan sehat antarsemua pemangku kepentingan, ekosistem teknologi kelas dunia tidak akan terwujud. Keempat opsi lainnya justru merupakan faktor pendukung keberhasilan.',
          fastStrategy:
            'Lompat ke kata "Tanpa..." di paragraf 4! Kalimatnya langsung menunjuk "sinergi dan persaingan sehat".',
          whyCorrect:
            'Opsi B sesuai secara harfiah dan logis dengan kalimat terakhir paragraf 4.',
          distractors: {
            A: 'Justru membantu memperkuat kepastian hukum (P1).',
            B: 'Benar — tepat mencerminkan syarat negatif pada paragraf 4.',
            C: 'Merupakan ketentuan positif untuk alih teknologi (P1).',
            D: 'Merupakan strategi konkret pemanfaatan peluang (P4).',
            E: 'Justru mengatasi keterbatasan jumlah tenaga ahli (P2).',
          },
          snbtTip:
            'Catat penanda syarat negatif dalam bacaan: "tanpa...", "kecuali jika...", "apabila tidak...". Penulis sering menjadikannya soal langsung.',
        },
      },
      {
        number: 24,
        passageId: 'teks-5',
        competency: 'Identifikasi Contoh Konkret',
        prompt:
          'Di bawah ini merupakan contoh konkret yang dapat dilakukan perguruan tinggi dan industri nasional untuk memanfaatkan kehadiran pusat riset global, kecuali....',
        options: [
          { key: 'A', text: 'melaksanakan proyek penelitian bersama' },
          { key: 'B', text: 'menjalankan program pertukaran peneliti' },
          { key: 'C', text: 'memperkuat laboratorium pengujian bersama' },
          { key: 'D', text: 'menghentikan seluruh impor perangkat elektronik secara mendadak' },
          { key: 'E', text: 'mendorong lahirnya inovasi lokal sesuai kebutuhan pasar' },
        ],
        correctOption: 'D',
        irt: { a: 1.0, b: -0.65, c: 0.2 },
        explanation: {
          stimulusAnalysis:
            'Paragraf 4 merinci contoh konkret langkah pemanfaatan: proyek penelitian bersama, pertukaran peneliti, penguatan laboratorium pengujian bersama, serta mendorong inovasi lokal sesuai kebutuhan pasar domestik dan regional.',
          reasoning:
            'Cocokkan kelima opsi dengan kalimat kedua paragraf 4 untuk menemukan satu tindakan yang tidak dianjurkan teks.',
          formal:
            'Opsi A, B, C, dan E secara langsung termuat pada kalimat kedua paragraf 4. Adapun menghentikan seluruh impor perangkat elektronik secara mendadak (opsi D) tidak pernah disarankan dalam bacaan; paragraf 5 hanya menyatakan bahwa Indonesia tidak seharusnya sekadar menjadi pasar pengguna perangkat impor.',
          fastStrategy:
            'Kata kunci "menghentikan seluruh... secara mendadak" langsung mencurigakan karena ekstrem dan tidak ada di paragraf 4.',
          whyCorrect:
            'Opsi D tidak tercantum dalam contoh konkret di paragraf 4 dan terlalu ekstrem dibanding maksud penulis.',
          distractors: {
            A: 'Tercantum jelas pada paragraf 4.',
            B: 'Tercantum jelas pada paragraf 4.',
            C: 'Tercantum jelas pada paragraf 4.',
            D: 'Benar sebagai pengecualian — tidak pernah disarankan penulis.',
            E: 'Tercantum jelas pada paragraf 4.',
          },
          snbtTip:
            'Bedakan antara "tidak sekadar menjadi pasar impor" dengan "menghentikan seluruh impor secara mendadak" — dua hal itu berbeda makna!',
        },
      },
      {
        number: 25,
        passageId: 'teks-5',
        competency: 'Makna Kata dalam Konteks',
        prompt: 'Kata "memantik" yang bercetak tebal dalam paragraf (3) bacaan di atas paling tepat diartikan....',
        options: [
          { key: 'A', text: 'memicu' },
          { key: 'B', text: 'menghambat' },
          { key: 'C', text: 'menunda' },
          { key: 'D', text: 'menggantikan' },
          { key: 'E', text: 'membatasi' },
        ],
        correctOption: 'A',
        irt: { a: 1.05, b: -0.5, c: 0.2 },
        explanation: {
          stimulusAnalysis:
            'Konteks kalimat: "Kondisi inilah yang akan memantik kampus dan industri dalam negeri untuk terus meningkatkan mutu riset serta kurikulum terapan mereka."',
          reasoning:
            'Lakukan uji substitusi (penggantian kata) pada kalimat tersebut untuk menilai kesesuaian makna dan nuansa.',
          formal:
            'Secara leksikal (KBBI) dan kontekstual, kata "memantik" berasal dari metafora menyalakan api/percikan, yang dalam ragam formal bermakna "memicu" atau "menggerakkan agar timbul sesuatu". Ketika disubstitusikan ke kalimat paragraf 3 ("...yang akan memicu kampus dan industri untuk terus meningkatkan mutu riset..."), makna dan koherensinya tetap utuh.',
          fastStrategy:
            'Uji substitusi cepat: "Kondisi ini memantik/memicu kampus meningkatkan mutu" → padu! Keempat opsi lain (menghambat, menunda, menggantikan, membatasi) justru merusak logika kalimat.',
          whyCorrect:
            'Opsi A ("memicu") merupakan sinonim kontekstual paling tepat untuk "memantik".',
          distractors: {
            A: 'Benar — tepat makna kiasan dan konteks kalimat.',
            B: 'Antonim / berlawanan arah dengan "meningkatkan mutu".',
            C: 'Tidak sesuai konteks percepatan peningkatan riset.',
            D: 'Salah makna — kampus tidak digantikan, melainkan didorong meningkat.',
            E: 'Berlawanan dengan semangat ekspansi inovasi pada teks.',
          },
          snbtTip:
            'Selalu lakukan substitusi langsung kata opsi ke dalam kalimat aslinya untuk menguji ketepatan kolokasi dan arah makna.',
        },
      },
    ],
  },
  {
    id: 'teks-6',
    label: 'Teks 6',
    title: 'Kota Kuno Petra dan Kecanggihan Rekayasa Hidrolik Nabatea',
    topic: 'Sejarah & Arkeologi',
    sourceLabel: 'Diadaptasi dari artikel arkeologi peradaban kuno Timur Tengah',
    questionRangeLabel: 'Soal 26 s.d. 30',
    introInstruction: 'Teks berikut digunakan untuk menjawab soal nomor 26 s.d. 30.',
    bannerImage: '/src/assets/images/passage_nabataean_architecture_1798540511197.jpg',
    bannerAlt: 'Fasad kuil kuno batu pasir merah muda yang dipahat di tebing ngarai gurun',
    motivation: 'Satu soal ditaklukkan, satu langkah lebih dekat menuju kampus impian!',
    paragraphs: [
      {
        id: 1,
        segments: [
          {
            text: 'Kota kuno Petra di Yordania selatan, yang dipahat langsung pada tebing batu pasir berwarna merah muda, telah membuktikan ketangguhannya selama lebih dari dua milenium. Kompleks monumental ini merupakan ibu kota Kerajaan Nabatea yang mulai mencapai puncak kejayaannya sekitar abad ke-1 Sebelum Masehi. Terletak strategis di persimpangan jalur perdagangan kemenyan, rempah-rempah, dan sutra antara Arabia, Mesir, serta Laut Mediterania, Petra dibangun lengkap dengan kuil pemujaan, makam kerajaan, amfiteater, serta jalur jalan berbatu. Setiap struktur besar di kota ini sejatinya merupakan bagian dari lanskap terpadu yang dirancang untuk menampung kehidupan sekaligus menghormati para pemimpin mereka.',
          },
        ],
      },
      {
        id: 2,
        segments: [
          {
            text: 'Salah satu mahakarya paling terkenal di Petra adalah Al-Khazneh atau "Perbendaharaan", yang diperkirakan dipahat pada masa pemerintahan Raja Aretas IV sekitar awal abad ke-1 Masehi. Fasad megahnya menjulang setinggi sekitar 40 meter di ujung ngarai sempit Siq dengan pilar-pilar bergaya campuran Helenistik dan Nabatea. Monumen besar kedua adalah Ad-Deir atau "Biara", yang dibangun di dataran tinggi perbukitan pada abad ke-1 Masehi dengan tinggi mencapai sekitar 48 meter sehingga menjadi salah satu fasad batu pahat terbesar di kawasan tersebut. Selain kedua bangunan utama itu, terdapat pula Makam Guci (Urn Tomb) yang menjulang sekitar 26 meter dan diyakini berkaitan dengan pemakaman Raja Malichus II sekitar tahun 70 Masehi.',
          },
        ],
      },
      {
        id: 3,
        segments: [
          {
            text: 'Meski keindahan fasad batunya memikat dunia, rahasia paling menakjubkan dari Petra justru terletak pada sistem pengelolaan airnya di tengah lingkungan gurun kering. Bangsa Nabatea merancang bendungan pengalih banjir, saluran batu berlapis plester tahan bocor, serta ratusan waduk bawah tanah untuk menampung air hujan musiman. ',
          },
          {
            text: 'Temuan arkeologi di sepanjang lereng ngarai ini membuktikan adanya masyarakat yang sangat terorganisir, menguasai ilmu hidrolika tingkat lanjut, dan didukung oleh tata kelola kerajaan yang kuat.',
            bold: true,
          },
          {
            text: ' Bukti-bukti di lapangan serta catatan kuno menunjukkan bahwa jaringan pipa terakota mengalirkan air bersih secara konstan menuju kolam umum, taman kota, hingga kompleks permandian di pusat kota. Berkat manajemen sumber daya tersebut, sekitar 20.000 hingga 30.000 penduduk dapat hidup makmur di tengah padang pasir, bahkan saat wilayah sekitarnya dilanda kemarau panjang.',
          },
        ],
      },
    ],
    questions: [
      {
        number: 26,
        passageId: 'teks-6',
        competency: 'Evaluasi Kepaduan Paragraf',
        prompt: 'Kalimat bercetak tebal pada paragraf ketiga akan lebih tepat apabila diletakkan pada....',
        options: [
          { key: 'A', text: 'awal paragraf satu' },
          { key: 'B', text: 'awal paragraf dua' },
          { key: 'C', text: 'posisi sudah tepat' },
          { key: 'D', text: 'awal paragraf tiga' },
          { key: 'E', text: 'akhir paragraf satu' },
        ],
        correctOption: 'C',
        irt: { a: 1.45, b: 0.5, c: 0.2 },
        explanation: {
          stimulusAnalysis:
            'Kalimat bercetak tebal berbunyi: "Temuan arkeologi di sepanjang lereng ngarai ini membuktikan adanya masyarakat yang sangat terorganisir, menguasai ilmu hidrolika tingkat lanjut, dan didukung oleh tata kelola kerajaan yang kuat." Ia diapit oleh penjelasan rekayasa bendungan/waduk (sebelumnya) dan bukti jaringan pipa terakota/catatan kuno yang mengalirkan air ke kota (sesudahnya).',
          reasoning:
            'Uji kohesi mundur ("hidrolika tingkat lanjut" merujuk bendungan/saluran/waduk di kalimat 2) dan kohesi maju ("Bukti-bukti di lapangan..." di kalimat 4 memperinci "Temuan arkeologi" di kalimat bercetak tebal).',
          formal:
            'Penempatan kalimat bercetak tebal saat ini sangat padu sebagai kalimat transisi di tengah paragraf 3. Secara anaforis, frasa "ilmu hidrolika tingkat lanjut" langsung menyimpulkan gambaran bendungan, saluran berlapis plester, dan waduk bawah tanah pada kalimat sebelumnya. Secara kataforis, kalimat berikutnya ("Bukti-bukti di lapangan serta catatan kuno...") secara tepat memperinci frasa "Temuan arkeologi". Memindahkannya ke paragraf 1 atau 2 justru merusak kepaduan karena sistem hidrolika belum dibahas di sana.',
          fastStrategy:
            'Cek kata kunci "ilmu hidrolika tingkat lanjut"! Apakah kata hidrolika/air dibahas di P1 atau P2? Tidak! Jadi P1 dan P2 gugur. Di P3, kalimat tepat sebelumnya membahas bendungan/waduk dan kalimat sesudahnya membahas bukti lapangan → posisi sudah tepat!',
          whyCorrect:
            'Opsi C benar karena kalimat tersebut berfungsi optimal sebagai jembatan penalaran antara rincian infrastruktur air dan bukti lapangan.',
          distractors: {
            A: 'Salah — paragraf 1 baru mengenalkan lokasi geografis dan perdagangan Petra.',
            B: 'Salah — paragraf 2 membahas arsitektur fasad monumen, bukan sistem hidrolika.',
            C: 'Benar — kohesi mundur dan maju di paragraf 3 sudah sangat padu.',
            D: 'Salah — kalimat awal paragraf 3 bertugas sebagai kalimat topik transisi dari fasad ke sistem air.',
            E: 'Salah — di akhir paragraf 1 belum ada satu pun pembahasan soal air/hidrolika.',
          },
          snbtTip:
            'Untuk soal penempatan kalimat bercetak tebal, periksa kata sambung/referensinya ("ini", "tersebut", istilah kunci) ke kalimat sebelum DAN sesudahnya.',
        },
      },
      {
        number: 27,
        passageId: 'teks-6',
        competency: 'Verifikasi Informasi Kecuali',
        prompt: 'Informasi di bawah ini tepat menurut bacaan, kecuali....',
        options: [
          {
            key: 'A',
            text: 'Ad-Deir memiliki tinggi sekitar 48 meter sehingga lebih tinggi daripada Al-Khazneh.',
          },
          {
            key: 'B',
            text: 'Jaringan pipa terakota mengalirkan air bersih menuju kolam umum dan taman kota Petra.',
          },
          {
            key: 'C',
            text: 'Makam Guci (Urn Tomb) dibangun pada abad ke-1 Sebelum Masehi mendahului berdirinya Al-Khazneh.',
          },
          {
            key: 'D',
            text: 'Petra berada di persimpangan jalur perdagangan kemenyan, rempah-rempah, dan sutra.',
          },
          {
            key: 'E',
            text: 'Sistem air Nabatea memungkinkan puluhan ribu penduduk bertahan hidup saat kemarau panjang.',
          },
        ],
        correctOption: 'C',
        irt: { a: 1.3, b: 0.2, c: 0.2 },
        explanation: {
          stimulusAnalysis:
            'Paragraf 2 menyebutkan Al-Khazneh diperkirakan dipahat sekitar awal abad ke-1 Masehi, sedangkan Makam Guci (Urn Tomb) berkaitan dengan Raja Malichus II sekitar tahun 70 Masehi (lebih kemudian).',
          reasoning:
            'Verifikasi setiap angka ketinggian, bahan pipa, lokasi dagang, dan urutan tahun pada opsi.',
          formal:
            'Opsi A tepat (Ad-Deir 48 m > Al-Khazneh 40 m). Opsi B tepat (kalimat 4, P3). Opsi D tepat (kalimat 3, P1). Opsi E tepat (20.000–30.000 penduduk saat kemarau panjang, P3). Sebaliknya, opsi C keliru karena Makam Guci berasal dari sekitar 70 Masehi—bukan abad ke-1 Sebelum Masehi dan tidak mendahului Al-Khazneh (awal abad ke-1 Masehi).',
          fastStrategy:
            'Cek tahun Masehi vs Sebelum Masehi (SM)! Makam Guci = 70 Masehi, bukan abad ke-1 SM → langsung temukan C sebagai pernyataan salah.',
          whyCorrect:
            'Opsi C tepat sebagai jawaban pengecualian karena memalsukan periode waktu dan urutan pembangunan monumen.',
          distractors: {
            A: 'Sesuai fakta paragraf 2 (48 meter vs 40 meter).',
            B: 'Sesuai fakta paragraf 3.',
            C: 'Benar sebagai jawaban pengecualian — Makam Guci sekitar 70 Masehi, sesudah Al-Khazneh.',
            D: 'Sesuai fakta paragraf 1.',
            E: 'Sesuai fakta kalimat terakhir paragraf 3 (20.000–30.000 penduduk).',
          },
          snbtTip:
            'Perhatikan perbedaan label "SM (Sebelum Masehi)" dan "M (Masehi)" — ini jebakan klasik pada bacaan sejarah!',
        },
      },
      {
        number: 28,
        passageId: 'teks-6',
        competency: 'Inferensi Sebab & Motivasi',
        prompt: 'Berdasarkan bacaan, mengapa kota Petra mampu tumbuh besar di persimpangan kawasan gurun kering?',
        options: [
          {
            key: 'A',
            text: 'Karena berada tepat di tepi muara sungai besar yang selalu meluap sepanjang tahun.',
          },
          {
            key: 'B',
            text: 'Karena lokasinya strategis di jalur perdagangan sekaligus ditunjang sistem pengelolaan air yang canggih.',
          },
          {
            key: 'C',
            text: 'Karena seluruh bangunan di Petra didirikan dari kayu impor sehingga menghemat batu.',
          },
          {
            key: 'D',
            text: 'Karena raja-raja Nabatea melarang pedagang asing melintasi wilayah ngarai Siq.',
          },
          {
            key: 'E',
            text: 'Karena curah hujan di padang pasir tersebut sangat tinggi setiap bulan sepanjang tahun.',
          },
        ],
        correctOption: 'B',
        irt: { a: 1.15, b: -0.2, c: 0.2 },
        explanation: {
          stimulusAnalysis:
            'Paragraf 1 menegaskan peran strategis Petra di persimpangan jalur perdagangan kemenyan, rempah-rempah, dan sutra, sementara paragraf 3 menjelaskan bagaimana sistem pengelolaan air menopang 20.000–30.000 penduduk di tengah gurun kering.',
          reasoning:
            'Gabungkan faktor ekonomi-geografis (P1) dan faktor teknologi ketahanan air (P3).',
          formal:
            'Pertumbuhan Petra menjadi kota besar merupakan perpaduan dua faktor utama yang disorot bacaan: posisi strategis di persimpangan jalur perdagangan lintas kawasan (P1) serta kemampuan rekayasa hidrolika bangsa Nabatea menampung air hujan musiman melalui bendungan, saluran tahan bocor, waduk, dan pipa terakota (P3).',
          fastStrategy:
            'Eliminasi yang bertentangan dengan fakta "gurun kering": muara sungai (salah), curah hujan tinggi tiap bulan (salah), kayu impor (salah), melarang pedagang (salah). Tersisa opsi B!',
          whyCorrect:
            'Opsi B memadukan dua inti penjelasan paling akurat dari paragraf 1 dan 3.',
          distractors: {
            A: 'Salah — teks menyebut lingkungan gurun kering, bukan muara sungai besar.',
            B: 'Benar — menyintesis faktor perdagangan (P1) dan hidrolika (P3).',
            C: 'Salah — Petra dipahat langsung pada tebing batu pasir.',
            D: 'Salah — Petra justru berkembang berkat jalur perdagangan internasional.',
            E: 'Salah — teks menyebut "air hujan musiman" dan "kemarau panjang".',
          },
          snbtTip:
            'Pada soal sintesis sebab-akibat lintas paragraf, cari opsi yang memadukan gagasan utama paragraf awal dan paragraf akhir.',
        },
      },
      {
        number: 29,
        passageId: 'teks-6',
        competency: 'Evaluasi Bukti Pendukung Klaim',
        prompt:
          'Hal yang secara langsung membuktikan klaim bahwa masyarakat Petra didukung oleh ilmu hidrolika lanjut dan tata kelola yang kuat adalah....',
        options: [
          {
            key: 'A',
            text: 'warna dinding batu pasir yang berubah menjadi merah muda pada sore hari.',
          },
          {
            key: 'B',
            text: 'jaringan pipa terakota, bendungan pengalih banjir, dan waduk bawah tanah yang mengalirkan air ke kota.',
          },
          {
            key: 'C',
            text: 'keberadaan gaya arsitektur Helenistik pada pilar bagian depan Al-Khazneh.',
          },
          {
            key: 'D',
            text: 'kedudukan Petra di wilayah Yordania selatan yang dekat dengan Laut Mediterania.',
          },
          {
            key: 'E',
            text: 'perbedaan tinggi antara fasad Ad-Deir dan Makam Guci di kompleks bukit.',
          },
        ],
        correctOption: 'B',
        irt: { a: 1.15, b: -0.3, c: 0.2 },
        explanation: {
          stimulusAnalysis:
            'Paragraf 3 menyandingkan langsung klaim "menguasai ilmu hidrolika tingkat lanjut" dengan rincian fisik: bendungan pengalih banjir, saluran batu berlapis plester tahan bocor, ratusan waduk bawah tanah, serta jaringan pipa terakota.',
          reasoning:
            'Bukti untuk klaim teknis hidrolika harus berkaitan langsung dengan infrastruktur penampungan dan distribusi air.',
          formal:
            'Pada paragraf 3, klaim arkeologis mengenai penguasaan ilmu hidrolika tingkat lanjut dan tata kelola kuat dibuktikan secara nyata oleh sistem infrastruktur air terpadu—mulai dari bendungan pengalih banjir, saluran kedap air, ratusan waduk bawah tanah, hingga jaringan pipa terakota yang mengalirkan air bersih secara konstan ke pusat kota.',
          fastStrategy:
            'Cocokkan kata kunci "hidrolika" (= ilmu pengelolaan air) dengan opsi yang memuat unsur air (pipa, bendungan, waduk)! Langsung B.',
          whyCorrect:
            'Opsi B merupakan satu-satunya bukti material hidrolika yang dipaparkan teks.',
          distractors: {
            A: 'Warna batu adalah gejala alam geologis, bukan bukti tata kelola air.',
            B: 'Benar — bukti langsung infrastruktur hidrolika dan manajemen kota.',
            C: 'Gaya Helenistik menunjukkan pengaruh seni/budaya, bukan sistem hidrolika.',
            D: 'Lokasi geografis bukan bukti penguasaan rekayasa air.',
            E: 'Perbedaan tinggi monumen tidak membuktikan sistem pengelolaan air.',
          },
          snbtTip:
            'Jangan bingung memilih bukti yang benar sebagai fakta tetapi tidak relevan dengan klaim yang ditanyakan (seperti gaya Helenistik).',
        },
      },
      {
        number: 30,
        passageId: 'teks-6',
        competency: 'Perbandingan Antarobjek dalam Teks',
        prompt: 'Persamaan di antara monumen-monumen utama di Petra (Al-Khazneh, Ad-Deir, dan Makam Guci) berdasarkan bacaan adalah....',
        options: [
          {
            key: 'A',
            text: 'seluruhnya memiliki ketinggian persis 48 meter di atas ngarai Siq.',
          },
          {
            key: 'B',
            text: 'ketiganya dibangun pada periode pemerintahan Raja Malichus II.',
          },
          {
            key: 'C',
            text: 'ketiganya merupakan struktur monumental di kompleks Petra yang dibangun pada abad ke-1 Masehi.',
          },
          {
            key: 'D',
            text: 'seluruhnya berfungsi sebagai bendungan pengalih banjir musiman.',
          },
          {
            key: 'E',
            text: 'ketiganya berada tepat di ujung ngarai sempit Siq dengan gaya yang seragam.',
          },
        ],
        correctOption: 'C',
        irt: { a: 1.35, b: 0.35, c: 0.2 },
        explanation: {
          stimulusAnalysis:
            'Teks paragraf 2 menyebut tiga monumen: Al-Khazneh (awal abad ke-1 M, ±40 m, ujung Siq, masa Aretas IV), Ad-Deir (abad ke-1 M, ±48 m, dataran tinggi perbukitan), dan Makam Guci (sekitar 70 M — yakni abad ke-1 M — ±26 m, terkait Malichus II).',
          reasoning:
            'Cari sifat yang berlaku bagi ketiga monumen sekaligus tanpa satu pun pengecualian.',
          formal:
            'Kita bandingkan ketiga monumen berdasarkan paragraf 2: ketinggiannya berbeda-beda (40 m, 48 m, dan 26 m), lokasinya berbeda (ujung ngarai Siq vs dataran tinggi perbukitan), dan penguasanya tidak sama (Aretas IV vs Malichus II). Persamaan yang valid untuk ketiganya adalah ketiganya merupakan struktur monumental di kompleks Petra yang dibangun pada abad ke-1 Masehi (awal abad ke-1 M, abad ke-1 M, dan tahun 70 M).',
          fastStrategy:
            '70 Masehi = abad ke-1 Masehi! Semua monumen (awal abad ke-1 M, abad ke-1 M, 70 M) punya satu irisan waktu pasti → opsi C!',
          whyCorrect:
            'Opsi C tepat menyimpulkan irisan fakta waktu dan kompleks yang berlaku bagi ketiga monumen.',
          distractors: {
            A: 'Salah — tingginya berbeda (40 m, 48 m, dan 26 m).',
            B: 'Salah — Al-Khazneh dikaitkan dengan Aretas IV, bukan Malichus II.',
            C: 'Benar — ketiga kurun waktu berada dalam abad ke-1 Masehi.',
            D: 'Salah — fungsi bendungan terpisah dari monumen kuil/makam.',
            E: 'Salah — Ad-Deir berada di dataran tinggi perbukitan, bukan di ujung Siq.',
          },
          snbtTip:
            'Ingat konversi abad: tahun 1–100 Masehi = abad ke-1 Masehi. Soal perbandingan sering menyamarkan persamaan dalam konversi tahun ke abad!',
        },
      },
    ],
  },
];
