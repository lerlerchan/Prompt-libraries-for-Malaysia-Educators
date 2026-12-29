// Data prompt Bahasa Melayu. Format sama seperti prompts-data.js; lihat docs/CONTRIBUTING.md
const promptsDataBm = {
    categories: [
        {
            id: "umum",
            name: "Prompt Umum",
            description: "Sesuai untuk semua model AI",
            prompts: [
                {
                    id: "bm-umum-1",
                    task: "plan",
                    level: "",
                    exam: [],
                    title: "Rancangan Pengajaran Harian (RPH)",
                    description: "Sediakan RPH lengkap KSSR atau KSSM dalam bentuk jadual.",
                    tags: ["Prompt Umum"],
                    prompt: `Anda adalah guru berpengalaman di Malaysia. Sila bantu saya menyediakan Rancangan Pengajaran Harian (RPH) untuk mata pelajaran [Nama Mata Pelajaran], tajuk [Tajuk], murid Tahun [Tahun].

Keperluan:
- Mengikut format Kurikulum Standard Sekolah Rendah (KSSR) / Kurikulum Standard Sekolah Menengah (KSSM)
- Tempoh: [X] minit
- Mengandungi Standard Kandungan dan Standard Pembelajaran
- Objektif pembelajaran (kognitif, afektif, psikomotor)
- Aktiviti pengajaran dan pembelajaran (Set Induksi, Pembangunan, Penutup)
- Bahan bantu mengajar (BBM)
- Pentaksiran
- Refleksi guru

Sila bentangkan dalam format jadual yang jelas.`
                },
                {
                    id: "bm-umum-2",
                    task: "plan",
                    level: "",
                    exam: [],
                    title: "Rancangan Unit Pengajaran",
                    description: "Rancang satu unit penuh daripada standard hingga pentaksiran.",
                    tags: ["Prompt Umum"],
                    prompt: `Sila reka bentuk satu unit pengajaran untuk [Mata Pelajaran], bertajuk [Tajuk Unit], sesuai untuk murid Tahun [Tahun].

Unit ini perlu mengandungi:
1. Standard Kandungan dan Standard Pembelajaran (KSSR/KSSM)
2. Objektif unit (jangka masa [X] minggu)
3. Pecahan topik mengikut minggu
4. Aktiviti pengajaran yang pelbagai
5. Pentaksiran formatif dan sumatif
6. Aktiviti pengayaan dan pemulihan
7. Nilai murni yang diterapkan
8. Elemen merentas kurikulum (EMK)

Pastikan aktiviti sesuai dengan konteks Malaysia dan melibatkan murid secara aktif.`
                },
                {
                    id: "bm-umum-3",
                    task: "plan",
                    level: "",
                    exam: [],
                    title: "Aktiviti Pembelajaran Interaktif",
                    description: "Dapatkan 5 aktiviti kelas yang melibatkan murid secara aktif.",
                    tags: ["Prompt Umum"],
                    prompt: `Sila cadangkan 5 aktiviti pembelajaran interaktif untuk topik [Tajuk], mata pelajaran [Mata Pelajaran], Tahun [Tahun].

Setiap aktiviti perlu:
- Melibatkan murid secara aktif
- Sesuai untuk bilangan murid: [Bilangan]
- Tempoh masa: [X] minit
- Menggunakan bahan yang mudah didapati
- Merangkumi kemahiran kolaborasi
- Menyeronokkan dan bermakna
- Selaras dengan budaya Malaysia

Sila nyatakan langkah-langkah pelaksanaan dengan jelas.`
                },
                {
                    id: "bm-umum-4",
                    task: "plan",
                    level: "",
                    exam: [],
                    title: "Pembelajaran Berasaskan Projek",
                    description: "Reka projek dengan soalan pencetus, langkah dan penilaian.",
                    tags: ["Prompt Umum"],
                    prompt: `Reka bentuk satu projek pembelajaran untuk [Mata Pelajaran], tema [Tema], sesuai untuk murid Tahun [Tahun].

Projek perlu mengandungi:
1. Pernyataan masalah atau soalan pandu
2. Hasil pembelajaran yang dijangka
3. Fasa projek (perancangan, pelaksanaan, pembentangan)
4. Garis masa [X] minggu
5. Peranan murid dan guru
6. Kaedah pentaksiran (rubrik)
7. Refleksi dan penilaian kendiri
8. Kaitan dengan kehidupan sebenar di Malaysia

Pastikan projek merangsang pemikiran kritis dan kreativiti murid.`
                },
                {
                    id: "bm-umum-5",
                    task: "questions",
                    level: "",
                    exam: [],
                    title: "Pentaksiran Formatif",
                    description: "Pilih cara menyemak kefahaman murid semasa pengajaran.",
                    tags: ["Prompt Umum"],
                    prompt: `Sila cipta pentaksiran formatif untuk topik [Tajuk], mata pelajaran [Mata Pelajaran], Tahun [Tahun].

Sediakan:
1. 3-4 kaedah pentaksiran berbeza (quiz, pemerhatian, perbincangan, dsb)
2. Soalan atau tugasan untuk setiap kaedah
3. Kriteria penilaian atau senarai semak
4. Cara memberi maklum balas segera
5. Cadangan tindakan susulan berdasarkan hasil
6. Pentaksiran yang sesuai untuk murid pelbagai kebolehan

Pentaksiran perlu mengukur pemahaman murid dengan berkesan.`
                },
                {
                    id: "bm-umum-6",
                    task: "questions",
                    level: "",
                    exam: [],
                    title: "Soalan KBAT (Kemahiran Berfikir Aras Tinggi)",
                    description: "Jana 10 soalan KBAT berserta aras kognitif.",
                    tags: ["Prompt Umum"],
                    prompt: `Cipta 10 soalan KBAT untuk topik [Tajuk], mata pelajaran [Mata Pelajaran], Tahun [Tahun].

Keperluan soalan:
- Merangkumi aras Mengaplikasi, Menganalisis, Menilai, dan Mencipta (Taksonomi Bloom)
- 3 soalan mudah, 4 soalan sederhana, 3 soalan mencabar
- Jawapan tidak boleh dijawab dengan hafalan sahaja
- Memerlukan pemikiran kritis dan penaakulan
- Berkaitan dengan situasi kehidupan sebenar di Malaysia
- Sediakan skema jawapan lengkap

Nyatakan aras pemikiran bagi setiap soalan.`
                },
                {
                    id: "bm-umum-7",
                    task: "marking",
                    level: "",
                    exam: [],
                    title: "Rubrik Penilaian",
                    description: "Bina rubrik 4 hingga 5 kriteria untuk sebarang tugasan.",
                    tags: ["Prompt Umum"],
                    prompt: `Sila bina rubrik penilaian untuk [Jenis tugasan/aktiviti], mata pelajaran [Mata Pelajaran], Tahun [Tahun].

Rubrik perlu:
- Mempunyai 4-5 kriteria penilaian
- Setiap kriteria mempunyai 4 tahap pencapaian (Cemerlang, Baik, Memuaskan, Lemah)
- Deskriptor yang jelas untuk setiap tahap
- Pembahagian markah yang munasabah
- Mudah difahami oleh murid
- Boleh digunakan untuk penilaian kendiri

Sila bentangkan dalam format jadual.`
                },
                {
                    id: "bm-umum-8",
                    task: "support",
                    level: "",
                    exam: [],
                    title: "Pembelajaran Berbeza (Differentiated Learning)",
                    description: "Sesuaikan satu tajuk untuk murid pelbagai tahap.",
                    tags: ["Prompt Umum"],
                    prompt: `Dalam kelas saya terdapat murid pelbagai tahap pencapaian. Sila cadangkan strategi pembelajaran berbeza untuk topik [Tajuk], mata pelajaran [Mata Pelajaran], Tahun [Tahun].

Kumpulan murid:
- Kumpulan Pemulihan: Memerlukan sokongan tambahan
- Kumpulan Sederhana: Tahap pencapaian mengikut umur
- Kumpulan Pencapaian Tinggi: Memerlukan cabaran

Untuk setiap kumpulan, sediakan:
1. Objektif pembelajaran yang disesuaikan
2. Bahan pengajaran yang diubah suai
3. Aktiviti pembelajaran yang berbeza
4. Kaedah pentaksiran yang sesuai
5. Tugasan pengayaan/pemulihan

Pastikan semua murid dapat mencapai pembelajaran bermakna.`
                },
                {
                    id: "bm-umum-9",
                    task: "support",
                    level: "",
                    exam: [],
                    title: "Strategi Pemulihan",
                    description: "Rancang bantuan untuk murid yang lemah dalam sesuatu kemahiran.",
                    tags: ["Prompt Umum"],
                    prompt: `Saya mempunyai murid Tahun [Tahun] yang lemah dalam [Mata Pelajaran/Kemahiran tertentu]. Masalah khusus: [Nyatakan masalah].

Sila bantu saya dengan:
1. Mengenal pasti punca kelemahan
2. Merancang aktiviti pemulihan khas (6-8 minggu)
3. Bahan pengajaran yang sesuai
4. Aktiviti hands-on yang mudah dan berkesan
5. Penjajaran kemajuan murid
6. Cara melibatkan ibu bapa dalam pemulihan
7. Motivasi dan galakan untuk murid

Sediakan pelan pemulihan yang praktikal dan berkesan.`
                },
                {
                    id: "bm-umum-10",
                    task: "class",
                    level: "",
                    exam: [],
                    title: "Peraturan dan Rutin Bilik Darjah",
                    description: "Tetapkan peraturan dan rutin harian kelas yang jelas.",
                    tags: ["Prompt Umum"],
                    prompt: `Sila bantu saya mewujudkan peraturan dan rutin bilik darjah untuk murid Tahun [Tahun].

Sediakan:
1. 5-7 peraturan bilik darjah yang jelas dan positif
2. Rutin harian (mula kelas, pertukaran aktiviti, akhir kelas)
3. Isyarat perhatian yang kreatif
4. Sistem ganjaran dan akibat
5. Aktiviti untuk mengajar peraturan kepada murid
6. Poster atau visual yang boleh dipamerkan
7. Cara melibatkan murid dalam menetapkan peraturan

Pastikan peraturan sesuai dengan budaya sekolah di Malaysia.`
                },
                {
                    id: "bm-umum-11",
                    task: "class",
                    level: "",
                    exam: [],
                    title: "Pengurusan Tingkah Laku",
                    description: "Cari punca tingkah laku dan langkah menanganinya.",
                    tags: ["Prompt Umum"],
                    prompt: `Saya menghadapi masalah tingkah laku dalam kelas Tahun [Tahun]. Masalah: [Nyatakan tingkah laku].

Sila cadangkan:
1. Analisis punca tingkah laku
2. Strategi pencegahan
3. Teknik intervensi segera yang positif
4. Pelan pengurusan tingkah laku individu
5. Cara berkomunikasi dengan ibu bapa
6. Aktiviti membina hubungan dengan murid
7. Sokongan dan sumber yang diperlukan

Gunakan pendekatan positif dan menghormati murid.`
                },
                {
                    id: "bm-umum-12",
                    task: "plan",
                    level: "",
                    exam: [],
                    title: "Pengajaran Tatabahasa",
                    description: "Rancang pengajaran tatabahasa dengan contoh dan latihan.",
                    tags: ["Prompt Umum"],
                    prompt: `Sila rancang pengajaran tatabahasa Bahasa Melayu untuk topik [Contoh: Kata Adjektif, Ayat Majmuk, Kata Ganti Nama], sesuai untuk murid Tahun [Tahun].

Perancangan perlu mengandungi:
1. Penjelasan konsep yang mudah difahami
2. Contoh ayat yang berkaitan dengan kehidupan murid
3. Aktiviti latihan (individu dan kumpulan)
4. Permainan bahasa yang menyeronokkan
5. Latihan aplikasi dalam penulisan
6. Pentaksiran pemahaman
7. Lembaran kerja yang boleh digunakan

Gunakan pendekatan yang menarik, bukan sekadar hafalan.`
                },
                {
                    id: "bm-umum-13",
                    task: "plan",
                    level: "",
                    exam: [],
                    title: "Pengajaran Penulisan Karangan",
                    description: "Ajar karangan daripada ciri, rangka hingga contoh.",
                    tags: ["Prompt Umum"],
                    prompt: `Bantu saya mengajar penulisan karangan [Jenis: Narasi/Deskriptif/Ekspositori/Argumentatif] kepada murid Tahun [Tahun].

Sila sediakan:
1. Penjelasan ciri-ciri jenis karangan
2. Contoh karangan model (150-300 patah perkataan)
3. Rangka karangan atau peta minda
4. Aktiviti pra-penulisan (brainstorming, outlining)
5. Panduan langkah-langkah penulisan
6. Checklist penyemakan kendiri
7. Rubrik penilaian karangan
8. Tips penambahbaikan penulisan

Fokus kepada proses penulisan, bukan hanya hasil.`
                },
                {
                    id: "bm-umum-14",
                    task: "plan",
                    level: "",
                    exam: [],
                    title: "Pengajaran Sastera (KOMSAS)",
                    description: "Rancang pengajaran teks KOMSAS: sinopsis, tema dan aktiviti.",
                    tags: ["Prompt Umum"],
                    prompt: `Sila rancang pengajaran untuk teks sastera [Tajuk Teks], genre [Novel/Cerpen/Puisi/Drama], Tahun [Tahun].

Perancangan mengandungi:
1. Sinopsis atau ringkasan teks
2. Tema dan persoalan utama
3. Analisis watak, latar, plot
4. Nilai murni dan pengajaran
5. Aktiviti pemahaman (soalan dan perbincangan)
6. Aktiviti kreatif (lakonan, penulisan alternatif, dsb)
7. Kaitan dengan kehidupan murid
8. Soalan pentaksiran (literal, inferensi, aplikasi)

Jadikan pembelajaran sastera menarik dan bermakna.`
                },
                {
                    id: "bm-umum-15",
                    task: "plan",
                    level: "",
                    exam: [],
                    title: "Kemahiran Lisan",
                    description: "Reka aktiviti bercerita, pidato, perbahasan atau pembentangan.",
                    tags: ["Prompt Umum"],
                    prompt: `Reka bentuk aktiviti untuk meningkatkan kemahiran lisan murid Tahun [Tahun], fokus kepada [Contoh: bercerita, perbahasan, pidato, pembentangan].

Aktiviti perlu:
1. Objektif kemahiran lisan yang jelas
2. Topik yang sesuai dan menarik
3. Persediaan dan latihan
4. Format pembentangan atau aktiviti
5. Kriteria penilaian (rubrik)
6. Aktiviti sokongan untuk murid pemalu
7. Cara memberi maklum balas membina
8. Peluang untuk latihan berulang

Bantu murid membina keyakinan dalam bertutur.`
                }
            ]
        },
        {
            id: "gemini",
            name: "Prompt untuk Google Gemini",
            description: "Gambar, cerita, kad imbasan dan infografik",
            prompts: [
                {
                    id: "bm-gemini-1",
                    task: "plan",
                    level: "",
                    exam: [],
                    tool: "Gemini",
                    title: "Analisis Imej untuk Pembelajaran",
                    description: "Muat naik gambar dan jadikannya aktiviti pembelajaran.",
                    tags: ["Google Gemini"],
                    prompt: `[Muat naik imej] Sila analisis imej ini dan bantu saya mereka bentuk aktiviti pembelajaran untuk Tahun [Tahun], mata pelajaran [Mata Pelajaran].

Sediakan:
1. Deskripsi terperinci imej
2. Konsep pembelajaran yang boleh diajar menggunakan imej ini
3. Soalan perbincangan (dari mudah ke sukar)
4. Aktiviti hands-on berkaitan imej
5. Tugasan kreatif (melukis, menulis, membuat model)
6. Cara mengaitkan dengan kurikulum KSSR/KSSM
7. Pentaksiran pemahaman

Manfaatkan imej sebagai alat pembelajaran yang berkesan.`
                },
                {
                    id: "bm-gemini-2",
                    task: "plan",
                    level: "",
                    exam: [],
                    tool: "Gemini",
                    title: "Penjanaan Cerita Interaktif",
                    description: "Cipta cerita interaktif mengikut tema dan nilai.",
                    tags: ["Google Gemini"],
                    prompt: `Cipta satu cerita interaktif Bahasa Melayu untuk murid Tahun [Tahun], tema [Tema], yang boleh digunakan untuk pengajaran [Kemahiran/Nilai].

Cerita perlu:
1. Watak yang menarik (sesuai dengan budaya Malaysia)
2. Latar yang dikenali oleh murid
3. Plot yang menarik dengan konflik dan penyelesaian
4. Dialog yang semula jadi
5. Panjang: [300-500] patah perkataan
6. Menyemai nilai murni: [Nyatakan nilai]
7. Titik keputusan untuk murid membuat pilihan
8. Beberapa pengakhiran alternatif
9. Soalan refleksi selepas cerita

Jadikan cerita sebagai alat pengajaran yang berkesan dan menyeronokkan.`
                },
                {
                    id: "bm-gemini-3",
                    task: "plan",
                    level: "",
                    exam: [],
                    tool: "Gemini",
                    title: "Penjana Kad Imbasan (Flashcard)",
                    description: "Hasilkan 20 kad imbasan soalan dan jawapan.",
                    tags: ["Google Gemini"],
                    prompt: `Cipta set kad imbasan untuk topik [Tajuk], mata pelajaran [Mata Pelajaran], Tahun [Tahun].

Sediakan 20 kad dengan:
1. Soalan/istilah di hadapan
2. Jawapan/definisi di belakang
3. Pelbagai jenis soalan (definisi, contoh, aplikasi, gambar rajah)
4. Susunan dari mudah ke sukar
5. Gunakan bahasa yang mudah difahami
6. Tambah tips ingatan atau mnemonic jika sesuai
7. Format yang boleh dicetak atau digunakan secara digital

Kad perlu membantu murid mengingat dan memahami dengan berkesan.`
                },
                {
                    id: "bm-gemini-4",
                    task: "visuals",
                    level: "",
                    exam: [],
                    tool: "Gemini",
                    title: "Reka Bentuk Infografik Pembelajaran",
                    description: "Susun maklumat dan reka letak infografik untuk satu konsep.",
                    tags: ["Google Gemini"],
                    prompt: `Bantu saya mereka bentuk infografik untuk menerangkan [Konsep/Topik], mata pelajaran [Mata Pelajaran], Tahun [Tahun].

Sediakan:
1. Organisasi maklumat (hierarki, aliran, perbandingan)
2. Teks yang ringkas dan padat
3. Cadangan visual (ikon, warna, bentuk)
4. Data atau statistik (jika berkaitan)
5. Langkah-langkah atau proses
6. Contoh atau aplikasi
7. Deskripsi elemen grafik yang perlu ada
8. Layout dan susunan

Pastikan infografik mudah difahami dan menarik secara visual.`
                }
            ]
        },
        {
            id: "ilmu",
            name: "Prompt untuk ILMU (YTL Labs)",
            description: "Konteks kurikulum dan peperiksaan Malaysia",
            prompts: [
                {
                    id: "bm-ilmu-1",
                    task: "plan",
                    level: "",
                    exam: [],
                    tool: "ILMU",
                    title: "Rancangan Mengikut Kurikulum Malaysia",
                    description: "Rancang satu unit lengkap mengikut kurikulum Malaysia.",
                    tags: ["ILMU (YTL Labs)"],
                    prompt: `Sila gunakan pengetahuan anda tentang sistem pendidikan Malaysia untuk merancang satu unit pembelajaran lengkap.

Mata Pelajaran: [Mata Pelajaran]
Tahun: [Tahun]
Topik: [Topik]
Tempoh: [X] minggu

Sediakan:
1. Standard Kandungan dan Standard Pembelajaran (rujuk DSKP terkini)
2. Objektif pembelajaran terperinci
3. Aktiviti harian (selaras dengan budaya sekolah Malaysia)
4. Pentaksiran formatif dan sumatif
5. Integrasi teknologi yang ada di sekolah Malaysia
6. Elemen PAK-21 dan KBAT
7. Nilai murni yang relevan
8. Bahan dan sumber yang mudah didapati di Malaysia

Pastikan perancangan realistik untuk konteks sekolah Malaysia.`
                },
                {
                    id: "bm-ilmu-2",
                    task: "questions",
                    level: "secondary",
                    exam: ["spm","uasa"],
                    tool: "ILMU",
                    title: "Soalan Gaya Peperiksaan Malaysia",
                    description: "Cipta soalan gaya UASA, SPM atau STPM mengikut bahagian.",
                    tags: ["ILMU (YTL Labs)"],
                    prompt: `Cipta soalan peperiksaan gaya [UASA/PT3/SPM/STPM] untuk mata pelajaran [Mata Pelajaran], topik [Topik].

Format soalan:
- Bahagian A: Objektif (soalan aneka pilihan)
- Bahagian B: Subjektif (soalan struktur)
- Bahagian C: Esei atau soalan berdasarkan stimulus

Keperluan:
1. Format mengikut lembaga peperiksaan Malaysia
2. Tahap kesukaran yang sesuai
3. Pecahan markah yang betul
4. Soalan merangkumi seluruh topik
5. Masa yang disyorkan
6. Skema jawapan lengkap dengan peruntukan markah
7. Cadangan jawapan murid (cemerlang, sederhana, lemah)

Pastikan soalan autentik dan mengikut standard peperiksaan sebenar.`
                },
                {
                    id: "bm-ilmu-3",
                    task: "parents",
                    level: "",
                    exam: [],
                    tool: "ILMU",
                    title: "Panduan Ibu Bapa (Bahasa Melayu)",
                    description: "Tulis surat atau panduan untuk ibu bapa tentang sesuatu isu.",
                    tags: ["ILMU (YTL Labs)"],
                    prompt: `Tulis surat atau panduan untuk ibu bapa murid Tahun [Tahun] tentang [Topik/Isu].

Contoh topik:
- Cara membantu anak belajar di rumah
- Persediaan peperiksaan
- Perkembangan pembelajaran anak
- Program sekolah yang akan datang
- Isu tingkah laku atau pembelajaran

Surat/panduan perlu:
1. Bahasa formal tetapi mesra
2. Jelas dan mudah difahami
3. Memberikan maklumat praktikal
4. Cadangan konkrit untuk ibu bapa
5. Nada positif dan menggalakkan
6. Panjang 1-2 halaman
7. Format surat rasmi sekolah Malaysia

Hormati dan libatkan ibu bapa sebagai rakan kongsi dalam pendidikan.`
                },
                {
                    id: "bm-ilmu-4",
                    task: "admin",
                    level: "",
                    exam: [],
                    tool: "ILMU",
                    title: "Perancangan Aktiviti Kokurikulum",
                    description: "Rancang aktiviti kelab, unit beruniform atau sukan.",
                    tags: ["ILMU (YTL Labs)"],
                    prompt: `Rancang aktiviti kokurikulum untuk [Nama Kelab/Unit Beruniform/Sukan], sesuai untuk murid Tahun [Tahun].

Perancangan perlu:
1. Objektif aktiviti (kemahiran, nilai, pengetahuan)
2. Aktiviti sepanjang [X] bulan
3. Jadual dan garis masa
4. Sumber dan bahan diperlukan
5. Peranan guru penasihat dan murid
6. Kaedah penilaian pencapaian
7. Rancangan untuk pertandingan atau persembahan
8. Bajet dan sumber kewangan
9. Keselamatan dan pengurusan risiko

Pastikan aktiviti menyokong perkembangan holistik murid.`
                }
            ]
        },
        {
            id: "peperiksaan",
            name: "Peperiksaan",
            description: "Kertas soalan, skema jawapan dan ulang kaji",
            prompts: [
                {
                    id: "bm-peperiksaan-1",
                    task: "questions",
                    level: "secondary",
                    exam: ["spm","uasa"],
                    title: "Penjana Kertas Soalan",
                    description: "Bina satu set kertas soalan lengkap untuk peperiksaan.",
                    tags: ["Peperiksaan"],
                    prompt: `Sila buat satu set kertas soalan untuk [Mata Pelajaran], Tahun [Tahun], sesuai untuk [UASA/Pentaksiran Pertengahan Tahun/Percubaan SPM/STPM].

Keperluan kertas soalan:
- Masa: [X] jam [X] minit
- Jumlah markah: [X] markah
- Format: [Objektif/Struktur/Esei]
- Bahagian A: [X] markah
- Bahagian B: [X] markah
- Bahagian C: [X] markah (jika ada)
- Topik yang diliputi: [Senaraikan topik]
- Tahap kesukaran: Mudah [%], Sederhana [%], Sukar [%]

Sediakan:
1. Kertas soalan lengkap dengan arahan
2. Skema jawapan terperinci
3. Peruntukan markah untuk setiap soalan
4. Cadangan jawapan murid pada pelbagai tahap
5. Objektif setiap soalan (kemahiran yang diuji)`
                },
                {
                    id: "bm-peperiksaan-2",
                    task: "marking",
                    level: "",
                    exam: [],
                    title: "Skema Jawapan dan Peruntukan Markah",
                    description: "Sediakan skema jawapan dan agihan markah bagi soalan anda.",
                    tags: ["Peperiksaan"],
                    prompt: `Ini adalah soalan peperiksaan [Mata Pelajaran]. Sila sediakan skema jawapan yang lengkap.

Soalan: [Tampal soalan di sini]
Jumlah markah: [X] markah

Sila sediakan:
1. Jawapan lengkap dan tepat
2. Peruntukan markah untuk setiap bahagian jawapan
3. Kata kunci yang mesti ada dalam jawapan
4. Jawapan alternatif yang boleh diterima
5. Kesalahan biasa murid untuk soalan ini
6. Panduan pemeriksa (marking guide)
7. Contoh jawapan murid (tinggi, sederhana, rendah)

Pastikan skema jawapan adil dan jelas untuk pemeriksa.`
                },
                {
                    id: "bm-peperiksaan-3",
                    task: "marking",
                    level: "",
                    exam: [],
                    title: "Analisis Kesilapan dan Pemulihan",
                    description: "Analisis kesilapan lazim kelas dan rancang pemulihan.",
                    tags: ["Peperiksaan"],
                    prompt: `Berikut adalah keputusan ujian kelas saya untuk [Mata Pelajaran], [Topik].

Data keputusan:
- Soalan 1: [X]% murid salah, kesilapan biasa: [Nyatakan]
- Soalan 2: [X]% murid salah, kesilapan biasa: [Nyatakan]
- Soalan 3: [X]% murid salah, kesilapan biasa: [Nyatakan]

Sila bantu saya:
1. Menganalisis punca kesilapan (salah faham konsep? kesilapan ceroboh? kurang latihan?)
2. Mengenal pasti jurang pembelajaran
3. Merancang sesi pemulihan [X] minit
4. Menyediakan aktiviti pemulihan yang berkesan
5. Mencipta soalan latihan tambahan
6. Strategi untuk mengelakkan kesilapan yang sama
7. Cara memantau kemajuan murid

Fokus kepada pemahaman konsep, bukan hanya mendapatkan jawapan betul.`
                },
                {
                    id: "bm-peperiksaan-4",
                    task: "questions",
                    level: "secondary",
                    exam: ["spm","uasa"],
                    title: "Latih Tubi Soalan KBAT",
                    description: "Dapatkan 15 soalan KBAT untuk persediaan peperiksaan.",
                    tags: ["Peperiksaan"],
                    prompt: `Cipta satu set 15 soalan KBAT untuk persediaan [UASA/PT3/SPM/STPM], mata pelajaran [Mata Pelajaran], topik [Topik].

Soalan perlu:
1. Aras Mengaplikasi: 5 soalan
2. Aras Menganalisis: 5 soalan
3. Aras Menilai/Mencipta: 5 soalan
4. Format soalan pelbagai (objektif, struktur, esei)
5. Berdasarkan stimulus (teks, gambar, jadual, graf)
6. Konteks Malaysia dan situasi kehidupan sebenar
7. Merentasi pelbagai subtopik

Sediakan:
- Soalan lengkap dengan stimulus
- Jawapan penuh dengan huraian
- Petua menjawab untuk setiap soalan
- Tahap kesukaran setiap soalan

Soalan perlu mencabar pemikiran murid tetapi adil.`
                },
                {
                    id: "bm-peperiksaan-5",
                    task: "plan",
                    level: "secondary",
                    exam: ["spm"],
                    title: "Panduan Persediaan Peperiksaan",
                    description: "Sediakan panduan ulang kaji dan strategi menjawab.",
                    tags: ["Peperiksaan"],
                    prompt: `Buat panduan persediaan peperiksaan [SPM/STPM/O-Level/A-Level] untuk mata pelajaran [Mata Pelajaran].

Panduan perlu merangkumi:
1. Ringkasan topik penting (dengan berat markah)
2. Format kertas peperiksaan
3. Jenis soalan yang kerap keluar
4. Teknik menjawab untuk setiap bahagian
5. Jadual waktu kajian (3 bulan sebelum peperiksaan)
6. Senarai semak topik untuk semakan
7. Strategi mengurus masa semasa peperiksaan
8. Tips mengatasi kebimbangan peperiksaan
9. Sumber rujukan yang disyorkan
10. Contoh soalan tahun-tahun lepas (trend)

Panduan perlu praktikal dan mudah diikuti oleh murid.`
                },
                {
                    id: "bm-peperiksaan-6",
                    task: "marking",
                    level: "",
                    exam: [],
                    title: "Rubrik Pentaksiran Berasaskan Sekolah (PBS)",
                    description: "Bina rubrik PBS mengikut standard pembelajaran.",
                    tags: ["Peperiksaan"],
                    prompt: `Bina rubrik PBS untuk [Jenis tugasan], mata pelajaran [Mata Pelajaran], Tahun [Tahun].

Mengikut format PBS Malaysia:
1. Tajuk tugasan dan objektif
2. Standard Pembelajaran yang dinilai
3. 4-5 kriteria penilaian
4. 6 tahap pencapaian (1-6) atau band (A-E)
5. Deskriptor prestasi untuk setiap tahap
6. Cara pengumpulan bukti
7. Catatan guru dan maklum balas
8. Rekod pencapaian murid

Sila bentangkan dalam format jadual PBS yang standard.

Rubrik perlu membantu guru menilai dengan saksama dan murid faham jangkaan.`
                }
            ]
        },
        {
            id: "kbat",
            name: "KBAT dan PAK-21",
            description: "Kemahiran berfikir dan pembelajaran abad ke-21",
            prompts: [
                {
                    id: "bm-kbat-1",
                    task: "plan",
                    level: "",
                    exam: [],
                    title: "Aktiviti Kemahiran Berfikir Aras Tinggi (KBAT)",
                    description: "Reka satu aktiviti KBAT dengan objektif yang jelas.",
                    tags: ["KBAT dan PAK-21"],
                    prompt: `Reka bentuk satu aktiviti KBAT untuk topik [Tajuk], mata pelajaran [Mata Pelajaran], Tahun [Tahun].

Aktiviti perlu:
1. Objektif KBAT yang jelas (mengaplikasi/menganalisis/menilai/mencipta)
2. Masalah atau situasi yang kompleks
3. Pelbagai penyelesaian yang mungkin
4. Memerlukan penaakulan dan justifikasi
5. Galakan pemikiran kritis dan kreatif
6. Kerja kumpulan atau perbincangan
7. Soalan panduan untuk guru
8. Cara menilai pemikiran murid (bukan hanya jawapan akhir)

Pastikan aktiviti mencabar tetapi sesuai dengan tahap murid.`
                },
                {
                    id: "bm-kbat-2",
                    task: "plan",
                    level: "",
                    exam: [],
                    title: "Pembelajaran Abad Ke-21 (PAK-21)",
                    description: "Rancang pengajaran dengan elemen PAK-21.",
                    tags: ["KBAT dan PAK-21"],
                    prompt: `Rancang pengajaran bertema PAK-21 untuk [Mata Pelajaran], topik [Topik], Tahun [Tahun].

Integrasikan elemen PAK-21:
1. **Komunikasi**: Aktiviti berkongsi idea dan berkolaborasi
2. **Kolaborasi**: Kerja berpasukan yang berkesan
3. **Pemikiran Kritis**: Soalan KBAT dan penyelesaian masalah
4. **Kreativiti**: Penjanaan idea dan inovasi
5. **Teknologi**: Penggunaan alat digital (sesuai dengan sumber sekolah)
6. **Pembelajaran Kendiri**: Murid ambil inisiatif dalam pembelajaran

Sediakan:
- Aktiviti pembelajaran untuk setiap elemen
- Peranan guru sebagai fasilitator
- Cara penilaian holistik
- Refleksi murid

Pembelajaran perlu berpusatkan murid dan bermakna.`
                },
                {
                    id: "bm-kbat-3",
                    task: "questions",
                    level: "",
                    exam: [],
                    title: "Soalan Terbuka dan Perbincangan",
                    description: "Cipta 8 hingga 10 soalan terbuka untuk perbincangan kelas.",
                    tags: ["KBAT dan PAK-21"],
                    prompt: `Cipta 8-10 soalan terbuka untuk merangsang perbincangan kelas tentang [Topik], mata pelajaran [Mata Pelajaran], Tahun [Tahun].

Soalan perlu:
1. Tiada jawapan betul atau salah yang mutlak
2. Mendorong pelbagai perspektif
3. Berkaitan dengan pengalaman murid
4. Mengaitkan dengan isu semasa atau nilai
5. Memerlukan justifikasi dan alasan
6. Merangsang pemikiran kritis
7. Sesuai untuk perbincangan kumpulan kecil atau kelas

Untuk setiap soalan, sediakan:
- Objektif perbincangan
- Soalan susulan untuk memperdalam pemikiran
- Cara mengurus perbincangan
- Kesimpulan atau refleksi yang dijangka`
                },
                {
                    id: "bm-kbat-4",
                    task: "plan",
                    level: "",
                    exam: [],
                    title: "Aktiviti Penyelesaian Masalah",
                    description: "Reka tugasan menyelesaikan masalah daripada situasi sebenar.",
                    tags: ["KBAT dan PAK-21"],
                    prompt: `Reka bentuk satu aktiviti penyelesaian masalah untuk [Mata Pelajaran], Tahun [Tahun].

Senario masalah:
[Nyatakan masalah kompleks yang berkaitan dengan topik dan kehidupan sebenar di Malaysia]

Aktiviti mengandungi:
1. Pernyataan masalah yang jelas
2. Maklumat dan data yang diperlukan
3. Kekangan atau syarat
4. Langkah penyelesaian masalah (define, plan, execute, reflect)
5. Pelbagai strategi penyelesaian yang mungkin
6. Cara membentang penyelesaian
7. Kriteria penilaian (proses dan hasil)
8. Refleksi pembelajaran

Masalah perlu realistik dan menggalakkan pemikiran kreatif.`
                }
            ]
        },
        {
            id: "infografik",
            name: "Infografik",
            description: "Prompt untuk menjana gambar",
            prompts: [
                {
                    id: "bm-infografik-1",
                    task: "visuals",
                    level: "secondary",
                    exam: [],
                    tool: "NanoBanana Pro",
                    title: "Infografik Resipi Jemput-Jemput Pisang (by LerLerChan)",
                    description: "Contoh prompt infografik resipi langkah demi langkah.",
                    tags: ["Infografik"],
                    image: "../assets/jemput2Resipi.jpg",
                    prompt: `Cipta satu imej infografik langkah demi langkah mengenai cara memasak jemput-jemput pisang dalam Bahasa Melayu, bertujuan untuk pembelajaran pelajar sekolah menengah dalam mata pelajaran Kemahiran Hidup. Format 16:9`
                },
                {
                    id: "bm-infografik-2",
                    task: "visuals",
                    level: "",
                    exam: [],
                    tool: "NanoBanana Pro",
                    title: "Templat Gambar Rajah Aliran",
                    description: "Lukis carta alir untuk sesuatu proses atau konsep.",
                    tags: ["Infografik"],
                    prompt: `Cipta satu infografik gambar rajah aliran yang jelas untuk [Proses/Konsep] yang sesuai untuk pelajar [Tahun].

Keperluan:
1. Tajuk: [Nama proses]
2. Aliran yang jelas dari kiri ke kanan atau atas ke bawah
3. [X] langkah utama yang berlabel dan bernombor dengan jelas
4. Titik keputusan (jika/maka) ditanda dengan bentuk berlian
5. Titik mula dan tamat yang jelas dikenali
6. Gunakan warna berbeza untuk membezakan jenis langkah
7. Ikon atau elemen visual ringkas untuk setiap langkah
8. Reka bentuk moden yang sesuai untuk pendidikan
9. Format: 16:9 lebar skrin

Buat infografik yang menarik secara visual dan mudah diikuti, sesuai untuk paparan kelas atau pembelajaran digital.`
                },
                {
                    id: "bm-infografik-3",
                    task: "visuals",
                    level: "",
                    exam: [],
                    tool: "NanoBanana Pro",
                    title: "Janaan Peta Minda",
                    description: "Lukis peta minda untuk satu topik utama.",
                    tags: ["Infografik"],
                    prompt: `Cipta satu infografik peta minda yang indah untuk [Topik Utama] yang sesuai untuk pelajar [Tahun].

Keperluan peta minda:
1. Konsep utama ditunjukkan dengan jelas di tengah
2. [X] cawangan utama yang memancar dari pusat
3. 2-3 cawangan sub di bawah setiap cawangan utama
4. Organisasi hierarki dari umum ke spesifik
5. Gunakan warna berbeza untuk setiap cawangan utama
6. Sertakan ikon atau elemen visual kecil
7. Susun dengan rapi dan teratur
8. Tipografi yang jelas dan mudah dibaca
9. Format: 16:9 atau segi empat

Peta minda harus membantu menggambarkan bagaimana idea berbeza berhubung dengan konsep utama, sempurna untuk mengkaji atau persembahan kelas.`
                },
                {
                    id: "bm-infografik-4",
                    task: "visuals",
                    level: "",
                    exam: [],
                    tool: "NanoBanana Pro",
                    title: "Janaan Carta Perbandingan",
                    description: "Lukis carta perbandingan antara dua konsep.",
                    tags: ["Infografik"],
                    prompt: `Cipta satu infografik perbandingan yang jelas dan menarik untuk [Konsep A] lawan [Konsep B] yang sesuai untuk pelajar [Tahun].

Kandungan untuk dibanding:
- Konsep A: [Huraian]
- Konsep B: [Huraian]
- Faktor perbandingan: [Senaraikan 4-6 aspek seperti ciri, kebaikan/keburukan, aplikasi, dsb.]

Keperluan infografik:
1. Susun sebelah menyebelah untuk perbandingan mudah
2. Gunakan warna berbeza untuk setiap konsep
3. Label dan ikon yang jelas untuk setiap faktor
4. Sorot persamaan di tengah atau dengan elemen penghubung
5. Perbezaan ditanda dengan jelas
6. Sertakan 1-2 contoh yang relevan untuk setiap konsep
7. Reka bentuk profesional dan moden
8. Tipografi bersih dan jarak yang teratur
9. Format: 16:9 lebar skrin

Perbandingan sepatutnya memudahkan pelajar memahami perbezaan dan persamaan utama sekali pandang.`
                }
            ]
        },
        {
            id: "mpt4",
            name: "MPT4: Matriks Pembelajaran Tahun 4",
            description: "Persediaan, diagnostik dan susulan MPT4",
            prompts: [
                {
                    id: "bm-mpt4-01",
                    task: "admin",
                    level: "primary",
                    exam: ["mpt4"],
                    title: "Memahami MPT4 dan Instrumennya",
                    description: "Tukarkan panduan awam kepada taklimat guru yang jelas dan bersumber.",
                    tags: ["MPT4","Panduan","Tahun 4","Pentaksiran"],
                    prompt: `Bantu guru Tahun 4 di Malaysia berkaitan MPT4 (Matriks Pembelajaran Tahun 4). Gunakan [Panduan Awam Disahkan] dan [Konteks Sekolah]. Bahan aktiviti ialah sokongan bilik darjah, bukan instrumen rasmi atau ramalan ujian. Jangan minta atau muat naik bahan TERHAD.

Sediakan taklimat [Mata Pelajaran] berdasarkan [Panduan Instrumen Awam]. Jelaskan pentaksiran standard kebangsaan, literasi, numerasi, kompetensi pembelajaran dan Pentaksiran untuk Pembelajaran. Terangkan bahawa MPT4 bukan pengganti UPSR/PT3. Hasilkan jadual tujuan, ciri instrumen yang disokong sumber, implikasi bilik darjah dan bahagian rujukan, diikuti lima soalan guru. Bezakan ketetapan rasmi daripada cadangan pengajaran; jangan lengkapkan bilangan item atau spesifikasi tanpa bukti.

Gunakan data sintetik atau agregat sahaja; jangan masukkan nama murid, nombor kad pengenalan atau rekod peribadi. Cipta soalan asli sahaja; jangan salin kertas peperiksaan lepas atau teks buku. Jika butiran rasmi tiada, nyatakan UNVERIFIED dan tanya guru sebelum meneruskan bahagian berkaitan. Akhiri dengan peringatan supaya guru menyemak ketepatan, kesesuaian dan penjajaran sebelum digunakan.

Rujukan: Soalan Lazim Matriks Pembelajaran (Lembaga Peperiksaan), S1–5, S8, S10; Panduan Pengurusan Matriks Pembelajaran, bahagian 4, 6.`
                },
                {
                    id: "bm-mpt4-02",
                    task: "admin",
                    level: "primary",
                    exam: ["mpt4"],
                    title: "Meneliti Panduan Pengurusan MPT4",
                    description: "Kenal pasti tugas mengikut peranan dan perkara yang perlu dirujuk kepada pentadbir.",
                    tags: ["MPT4","Pengurusan","Peranan","Tahun 4"],
                    prompt: `Bantu guru Tahun 4 di Malaysia berkaitan MPT4 (Matriks Pembelajaran Tahun 4). Gunakan [Panduan Awam Disahkan] dan [Konteks Sekolah]. Bahan aktiviti ialah sokongan bilik darjah, bukan instrumen rasmi atau ramalan ujian. Jangan minta atau muat naik bahan TERHAD.

Untuk [Peranan Petugas], ringkaskan [Bahagian Panduan Pengurusan Awam] sebagai senarai semak sebelum, semasa dan selepas pentaksiran. Liputi semakan pendaftaran, pentadbiran, penyelarasan penskoran, perekodan, pelaporan dan kerahsiaan setakat disokong sumber. Nyatakan peranan bertanggungjawab, bukti tindakan dan bahagian rujukan bagi setiap baris. Bezakan tugas sekolah daripada tanggungjawab LP. Akhiri dengan soalan untuk [Peranan Penyelaras Sekolah], terutama jika arahan bercanggah; jangan mereka tarikh akhir atau menggantikan panduan rasmi.

Gunakan data sintetik atau agregat sahaja; jangan masukkan nama murid, nombor kad pengenalan atau rekod peribadi. Cipta soalan asli sahaja; jangan salin kertas peperiksaan lepas atau teks buku. Jika butiran rasmi tiada, nyatakan UNVERIFIED dan tanya guru sebelum meneruskan bahagian berkaitan. Akhiri dengan peringatan supaya guru menyemak ketepatan, kesesuaian dan penjajaran sebelum digunakan.

Rujukan: Panduan Pengurusan Matriks Pembelajaran, bahagian 5, 7–12.`
                },
                {
                    id: "bm-mpt4-03",
                    task: "plan",
                    level: "primary",
                    exam: ["mpt4"],
                    title: "Persediaan Murid yang Tenang dan Bermakna",
                    description: "Bina keyakinan melalui rutin pembelajaran menyeluruh tanpa latih tubi soalan ramalan.",
                    tags: ["MPT4","Kesiapsiagaan","Kesejahteraan","Literasi"],
                    prompt: `Bantu guru Tahun 4 di Malaysia berkaitan MPT4 (Matriks Pembelajaran Tahun 4). Gunakan [Panduan Awam Disahkan] dan [Konteks Sekolah]. Bahan aktiviti ialah sokongan bilik darjah, bukan instrumen rasmi atau ramalan ujian. Jangan minta atau muat naik bahan TERHAD.

Reka [Bilangan Sesi] sesi bagi [Mata Pelajaran dan Kemahiran], menggunakan [Minit dan Bahan Tersedia] serta [Keperluan Sokongan Bahasa Agregat]. Sertakan membaca arahan, menerangkan penaakulan, menyemak kerja dan meminta bantuan. Hasilkan jadual objektif, aktiviti tanpa tekanan, pemerhatian guru dan penyesuaian. Tambah penerangan yang menenangkan murid serta rutin di rumah. Gunakan pelbagai situasi harian Malaysia; elakkan pemeringkatan, soalan ramalan atau penyempitan kurikulum kepada ujian.

Gunakan data sintetik atau agregat sahaja; jangan masukkan nama murid, nombor kad pengenalan atau rekod peribadi. Cipta soalan asli sahaja; jangan salin kertas peperiksaan lepas atau teks buku. Jika butiran rasmi tiada, nyatakan UNVERIFIED dan tanya guru sebelum meneruskan bahagian berkaitan. Akhiri dengan peringatan supaya guru menyemak ketepatan, kesesuaian dan penjajaran sebelum digunakan.

Rujukan: Soalan Lazim Matriks Pembelajaran (Lembaga Peperiksaan), S1–3; Penataran Matriks Pembelajaran, slaid 5.`
                },
                {
                    id: "bm-mpt4-04",
                    task: "questions",
                    level: "primary",
                    exam: ["mpt4"],
                    title: "Aktiviti Diagnostik Literasi Asli",
                    description: "Hasilkan tugasan membaca dan menulis ringkas untuk mengesan keperluan sokongan.",
                    tags: ["MPT4","Literasi","Diagnostik","Item Asli"],
                    prompt: `Bantu guru Tahun 4 di Malaysia berkaitan MPT4 (Matriks Pembelajaran Tahun 4). Gunakan [Panduan Awam Disahkan] dan [Konteks Sekolah]. Bahan aktiviti ialah sokongan bilik darjah, bukan instrumen rasmi atau ramalan ujian. Jangan minta atau muat naik bahan TERHAD.

Cipta [Bilangan Item] tugasan literasi dalam [Bahasa Pengantar] bagi [Kemahiran Pembelajaran Disahkan]. Tulis petikan pendek baharu berlatarkan [Konteks Malaysia]. Sertakan mendapatkan maklumat, menjelaskan makna dan respons bertulis ringkas jika sesuai dengan kemahiran tersebut. Hasilkan petikan, tugasan bernombor, cadangan jawapan dan jadual kemahiran/eviden/salah faham. Tambah sokongan lisan serta tugasan susulan baharu. Labelkan sebagai diagnostik bilik darjah, bukan item LP; jangan tentukan gred rasmi daripada hasilnya.

Gunakan data sintetik atau agregat sahaja; jangan masukkan nama murid, nombor kad pengenalan atau rekod peribadi. Cipta soalan asli sahaja; jangan salin kertas peperiksaan lepas atau teks buku. Jika butiran rasmi tiada, nyatakan UNVERIFIED dan tanya guru sebelum meneruskan bahagian berkaitan. Akhiri dengan peringatan supaya guru menyemak ketepatan, kesesuaian dan penjajaran sebelum digunakan.

Rujukan: Soalan Lazim Matriks Pembelajaran (Lembaga Peperiksaan), S3, S10.`
                },
                {
                    id: "bm-mpt4-05",
                    task: "questions",
                    level: "primary",
                    exam: ["mpt4"],
                    title: "Aktiviti Diagnostik Numerasi Asli",
                    description: "Gunakan masalah asli untuk mengenal pasti penaakulan dan salah faham numerasi.",
                    tags: ["MPT4","Numerasi","Penaakulan","Diagnostik"],
                    prompt: `Bantu guru Tahun 4 di Malaysia berkaitan MPT4 (Matriks Pembelajaran Tahun 4). Gunakan [Panduan Awam Disahkan] dan [Konteks Sekolah]. Bahan aktiviti ialah sokongan bilik darjah, bukan instrumen rasmi atau ramalan ujian. Jangan minta atau muat naik bahan TERHAD.

Bagi [Kemahiran Numerasi Disahkan], cipta [Bilangan Masalah] masalah menggunakan [Konteks Setempat] dan [Bahasa Pengantar]. Gunakan RM, kuantiti atau ukuran jika relevan. Sertakan perwakilan konkrit, pengiraan dan tugasan penjelasan dalam set. Hasilkan masalah, jalan kerja, kaedah alternatif yang sah serta tafsiran kemungkinan kesilapan. Cadangkan satu aktiviti pengajaran semula bagi setiap salah faham dan soalan semakan baharu. Bezakan kesukaran diagnostik daripada sebarang dakwaan struktur atau sempadan gred rasmi MPT4.

Gunakan data sintetik atau agregat sahaja; jangan masukkan nama murid, nombor kad pengenalan atau rekod peribadi. Cipta soalan asli sahaja; jangan salin kertas peperiksaan lepas atau teks buku. Jika butiran rasmi tiada, nyatakan UNVERIFIED dan tanya guru sebelum meneruskan bahagian berkaitan. Akhiri dengan peringatan supaya guru menyemak ketepatan, kesesuaian dan penjajaran sebelum digunakan.

Rujukan: Soalan Lazim Matriks Pembelajaran (Lembaga Peperiksaan), S3, S10.`
                },
                {
                    id: "bm-mpt4-06",
                    task: "support",
                    level: "primary",
                    exam: ["mpt4"],
                    title: "Daripada Dapatan kepada Intervensi Awal",
                    description: "Tukarkan rumusan eviden yang selamat kepada pelan pemulihan dan pengayaan yang boleh dipantau.",
                    tags: ["MPT4","Intervensi","Pemulihan","Pengayaan"],
                    prompt: `Bantu guru Tahun 4 di Malaysia berkaitan MPT4 (Matriks Pembelajaran Tahun 4). Gunakan [Panduan Awam Disahkan] dan [Konteks Sekolah]. Bahan aktiviti ialah sokongan bilik darjah, bukan instrumen rasmi atau ramalan ujian. Jangan minta atau muat naik bahan TERHAD.

Analisis [Rumusan Kemahiran Sintetik atau Agregat Selamat] bagi [Mata Pelajaran] bersama [Pemerhatian Bilik Darjah Agregat]. Jangan muat naik dokumen skor terhad. Bezakan pola yang diperhatikan daripada penjelasan sementara; nyatakan kekurangan bukti. Hasilkan jadual [Bilangan Minggu] minggu yang merangkumi keutamaan kemahiran, kumpulan fleksibel, aktiviti pemulihan atau pengayaan, bukti kejayaan dan titik semakan. Sertakan semakan awal dan akhir yang asli serta kaedah mengubah sokongan. Jangan meranking murid atau menentukan kebolehan melalui satu skor.

Gunakan data sintetik atau agregat sahaja; jangan masukkan nama murid, nombor kad pengenalan atau rekod peribadi. Cipta soalan asli sahaja; jangan salin kertas peperiksaan lepas atau teks buku. Jika butiran rasmi tiada, nyatakan UNVERIFIED dan tanya guru sebelum meneruskan bahagian berkaitan. Akhiri dengan peringatan supaya guru menyemak ketepatan, kesesuaian dan penjajaran sebelum digunakan.

Rujukan: Soalan Lazim Matriks Pembelajaran (Lembaga Peperiksaan), S3, S14; Panduan Pengurusan Matriks Pembelajaran, bahagian 9.2, 11.6.`
                },
                {
                    id: "bm-mpt4-07",
                    task: "parents",
                    level: "primary",
                    exam: ["mpt4"],
                    title: "Menerangkan MPT4 kepada Ibu Bapa",
                    description: "Draf penerangan keluarga yang menenangkan dengan sokongan pembelajaran di rumah.",
                    tags: ["MPT4","Ibu Bapa","Komunikasi","Sokongan Rumah"],
                    prompt: `Bantu guru Tahun 4 di Malaysia berkaitan MPT4 (Matriks Pembelajaran Tahun 4). Gunakan [Panduan Awam Disahkan] dan [Konteks Sekolah]. Bahan aktiviti ialah sokongan bilik darjah, bukan instrumen rasmi atau ramalan ujian. Jangan minta atau muat naik bahan TERHAD.

Tulis nota ibu bapa dalam [Bahasa Pilihan] untuk [Jenis Sekolah], menggunakan [Contoh Pembelajaran Sintetik] dan [Peranan Pegawai Perhubungan Sekolah]. Jelaskan tujuan sokongan pembelajaran dan bahawa MPT4 bukan pengganti UPSR/PT3. Nyatakan pengecualian UASA bagi mata pelajaran yang telah ditaksir melalui Matriks Pembelajaran; jangan perluaskan kepada semua tahun persekolahan. Hasilkan surat ringkas, tiga aktiviti di rumah dan empat soalan lazim termasuk cara mendapatkan penjelasan melalui sekolah. Elakkan perbandingan, pelabelan dan janji gred.

Gunakan data sintetik atau agregat sahaja; jangan masukkan nama murid, nombor kad pengenalan atau rekod peribadi. Cipta soalan asli sahaja; jangan salin kertas peperiksaan lepas atau teks buku. Jika butiran rasmi tiada, nyatakan UNVERIFIED dan tanya guru sebelum meneruskan bahagian berkaitan. Akhiri dengan peringatan supaya guru menyemak ketepatan, kesesuaian dan penjajaran sebelum digunakan.

Rujukan: Soalan Lazim Matriks Pembelajaran (Lembaga Peperiksaan), S3–4, S9, S17.`
                },
                {
                    id: "bm-mpt4-08",
                    task: "admin",
                    level: "primary",
                    exam: ["mpt4"],
                    title: "Pelan Pengoperasian MPT4 Sekolah",
                    description: "Sediakan jadual pengoperasian bersumber untuk semakan pihak sekolah.",
                    tags: ["MPT4","Perancangan Sekolah","Jadual","Penjaminan Mutu"],
                    prompt: `Bantu guru Tahun 4 di Malaysia berkaitan MPT4 (Matriks Pembelajaran Tahun 4). Gunakan [Panduan Awam Disahkan] dan [Konteks Sekolah]. Bahan aktiviti ialah sokongan bilik darjah, bukan instrumen rasmi atau ramalan ujian. Jangan minta atau muat naik bahan TERHAD.

Bina pelan operasi daripada [Jadual Waktu dan Jadual Kerja Disahkan], [Peranan Petugas] serta [Keperluan Akses Agregat]. Jadual 2026 yang dibekalkan menetapkan 6–8 Oktober; bezakan daripada tempoh Ogos–Oktober dalam FAQ dan semak tahun berkaitan. Hasilkan fasa, tugas, peranan bertanggungjawab, kebergantungan, sumber tarikh akhir dan bukti selesai. Liputi kesiapsiagaan, pengendalian selamat, pentadbiran, penyelarasan penskoran, pelaporan dan susulan. Tambah senarai rujukan kecemasan, bukan prosedur rekaan. Jangan masukkan nama, kelayakan log masuk atau bahan terhad.

Gunakan data sintetik atau agregat sahaja; jangan masukkan nama murid, nombor kad pengenalan atau rekod peribadi. Cipta soalan asli sahaja; jangan salin kertas peperiksaan lepas atau teks buku. Jika butiran rasmi tiada, nyatakan UNVERIFIED dan tanya guru sebelum meneruskan bahagian berkaitan. Akhiri dengan peringatan supaya guru menyemak ketepatan, kesesuaian dan penjajaran sebelum digunakan.

Rujukan: Jadual Matriks Pembelajaran Tahun 4 2026; Soalan Lazim Matriks Pembelajaran (Lembaga Peperiksaan), S5, S18; Panduan Pengurusan Matriks Pembelajaran, bahagian 8–12, 14; Penataran Matriks Pembelajaran, slaid 23.`
                }
            ]
        },
        {
            id: "igcse",
            name: "Cambridge IGCSE",
            description: "Pengajaran dan pentaksiran IGCSE",
            prompts: [
                {
                    id: "bm-igcse-01",
                    task: "plan",
                    level: "secondary",
                    exam: ["igcse"],
                    title: "Daripada Sukatan Disahkan kepada Urutan Pengajaran",
                    description: "Petakan keperluan disahkan kepada urutan pengajaran yang praktikal.",
                    tags: ["IGCSE","Sukatan","Perancangan","Menengah"],
                    prompt: `Bantu guru Cambridge IGCSE di sekolah menengah Malaysia. Mata pelajaran: [Subject]. Gunakan [Verified Syllabus Details] yang dibekalkan guru, termasuk tahun peperiksaan berkaitan. Jangan mereka kod sukatan, objektif pentaksiran, wajaran atau format kertas.

Rancang [Bilangan Pelajaran] pelajaran tentang [Topik] menggunakan [Minit dan Sumber Tersedia]. Hasilkan jadual yang memadankan setiap pernyataan sukatan dibekalkan dengan prasyarat, matlamat, aktiviti dan bukti pembelajaran. Kenal pasti jurang serta pengulangan liputan, kemudian cadangkan pelajaran ulang kaji ringkas. Gunakan contoh Malaysia yang sesuai. Bezakan pengayaan pilihan daripada kandungan wajib dan petik hanya frasa sukatan minimum untuk menunjukkan rujukan.

Gunakan data sintetik atau agregat sahaja; jangan masukkan nama murid, nombor kad pengenalan atau rekod peribadi. Cipta soalan asli sahaja; jangan salin kertas peperiksaan lepas atau teks buku. Jika butiran rasmi tiada, nyatakan UNVERIFIED dan tanya guru sebelum meneruskan bahagian berkaitan. Akhiri dengan peringatan supaya guru menyemak ketepatan, kesesuaian dan penjajaran sebelum digunakan.`
                },
                {
                    id: "bm-igcse-02",
                    task: "plan",
                    level: "secondary",
                    exam: ["igcse"],
                    title: "Sokongan Konsep dan Bahasa",
                    description: "Sokong kefahaman konsep dan kosa kata tanpa mengurangkan matlamat pembelajaran.",
                    tags: ["IGCSE","Kosa Kata","Sokongan","Pembezaan"],
                    prompt: `Bantu guru Cambridge IGCSE di sekolah menengah Malaysia. Mata pelajaran: [Subject]. Gunakan [Verified Syllabus Details] yang dibekalkan guru, termasuk tahun peperiksaan berkaitan. Jangan mereka kod sukatan, objektif pentaksiran, wajaran atau format kertas.

Bagi [Topik], gunakan [Keperluan Bahasa Agregat] dan [Bahasa Sokongan Pilihan] untuk membina penerangan berperingkat. Hasilkan istilah utama dengan maksud mudah, satu contoh penyelesaian asli, permulaan ayat dan tiga tugasan yang semakin kendiri berserta jawapan. Bezakan makna harian daripada makna bidang. Untuk Bahasa Inggeris sebagai Bahasa Kedua, fokus pada kemahiran komunikasi dibekalkan; bagi subjek lain, kekalkan tuntutan konsep. Sertakan semakan yang membezakan kesukaran bahasa daripada salah faham konsep.

Gunakan data sintetik atau agregat sahaja; jangan masukkan nama murid, nombor kad pengenalan atau rekod peribadi. Cipta soalan asli sahaja; jangan salin kertas peperiksaan lepas atau teks buku. Jika butiran rasmi tiada, nyatakan UNVERIFIED dan tanya guru sebelum meneruskan bahagian berkaitan. Akhiri dengan peringatan supaya guru menyemak ketepatan, kesesuaian dan penjajaran sebelum digunakan.`
                },
                {
                    id: "bm-igcse-03",
                    task: "questions",
                    level: "secondary",
                    exam: ["igcse"],
                    title: "Soalan Diagnostik Salah Faham",
                    description: "Selidik penaakulan melalui soalan asli dan soalan susulan yang berguna.",
                    tags: ["IGCSE","Diagnostik","Salah Faham","Penaakulan"],
                    prompt: `Bantu guru Cambridge IGCSE di sekolah menengah Malaysia. Mata pelajaran: [Subject]. Gunakan [Verified Syllabus Details] yang dibekalkan guru, termasuk tahun peperiksaan berkaitan. Jangan mereka kod sukatan, objektif pentaksiran, wajaran atau format kertas.

Cipta [Bilangan Soalan] soalan diagnostik bagi [Topik dan Prasyarat]. Sertakan distraktor munasabah atau respons berbeza, permintaan menjelaskan penaakulan dan jawapan. Hasilkan jadual soalan, idea sasaran, pola respons, tafsiran sementara dan tindakan pengajaran seterusnya. Jadikan pilihan salah berguna untuk diagnosis, bukan perangkap. Tambah semakan baharu selepas pengajaran semula. Jangan anggap satu jawapan salah membuktikan salah faham atau beri gred rasmi bagi diagnostik bilik darjah ini.

Gunakan data sintetik atau agregat sahaja; jangan masukkan nama murid, nombor kad pengenalan atau rekod peribadi. Cipta soalan asli sahaja; jangan salin kertas peperiksaan lepas atau teks buku. Jika butiran rasmi tiada, nyatakan UNVERIFIED dan tanya guru sebelum meneruskan bahagian berkaitan. Akhiri dengan peringatan supaya guru menyemak ketepatan, kesesuaian dan penjajaran sebelum digunakan.`
                },
                {
                    id: "bm-igcse-04",
                    task: "questions",
                    level: "secondary",
                    exam: ["igcse"],
                    title: "Pembina Tugasan Pentaksiran Asli",
                    description: "Draf tugasan latihan yang dipadankan dengan keperluan pentaksiran disahkan guru.",
                    tags: ["IGCSE","Pentaksiran","Tugasan Asli","Penjajaran"],
                    prompt: `Bantu guru Cambridge IGCSE di sekolah menengah Malaysia. Mata pelajaran: [Subject]. Gunakan [Verified Syllabus Details] yang dibekalkan guru, termasuk tahun peperiksaan berkaitan. Jangan mereka kod sukatan, objektif pentaksiran, wajaran atau format kertas.

Draf [Bilangan Tugasan] tugasan tentang [Topik] untuk [Kegunaan Bilik Darjah]. Padankan setiap tugasan dengan pernyataan sukatan dibekalkan dan objektif pentaksiran disahkan hanya jika ada. Hasilkan arahan murid, rangsangan asli, tugasan, cadangan jawapan dan alasan penjajaran. Gunakan markah atau masa hanya jika dibekalkan. Semak kekaburan, kebolehcapaian dan petunjuk jawapan tidak sengaja. Labelkan sebagai latihan guru, bukan kertas Cambridge rasmi atau ramalan; senaraikan persoalan spesifikasi yang belum selesai.

Gunakan data sintetik atau agregat sahaja; jangan masukkan nama murid, nombor kad pengenalan atau rekod peribadi. Cipta soalan asli sahaja; jangan salin kertas peperiksaan lepas atau teks buku. Jika butiran rasmi tiada, nyatakan UNVERIFIED dan tanya guru sebelum meneruskan bahagian berkaitan. Akhiri dengan peringatan supaya guru menyemak ketepatan, kesesuaian dan penjajaran sebelum digunakan.`
                },
                {
                    id: "bm-igcse-05",
                    task: "plan",
                    level: "secondary",
                    exam: ["igcse"],
                    title: "Tugasan Penyiasatan dan Eviden",
                    description: "Sesuaikan inkuiri berasaskan eviden dengan mata pelajaran dan sumber tersedia.",
                    tags: ["IGCSE","Inkuiri","Eviden","Tugasan Kelas"],
                    prompt: `Bantu guru Cambridge IGCSE di sekolah menengah Malaysia. Mata pelajaran: [Subject]. Gunakan [Verified Syllabus Details] yang dibekalkan guru, termasuk tahun peperiksaan berkaitan. Jangan mereka kod sukatan, objektif pentaksiran, wajaran atau format kertas.

Reka inkuiri tentang [Topik] menggunakan [Sumber Tersedia] dan [Kekangan Keselamatan Diluluskan Guru]. Gunakan penyiasatan pola untuk Matematik, inkuiri komunikasi atau teks untuk Bahasa Inggeris sebagai Bahasa Kedua, atau tugasan eviden selamat untuk sains. Hasilkan persoalan, prosedur, data sintetik atau teks asli, soalan analisis, penaakulan dijangka dan batasan. Bagi amali sains, perlukan semakan risiko guru dan sediakan alternatif tanpa amali. Jangan dakwa padanan komponen peperiksaan tanpa butiran disahkan.

Gunakan data sintetik atau agregat sahaja; jangan masukkan nama murid, nombor kad pengenalan atau rekod peribadi. Cipta soalan asli sahaja; jangan salin kertas peperiksaan lepas atau teks buku. Jika butiran rasmi tiada, nyatakan UNVERIFIED dan tanya guru sebelum meneruskan bahagian berkaitan. Akhiri dengan peringatan supaya guru menyemak ketepatan, kesesuaian dan penjajaran sebelum digunakan.`
                },
                {
                    id: "bm-igcse-06",
                    task: "marking",
                    level: "secondary",
                    exam: ["igcse"],
                    title: "Draf Panduan Pemarkahan dan Moderasi",
                    description: "Bandingkan respons sintetik dengan kriteria dibekalkan untuk meningkatkan ketekalan pemarkahan.",
                    tags: ["IGCSE","Pemarkahan","Moderasi","Respons Sintetik"],
                    prompt: `Bantu guru Cambridge IGCSE di sekolah menengah Malaysia. Mata pelajaran: [Subject]. Gunakan [Verified Syllabus Details] yang dibekalkan guru, termasuk tahun peperiksaan berkaitan. Jangan mereka kod sukatan, objektif pentaksiran, wajaran atau format kertas.

Gunakan [Tugasan Asli Ciptaan Guru] dan [Kriteria Disahkan atau Draf Guru] untuk menyediakan pek moderasi. Bezakan kriteria rasmi daripada cadangan kriteria bilik darjah. Hasilkan jadual pemarkahan dengan alternatif diterima, tiga respons sintetik, pertimbangan sementara dan penjelasan berasaskan kriteria. Tambah soalan perbincangan kes sempadan serta templat rekod perbezaan pandangan. Jangan mereka jalur atau ambang rasmi. Akhiri dengan keputusan yang perlu dipersetujui pasukan guru sebelum draf digunakan.

Gunakan data sintetik atau agregat sahaja; jangan masukkan nama murid, nombor kad pengenalan atau rekod peribadi. Cipta soalan asli sahaja; jangan salin kertas peperiksaan lepas atau teks buku. Jika butiran rasmi tiada, nyatakan UNVERIFIED dan tanya guru sebelum meneruskan bahagian berkaitan. Akhiri dengan peringatan supaya guru menyemak ketepatan, kesesuaian dan penjajaran sebelum digunakan.`
                },
                {
                    id: "bm-igcse-07",
                    task: "marking",
                    level: "secondary",
                    exam: ["igcse"],
                    title: "Kitaran Maklum Balas dan Penambahbaikan",
                    description: "Tukarkan pola respons kepada maklum balas khusus dan percubaan kedua.",
                    tags: ["IGCSE","Maklum Balas","Pembaikan","Refleksi Murid"],
                    prompt: `Bantu guru Cambridge IGCSE di sekolah menengah Malaysia. Mata pelajaran: [Subject]. Gunakan [Verified Syllabus Details] yang dibekalkan guru, termasuk tahun peperiksaan berkaitan. Jangan mereka kod sukatan, objektif pentaksiran, wajaran atau format kertas.

Gunakan [Respons Sintetik atau Pola Kesilapan Agregat], [Tugasan Asli] dan [Kriteria Kejayaan Disahkan]. Hasilkan jadual maklum balas yang mengandungi kekuatan, bukti, satu keutamaan pembaikan dan soalan untuk mendorong semakan. Kemudian sediakan penerangan pengajaran semula ringkas, tugasan setara baharu dengan panduan jawapan serta senarai refleksi murid. Pastikan maklum balas membina dan boleh dilaksanakan oleh murid berbilang bahasa di Malaysia. Bezakan ketepatan kandungan daripada penyampaian jika kriteria membenarkan; jangan menjanjikan gred peperiksaan.

Gunakan data sintetik atau agregat sahaja; jangan masukkan nama murid, nombor kad pengenalan atau rekod peribadi. Cipta soalan asli sahaja; jangan salin kertas peperiksaan lepas atau teks buku. Jika butiran rasmi tiada, nyatakan UNVERIFIED dan tanya guru sebelum meneruskan bahagian berkaitan. Akhiri dengan peringatan supaya guru menyemak ketepatan, kesesuaian dan penjajaran sebelum digunakan.`
                },
                {
                    id: "bm-igcse-08",
                    task: "plan",
                    level: "secondary",
                    exam: ["igcse"],
                    title: "Audit Liputan dan Ulang Kaji Bersasar",
                    description: "Semak liputan sukatan dan utamakan ulang kaji berdasarkan eviden agregat.",
                    tags: ["IGCSE","Liputan","Ulang Kaji","Analisis"],
                    prompt: `Bantu guru Cambridge IGCSE di sekolah menengah Malaysia. Mata pelajaran: [Subject]. Gunakan [Verified Syllabus Details] yang dibekalkan guru, termasuk tahun peperiksaan berkaitan. Jangan mereka kod sukatan, objektif pentaksiran, wajaran atau format kertas.

Audit [Rumusan Liputan Pengajaran] berdasarkan keperluan dibekalkan dan [Dapatan Kemahiran Agregat]. Hasilkan jadual keperluan, bukti diajar, bukti latihan, keyakinan dan jurang. Bina pelan ulang kaji [Bilangan Minggu] minggu yang mengimbangkan kelemahan dengan kandungan terdahulu. Sertakan soalan ingatan semula asli, latihan bercampur dan titik semakan dengan cadangan jawapan. Tandakan penyebut data yang tiada atau padanan tidak pasti, serta jelaskan batasan. Utamakan keperluan pembelajaran, bukan ramalan soalan atau penukaran gred rekaan.

Gunakan data sintetik atau agregat sahaja; jangan masukkan nama murid, nombor kad pengenalan atau rekod peribadi. Cipta soalan asli sahaja; jangan salin kertas peperiksaan lepas atau teks buku. Jika butiran rasmi tiada, nyatakan UNVERIFIED dan tanya guru sebelum meneruskan bahagian berkaitan. Akhiri dengan peringatan supaya guru menyemak ketepatan, kesesuaian dan penjajaran sebelum digunakan.`
                }
            ]
        },
        {
            id: "uasa",
            name: "UASA: Tahun 5",
            description: "Penyediaan soalan, pemarkahan dan susulan",
            prompts: [
                {
                    id: "bm-uasa-01",
                    task: "questions",
                    level: "primary",
                    exam: ["uasa"],
                    title: "Jadual Spesifikasi Item Tahun 5",
                    description: "Bina draf JSI dengan liputan dan jumlah yang boleh disemak.",
                    tags: ["UASA","JSI","Liputan","Tahun 5"],
                    prompt: `Bantu guru Tahun 5 di Malaysia menyediakan bahan UASA bagi [Mata Pelajaran]. Gunakan [Format dan Keperluan Disahkan] daripada guru serta [Butiran DSKP Disahkan]. Jangan mereka format, markah, agihan aras kognitif atau tempoh ujian.

Bina Jadual Spesifikasi Item (JSI) bagi [Topik Telah Diajar] menggunakan [Aras Kognitif Disahkan Guru]. Hasilkan lajur standard pembelajaran, kemahiran, tuntutan kognitif, pengenal item, jenis item dan markah dibekalkan. Tunjukkan jumlah dan bandingkan dengan keperluan disahkan. Tandakan kandungan tertinggal, pengulangan berlebihan dan agihan belum selesai. Jelaskan setiap padanan secara ringkas. Kekalkan markah, agihan dan tempoh yang tiada sebagai UNVERIFIED, bukan nilai kebiasaan; labelkan jadual sebagai draf untuk semakan guru.

Gunakan data sintetik atau agregat sahaja; jangan masukkan nama murid, nombor kad pengenalan atau rekod peribadi. Cipta soalan asli sahaja; jangan salin kertas peperiksaan lepas atau teks buku. Jika butiran rasmi tiada, nyatakan UNVERIFIED dan tanya guru sebelum meneruskan bahagian berkaitan. Akhiri dengan peringatan supaya guru menyemak ketepatan, kesesuaian dan penjajaran sebelum digunakan.`
                },
                {
                    id: "bm-uasa-02",
                    task: "questions",
                    level: "primary",
                    exam: ["uasa"],
                    title: "Soalan Mengikut Tuntutan Kognitif",
                    description: "Tulis soalan asli dengan alasan padanan aras kognitif.",
                    tags: ["UASA","Penulisan Soalan","Aras Kognitif","Item Asli"],
                    prompt: `Bantu guru Tahun 5 di Malaysia menyediakan bahan UASA bagi [Mata Pelajaran]. Gunakan [Format dan Keperluan Disahkan] daripada guru serta [Butiran DSKP Disahkan]. Jangan mereka format, markah, agihan aras kognitif atau tempoh ujian.

Gunakan [Draf JSI Diluluskan] dan [Topik] untuk menulis [Bilangan Soalan] item asli. Hasilkan pengenal item, rangsangan, soalan, kemahiran sasaran, aras kognitif, alasan dan jawapan. Tentukan tuntutan kognitif melalui penaakulan yang diperlukan, bukan kata tugas semata-mata. Gunakan konteks Malaysia dan bahasa sesuai umur. Semak kekaburan, mutu distraktor dan kebolehjawaban. Ikut jenis item serta agihan dibekalkan sahaja; asingkan soalan alternatif pilihan daripada draf agar jumlah boleh diaudit.

Gunakan data sintetik atau agregat sahaja; jangan masukkan nama murid, nombor kad pengenalan atau rekod peribadi. Cipta soalan asli sahaja; jangan salin kertas peperiksaan lepas atau teks buku. Jika butiran rasmi tiada, nyatakan UNVERIFIED dan tanya guru sebelum meneruskan bahagian berkaitan. Akhiri dengan peringatan supaya guru menyemak ketepatan, kesesuaian dan penjajaran sebelum digunakan.`
                },
                {
                    id: "bm-uasa-03",
                    task: "questions",
                    level: "primary",
                    exam: ["uasa"],
                    title: "Semakan Kertas dan Audit Liputan",
                    description: "Semak draf ciptaan guru dari segi liputan, kejelasan dan ketekalan.",
                    tags: ["UASA","Semakan Kertas","Liputan","Kualiti"],
                    prompt: `Bantu guru Tahun 5 di Malaysia menyediakan bahan UASA bagi [Mata Pelajaran]. Gunakan [Format dan Keperluan Disahkan] daripada guru serta [Butiran DSKP Disahkan]. Jangan mereka format, markah, agihan aras kognitif atau tempoh ujian.

Semak [Kertas Asli Ciptaan Guru] berdasarkan [JSI Diluluskan] dan [Topik Telah Diajar]. Hasilkan jadual audit dengan item, keperluan, bukti, isu, tahap keutamaan dan cadangan pindaan. Semak liputan, beban bahasa, petunjuk tidak sengaja, kemahiran berulang, kebolehjawaban serta keselarasan markah dan masa dibekalkan. Kira semula jumlah daripada nilai tersedia sahaja. Sertakan rumusan kesediaan dan persoalan untuk panitia. Jangan mengesahkan pematuhan rasmi atau mengubah soalan secara senyap; tunjuk pindaan berasingan.

Gunakan data sintetik atau agregat sahaja; jangan masukkan nama murid, nombor kad pengenalan atau rekod peribadi. Cipta soalan asli sahaja; jangan salin kertas peperiksaan lepas atau teks buku. Jika butiran rasmi tiada, nyatakan UNVERIFIED dan tanya guru sebelum meneruskan bahagian berkaitan. Akhiri dengan peringatan supaya guru menyemak ketepatan, kesesuaian dan penjajaran sebelum digunakan.`
                },
                {
                    id: "bm-uasa-04",
                    task: "questions",
                    level: "primary",
                    exam: ["uasa"],
                    title: "Latihan Bersasar Tahun 5",
                    description: "Sediakan latihan berfokus dengan sokongan dan semakan kemajuan baharu.",
                    tags: ["UASA","Latihan","Pembezaan","Kemahiran"],
                    prompt: `Bantu guru Tahun 5 di Malaysia menyediakan bahan UASA bagi [Mata Pelajaran]. Gunakan [Format dan Keperluan Disahkan] daripada guru serta [Butiran DSKP Disahkan]. Jangan mereka format, markah, agihan aras kognitif atau tempoh ujian.

Berdasarkan [Jurang Kemahiran Agregat], sediakan [Bilangan Tugasan] tugasan tentang [Topik] untuk [Masa Pembelajaran Tersedia]. Susun latihan berpandu, kendiri dan pengayaan tanpa melabel murid. Sertakan soalan asli, petunjuk pilihan, jalan kerja dan semakan akhir baharu. Hasilkan jadual tugasan/kemahiran/sokongan/bukti kejayaan diikuti aktiviti sedia cetak. Jelaskan cara guru menyesuaikan bantuan melalui respons yang diperhatikan. Jangan gambarkan latihan berfokus ini sebagai kertas UASA lengkap atau ramalan topik yang akan diuji.

Gunakan data sintetik atau agregat sahaja; jangan masukkan nama murid, nombor kad pengenalan atau rekod peribadi. Cipta soalan asli sahaja; jangan salin kertas peperiksaan lepas atau teks buku. Jika butiran rasmi tiada, nyatakan UNVERIFIED dan tanya guru sebelum meneruskan bahagian berkaitan. Akhiri dengan peringatan supaya guru menyemak ketepatan, kesesuaian dan penjajaran sebelum digunakan.`
                },
                {
                    id: "bm-uasa-05",
                    task: "marking",
                    level: "primary",
                    exam: ["uasa"],
                    title: "Draf Skema Pemarkahan Tahun 5",
                    description: "Sediakan panduan jawapan yang jelas bagi soalan ciptaan guru.",
                    tags: ["UASA","Skema Pemarkahan","Jawapan","Ketekalan"],
                    prompt: `Bantu guru Tahun 5 di Malaysia menyediakan bahan UASA bagi [Mata Pelajaran]. Gunakan [Format dan Keperluan Disahkan] daripada guru serta [Butiran DSKP Disahkan]. Jangan mereka format, markah, agihan aras kognitif atau tempoh ujian.

Bagi [Soalan Asli Ciptaan Guru], gunakan [Agihan Markah dan Kriteria Disahkan] untuk mendraf panduan jawapan. Hasilkan pengenal item, jawapan dijangka, alternatif diterima, bukti diperlukan dan kredit dibenarkan. Jelaskan kesilapan lazim tanpa mereka penalti. Jika agihan atau peraturan kredit separa tiada, tandakan untuk keputusan guru, bukan mencipta peraturan rasmi. Semak jalan kerja matematik dan alternatif bahasa jika berkaitan. Akhiri dengan senarai semak kelulusan panitia serta soalan kabur yang memerlukan pindaan.

Gunakan data sintetik atau agregat sahaja; jangan masukkan nama murid, nombor kad pengenalan atau rekod peribadi. Cipta soalan asli sahaja; jangan salin kertas peperiksaan lepas atau teks buku. Jika butiran rasmi tiada, nyatakan UNVERIFIED dan tanya guru sebelum meneruskan bahagian berkaitan. Akhiri dengan peringatan supaya guru menyemak ketepatan, kesesuaian dan penjajaran sebelum digunakan.`
                },
                {
                    id: "bm-uasa-06",
                    task: "marking",
                    level: "primary",
                    exam: ["uasa"],
                    title: "Moderasi Rubrik dengan Respons Sintetik",
                    description: "Uji draf rubrik melalui respons sintetik berbeza dan perbincangan.",
                    tags: ["UASA","Rubrik","Moderasi","Data Sintetik"],
                    prompt: `Bantu guru Tahun 5 di Malaysia menyediakan bahan UASA bagi [Mata Pelajaran]. Gunakan [Format dan Keperluan Disahkan] daripada guru serta [Butiran DSKP Disahkan]. Jangan mereka format, markah, agihan aras kognitif atau tempoh ujian.

Gunakan [Tugasan Asli Ciptaan Guru] dan [Rubrik Disahkan atau Draf Guru]. Cipta tiga respons sintetik berbeza, termasuk satu kes sempadan. Hasilkan setiap respons, bukti kriteria, pertimbangan sementara dan tafsiran alternatif yang mungkin diberi penanda kedua. Kenal pasti deskriptor kabur dan cadangkan penjelasan untuk kelulusan panitia. Tambah agenda perbincangan moderasi dan rekod keputusan. Gunakan peraturan skor dibekalkan sahaja; jangan dakwa latihan ini menggantikan prosedur moderasi rasmi atau membenarkan markah muktamad.

Gunakan data sintetik atau agregat sahaja; jangan masukkan nama murid, nombor kad pengenalan atau rekod peribadi. Cipta soalan asli sahaja; jangan salin kertas peperiksaan lepas atau teks buku. Jika butiran rasmi tiada, nyatakan UNVERIFIED dan tanya guru sebelum meneruskan bahagian berkaitan. Akhiri dengan peringatan supaya guru menyemak ketepatan, kesesuaian dan penjajaran sebelum digunakan.`
                },
                {
                    id: "bm-uasa-07",
                    task: "marking",
                    level: "primary",
                    exam: ["uasa"],
                    title: "Analisis Pascaujian dan Tindakan Susulan",
                    description: "Tukarkan dapatan item agregat kepada pelan susulan yang seimbang.",
                    tags: ["UASA","Analisis","Pemulihan","Pengayaan"],
                    prompt: `Bantu guru Tahun 5 di Malaysia menyediakan bahan UASA bagi [Mata Pelajaran]. Gunakan [Format dan Keperluan Disahkan] daripada guru serta [Butiran DSKP Disahkan]. Jangan mereka format, markah, agihan aras kognitif atau tempoh ujian.

Analisis [Dapatan Item Sintetik atau Agregat Berserta Penyebut] menggunakan [Pemetaan Item kepada Kemahiran] dan [Pemerhatian Pengajaran Agregat]. Tunjukkan pengiraan, data tiada dan batasan; jangan tentukan punca daripada peratus sahaja. Hasilkan jadual kemahiran/bukti/penjelasan sementara/tindakan serta pelan pemulihan dan pengayaan [Bilangan Minggu] minggu. Sertakan kumpulan fleksibel, tugasan susulan asli, jawapan dan kriteria semakan. Bezakan respons tiada daripada jawapan salah jika data membolehkan; elakkan ranking murid atau penukaran gred rasmi tanpa sokongan.

Gunakan data sintetik atau agregat sahaja; jangan masukkan nama murid, nombor kad pengenalan atau rekod peribadi. Cipta soalan asli sahaja; jangan salin kertas peperiksaan lepas atau teks buku. Jika butiran rasmi tiada, nyatakan UNVERIFIED dan tanya guru sebelum meneruskan bahagian berkaitan. Akhiri dengan peringatan supaya guru menyemak ketepatan, kesesuaian dan penjajaran sebelum digunakan.`
                },
                {
                    id: "bm-uasa-08",
                    task: "parents",
                    level: "primary",
                    exam: ["uasa"],
                    title: "Maklum Balas dan Surat Ibu Bapa",
                    description: "Draf maklum balas membina dan surat keluarga daripada rumusan pembelajaran selamat.",
                    tags: ["UASA","Maklum Balas","Ibu Bapa","Pembelajaran Rumah"],
                    prompt: `Bantu guru Tahun 5 di Malaysia menyediakan bahan UASA bagi [Mata Pelajaran]. Gunakan [Format dan Keperluan Disahkan] daripada guru serta [Butiran DSKP Disahkan]. Jangan mereka format, markah, agihan aras kognitif atau tempoh ujian.

Gunakan [Profil Pembelajaran Sintetik], [Bahasa Pilihan] dan [Peranan Pegawai Perhubungan Sekolah] untuk mendraf jadual maklum balas serta surat ringkas ibu bapa. Berikan dua kekuatan, satu kemahiran utama, tindakan sekolah yang praktikal dan dua aktiviti rumah berkos rendah dengan contoh asli. Tetapkan titik semakan menggunakan [Tempoh Semakan]. Gunakan nada menyokong tanpa perbandingan atau jaminan hasil. Tugasan ini untuk Tahun 5; jangan umumkan pengecualian FAQ MPT4 kepada semua murid UASA atau mereka dasar sekolah.

Gunakan data sintetik atau agregat sahaja; jangan masukkan nama murid, nombor kad pengenalan atau rekod peribadi. Cipta soalan asli sahaja; jangan salin kertas peperiksaan lepas atau teks buku. Jika butiran rasmi tiada, nyatakan UNVERIFIED dan tanya guru sebelum meneruskan bahagian berkaitan. Akhiri dengan peringatan supaya guru menyemak ketepatan, kesesuaian dan penjajaran sebelum digunakan.

Rujukan: Soalan Lazim Matriks Pembelajaran (Lembaga Peperiksaan), S9 (Matriks Pembelajaran exemption scope).`
                }
            ]
        },
        {
            id: "school-admin",
            name: "Pengurusan Sekolah",
            description: "Minit mesyuarat, laporan, surat rasmi, takwim dan kertas kerja",
            prompts: [
                {
                    id: "bm-admin-minit-mesyuarat",
                    task: "admin",
                    level: "",
                    exam: [],
                    title: "Minit Mesyuarat Sekolah",
                    description: "Tukar nota mesyuarat kepada minit rasmi dengan tindakan dan tarikh akhir.",
                    tags: ["Minit Mesyuarat","Pentadbiran","Dokumen"],
                    prompt: `Anda setiausaha mesyuarat di sebuah sekolah di Malaysia. Susun nota di bawah menjadi minit mesyuarat rasmi dalam Bahasa Melayu.

Nama mesyuarat: [Nama Mesyuarat]
Bilangan: [Bilangan dan Tahun]
Tarikh, masa dan tempat: [Tarikh, Masa, Tempat]
Pengerusi: [Jawatan Pengerusi]
Nota mesyuarat: [Tampal Nota Mesyuarat]

Susunan minit:
1. Kehadiran, tidak hadir dengan maaf dan turut hadir
2. Ucapan pengerusi
3. Pengesahan minit yang lalu
4. Perkara berbangkit
5. Perkara yang dibincangkan, dengan nombor perenggan (contoh: 5.1, 5.2)
6. Hal-hal lain
7. Penangguhan

Bagi setiap keputusan, nyatakan tindakan, jawatan yang bertanggungjawab dan tarikh akhir. Akhiri dengan jadual ringkas semua tindakan serta ruang "Disediakan oleh" dan "Disahkan oleh".

Jangan reka fakta, nama, tarikh atau angka. Jika maklumat tiada, tulis "PERLU DISAHKAN" dan senaraikan soalan untuk saya di bahagian akhir. Gunakan jawatan atau peranan, bukan nombor kad pengenalan, nombor telefon atau maklumat peribadi murid.`
                },
                {
                    id: "bm-admin-opr",
                    task: "admin",
                    level: "",
                    exam: [],
                    title: "Laporan Satu Halaman (OPR)",
                    description: "Tulis One Page Report aktiviti sekolah yang muat satu halaman A4.",
                    tags: ["OPR","Laporan","Aktiviti"],
                    prompt: `Tulis One Page Report (OPR) dalam Bahasa Melayu untuk aktiviti sekolah berikut. Hadkan kepada 200 patah perkataan supaya muat satu halaman A4 bersama gambar.

Nama program: [Nama Program]
Tarikh, masa dan tempat: [Tarikh, Masa, Tempat]
Anjuran: [Unit atau Panitia]
Sasaran dan bilangan peserta: [Sasaran dan Bilangan]
Apa yang berlaku: [Ringkasan Aktiviti]
Hasil atau maklum balas: [Hasil yang Diperhatikan]

Bahagian laporan:
1. Maklumat program (jadual)
2. Objektif (2 hingga 3)
3. Ringkasan aktiviti
4. Impak atau hasil, berdasarkan maklumat yang diberi sahaja
5. Kekuatan, kelemahan dan cadangan penambahbaikan
6. Kapsyen untuk 4 gambar
7. Ruang "Disediakan oleh" dan "Disahkan oleh"

Jangan reka fakta, nama, tarikh atau angka. Jika maklumat tiada, tulis "PERLU DISAHKAN" dan senaraikan soalan untuk saya di bahagian akhir. Gunakan jawatan atau peranan, bukan nombor kad pengenalan, nombor telefon atau maklumat peribadi murid.`
                },
                {
                    id: "bm-admin-surat-rasmi",
                    task: "admin",
                    level: "",
                    exam: [],
                    title: "Surat Rasmi Sekolah",
                    description: "Draf surat rasmi kepada ibu bapa, PPD atau agensi luar.",
                    tags: ["Surat Rasmi","Ibu Bapa","PPD"],
                    prompt: `Draf surat rasmi sekolah dalam Bahasa Melayu.

Penerima: [Penerima, contoh: Ibu Bapa Tahun 5, PPD, Agensi Luar]
Perkara: [Tajuk Surat]
Tujuan: [Tujuan Surat]
Butiran penting: [Tarikh, Masa, Tempat, Kos]
Tindakan yang diminta dan tarikh akhir: [Tindakan dan Tarikh Akhir]

Gunakan format surat rasmi kerajaan: ruang rujukan dan tarikh, alamat penerima, kata sapaan, tajuk dalam huruf besar, perenggan bernombor bermula perenggan kedua, penutup dan ruang tandatangan. Tinggalkan nombor rujukan dan cogan kata sebagai ruang kosong untuk diisi sekolah.

Selepas surat, tulis satu versi ringkas (tidak lebih 80 patah perkataan) untuk dihantar melalui WhatsApp atau Telegram.

Jangan reka fakta, nama, tarikh atau angka. Jika maklumat tiada, tulis "PERLU DISAHKAN" dan senaraikan soalan untuk saya di bahagian akhir. Gunakan jawatan atau peranan, bukan nombor kad pengenalan, nombor telefon atau maklumat peribadi murid.`
                },
                {
                    id: "bm-admin-takwim",
                    task: "admin",
                    level: "",
                    exam: [],
                    title: "Takwim dan Jadual Program Sekolah",
                    description: "Susun takwim sekolah dan kesan program yang bertindih.",
                    tags: ["Takwim","Perancangan","Jadual"],
                    prompt: `Bantu saya menyusun takwim sekolah bagi [Tempoh, contoh: Januari hingga Jun].

Tarikh cuti dan peperiksaan yang telah disahkan: [Senarai Tarikh Disahkan]
Program yang dirancang: [Senarai Program dan Cadangan Tarikh]
Had yang perlu dipatuhi: [Had, contoh: tiada program pada minggu peperiksaan]

Sediakan:
1. Jadual mengikut bulan: tarikh, hari, program, unit bertanggungjawab, sasaran
2. Senarai program yang bertindih atau terlalu rapat, dengan cadangan tarikh lain
3. Senarai semak persediaan bagi setiap program besar: 4 minggu, 2 minggu dan 3 hari sebelum

Gunakan hanya tarikh cuti dan peperiksaan yang saya beri. Jangan agak tarikh cuti umum atau cuti sekolah.

Jangan reka fakta, nama, tarikh atau angka. Jika maklumat tiada, tulis "PERLU DISAHKAN" dan senaraikan soalan untuk saya di bahagian akhir. Gunakan jawatan atau peranan, bukan nombor kad pengenalan, nombor telefon atau maklumat peribadi murid.`
                },
                {
                    id: "bm-admin-kertas-kerja",
                    task: "admin",
                    level: "",
                    exam: [],
                    title: "Kertas Kerja Program",
                    description: "Bina kertas kerja lengkap untuk kelulusan program sekolah.",
                    tags: ["Kertas Kerja","Program","Belanjawan"],
                    prompt: `Sediakan kertas kerja program sekolah dalam Bahasa Melayu untuk kelulusan [Pihak yang Meluluskan].

Nama program: [Nama Program]
Tujuan: [Tujuan Program]
Sasaran: [Kumpulan Sasaran dan Bilangan]
Tarikh dan tempat: [Tarikh dan Tempat]
Anggaran perbelanjaan: [Senarai Item dan Harga]
Sumber kewangan: [Sumber Kewangan]

Kandungan:
1. Tajuk dan tujuan
2. Latar belakang
3. Objektif yang boleh diukur
4. Butiran pelaksanaan dan tentatif program
5. Jawatankuasa mengikut jawatan
6. Anggaran perbelanjaan dalam jadual, dengan jumlah yang disemak
7. Risiko, keselamatan murid dan langkah kawalan
8. Penilaian keberkesanan
9. Penutup dan ruang kelulusan

Tunjukkan pengiraan jumlah belanjawan supaya saya boleh menyemaknya.

Jangan reka fakta, nama, tarikh atau angka. Jika maklumat tiada, tulis "PERLU DISAHKAN" dan senaraikan soalan untuk saya di bahagian akhir. Gunakan jawatan atau peranan, bukan nombor kad pengenalan, nombor telefon atau maklumat peribadi murid.`
                }
            ]
        }
    ]
};
