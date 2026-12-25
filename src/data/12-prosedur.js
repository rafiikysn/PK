/* Kartu prosedur: urutan langkah yang harus dihafal per pelajaran */
var PROSEDUR = window.PROSEDUR || (window.PROSEDUR = {});

PROSEDUR['pk-bil-1']={nama:'Operasi pecahan',kapan:'Kalau ada pecahan dengan penyebut beda, atau pecahan dikali / dibagi.',
 langkah:['Tentukan operasinya: tambah, kurang, kali, atau bagi','Tambah/kurang: samakan penyebut dulu (cari KPK)','Kali: pembilang × pembilang, penyebut × penyebut','Bagi: balik pecahan kedua, lalu kalikan','Sederhanakan hasil dengan membagi FPB-nya'],
 jebakan:'Menjumlah pembilang dan penyebut langsung (1/2 + 1/3 dijawab 2/5). Itu salah.'};

PROSEDUR['pk-bil-2']={nama:'Persen, desimal, perbandingan',kapan:'Kalau ketemu persen, diskon, kenaikan, atau perbandingan a : b.',
 langkah:['Ubah persen jadi pengali: naik p% → × (1 + p/100), turun p% → × (1 − p/100)','Kata "dari" artinya kali','Bertingkat (diskon lalu diskon): kalikan berurutan, jangan dijumlah','Perbandingan: cari 1 bagian dulu → total ÷ jumlah bagian','Kalau berbalik nilai (pekerja–hari): a₁ × b₁ = a₂ × b₂'],
 jebakan:'Diskon 20% lalu 10% dianggap 30%. Yang benar 1 − 0,8 × 0,9 = 28%.'};

PROSEDUR['pk-bil-3']={nama:'Pangkat, akar, KPK/FPB, pola',kapan:'Kalau ada pangkat, akar, "bersama-sama lagi", "dibagi rata", atau deret bilangan.',
 langkah:['Pangkat: basis sama dikali → pangkat dijumlah; dibagi → dikurang','Akar: tulis n = k² × m, hasilnya k√m','KPK/FPB: faktorkan prima dulu','KPK = semua faktor, pangkat terbesar · FPB = faktor sama, pangkat terkecil','Pola: lihat selisih tingkat 1, lalu selisih tingkat 2'],
 jebakan:'Mengali pangkat saat basis sama dikali (3² × 3³ dijawab 3⁶). Seharusnya 3⁵.'};

PROSEDUR['pk-bil-4']={nama:'Sisa pembagian (modulo)',kapan:'Kalau ditanya sisa pembagian, "n hari lagi hari apa", atau angka terakhir sebuah pangkat.',
 langkah:['Cari kelipatan pembagi yang terbesar tapi masih ≤ bilangan','Sisa = bilangan − kelipatan itu','Soal hari/jadwal: bagi jumlah hari dengan 7, ambil sisanya, tambahkan ke hari awal','Sisa pangkat: tulis siklusnya (mis. 2ⁿ mod 5 → 2, 4, 3, 1)','Ambil posisi = n mod panjang siklus (0 berarti suku terakhir siklus)'],
 jebakan:'Membagi lalu mengambil angka desimalnya. Yang dipakai adalah sisa bulatnya.'};

PROSEDUR['pk-alj-1']={nama:'Menyederhanakan bentuk aljabar',kapan:'Kalau ada kurung, suku sejenis, atau diminta nilai suatu bentuk untuk x tertentu.',
 langkah:['Buka kurung dengan distribusi: a(b + c) = ab + ac','Kumpulkan suku sejenis (x dengan x, konstanta dengan konstanta)','Substitusi: ganti huruf dengan angka, pakai tanda kurung','Hitung pangkat dulu, baru kali, baru tambah/kurang','Cek tanda minus di depan kurung'],
 jebakan:'(−3)² dianggap −9. Yang benar 9.'};

