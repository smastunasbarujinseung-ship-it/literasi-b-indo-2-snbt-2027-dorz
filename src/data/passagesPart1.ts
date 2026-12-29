import { PassageGroup } from '../types/exam';

export const PASSAGES_PART_1: PassageGroup[] = [
  {
    id: 'teks-1',
    label: 'Teks 1',
    title: 'Anemia Defisiensi Zat Besi dan Dampaknya bagi Generasi Muda',
    topic: 'Kesehatan Masyarakat',
    sourceLabel: 'Diadaptasi dari kajian kesehatan masyarakat nasional',
    questionRangeLabel: 'Soal 1 s.d. 5',
    introInstruction: 'Teks berikut digunakan untuk menjawab soal nomor 1 s.d. 5.',
    bannerImage: '/src/assets/images/passage_hematology_banner_1798540508692.jpg',
    bannerAlt: 'Ilustrasi sel darah merah dan struktur mineral zat besi',
    motivation: 'Jangan takut bacaan panjang, takutlah kalau tidak dibaca sampai tuntas!',
    paragraphs: [
      {
        id: 1,
        segments: [
          {
            text: 'Anemia defisiensi zat besi merupakan kondisi medis ketika tubuh kekurangan mineral zat besi dalam jumlah yang cukup untuk memproduksi hemoglobin. Hemoglobin sendiri adalah protein khusus pada sel darah merah yang bertugas mengikat serta mengangkut oksigen dari paru-paru ke seluruh jaringan tubuh. Tanpa pasokan oksigen yang optimal, organ dan jaringan akan mengalami penurunan kinerja metabolik secara bertahap. Di banyak negara berkembang, anemia kerap muncul berdampingan dengan pola makan rendah protein hewani dan keterbatasan akses pangan bergizi seimbang. Apabila kondisi ini berlangsung menahun tanpa penanganan, penderitanya berisiko mengalami kelelahan kronis, penurunan daya tahan tubuh, serta kerentanan terhadap infeksi berulang.',
          },
        ],
      },
      {
        id: 2,
        segments: [
          {
            text: 'Berbagai gejala awal anemia defisiensi zat besi sering kali tampak ringan sehingga kerap diabaikan oleh masyarakat. Tanda-tanda yang umum dijumpai meliputi wajah dan kelopak mata bagian dalam yang tampak pucat, mudah lelah, sakit kepala ringan, jantung berdebar, tangan dan kaki terasa dingin, kuku rapuh berbentuk cekung, serta menurunnya fokus belajar. Kelompok remaja putri, ibu hamil, dan balita tercatat sebagai populasi yang paling rentan mengalami gangguan ini. Pada remaja putri, anemia dapat menghambat prestasi akademik sekaligus meningkatkan risiko komplikasi saat memasuki masa kehamilan di kemudian hari. Bahkan, laporan kesehatan global menyebutkan bahwa anemia berkontribusi terhadap sekitar 20% kematian ibu yang berkaitan dengan persalinan.',
          },
        ],
      },
      {
        id: 3,
        segments: [
          {
            text: 'Salah satu cara utama untuk mendeteksi anemia adalah melalui pemeriksaan kadar hemoglobin (Hb) dalam darah di fasilitas layanan kesehatan. Pemeriksaan ini dapat dipadukan dengan analisis feritin serum guna mengetahui cadangan zat besi dalam tubuh, lalu hasilnya dibandingkan dengan ambang batas normal berdasarkan usia dan jenis kelamin. Berdasarkan kriteria Organisasi Kesehatan Dunia (WHO), seorang perempuan dewasa tidak hamil dikatakan mengalami anemia apabila kadar Hb kurang dari 12 g/dL, laki-laki dewasa kurang dari 13 g/dL, sedangkan ibu hamil kurang dari 11 g/dL. Pada pasien anak usia 5 hingga 11 tahun, ambang batas diagnosis anemia ditetapkan pada kadar Hb di bawah 11,5 g/dL. Pemeriksaan berkala menjadi krusial agar defisiensi dapat diketahui sebelum memicu komplikasi yang lebih berat.',
          },
        ],
      },
      {
        id: 4,
        segments: [
          {
            text: 'Penyebab anemia defisiensi zat besi sangat beragam, mulai dari rendahnya asupan makanan kaya zat besi, gangguan penyerapan pada saluran cerna, kehilangan darah kronis, hingga infeksi parasit seperti cacing tambang. Kebiasaan mengonsumsi teh atau kopi bersamaan dengan waktu makan juga diketahui mampu menghambat penyerapan zat besi non-heme dari bahan pangan nabati. Pada kelompok lanjut usia, risiko anemia ditemukan sekitar 10,4% pada perempuan dan 12,8% pada laki-laki. Faktor pemicunya mencakup berkurangnya nafsu makan, penyakit kronis seperti gangguan ginjal, efek samping obat tertentu, serta perubahan mukosa lambung yang menurunkan kemampuan tubuh menyerap nutrisi penting.',
          },
        ],
      },
    ],
    questions: [
      {
        number: 1,
        passageId: 'teks-1',
        competency: 'Evaluasi Dukungan Argumen',
        prompt:
          'Jika ada pihak yang sangat mendukung Program Pemberian Tablet Tambah Darah (TTD) mingguan bagi remaja putri di sekolah, fakta dalam bacaan yang paling mungkin mendasari dukungan tersebut adalah....',
        options: [
          {
            key: 'A',
            text: 'Anemia yang berlangsung menahun dapat memicu kelelahan kronis dan infeksi berulang pada siapa saja.',
          },
          {
            key: 'B',
            text: 'Kebiasaan minum teh atau kopi bersamaan dengan makan mampu menghambat penyerapan zat besi nabati.',
          },
          {
            key: 'C',
            text: 'Pada remaja putri, anemia dapat menghambat prestasi akademik serta meningkatkan risiko komplikasi kehamilan di masa depan.',
          },
          {
            key: 'D',
            text: 'Pemeriksaan kadar hemoglobin dilakukan bersama analisis feritin serum untuk memantau cadangan zat besi.',
          },
          {
            key: 'E',
            text: 'Risiko anemia pada kelompok lanjut usia tercatat sebesar 10,4% pada perempuan dan 12,8% pada laki-laki.',
          },
        ],
        correctOption: 'C',
        irt: { a: 1.15, b: -0.25, c: 0.2 },
        explanation: {
          stimulusAnalysis:
            'Paragraf 2 secara khusus menyoroti kerentanan kelompok remaja putri dan dampak jangka pendek maupun jangka panjang anemia terhadap mereka.',
          reasoning:
            'Program TTD di sekolah menargetkan remaja putri secara spesifik. Fakta yang paling relevan untuk mendukung kebijakan tersebut harus menyebutkan dampak langsung anemia pada kelompok sasaran (remaja putri).',
          formal:
            'Pertanyaan menuntut identifikasi fakta yang paling tepat mendasari dukungan terhadap Program Pemberian Tablet Tambah Darah (TTD) bagi remaja putri. Pada paragraf kedua dijelaskan secara eksplisit bahwa remaja putri merupakan salah satu populasi paling rentan karena anemia dapat menghambat prestasi akademik sekaligus meningkatkan risiko komplikasi pada masa kehamilan kelak. Informasi ini memiliki kaitan kausal paling kuat dengan intervensi TTD di sekolah.',
          fastStrategy:
            'Cari kata kunci sasaran program ("remaja putri") di dalam opsi! Hanya opsi C yang langsung menghubungkan dampak spesifik bagi remaja putri.',
          whyCorrect:
            'Opsi C tepat karena menyajikan bukti tersurat dari paragraf 2 yang secara langsung relevan dengan kelompok sasaran program TTD di sekolah.',
          distractors: {
            A: 'Terlalu umum; menyebut dampak bagi siapa saja, bukan alasan spesifik program untuk remaja putri.',
            B: 'Berisi faktor penghambat penyerapan zat besi, bukan alasan mendesak pemberian TTD khusus remaja putri.',
            C: 'Benar — langsung menyebut dampak akademik dan risiko komplikasi kehamilan bagi remaja putri.',
            D: 'Membahas prosedur diagnosis medis, bukan alasan dukungan program suplementasi.',
            E: 'Membahas kelompok lanjut usia sehingga tidak relevan dengan program sekolah bagi remaja putri.',
          },
          snbtTip:
            'Untuk soal dukungan kebijakan/program, selalu pasangkan "sasaran program" dengan "dampak spesifik pada sasaran tersebut" di teks.',
        },
      },
      {
        number: 2,
        passageId: 'teks-1',
        competency: 'Identifikasi Relevansi Informasi',
        prompt: 'Pernyataan berikut yang tidak relevan dengan bacaan adalah....',
        options: [
          {
            key: 'A',
            text: 'Anemia defisiensi zat besi terjadi ketika tubuh kekurangan mineral untuk membentuk hemoglobin pengangkut oksigen.',
          },
          {
            key: 'B',
            text: 'Pemberian transfusi darah rutin setiap bulan wajib dilakukan pada seluruh remaja yang memiliki kelopak mata pucat.',
          },
          {
            key: 'C',
            text: 'Anemia berkontribusi terhadap sekitar 20% kematian ibu yang berkaitan dengan proses persalinan.',
          },
          {
            key: 'D',
            text: 'Pada kelompok lanjut usia, risiko anemia tercatat sebesar 12,8% pada laki-laki dan 10,4% pada perempuan.',
          },
          {
            key: 'E',
            text: 'Gangguan penyerapan saluran cerna dan infeksi cacing tambang dapat memicu terjadinya anemia defisiensi zat besi.',
          },
        ],
        correctOption: 'B',
        irt: { a: 1.05, b: -0.65, c: 0.2 },
        explanation: {
          stimulusAnalysis:
            'Seluruh bacaan membahas definisi, gejala, diagnosis Hb/feritin, serta faktor penyebab anemia tanpa pernah menyebutkan kewajiban transfusi darah bulanan.',
          reasoning:
            'Bandingkan setiap pernyataan dengan fakta tersurat pada paragraf 1 hingga 4 untuk menemukan informasi yang menyimpang atau sama sekali tidak berdasar pada teks.',
          formal:
            'Berdasarkan verifikasi terhadap keseluruhan teks, opsi A sesuai dengan paragraf 1, opsi C sesuai dengan kalimat terakhir paragraf 2, opsi D sesuai dengan paragraf 4, dan opsi E sesuai dengan kalimat pertama paragraf 4. Sebaliknya, opsi B memuat klaim medis ekstrem ("transfusi darah rutin setiap bulan wajib") yang sama sekali tidak dibahas dalam bacaan.',
          fastStrategy:
            'Gunakan teknik pemindaian cepat untuk kata ekstrem ("wajib", "transfusi darah rutin"). Istilah "transfusi" tidak muncul di seluruh bacaan.',
          whyCorrect:
            'Opsi B tidak relevan karena memperkenalkan prosedur medis yang tidak pernah disinggung dalam teks.',
          distractors: {
            A: 'Sesuai dengan definisi pada paragraf 1.',
            B: 'Benar — pernyataan ini tidak ada dalam teks dan tidak relevan dengan bahasan pencegahan/deteksi.',
            C: 'Sesuai dengan data WHO/laporan global di paragraf 2.',
            D: 'Sesuai dengan angka prevalensi lansia di paragraf 4.',
            E: 'Sesuai dengan penyebab anemia di paragraf 4.',
          },
          snbtTip:
            'Jika opsi memuat kata absolut seperti "wajib", "seluruh", atau istilah medis baru yang tidak ada di teks, curigai sebagai jawaban salah/tidak relevan.',
        },
      },
      {
        number: 3,
        passageId: 'teks-1',
        competency: 'Evaluasi Kelengkapan Informasi',
        prompt: 'Pertanyaan yang jawabannya tidak terdapat dalam bacaan adalah....',
        options: [
          {
            key: 'A',
            text: 'Apa fungsi utama hemoglobin di dalam sel darah merah?',
          },
          {
            key: 'B',
            text: 'Gejala awal apa saja yang sering diabaikan penderita anemia?',
          },
          {
            key: 'C',
            text: 'Berapa lama waktu pemulihan rata-rata pasien anemia setelah mengonsumsi suplemen zat besi?',
          },
          {
            key: 'D',
            text: 'Bagaimana kriteria kadar hemoglobin WHO untuk mendiagnosis anemia pada ibu hamil?',
          },
          {
            key: 'E',
            text: 'Mengapa konsumsi teh atau kopi saat makan dapat mengganggu penyerapan zat besi?',
          },
        ],
        correctOption: 'C',
        irt: { a: 1.25, b: 0.15, c: 0.2 },
        explanation: {
          stimulusAnalysis:
            'Teks merinci fungsi hemoglobin (P1), gejala awal (P2), ambang batas Hb WHO (P3), dan efek teh/kopi terhadap penyerapan zat besi non-heme (P4). Durasi pemulihan dengan suplemen tidak pernah dibahas.',
          reasoning:
            'Cocokkan masing-masing pertanyaan dengan paragraf terkait; pertanyaan yang tidak memiliki rujukan fakta langsung merupakan jawaban yang dicari.',
          formal:
            'Opsi A terjawab pada paragraf 1 (mengikat serta mengangkut oksigen dari paru-paru ke seluruh jaringan tubuh). Opsi B terjawab pada paragraf 2 (wajah pucat, mudah lelah, sakit kepala ringan, dll.). Opsi D terjawab pada paragraf 3 (ibu hamil kurang dari 11 g/dL). Opsi E terjawab secara ringkas pada paragraf 4 (menghambat penyerapan zat besi non-heme dari pangan nabati). Sementara itu, informasi mengenai lama waktu pemulihan setelah mengonsumsi suplemen zat besi sama sekali tidak disebutkan di teks.',
          fastStrategy:
            'Cari topik asing: apakah kata "suplemen" atau "lama waktu pemulihan" ada di teks? Tidak ada! Opsi C langsung tereliminasi sebagai tak terjawab.',
          whyCorrect:
            'Opsi C tepat karena bacaan tidak mencantumkan durasi terapi maupun jadwal pemulihan pasien anemia.',
          distractors: {
            A: 'Terjawab di kalimat kedua paragraf 1.',
            B: 'Terjawab di kalimat kedua paragraf 2.',
            C: 'Benar — durasi pemulihan setelah suplemen tidak dijelaskan dalam bacaan.',
            D: 'Terjawab di paragraf 3 (kurang dari 11 g/dL).',
            E: 'Terjawab di kalimat kedua paragraf 4.',
          },
          snbtTip:
            'Pada soal "pertanyaan yang jawabannya tidak terdapat dalam bacaan", periksa fokus objek setiap opsi — jangan terjebak pada opsi yang terdengar logis secara umum.',
        },
      },
      {
        number: 4,
        passageId: 'teks-1',
        competency: 'Pemahaman Data Kuantitatif Tersurat',
        prompt:
          'Berdasarkan kriteria WHO dalam bacaan, seorang pasien belum dapat dikatakan mengalami anemia apabila kondisinya adalah....',
        options: [
          {
            key: 'A',
            text: 'Perempuan dewasa tidak hamil dengan kadar Hb 11,4 g/dL',
          },
          {
            key: 'B',
            text: 'Laki-laki dewasa dengan kadar Hb 12,2 g/dL',
          },
          {
            key: 'C',
            text: 'Ibu hamil dengan kadar Hb 10,8 g/dL',
          },
          {
            key: 'D',
            text: 'Anak usia 8 tahun dengan kadar Hb 11,8 g/dL',
          },
          {
            key: 'E',
            text: 'Anak usia 10 tahun dengan kadar Hb 11,1 g/dL',
          },
        ],
        correctOption: 'D',
        irt: { a: 1.4, b: 0.45, c: 0.2 },
        explanation: {
          stimulusAnalysis:
            'Paragraf 3 memuat ambang batas diagnosis WHO: perempuan tidak hamil < 12 g/dL, laki-laki dewasa < 13 g/dL, ibu hamil < 11 g/dL, dan anak usia 5–11 tahun < 11,5 g/dL.',
          reasoning:
            'Pasien "belum dapat dikatakan anemia" jika kadar Hb-nya sama dengan atau di atas ambang batas kelompok usianya.',
          formal:
            'Kita uji setiap opsi terhadap standar WHO pada paragraf 3: (A) perempuan tidak hamil 11,4 < 12 → anemia; (B) laki-laki dewasa 12,2 < 13 → anemia; (C) ibu hamil 10,8 < 11 → anemia; (D) anak usia 8 tahun (masuk kategori 5–11 tahun) 11,8 ≥ 11,5 → tidak/belum anemia; (E) anak usia 10 tahun 11,1 < 11,5 → anemia. Dengan demikian, hanya opsi D yang berada di atas batas normal minimum.',
          fastStrategy:
            'Bandingkan angka satu per satu dengan cepat: P tidak hamil (<12), L dewasa (<13), Bumil (<11), Anak 5–11 (<11,5). Hanya 11,8 yang ≥ 11,5!',
          whyCorrect:
            'Opsi D benar karena 11,8 g/dL melampaui ambang batas minimum 11,5 g/dL untuk anak usia 5–11 tahun.',
          distractors: {
            A: '11,4 g/dL lebih rendah dari ambang 12 g/dL sehingga termasuk anemia.',
            B: '12,2 g/dL lebih rendah dari ambang 13 g/dL sehingga termasuk anemia.',
            C: '10,8 g/dL lebih rendah dari ambang 11 g/dL sehingga termasuk anemia.',
            D: 'Benar — 11,8 g/dL tidak kurang dari 11,5 g/dL.',
            E: '11,1 g/dL lebih rendah dari ambang 11,5 g/dL sehingga termasuk anemia.',
          },
          snbtTip:
            'Waspadai kata "belum dapat dikatakan" atau "kecuali" — periksa tanda kurang dari (<) dan lebih dari atau sama dengan (≥) dengan teliti.',
        },
      },
      {
        number: 5,
        passageId: 'teks-1',
        competency: 'Analisis Hubungan Konsep',
        prompt: 'Apa korelasi antara pemeriksaan kadar hemoglobin (Hb) dengan kondisi anemia menurut bacaan?',
        options: [
          {
            key: 'A',
            text: 'Satu-satunya terapi untuk memulihkan produksi sel darah merah dalam tubuh.',
          },
          {
            key: 'B',
            text: 'Salah satu cara utama untuk mendeteksi dan menetapkan ambang diagnosis anemia.',
          },
          {
            key: 'C',
            text: 'Langkah pencegahan utama agar remaja tidak kekurangan protein hewani.',
          },
          {
            key: 'D',
            text: 'Prosedur untuk meningkatkan penyerapan zat besi non-heme dari sayuran.',
          },
          {
            key: 'E',
            text: 'Metode tunggal untuk mengukur cadangan feritin serum tanpa uji laboratorium.',
          },
        ],
        correctOption: 'B',
        irt: { a: 1.1, b: -0.45, c: 0.2 },
        explanation: {
          stimulusAnalysis:
            'Kalimat pertama dan kedua paragraf 3 menjelaskan peran pemeriksaan Hb sebagai salah satu cara utama deteksi yang dapat dipadukan dengan analisis feritin serum.',
          reasoning:
            'Korelasi harus mencerminkan fungsi alat pemeriksaan secara tepat — yakni deteksi/diagnosis, bukan terapi maupun pencegahan nutrisi.',
          formal:
            'Pada paragraf 3 disebutkan bahwa "salah satu cara utama untuk mendeteksi anemia adalah melalui pemeriksaan kadar hemoglobin (Hb) dalam darah di fasilitas layanan kesehatan" dan hasilnya dibandingkan dengan ambang batas normal WHO. Karena dapat dipadukan dengan analisis feritin serum, pemeriksaan Hb bukanlah metode tunggal maupun bentuk terapi pengobatan.',
          fastStrategy:
            'Bedakan fungsi: pemeriksaan = deteksi/diagnosis. Hindari kata "satu-satunya" atau "tunggal" karena teks menyebut "salah satu" dan "dipadukan".',
          whyCorrect:
            'Opsi B paling akurat mencerminkan kedudukan pemeriksaan Hb sebagai instrumen utama deteksi dan diagnosis anemia.',
          distractors: {
            A: 'Salah, pemeriksaan adalah deteksi, bukan terapi pemulihan.',
            B: 'Benar — sesuai kalimat pertama dan ketiga paragraf 3.',
            C: 'Salah, pencegahan nutrisi berbeda dari pemeriksaan laboratorium.',
            D: 'Salah, pemeriksaan tidak berfungsi meningkatkan penyerapan zat besi.',
            E: 'Salah, Hb dan feritin serum adalah dua pemeriksaan yang dipadukan.',
          },
          snbtTip:
            'Hati-hati dengan jebakan opsi yang menggunakan kata "satu-satunya" jika teks memakai frasa moderat seperti "salah satu".',
        },
      },
    ],
  },
  {
    id: 'teks-2',
    label: 'Teks 2',
    title: 'Vokalisasi Sintetis dan Polemik Kloning Suara di Industri Musik',
    topic: 'Teknologi & Budaya Digital',
    sourceLabel: 'Diadaptasi dari artikel analisis teknologi kreatif dan hukum hak cipta',
    questionRangeLabel: 'Soal 6 s.d. 10',
    introInstruction: 'Teks berikut digunakan untuk menjawab soal nomor 6 s.d. 10.',
    bannerImage: '/src/assets/images/passage_audio_synthesis_1798540509982.jpg',
    bannerAlt: 'Ilustrasi mikrofon studio klasik yang berubah menjadi gelombang suara digital',
    motivation: 'Otak boleh panas, tapi analisis teks tetap harus dingin dan rasional!',
    paragraphs: [
      {
        id: 1,
        segments: [
          {
            text: 'Memasuki tahun 2026, jagat media sosial diramaikan oleh ribuan unggahan lagu lawas yang dinyanyikan ulang menggunakan warna suara mirip penyanyi legendaris dunia. Rekaman-rekaman tersebut dihasilkan melalui perangkat kecerdasan buatan audio terbaru, yakni SonikAI Vocal Engine generasi ketiga. Fenomena ini melahirkan tren populer bernama "Vokalisasi Sintetis"—yakni proses mengubah rekaman vokal biasa menjadi nyanyian berkarakter suara musisi terkenal secara instan.',
          },
        ],
      },
      {
        id: 2,
        segments: [
          {
            text: 'Akan tetapi, Kenji Takahashi selaku komponis veteran asal Jepang menyatakan ketidaksetujuannya terhadap tren tersebut. Sikap kritis itu terungkap dalam film dokumenter ',
          },
          {
            text: 'Melodi yang Bertahan: Catatan Terakhir',
            italic: true,
            lang: 'id-ID',
          },
          {
            text: ' yang dirilis pada 2022. Dalam sebuah sesi wawancara bersama mahasiswa teknik audio yang mendemonstrasikan mesin tiruan suara, Takahashi berkata tegas, "Saya merasa risau dan kecewa. Jika kalian ingin membuat alat eksperimen seperti itu, silakan saja. Namun, saya menolak keras teknologi semacam ini hadir dalam proses penciptaan lagu saya karena terasa merendahkan perjalanan batin seorang seniman." Salah seorang peneliti muda sempat membela bahwa perangkat itu sekadar uji coba akustik tanpa niat komersial. Meski demikian, Takahashi menilai upaya meniru ekspresi manusia dengan algoritma telah mengikis kepercayaan terhadap kreativitas sejati.',
          },
        ],
      },
      {
        id: 3,
        segments: [
          {
            text: 'Di sisi lain, CEO perusahaan pengembang SonikAI justru mempromosikan fitur kloning suara tersebut secara luas melalui siaran langsung daring. Dalam makalah kebijakan yang dirilis perusahaan, mereka menyatakan bahwa sistem baru itu menerapkan "penyaringan etis" dengan hanya mempelajari karakteristik umum timbre tanpa menyimpan berkas lagu utuh. Hingga saat ini, manajemen label musik besar yang menaungi sejumlah katalog klasik belum mengeluarkan pernyataan resmi mengenai gelombang unggahan tersebut.',
          },
        ],
      },
      {
        id: 4,
        segments: [
          {
            text: 'Pakar hukum kekayaan intelektual, Nadia Pramesti, mengingatkan potensi sengketa serius terkait pemanfaatan kecerdasan buatan yang meniru identitas vokal musisi. Ia mempertanyakan apakah ',
          },
          {
            text: 'pihak pengembang',
            bold: true,
          },
          {
            text: ' telah memperoleh lisensi atau persetujuan tertulis sebelum melatih model menggunakan rekaman suara artis. Nadia menjelaskan bahwa walaupun gaya bernyanyi secara umum sulit dipatenkan, elemen spesifik dalam suatu rekaman—seperti frasa melodi ikonik, intonasi khas, dan aransemen instrumen tertentu—tetap dapat menjadi bukti hukum. Potongan frasa tersebut dapat dibandingkan langsung dengan hasil keluaran AI untuk membuktikan adanya kemiripan substansial yang melanggar hak cipta.',
          },
        ],
      },
    ],
    questions: [
      {
        number: 6,
        passageId: 'teks-2',
        competency: 'Penerapan Konsep Istilah',
        prompt: 'Yang merupakan contoh penerapan istilah "Vokalisasi Sintetis" pada bacaan di atas adalah....',
        options: [
          {
            key: 'A',
            text: 'Raka merekam suaranya sendiri di studio dengan iringan gitar akustik untuk diunggah ke media sosial.',
          },
          {
            key: 'B',
            text: 'Sinta mengubah rekaman nyanyian biasanya memakai AI agar terdengar mirip suara diva pop legendaris.',
          },
          {
            key: 'C',
            text: 'Bima berlatih meniru cengkok vokal penyanyi jazz terkenal selama enam bulan bersama guru vokal.',
          },
          {
            key: 'D',
            text: 'Dina menghadiri konser penghargaan musik klasik yang menampilkan penyanyi berbakat generasi baru.',
          },
          {
            key: 'E',
            text: 'Hendra menata ulang kualitas suara mikrofon dalam rekaman pidato agar bebas dari derau latar.',
          },
        ],
        correctOption: 'B',
        irt: { a: 1.15, b: -0.5, c: 0.2 },
        explanation: {
          stimulusAnalysis:
            'Paragraf 1 mendefinisikan "Vokalisasi Sintetis" sebagai proses mengubah rekaman vokal biasa menjadi nyanyian berkarakter suara musisi terkenal secara instan menggunakan AI.',
          reasoning:
            'Contoh yang tepat wajib memuat tiga unsur: (1) rekaman vokal biasa sebagai input, (2) pemrosesan AI/instan, dan (3) hasil menyerupai suara musisi terkenal.',
          formal:
            'Definisi operasional "Vokalisasi Sintetis" pada paragraf 1 menggarisbawahi penggunaan perangkat kecerdasan buatan untuk mengubah rekaman vokal biasa menjadi karakter suara musisi terkenal. Opsi B memenuhi seluruh unsur tersebut (rekaman nyanyian biasa → diubah AI → suara mirip diva pop legendaris).',
          fastStrategy:
            'Cek unsur kunci: ada kata "AI/instan" + "mengubah vokal biasa" + "suara musisi terkenal". Hanya opsi B yang lengkap.',
          whyCorrect:
            'Opsi B secara persis menerapkan definisi yang tertera pada kalimat terakhir paragraf 1.',
          distractors: {
            A: 'Tidak menggunakan AI dan tidak mengubah warna suara menjadi musisi lain.',
            B: 'Benar — menerapkan konversi rekaman vokal biasa menjadi suara musisi terkenal lewat AI.',
            C: 'Dilakukan secara manual melalui latihan manusia, bukan teknologi sintetis.',
            D: 'Bukan proses pengubahan rekaman audio dengan AI.',
            E: 'Sekadar pembersihan derau (noise reduction), bukan kloning karakter vokal musisi.',
          },
          snbtTip:
            'Saat diminta mencari contoh penerapan istilah dalam tanda kutip, uraikan dulu definisinya menjadi 2–3 syarat lalu cocokkan setiap opsi.',
        },
      },
      {
        number: 7,
        passageId: 'teks-2',
        competency: 'Inferensi Sikap Tokoh',
        prompt: 'Melalui bacaan di atas, dapat diketahui yang bukan merupakan sikap Kenji Takahashi terhadap mesin tiruan suara adalah....',
        options: [
          { key: 'A', text: 'risau' },
          { key: 'B', text: 'kecewa' },
          { key: 'C', text: 'kritis' },
          { key: 'D', text: 'skeptis' },
          { key: 'E', text: 'mengagumi' },
        ],
        correctOption: 'E',
        irt: { a: 0.95, b: -0.9, c: 0.2 },
        explanation: {
          stimulusAnalysis:
            'Paragraf 2 secara eksplisit menyebut sikap kritis Takahashi, perasaan risau dan kecewa, penolakan tegas, serta keraguannya bahwa algoritma mengikis kreativitas sejati.',
          reasoning:
            'Cari satu pilihan sikap yang bertolak belakang dengan nada negatif/penolakan sang komponis.',
          formal:
            'Pada paragraf 2, kutipan langsung Kenji Takahashi ("Saya merasa risau dan kecewa", "saya menolak keras", "mengikis kepercayaan terhadap kreativitas sejati") menunjukkan sikap risau, kecewa, kritis, dan skeptis terhadap mesin tiruan suara. Oleh karena itu, sikap yang jelas bukan miliknya adalah "mengagumi".',
          fastStrategy:
            'Empat opsi bernada negatif (risau, kecewa, kritis, skeptis) dan hanya satu opsi bernada positif (mengagumi). Langsung pilih yang berbeda kutub!',
          whyCorrect:
            'Opsi E bertentangan langsung dengan sikap penolakan Takahashi pada paragraf 2.',
          distractors: {
            A: 'Disebutkan langsung dalam kutipan paragraf 2.',
            B: 'Disebutkan langsung dalam kutipan paragraf 2.',
            C: 'Disebutkan pada kalimat kedua paragraf 2 ("Sikap kritis itu...").',
            D: 'Tersirat dari penilaiannya bahwa algoritma mengikis kepercayaan pada kreativitas manusia.',
            E: 'Benar — Takahashi sama sekali tidak mengagumi mesin tersebut.',
          },
          snbtTip:
            'Pada soal pengecualian sikap tokoh dengan pilihan satu kata, kelompokkan kata ke kutub positif vs negatif untuk menemukan anomali dalam hitungan detik.',
        },
      },
      {
        number: 8,
        passageId: 'teks-2',
        competency: 'Pemahaman Informasi Tersurat',
        prompt:
          'Respons Kenji Takahashi dalam film dokumenter Melodi yang Bertahan: Catatan Terakhir adalah....',
        options: [
          {
            key: 'A',
            text: 'mendukung penuh mahasiswa teknik audio untuk mengomersialkan mesin tiruan suara mereka.',
          },
          {
            key: 'B',
            text: 'menolak hadirnya teknologi tiruan suara dalam proses penciptaan lagu-lagunya.',
          },
          {
            key: 'C',
            text: 'mengajak CEO perusahaan SonikAI berkolaborasi menciptakan album bersama.',
          },
          {
            key: 'D',
            text: 'yakin bahwa algoritma suara telah mampu menggantikan perjalanan batin seorang seniman.',
          },
          {
            key: 'E',
            text: 'meminta label musik besar untuk menghentikan seluruh proses perekaman akustik manual.',
          },
        ],
        correctOption: 'B',
        irt: { a: 1.15, b: -0.35, c: 0.2 },
        explanation: {
          stimulusAnalysis:
            'Judul dokumenter muncul di paragraf 2, diikuti langsung oleh pernyataan penolakan tegas Kenji Takahashi.',
          reasoning:
            'Ambil inti pernyataan Takahashi yang benar-benar terjadi dalam wawancara dokumenter tersebut tanpa mencampurkannya dengan konteks paragraf 3 (SonikAI).',
          formal:
            'Dalam kutipan wawancara dokumenter pada paragraf 2, Kenji Takahashi menyatakan: "Namun, saya menolak keras teknologi semacam ini hadir dalam proses penciptaan lagu saya karena terasa merendahkan perjalanan batin seorang seniman." Pernyataan itu paling sesuai dengan opsi B.',
          fastStrategy:
            'Ingat kronologi! Dokumenter dirilis 2022 bersama mahasiswa audio, bukan membahas SonikAI 2026. Fokus pada kalimat "saya menolak keras...".',
          whyCorrect:
            'Opsi B merupakan parafrasa tepat dari kalimat penolakan langsung Takahashi di paragraf 2.',
          distractors: {
            A: 'Salah, mahasiswa tersebut pun menyatakan tidak berniat komersial dan Takahashi menolak.',
            B: 'Benar — tepat menggambarkan pernyataan penolakan dalam dokumenter.',
            C: 'Salah, SonikAI dibahas pada paragraf 3 dalam konteks tahun 2026.',
            D: 'Salah, Takahashi justru menganggap teknologi itu merendahkan dan mengikis kepercayaan.',
            E: 'Salah, Takahashi tidak pernah melarang perekaman akustik manual.',
          },
          snbtTip:
            'Perhatikan jebakan anakronisme atau percampuran tokoh antarparagraf (dokumenter 2022 vs CEO 2026).',
        },
      },
      {
        number: 9,
        passageId: 'teks-2',
        competency: 'Rujukan Kata/Frasa dalam Konteks',
        prompt: 'Siapa yang paling mungkin dimaksud oleh frasa bercetak tebal "pihak pengembang" pada paragraf 4?',
        options: [
          {
            key: 'A',
            text: 'Warganet yang mengunggah ulang lagu lawas dengan suara penyanyi terkenal.',
          },
          {
            key: 'B',
            text: 'Mahasiswa teknik audio yang tampil dalam dokumenter tahun 2022.',
          },
          {
            key: 'C',
            text: 'Manajemen label musik besar yang menyimpan katalog rekaman klasik.',
          },
          {
            key: 'D',
            text: 'Perusahaan pencipta model kecerdasan buatan SonikAI yang melatih algoritma suara.',
          },
          {
            key: 'E',
            text: 'Komponis veteran yang menolak penggunaan mesin dalam penciptaan lagu.',
          },
        ],
        correctOption: 'D',
        irt: { a: 1.2, b: -0.1, c: 0.2 },
        explanation: {
          stimulusAnalysis:
            'Frasa bercetak tebal "pihak pengembang" di paragraf 4 berkaitan langsung dengan kata kerja "memperoleh lisensi atau persetujuan tertulis sebelum melatih model menggunakan rekaman suara artis" dan merujuk kembali ke "perusahaan pengembang SonikAI" pada paragraf 3.',
          reasoning:
            'Identifikasi pelaku yang paling tepat untuk aktivitas "melatih model kecerdasan buatan".',
          formal:
            'Dalam paragraf 3 baru saja dibahas "perusahaan pengembang SonikAI" yang mengembangkan sistem kloning suara. Pada paragraf 4, Nadia Pramesti mempertanyakan apakah "pihak pengembang" telah mengantongi lisensi sebelum melatih model AI menggunakan rekaman suara artis. Secara kohesi anaforis, frasa tersebut merujuk pada perusahaan pengembang SonikAI.',
          fastStrategy:
            'Lihat predikat sesudahnya: "...sebelum melatih model...". Siapa yang melatih model? Perusahaan pengembang AI (SonikAI)!',
          whyCorrect:
            'Opsi D tepat secara rujukan kohesi paragraf 3–4 dan sesuai dengan tindakan "melatih model".',
          distractors: {
            A: 'Warganet hanya pengguna akhir, bukan pelatih model AI.',
            B: 'Kurang tepat karena konteks paragraf 3–4 fokus pada lisensi komersial perusahaan pembuat SonikAI.',
            C: 'Label musik adalah pemilik katalog, bukan pengembang model AI.',
            D: 'Benar — merujuk tepat pada perusahaan pengembang SonikAI.',
            E: 'Komponis adalah pihak yang menolak/dirugikan, bukan pengembang AI.',
          },
          snbtTip:
            'Untuk soal rujukan kata bercetak tebal, baca satu kalimat penuh tempat kata itu berada lalu cek paragraf tepat sebelumnya.',
        },
      },
      {
        number: 10,
        passageId: 'teks-2',
        competency: 'Analisis Argumen Pakar',
        prompt:
          'Menurut Nadia Pramesti, meskipun gaya bernyanyi secara umum sulit dipatenkan, AI peniru suara tetap berpotensi melanggar hak cipta melalui....',
        options: [
          {
            key: 'A',
            text: 'kesamaan seluruh riwayat hidup musisi dengan biografi pencipta algoritma.',
          },
          {
            key: 'B',
            text: 'kemiripan substansial pada elemen spesifik rekaman seperti frasa melodi ikonik, intonasi khas, dan aransemen tertentu.',
          },
          {
            key: 'C',
            text: 'kesamaan jenis perangkat komputer yang dipakai oleh studio rekaman dan warganet.',
          },
          {
            key: 'D',
            text: 'kesepakatan bersama antara label musik besar dan CEO SonikAI mengenai penyaringan etis.',
          },
          {
            key: 'E',
            text: 'penggunaan ulang berkas lagu utuh yang disimpan secara permanen oleh pengguna media sosial.',
          },
        ],
        correctOption: 'B',
        irt: { a: 1.3, b: 0.25, c: 0.2 },
        explanation: {
          stimulusAnalysis:
            'Kalimat ketiga dan keempat paragraf 4 merinci elemen spesifik rekaman yang tetap dapat menjadi bukti hukum pelanggaran hak cipta.',
          reasoning:
            'Cari pernyataan yang menyertakan unsur perbandingan antara elemen spesifik rekaman asli dengan hasil keluaran AI.',
          formal:
            'Nadia Pramesti menegaskan bahwa meskipun gaya bernyanyi umum sulit dipatenkan, elemen spesifik seperti frasa melodi ikonik, intonasi khas, dan aransemen instrumen tertentu dapat dijadikan bukti hukum. Potongan tersebut dibandingkan dengan keluaran AI guna membuktikan adanya kemiripan substansial.',
          fastStrategy:
            'Tangkap tiga kata kunci di akhir paragraf 4: "frasa melodi ikonik", "intonasi khas", "aransemen" → langsung cocok ke opsi B.',
          whyCorrect:
            'Opsi B merangkum argumen hukum Nadia Pramesti secara utuh dan akurat.',
          distractors: {
            A: 'Biografi musisi sama sekali tidak dibahas.',
            B: 'Benar — tepat menyebutkan elemen spesifik bukti kemiripan substansial.',
            C: 'Jenis perangkat komputer tidak berkaitan dengan pembuktian hak cipta di teks.',
            D: 'Label musik bahkan belum mengeluarkan pernyataan resmi (P3).',
            E: 'Nadia menyoroti perbandingan potongan elemen spesifik keluaran AI, bukan penyimpanan berkas utuh.',
          },
          snbtTip:
            'Jangan tergoda opsi yang memakai kata "seluruh" atau "utuh" ketika argumen pakar di teks justru menekankan "elemen spesifik" atau "potongan".',
        },
      },
    ],
  },
  {
    id: 'teks-3',
    label: 'Teks 3',
    title: 'Cumi-Cumi Vampir, Penghuni Misterius Zona Gelap Laut Dalam',
    topic: 'Biologi & Fauna Eksotis',
    sourceLabel: 'Diadaptasi dari ensiklopedia biologi laut dalam',
    questionRangeLabel: 'Soal 11 s.d. 15',
    introInstruction: 'Teks berikut digunakan untuk menjawab soal nomor 11 s.d. 15.',
    motivation: 'Baca dulu, pahami kemudian, baru pilih jawaban dengan penuh keyakinan!',
    paragraphs: [
      {
        id: 1,
        segments: [
          {
            text: 'Cumi-cumi vampir (',
          },
          { text: 'Vampyroteuthis infernalis', italic: true, lang: 'en-US' },
          {
            text: ') merupakan hewan laut dalam yang hidup di perairan tropis dan subtropis pada kedalaman sekitar 600 hingga 1.200 meter. Wilayah tempat tinggalnya disebut zona minimum oksigen, yaitu lapisan samudra tempat kadar oksigen terlarut sangat rendah sehingga hampir tidak dapat dihuni predator besar lainnya. Keistimewaan organisme ini terletak pada kemampuannya bertahan hidup dengan metabolisme paling lambat di antara semua anggota sefalopoda. Spesimen pertama cumi-cumi vampir dideskripsikan secara ilmiah oleh zoolog Jerman, Carl Chun, pada ekspedisi laut dalam tahun 1898 dan resmi dinamai pada 1903.',
          },
        ],
      },
      {
        id: 2,
        segments: [
          {
            text: 'Meskipun menyandang nama "cumi-cumi", hewan ini sebenarnya tidak termasuk kelompok cumi-cumi sejati maupun gurita biasa. Secara taksonomi, ia merupakan satu-satunya spesies yang masih bertahan dari ordo ',
          },
          { text: 'Vampyromorphida', italic: true, lang: 'en-US' },
          {
            text: '. Para ahli menggolongkannya ke dalam ordo tersendiri karena ia memiliki kombinasi anatomi purba yang unik, seperti selaput kulit penghubung di antara delapan lengannya serta sepasang filamen pengindra yang dapat ditarik masuk ke dalam kantong tubuh. Karena karakter peralihannya yang langka, spesies ini kerap dijuluki fosil hidup yang telah beradaptasi selama jutaan tahun.',
          },
        ],
      },
      {
        id: 3,
        segments: [
          {
            text: 'Berbeda jauh dari julukannya yang menyeramkan, cumi-cumi vampir bukanlah pemburu ganas. Makanan utamanya adalah "salju laut", yaitu serpihan organik halus berupa bangkai plankton, lendir, dan partikel sisa organisme yang turun perlahan dari lapisan permukaan samudra. Untuk menghemat energi di kegelapan total, hewan ini tidak memiliki kantong tinta seperti cumi-cumi lain. Sebaliknya, ketika merasa terancam, ia melepaskan awan lendir bioluminesen bercahaya biru dari ujung lengannya untuk mengecoh predator lalu segera menghilang ke dalam gelap.',
          },
        ],
      },
      {
        id: 4,
        segments: [
          {
            text: 'Secara fisik, tubuh cumi-cumi vampir berukuran relatif kecil dengan panjang maksimum sekitar 30 sentimeter. Kulitnya lunak seperti agar-agar dan berwarna merah kecokelatan hingga kehitaman sehingga menyamarkannya di kedalaman laut. Sepasang matanya sangat besar—secara proporsional terbesar dibandingkan ukuran tubuh pada kelompok hewan apa pun—dengan diameter mencapai 2,5 sentimeter dan berkilau biru atau merah tergantung pantulan cahaya. Kedelapan lengannya dihubungkan oleh selaput tebal bertekstur seperti jubah, sedangkan permukaan dalam lengannya dilengkapi barisan tonjolan lunak bernama ',
          },
          { text: 'cirri', italic: true, lang: 'en-US' },
          {
            text: ' yang membantu mengumpulkan partikel makanan. Di bagian pangkal mantelnya juga terdapat sepasang sirip kecil berbentuk telinga yang digerakkan halus saat melayang di air.',
          },
        ],
      },
    ],
    questions: [
      {
        number: 11,
        passageId: 'teks-3',
        competency: 'Identifikasi Tujuan Penulis',
        prompt: 'Tujuan penulis menambahkan paragraf terakhir dalam bacaan di atas adalah....',
        options: [
          {
            key: 'A',
            text: 'meyakinkan pembaca agar ikut mendanai ekspedisi pelestarian cumi-cumi vampir.',
          },
          {
            key: 'B',
            text: 'mendeskripsikan ukuran, bentuk tubuh, dan ciri fisik khusus cumi-cumi vampir.',
          },
          {
            key: 'C',
            text: 'menjelaskan sejarah penamaan ilmiah cumi-cumi vampir oleh ilmuwan Jerman.',
          },
          {
            key: 'D',
            text: 'membandingkan pola makan salju laut dengan cara berburu predator laut dalam.',
          },
          {
            key: 'E',
            text: 'membujuk pembaca agar tidak takut terhadap spesies laut yang bernama seram.',
          },
        ],
        correctOption: 'B',
        irt: { a: 1.05, b: -0.6, c: 0.2 },
        explanation: {
          stimulusAnalysis:
            'Paragraf 4 dibuka dengan "Secara fisik, tubuh cumi-cumi vampir berukuran relatif kecil..." lalu merinci warna kulit, mata, lengan berselaput, cirri, dan sirip telinga.',
          reasoning:
            'Identifikasi pola pengembangan paragraf terakhir: apakah persuasif (membujuk), naratif (menceritakan kejadian), atau deskriptif (menggambarkan ciri fisik).',
          formal:
            'Seluruh kalimat dalam paragraf keempat secara konsisten menggambarkan ciri morfologis cumi-cumi vampir: ukuran tubuh (30 cm), tekstur dan warna kulit, proporsi mata, selaput lengan, tonjolan lunak cirri, serta sirip mantel. Tidak ada unsur ajakan atau bujukan persuasif. Oleh sebab itu, tujuannya adalah mendeskripsikan bentuk dan ciri fisik khusus hewan tersebut.',
          fastStrategy:
            'Lihat kalimat pembuka paragraf 4: "Secara fisik...". Kata kerja yang tepat untuk ciri fisik adalah "mendeskripsikan"!',
          whyCorrect:
            'Opsi B paling akurat merangkum fungsi deskriptif paragraf keempat.',
          distractors: {
            A: 'Salah, tidak ada seruan pendanaan ekspedisi.',
            B: 'Benar — seluruh paragraf merinci anatomi dan ciri fisik.',
            C: 'Itu adalah isi kalimat terakhir paragraf 1, bukan paragraf 4.',
            D: 'Makanan salju laut dibahas di paragraf 3.',
            E: 'Tidak ada kalimat persuasi agar pembaca tidak takut.',
          },
          snbtTip:
            'Dalam soal tujuan paragraf, selalu sesuaikan kata kerja utama (mendeskripsikan/menjelaskan/meyakinkan) dengan sifat kalimat-kalimatnya.',
        },
      },
      {
        number: 12,
        passageId: 'teks-3',
        competency: 'Verifikasi Detail Anatomi',
        prompt: 'Manakah kalimat berikut yang tidak mendeskripsikan cumi-cumi vampir menurut bacaan?',
        options: [
          {
            key: 'A',
            text: 'Panjang maksimum tubuhnya mencapai sekitar 30 sentimeter dengan kulit lunak seperti agar-agar.',
          },
          {
            key: 'B',
            text: 'Matanya memiliki proporsi terbesar terhadap ukuran tubuh pada kelompok hewan mana pun.',
          },
          {
            key: 'C',
            text: 'Ia menyemprotkan cairan tinta hitam pekat dari kantong tinta saat menghadapi bahaya.',
          },
          {
            key: 'D',
            text: 'Kedelapan lengannya dihubungkan oleh selaput tebal yang menyerupai jubah.',
          },
          {
            key: 'E',
            text: 'Sirip kecil berbentuk telinga pada pangkal mantel membantu gerakannya melayang di air.',
          },
        ],
        correctOption: 'C',
        irt: { a: 1.25, b: 0.05, c: 0.2 },
        explanation: {
          stimulusAnalysis:
            'Paragraf 3 menyatakan dengan jelas: "hewan ini tidak memiliki kantong tinta seperti cumi-cumi lain." Ia justru mengeluarkan lendir bioluminesen biru.',
          reasoning:
            'Uji setiap pernyataan terhadap fakta paragraf 3 dan 4 untuk menemukan pembalikan fakta.',
          formal:
            'Opsi A, B, D, dan E seluruhnya sesuai dengan rincian paragraf 4. Sebaliknya, opsi C bertentangan secara langsung dengan paragraf 3 yang menyebutkan bahwa cumi-cumi vampir tidak memiliki kantong tinta dan menggantinya dengan awan lendir bioluminesen bercahaya biru.',
          fastStrategy:
            'Cari kontradiksi langsung! Di P3 tertulis "tidak memiliki kantong tinta", jadi opsi C pasti salah.',
          whyCorrect:
            'Opsi C tepat karena membalikkan fakta mengenai ketiadaan kantong tinta pada spesies ini.',
          distractors: {
            A: 'Sesuai dengan kalimat pertama dan kedua paragraf 4.',
            B: 'Sesuai dengan kalimat ketiga paragraf 4.',
            C: 'Benar — ini pernyataan keliru karena cumi-cumi vampir tidak punya kantong tinta.',
            D: 'Sesuai dengan kalimat keempat paragraf 4.',
            E: 'Sesuai dengan kalimat terakhir paragraf 4.',
          },
          snbtTip:
            'Soal jebakan biologi sering membalik kata "tidak memiliki" menjadi "memiliki" atau menukar ciri spesies lain ke spesies yang dibahas.',
        },
      },
      {
        number: 13,
        passageId: 'teks-3',
        competency: 'Identifikasi Fakta Tersurat',
        prompt: 'Fakta tentang cumi-cumi vampir yang sesuai dengan bacaan adalah....',
        options: [
          {
            key: 'A',
            text: 'Hidup di permukaan perairan tropis yang kaya oksigen terlarut dan sinar matahari.',
          },
          {
            key: 'B',
            text: 'Resmi diberi nama ilmiah oleh Carl Chun sebelum ditemukan pada ekspedisi 1898.',
          },
          {
            key: 'C',
            text: 'Mengandalkan serpihan organik bernama salju laut sebagai sumber makanan utamanya.',
          },
          {
            key: 'D',
            text: 'Memiliki tingkat metabolisme tercepat di antara seluruh anggota sefalopoda.',
          },
          {
            key: 'E',
            text: 'Termasuk pemburu agresif yang memangsa ikan-ikan besar di zona minimum oksigen.',
          },
        ],
        correctOption: 'C',
        irt: { a: 1.1, b: -0.4, c: 0.2 },
        explanation: {
          stimulusAnalysis:
            'Paragraf 3 secara eksplisit menegaskan bahwa makanan utama cumi-cumi vampir adalah "salju laut".',
          reasoning:
            'Cocokkan kebenaran lokasi hidup, urutan tahun, metabolisme, dan pola makan pada masing-masing opsi.',
          formal:
            'Opsi A salah karena ia hidup di kedalaman 600–1.200 m (zona minimum oksigen). Opsi B salah karena dideskripsikan tahun 1898 dan baru dinamai resmi pada 1903. Opsi D salah karena metabolismenya paling lambat, bukan tercepat. Opsi E salah karena ia bukan pemburu ganas. Hanya opsi C yang sepenuhnya sesuai dengan paragraf 3.',
          fastStrategy:
            'Eliminasi cepat kata kebalikan: permukaan (salah), sebelum 1898 (salah), tercepat (salah), agresif (salah). Tersisa opsi C!',
          whyCorrect:
            'Opsi C tepat mengutip fakta pola makan dari kalimat kedua paragraf 3.',
          distractors: {
            A: 'Salah — hidup di kedalaman 600–1.200 m dengan oksigen rendah.',
            B: 'Salah — urutan waktunya terbalik (ekspedisi 1898, penamaan resmi 1903).',
            C: 'Benar — sesuai paragraf 3.',
            D: 'Salah — metabolismenya justru paling lambat.',
            E: 'Salah — bukan pemburu ganas.',
          },
          snbtTip:
            'Periksa kronologi tahun dan pasangan antonim (cepat/lambat, permukaan/dalam) saat memverifikasi fakta.',
        },
      },
      {
        number: 14,
        passageId: 'teks-3',
        competency: 'Analisis Klasifikasi Ilmiah',
        prompt:
          'Mengapa cumi-cumi vampir digolongkan tersendiri ke dalam ordo Vampyromorphida?',
        options: [
          {
            key: 'A',
            text: 'Karena ukuran matanya lebih besar daripada seluruh jenis gurita laut dangkal.',
          },
          {
            key: 'B',
            text: 'Karena memiliki kombinasi anatomi purba unik berupa selaput penghubung lengan dan sepasang filamen pengindra yang dapat ditarik masuk.',
          },
          {
            key: 'C',
            text: 'Karena pertama kali ditemukan oleh ilmuwan Jerman pada akhir abad ke-19.',
          },
          {
            key: 'D',
            text: 'Karena hanya mampu memakan bangkai plankton dan lendir sisa di permukaan laut.',
          },
          {
            key: 'E',
            text: 'Karena kulitnya berwarna merah kecokelatan yang dapat memantulkan cahaya biru.',
          },
        ],
        correctOption: 'B',
        irt: { a: 1.2, b: -0.1, c: 0.2 },
        explanation: {
          stimulusAnalysis:
            'Paragraf 2 memuat hubungan sebab-akibat eksplisit ("Para ahli menggolongkannya ke dalam ordo tersendiri karena ia memiliki kombinasi anatomi purba yang unik...").',
          reasoning:
            'Ambil langsung klausa alasan sesudah kata hubung kausal "karena" di paragraf 2.',
          formal:
            'Pada kalimat ketiga paragraf 2 tertulis alasan taksonomis penggolongan spesies ini ke ordo Vampyromorphida: kombinasi anatomi purba yang unik, yakni selaput kulit penghubung di antara delapan lengannya serta sepasang filamen pengindra yang dapat ditarik masuk ke dalam kantong tubuh.',
          fastStrategy:
            'Lompat ke paragraf 2 dan cari kata "karena" tepat setelah istilah "ordo tersendiri". Langsung ketemu opsi B.',
          whyCorrect:
            'Opsi B menyajikan alasan taksonomis yang tersurat di paragraf 2.',
          distractors: {
            A: 'Ukuran mata disebut di paragraf 4, bukan alasan klasifikasi ordo di paragraf 2.',
            B: 'Benar — tepat mengutip alasan kausal pada paragraf 2.',
            C: 'Sejarah penemuan bukan dasar klasifikasi taksonomi.',
            D: 'Makanan utamanya bukan dasar penggolongan ordo tersebut.',
            E: 'Warna kulit adalah ciri kamuflase, bukan alasan taksonomi yang disebutkan.',
          },
          snbtTip:
            'Untuk soal "mengapa", selalu cari kata penanda kausal di sekitar konsep yang ditanyakan: "karena", "sebab", "disebabkan oleh", "akibat".',
        },
      },
      {
        number: 15,
        passageId: 'teks-3',
        competency: 'Identifikasi Ciri Khas',
        prompt: 'Salah satu ciri khas cumi-cumi vampir berdasarkan bacaan adalah....',
        options: [
          {
            key: 'A',
            text: 'mampu menyemburkan cairan tinta hitam yang mematikan bagi predator besar.',
          },
          {
            key: 'B',
            text: 'bertahan hidup di lapisan laut dengan metabolisme paling lambat di antara semua sefalopoda.',
          },
          {
            key: 'C',
            text: 'memiliki dua belas lengan panjang yang seluruhnya dipenuhi kait tulang tajam.',
          },
          {
            key: 'D',
            text: 'hanya dapat dijumpai di perairan kutub dengan kadar oksigen terlarut tinggi.',
          },
          {
            key: 'E',
            text: 'tubuhnya dapat tumbuh melampaui panjang tiga meter di zona gelap samudra.',
          },
        ],
        correctOption: 'B',
        irt: { a: 1.05, b: -0.55, c: 0.2 },
        explanation: {
          stimulusAnalysis:
            'Paragraf 1 menegaskan bahwa "Keistimewaan organisme ini terletak pada kemampuannya bertahan hidup dengan metabolisme paling lambat di antara semua anggota sefalopoda."',
          reasoning:
            'Periksa kata "keistimewaan" atau keunikan yang secara eksplisit dinyatakan teks, sambil mencoret opsi yang memalsukan angka atau lokasi.',
          formal:
            'Paragraf 1 langsung menunjuk keistimewaan cumi-cumi vampir, yaitu kemampuan bertahan hidup dengan metabolisme paling lambat di antara semua sefalopoda. Angka dan sifat pada opsi lain (tinta hitam, dua belas lengan, perairan kutub, panjang tiga meter) seluruhnya bertentangan dengan bacaan.',
          fastStrategy:
            'Cek angka pada distraktor: 12 lengan (seharusnya 8), 3 meter (seharusnya 30 cm), kutub (seharusnya tropis/subtropis). Opsi B jelas benar.',
          whyCorrect:
            'Opsi B sesuai secara presisi dengan kalimat keistimewaan pada paragraf 1.',
          distractors: {
            A: 'Salah, tidak punya kantong tinta.',
            B: 'Benar — disebutkan sebagai keistimewaan di paragraf 1.',
            C: 'Salah, lengannya berjumlah delapan dengan tonjolan lunak cirri.',
            D: 'Salah, hidup di perairan tropis/subtropis beroksigen rendah.',
            E: 'Salah, panjang maksimumnya sekitar 30 sentimeter.',
          },
          snbtTip:
            'Hati-hati pada distraktor yang mengganti satuan (cm → meter) atau bilangan (8 → 12). Selalu cek angka di bacaan!',
        },
      },
    ],
  },
];