PROSEDUR['pk-alj-2']={nama:'Persamaan & pertidaksamaan linear',kapan:'Kalau ada x dan tanda "=" atau "≤ ≥ < >".',
 langkah:['Buka kurung kalau ada','Kumpulkan x di kiri, angka di kanan (pindah ruas = ganti tanda)','Bagi dengan koefisien x','Pertidaksamaan: kalau dibagi/dikali bilangan negatif, tanda dibalik','Masukkan x kembali ke persamaan untuk cek'],
 jebakan:'Lupa membalik tanda saat membagi dengan bilangan negatif.'};

PROSEDUR['pk-alj-3']={nama:'Sistem persamaan linear dua variabel',kapan:'Kalau ada dua huruf (x dan y) dalam dua persamaan.',
 langkah:['Pilih cara: eliminasi (koefisien disamakan) atau substitusi (ada y = … atau x = …)','Eliminasi: samakan koefisien satu variabel, jumlah/kurangkan kedua persamaan','Substitusi: masukkan bentuk y = … ke persamaan yang lain','Dapat satu nilai, masukkan ke persamaan paling sederhana untuk dapat yang lain','Cek ke dua persamaan asli'],
 jebakan:'Setelah dapat x langsung berhenti — padahal yang ditanya x + y atau y.'};

PROSEDUR['pk-alj-4']={nama:'Persamaan kuadrat',kapan:'Kalau ada x² dan sama dengan nol, atau ditanya akar / jumlah akar / hasil kali akar.',
 langkah:['Pastikan bentuknya ax² + bx + c = 0','Cari dua bilangan: dikali = c, dijumlah = b','Tulis (x + p)(x + q) = 0 → x = −p atau x = −q','Kalau susah difaktorkan: pakai rumus abc','Jumlah akar = −b/a · hasil kali = c/a'],
 jebakan:'x² − 16 = 0 dijawab 4 saja. Selalu ada dua: 4 dan −4.'};

PROSEDUR['pk-alj-5']={nama:'Fungsi, garis, dan soal terapan',kapan:'Kalau ada f(x), kemiringan garis, titik potong, atau cerita yang harus dimodelkan.',
 langkah:['Baca yang ditanya: nilai fungsi, kemiringan, atau titik potong','f(k): ganti x dengan k','Kemiringan: m = (y₂ − y₁)/(x₂ − x₁)','Titik potong sumbu y: x = 0 · sumbu x: y = 0','Sejajar → m sama · tegak lurus → m₁ · m₂ = −1'],
 jebakan:'Menganggap "sejajar" artinya kemiringannya berlawanan. Sejajar = sama.'};

PROSEDUR['pk-alj-6']={nama:'Barisan & deret',kapan:'Kalau ada deret bilangan berurutan dan ditanya suku ke-n atau jumlah n suku.',
 langkah:['Cek beda (U₂ − U₁) atau rasio (U₂ ÷ U₁) — tetap atau tidak','Aritmetika: Un = a + (n − 1)b','Geometri: Un = a × r^(n−1)','Jumlah aritmetika: Sn = n/2 × (2a + (n − 1)b)','Jumlah geometri: Sn = a(rⁿ − 1)/(r − 1)'],
 jebakan:'Menulis (n − 1) sebagai n, atau menganggap suku pertama nomor 0.'};

PROSEDUR['pk-geo-1']={nama:'Sudut, segitiga, Pythagoras, kesebangunan',kapan:'Kalau ditanya panjang sisi, luas segitiga, atau besar sudut.',
 langkah:['Kenali bangun dan yang ditanya (panjang / luas / sudut)','Pythagoras: c² = a² + b² dengan c sisi miring','Luas segitiga = ½ × alas × tinggi (tinggi harus tegak lurus alas)','Jumlah sudut segitiga = 180°; garis lurus = 180°','Sebangun: buat perbandingan sisi yang bersesuaian, kali silang'],
 jebakan:'Memakai sisi miring sebagai tinggi segitiga.'};

PROSEDUR['pk-geo-2']={nama:'Bangun datar & lingkaran',kapan:'Kalau ditanya luas atau keliling persegi, persegi panjang, trapesium, jajar genjang, lingkaran, juring.',
 langkah:['Kenali bangunnya','Tentukan rumusnya (luas atau keliling)','Lingkaran: r atau d? K = 2πr = πd · L = πr²','Juring: (sudut ÷ 360) × luas lingkaran','Samakan satuan sebelum menjumlah atau membandingkan'],
 jebakan:'Keliling lingkaran dipakai untuk luas (atau sebaliknya).'};

PROSEDUR['pk-geo-3']={nama:'Bangun ruang & koordinat',kapan:'Kalau ditanya volume, luas permukaan, jarak dua titik, atau titik tengah.',
 langkah:['Kenali bangunnya: kubus, balok, tabung, kerucut, bola','Tentukan: volume atau luas permukaan','Tulis rumus, lalu substitusi angka','Jarak dua titik = √(Δx² + Δy²)','Titik tengah = rata-rata x dan rata-rata y'],
 jebakan:'Luas permukaan kubus ditulis s² (lupa dikali 6).'};

PROSEDUR['pk-sta-1']={nama:'Mean, median, modus, jangkauan',kapan:'Kalau ada data atau ditanya "rata-rata", "nilai tengah", "paling sering".',
 langkah:['Urutkan data dulu (wajib untuk median)','Mean = jumlah ÷ banyak data','Median: ganjil → ambil tengah · genap → rata-rata dua tengah','Rata-rata gabungan = (n₁x̄₁ + n₂x̄₂) ÷ (n₁ + n₂)','Data bertambah: data baru = total baru − total lama'],
 jebakan:'Di data genap, median diambil salah satu angka tengah (harus dirata-rata).'};

PROSEDUR['pk-sta-2']={nama:'Peluang dasar',kapan:'Kalau ditanya "peluang muncul…" untuk dadu, koin, atau kartu.',
 langkah:['Hitung semua kemungkinan: dadu 6, 2 dadu 36, koin 2, 2 koin 4','Hitung kejadian yang diminta','P = kejadian ÷ semua kemungkinan','Kalau yang ditanya "tidak" → pakai 1 − P(A)','Sederhanakan pecahannya'],
 jebakan:'2 dadu dianggap 12 kemungkinan. Yang benar 36.'};

PROSEDUR['pk-sta-3']={nama:'Aturan perkalian, permutasi, kombinasi',kapan:'Kalau ditanya "banyak cara" memilih, menyusun, atau berbaris.',
 langkah:['Tanya dulu: urutan penting? Penting → permutasi; tidak → kombinasi','Beberapa langkah berurutan → kalikan banyak pilihan tiap langkah','Permutasi nPr = n! ÷ (n − r)!','Kombinasi nCr = n! ÷ (r! (n − r)!)','Untuk r kecil: nC2 = n(n−1)/2 · nC3 = n(n−1)(n−2)/6'],
 jebakan:'Memilih tim 2 orang dihitung dengan permutasi (ketua/wakil). Untuk tim, urutan tidak penting.'};

PROSEDUR['pk-sta-4']={nama:'Kuartil & jangkauan interkuartil',kapan:'Kalau ditanya Q1, Q2, Q3, JIK, atau simpangan kuartil.',
 langkah:['Urutkan data','Cari Q2 = median','Q1 = median belahan bawah · Q3 = median belahan atas','JIK = Q3 − Q1 · simpangan kuartil = ½ × JIK','Jangkauan biasa = data terbesar − data terkecil'],
 jebakan:'Q1/Q3 diambil sebelum data diurutkan.'};

PROSEDUR['pm-bil-1']={nama:'Soal cerita persen & perbandingan',kapan:'Kalau ada diskon, pajak, kenaikan, bunga, resep, atau perbandingan dalam cerita.',
 langkah:['Tulis yang diketahui dan yang ditanya','Ubah persen jadi pengali (1 ± p/100)','Bertingkat → kalikan berurutan','Perbandingan → cari 1 bagian dulu','Cek kewajaran: harga tidak minus, umur tidak negatif'],
 jebakan:'Menjumlah persen bertingkat (20% + 10% = 30%). Yang benar dikali.'};

PROSEDUR['pm-bil-2']={nama:'Kecepatan, waktu, jarak, laju kerja',kapan:'Kalau ada km/jam, jam, menit, keran, atau mesin bekerja bersama.',
 langkah:['Tulis rumus: J = K × W','Samakan satuan waktu (menit → jam, bagi 60)','Bertemu: kecepatan dijumlah · Menyusul: kecepatan dikurang, selisih jarak ÷ selisih kecepatan','Kerja bersama: 1/t = 1/t₁ + 1/t₂','Cek satuan jawaban: jam, km, atau liter'],
 jebakan:'Menit dipakai langsung tanpa diubah ke jam.'};

PROSEDUR['pm-geo-1']={nama:'Skala, denah, kesebangunan',kapan:'Kalau ada peta, denah, maket, atau bayangan.',
 langkah:['Tulis skalanya: 1 : S','Jarak asli = jarak gambar × S, lalu ubah satuan','Jarak gambar = jarak asli ÷ S','Luas pada gambar: ubah panjang & lebar dulu, baru dikali','Kesebangunan: tinggi ÷ bayangan = tinggi ÷ bayangan'],
 jebakan:'1 km dikira 1.000 cm. Yang benar 1 km = 100.000 cm.'};

PROSEDUR['pm-geo-2']={nama:'Luas, volume, dan satuan nyata',kapan:'Kalau ada cat tembok, kolam, kardus, akuarium, liter.',
 langkah:['Samakan satuan ke meter atau cm','Volume = p × l × t · 1 m³ = 1.000 liter','Pakai tinggi yang benar (tinggi air, bukan tinggi wadah)','Kebutuhan cat: luas ÷ daya sebar, lalu bulatkan ke atas','Semua ukuran × k → volume × k³'],
 jebakan:'Kebutuhan cat 1,8 kaleng dijawab 1,8 (harus 2 kaleng).'};

PROSEDUR['pm-alj-1']={nama:'Memodelkan cerita jadi persamaan',kapan:'Kalau ada "jumlahnya", "selisihnya", "beberapa kali", "n tahun lagi", atau campuran larutan.',
 langkah:['Beri nama variabel untuk yang belum diketahui','Terjemahkan tiap kalimat jadi persamaan','Selesaikan persamaannya','Cek apakah jawaban masuk akal','Campuran: kadar × volume tetap saat ditambah air'],
 jebakan:'Menulis "n tahun lagi" sebagai n, padahal umurnya jadi x + n.'};

PROSEDUR['pm-alj-2']={nama:'Tabel, grafik, dan tren',kapan:'Kalau ada tabel/grafik dan ditanya "kalau tren berlanjut" atau "apa arti titik ini".',
 langkah:['Hitung perubahan tiap satu langkah (laju)','Kalau lajunya tetap → linear: nilai = awal + laju × banyak langkah','Dari tabel: cari selisih antar baris dulu','Titik potong sumbu x artinya nilainya = 0','Baca sumbu dan satuan sebelum menghitung'],
 jebakan:'Mengira "turun 5 tiap minggu" berlaku sejak minggu ke-1, padahal dari minggu 1 ke minggu n ada (n − 1) langkah.'};

PROSEDUR['pm-data-1']={nama:'Membaca tabel, grafik, diagram',kapan:'Kalau ada data, persentase, diagram lingkaran, atau kenaikan penjualan.',
 langkah:['Baca judul, sumbu, dan satuan','Hitung total dulu','Persentase = bagian ÷ total × 100%','Kenaikan persen = (naik ÷ nilai AWAL) × 100%','"Berapa kali" = bagi · "selisih" = kurang'],
 jebakan:'Persentase kenaikan dibagi nilai akhir. Harusnya dibagi nilai awal.'};

PROSEDUR['pm-data-2']={nama:'Peluang & prediksi dari data',kapan:'Kalau ada "perkiraan banyak", "peluang terambil", atau "paling mungkin".',
 langkah:['Hitung peluang dari data: kejadian ÷ total','Harapan = peluang × banyak percobaan','"Paling mungkin" = peluang terbesar · "pasti" = 1 · "tidak mungkin" = 0','Rata-rata itu pusat, bukan jaminan tiap orang','Baca kata kunci soal dengan teliti ("tidak", "paling mungkin")'],
 jebakan:'Total bola lupa dijumlah (merah + biru baru jadi penyebut).'};
