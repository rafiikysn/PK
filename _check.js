
window.MODUL=[];
window.ADD_MODUL=function(m){window.MODUL.push(m);};
ADD_MODUL({
  id:'panduan-belajar', grup:'PANDUAN', nama:'Cara belajar', catatan:'Baca ini dulu — 3 menit. Ini yang bikin materi nempel, bukan cuma "ngerjain lalu hilang".',
  pelajaran:[
    {
      id:'cara-belajar', judul:'Cara belajar yang dipakai di app ini', sub:'Sebelum mulai materi',
      langkah:[
        {t:'p', isi:'Sebelum masuk materi: ini cara kerja app-nya dan cara belajar yang gw minta lu pakai. Tiga menit saja.'},
        {t:'box', judul:'Kenapa di sini lu ditanya terus, bukan cuma dikasih materi', isi:'<p style="margin:0 0 6px">Otak menyimpan sesuatu bukan karena dibaca berkali-kali, tapi karena <b>dipaksa mengingat</b>. Baca ulang terasa sudah paham, tapi 3 hari kemudian hilang.</p><ul style="margin:0 0 0 18px"><li><b>Active recall</b> — buka catatan, tutup, tulis ulang dari ingatan.</li><li><b>Spaced repetition</b> — diulang saat mulai lupa: 1 hari, 3, 7, 14, 30 hari.</li><li><b>Interleaving</b> — soal campur beberapa tipe, bukan satu tipe terus.</li><li><b>Prosedur, bukan jawaban</b> — yang dihafal urutan langkahnya, karena angkanya berubah-ubah.</li></ul>'},
        {t:'p', isi:'Di app ini: setiap habis satu pelajaran, lu bakal diminta <b>menyusun urutan langkah prosedur dari ingatan</b> (bukan pilihan ganda). Lalu app bakal ngecek lagi 1 hari kemudian, 3 hari, 7 hari… <b>walaupun lu nggak salah</b> — soalnya ditanya ulang dengan angka baru. Jadi yang benar-benar diuji adalah prosedurnya, bukan hafalan jawaban.'},
        {t:'box', judul:'Aturan main buat lu', isi:'<ul style="margin:0 0 0 18px"><li><b>Satu pelajaran = satu sesi (30–40 menit).</b> Jangan loncat ke bawah.</li><li><b>Jawab tanpa buka catatan.</b> Salah itu justru bagus — ketahuan di mana bocornya.</li><li><b>Kalau salah: baca penjelasannya, baru coba lagi.</b> Jangan asal klik sampai ketemu yang benar.</li><li><b>Skor dihitung dari percobaan pertama.</b> Di bawah 80% → ulangi besok.</li><li><b>Tiap kali buka app: kerjakan yang jatuh tempo dulu</b> (Cek prosedur / Review), baru pelajaran baru.</li></ul>'},
        {t:'cek', q:'Menurut riset belajar, cara paling ampuh supaya prosedur nempel di ingatan adalah…', pilihan:['Membaca ulang catatan berkali-kali sampai hafal','Mengerjakan soal tanpa lihat catatan, lalu mengoreksi kesalahan','Melihat video penjelasan terus-menerus','Menghafal pilihan jawaban soal'], benar:'Mengerjakan soal tanpa lihat catatan, lalu mengoreksi kesalahan', bahas:'Membaca ulang terasa cepat paham, tapi cepat lupa. Yang bikin nempel: berusaha mengingat (recall) tanpa melihat, lalu membahas kesalahannya.'},
        {t:'cek', q:'Lu belajar suatu prosedur hari ini, lalu 3 hari kemudian lupa. Itu artinya…', pilihan:['Wajar — memang begitu cara kerja ingatan, jadi harus diulang berkala','Berarti lu tidak berbakat di topik itu','Berarti harus belajar ulang semuanya dari awal','Berarti materinya salah'], benar:'Wajar — memang begitu cara kerja ingatan, jadi harus diulang berkala', bahas:'Lupa 3 hari kemudian itu normal. Yang bikin nggak lupa: diulang saat mulai lupa. Itu yang dikerjakan menu Cek prosedur — bukan tanda lu bodoh.'}
      ]
    }
  ]
});

ADD_MODUL({
  id:'pk-bilangan', grup:'PK', nama:'Bilangan', catatan:'Di tryout lu: 5 soal, 1 benar. Materi paling dasar — semua topik PK lain butuh ini.',
  pelajaran:[
    {
      id:'pk-bil-1', judul:'Pecahan: arti dan operasi', sub:'4 aturan wajib',
      langkah:[
        {t:'p', isi:'Pecahan itu cuma cara nulis pembagian. <b>\\frac{3}{4}</b> artinya 3 dibagi 4: dari satu kue yang dipotong 4 sama besar, lu ambil 3. Angka atas disebut pembilang, angka bawah disebut penyebut. Kuncinya satu: <b>penyebut harus sama sebelum dijumlah atau dikurang.</b>'},
        {t:'box', judul:'Aturan main pecahan', isi:'<ul><li><b>Tambah / kurang:</b> samakan penyebut dulu → \\frac{2}{3} + \\frac{1}{4} = \\frac{8}{12} + \\frac{3}{12} = \\frac{11}{12}</li><li><b>Kali:</b> lurus, atas×atas bawah×bawah → \\frac{2}{3} × \\frac{3}{4} = \\frac{6}{12} = \\frac{1}{2}</li><li><b>Bagi:</b> kali kebalikannya → \\frac{1}{2} ÷ \\frac{3}{4} = \\frac{1}{2} × \\frac{4}{3} = \\frac{2}{3}</li><li><b>Sederhanakan:</b> atas dan bawah dibagi angka yang sama → \\frac{12}{18} = \\frac{2}{3} (dibagi 6)</li></ul><p style="margin:8px 0 0"><b>Jebakan paling sering:</b> \\frac{1}{2} + \\frac{1}{3} dijawab \\frac{2}{5}. Salah. Yang dijumlah cuma pembilangnya, penyebut tetap.</p>'},
        {t:'contoh', judul:'', soal:'Hitung \\frac{2}{3} + \\frac{1}{4}', langkah:['Penyebutnya beda (3 dan 4). Cari KPK dari 3 dan 4 → 12.','\\frac{2}{3} = \\frac{8}{12} (atas dan bawah dikali 4)','\\frac{1}{4} = \\frac{3}{12} (atas dan bawah dikali 3)','\\frac{8}{12} + \\frac{3}{12} = \\frac{11}{12}. Sudah paling sederhana.'], jawab:'\\frac{11}{12}'},
        {t:'cek', q:'Hitung \\frac{1}{2} + \\frac{1}{3}', pilihan:['\\frac{2}{5}','\\frac{5}{6}','\\frac{1}{6}','\\frac{3}{5}'], benar:'\\frac{5}{6}', bahas:'Penyebut jadi 6: \\frac{1}{2} = \\frac{3}{6} dan \\frac{1}{3} = \\frac{2}{6}. Jumlahnya \\frac{5}{6}. Jawaban \\frac{2}{5} itu jebakan "jumlahin atas dan bawah langsung" — itu salah.'},
        {t:'contoh', judul:'', soal:'Hitung \\frac{3}{4} × \\frac{8}{9}', langkah:['Kali lurus dulu: (3 × 8) / (4 × 9) = \\frac{24}{36}','Sederhanakan: 24 dan 36 sama-sama bisa dibagi 12 → \\frac{2}{3}','Cara cepat: coret silang. 8 dan 4 dibagi 4 → 2 dan 1. 3 dan 9 dibagi 3 → 1 dan 3. Sisanya (1×2)/(1×3) = \\frac{2}{3}'], jawab:'\\frac{2}{3}'},
        {t:'cek', q:'Hitung \\frac{2}{5} ÷ \\frac{4}{15}', pilihan:['\\frac{8}{75}','\\frac{3}{2}','\\frac{6}{5}','\\frac{3}{4}'], benar:'\\frac{3}{2}', bahas:'Bagi = kali kebalikan: \\frac{2}{5} × \\frac{15}{4} = \\frac{30}{20} = \\frac{3}{2}. Pecahan dibagi pecahan tidak pernah "dibagi lurus".'},
        {t:'soal', q:'Hitung \\frac{5}{6} − \\frac{1}{3}', pilihan:['\\frac{1}{2}','\\frac{1}{3}','\\frac{4}{3}','\\frac{2}{3}'], benar:'\\frac{1}{2}', bahas:'\\frac{1}{3} = \\frac{2}{6}. Jadi \\frac{5}{6} − \\frac{2}{6} = \\frac{3}{6} = \\frac{1}{2}.'},
        {t:'soal', q:'Urutan dari yang terkecil: \\frac{3}{4}, \\frac{2}{3}, \\frac{5}{8}', pilihan:['\\frac{5}{8}, \\frac{2}{3}, \\frac{3}{4}','\\frac{2}{3}, \\frac{3}{4}, \\frac{5}{8}','\\frac{3}{4}, \\frac{2}{3}, \\frac{5}{8}','\\frac{5}{8}, \\frac{3}{4}, \\frac{2}{3}'], benar:'\\frac{5}{8}, \\frac{2}{3}, \\frac{3}{4}', bahas:'Ubah ke desimal: \\frac{5}{8} = 0,625; \\frac{2}{3} = 0,667; \\frac{3}{4} = 0,75. Jadi \\frac{5}{8} lebih kecil dari \\frac{2}{3}, dan \\frac{3}{4} paling besar.'},
        {t:'soal', q:'Hitung 1 \\frac{1}{2} + 2 \\frac{3}{4}', pilihan:['4 \\frac{1}{4}','3 \\frac{1}{4}','4 \\frac{1}{2}','3 \\frac{3}{4}'], benar:'4 \\frac{1}{4}', bahas:'Pecahan campuran → pecahan biasa: 1 \\frac{1}{2} = \\frac{3}{2}, 2 \\frac{3}{4} = \\frac{11}{4}. Samakan penyebut: \\frac{6}{4} + \\frac{11}{4} = \\frac{17}{4} = 4 \\frac{1}{4}.'},
        {t:'soal', q:'Kalau \\frac{2}{3} dari sebuah bilangan adalah 18, bilangan itu adalah…', pilihan:['27','12','24','30'], benar:'27', bahas:'18 itu 2 bagian dari 3. Satu bagian = 18 ÷ 2 = 9. Tiga bagian = 9 × 3 = 27. (Cara aljabar: \\frac{2}{3} x = 18 → x = 18 × \\frac{3}{2} = 27.)'}
      ]
    },
    {
      id:'pk-bil-2', judul:'Desimal, persen, dan perbandingan', sub:'Persen naik-turun, rasio, berbalik nilai',
      langkah:[
        {t:'p', isi:'Persen itu "per seratus". <b>25% = \\frac{25}{100} = 0,25 = \\frac{1}{4}.</b> Desimal, persen, dan pecahan itu tiga baju untuk angka yang sama. Di UTBK persen ada di hampir semua soal PK dan PM — diskon, bunga, kenaikan, perbandingan.'},
        {t:'box', judul:'Konversi yang harus otomatis', isi:'<ul><li>Persen → desimal: <b>bagi 100</b> → 25% = 0,25</li><li>Desimal → persen: <b>kali 100</b> → 0,375 = 37,5%</li><li>Pecahan → persen: kali 100 lalu tambah % → \\frac{3}{4} = 75%</li><li>Kata <b>"dari"</b> artinya <b>kali</b>: 20% dari 150 = 0,2 × 150 = 30</li></ul>'},
        {t:'contoh', judul:'', soal:'Harga tas Rp80.000 didiskon 25%. Berapa yang harus dibayar?', langkah:['Diskon = 25% × 80.000 = 0,25 × 80.000 = 20.000','Yang dibayar = 80.000 − 20.000 = 60.000','Cara cepat: bayar 75%-nya → 0,75 × 80.000 = 60.000'], jawab:'Rp60.000'},
        {t:'cek', q:'15% dari 200 = ?', pilihan:['15','300','30','170'], benar:'30', bahas:'0,15 × 200 = 30. Cara cepat: 10% = 20, 5% = 10, totalnya 30.'},
        {t:'box', judul:'Naik-turun persen & perbandingan', isi:'<p>Harga naik 20% lalu turun 20% → <b>bukan</b> kembali ke harga awal. Kalikan berurutan: <b>1,2 × 0,8 = 0,96</b> → harga akhir 96% dari awal, artinya <b>turun 4%</b>.</p><p style="margin:8px 0 0"><b>Perbandingan a : b.</b> Kalau total diketahui: satu bagian = total ÷ (a + b).<br><b>Berbalik nilai:</b> makin banyak pekerja, makin sedikit hari → <b>a₁ × b₁ = a₂ × b₂</b>.</p>'},
        {t:'contoh', judul:'', soal:'6 pekerja selesai dalam 12 hari. Kalau 8 pekerja, berapa hari?', langkah:['Ini berbalik nilai: pekerja bertambah → hari berkurang.','Kalikan: 6 × 12 = 72 (total "hari-orang")','Bagi ke 8 pekerja: 72 ÷ 8 = 9 hari'], jawab:'9 hari'},
        {t:'cek', q:'Harga naik 10% lalu turun 10%. Harga akhir dibanding harga awal…', pilihan:['Sama','Turun 1%','Naik 1%','Turun 10%'], benar:'Turun 1%', bahas:'1,1 × 0,9 = 0,99 → 99% dari harga awal, jadi turun 1%. Persen tidak bisa dijumlah langsung: +10% lalu −10% tidak saling menghapus.'},
        {t:'soal', q:'Bentuk pecahan paling sederhana dari 0,375 adalah…', pilihan:['\\frac{3}{8}','\\frac{3}{4}','\\frac{37}{100}','\\frac{3}{5}'], benar:'\\frac{3}{8}', bahas:'0,375 = \\frac{375}{1000}. Atas dan bawah dibagi 125 → \\frac{3}{8}.'},
        {t:'soal', q:'30% dari 250 = ?', pilihan:['75','50','85','7,5'], benar:'75', bahas:'0,3 × 250 = 75.'},
        {t:'soal', q:'Uang A : B = 3 : 5. Totalnya Rp80.000. Uang A adalah…', pilihan:['Rp30.000','Rp50.000','Rp48.000','Rp25.000'], benar:'Rp30.000', bahas:'Total 8 bagian = 80.000 → 1 bagian = 10.000. A = 3 bagian = 30.000. Salah satu jebakan: \\frac{3}{5} × 80.000 — itu salah karena 5 bukan jumlah bagian.'},
        {t:'soal', q:'Printer mencetak 120 lembar dalam 4 jam. Dalam 6 jam, berapa lembar?', pilihan:['150','240','180','160'], benar:'180', bahas:'Ini senilai (makin lama makin banyak): 120 ÷ 4 = 30 lembar/jam. 6 jam × 30 = 180.'}
      ]
    },
    {
      id:'pk-bil-3', judul:'Pangkat, akar, KPK & FPB, pola bilangan', sub:'Materi cepat naik poin',
      langkah:[
        {t:'p', isi:'Pangkat itu kali berulang: 2⁴ = 2×2×2×2 = 16. Akar kebalikannya: √25 = 5 karena 5² = 25. KPK/FPB dipakai di soal "bersama-sama lagi" dan "dibagi rata". Ini materi paling cepat nambah poin di PK — cukup hafal aturan, langsung bisa.'},
        {t:'box', judul:'Sifat yang dipakai di UTBK', isi:'<ul><li>aᵐ × aⁿ = aᵐ⁺ⁿ · aᵐ ÷ aⁿ = aᵐ⁻ⁿ · (aᵐ)ⁿ = aᵐⁿ</li><li>a⁰ = 1 · a⁻ⁿ = 1/aⁿ</li><li>√(a×b) = √a × √b → √12 = √4 × √3 = 2√3</li><li><b>KPK</b> = ambil semua faktor prima, pangkat <b>terbesar</b> · <b>FPB</b> = faktor yang sama, pangkat <b>terkecil</b></li></ul>'},
        {t:'contoh', judul:'', soal:'Sederhanakan (2³ × 2²) ÷ 2⁴', langkah:['Kali dengan basis sama → pangkat dijumlah: 3 + 2 = 5, jadi 2⁵','Bagi → pangkat dikurang: 5 − 4 = 1, jadi 2¹','2¹ = 2'], jawab:'2'},
        {t:'cek', q:'3² × 3³ = …', pilihan:['3⁵','3⁶','9⁵','3⁹'], benar:'3⁵', bahas:'Basis sama dan dikali → jumlahkan pangkatnya: 2 + 3 = 5. Bukan dikali (3⁶ itu jebakan).'},
        {t:'contoh', judul:'', soal:'Tentukan KPK dan FPB dari 12 dan 18', langkah:['Faktorisasi prima: 12 = 2² × 3, 18 = 2 × 3²','KPK = semua faktor, pangkat terbesar: 2² × 3² = 4 × 9 = 36','FPB = faktor yang sama, pangkat terkecil: 2 × 3 = 6'], jawab:'KPK = 36, FPB = 6'},
        {t:'cek', q:'KPK dari 8 dan 12 adalah…', pilihan:['24','48','96','4'], benar:'24', bahas:'8 = 2³, 12 = 2² × 3. KPK = 2³ × 3 = 8 × 3 = 24.'},
        {t:'soal', q:'√75 = …', pilihan:['5√3','3√5','25√3','15'], benar:'5√3', bahas:'75 = 25 × 3 → √75 = √25 × √3 = 5√3.'},
        {t:'soal', q:'FPB dari 24 dan 36 adalah…', pilihan:['12','72','6','18'], benar:'12', bahas:'24 = 2³ × 3, 36 = 2² × 3². FPB ambil yang sama dengan pangkat terkecil: 2² × 3 = 12.'},
        {t:'soal', q:'Pola: 2, 5, 10, 17, 26, … Bilangan berikutnya adalah…', pilihan:['35','36','37','39'], benar:'37', bahas:'Selisihnya 3, 5, 7, 9 — naik 2 terus. Selisih berikutnya 11 → 26 + 11 = 37.'},
        {t:'soal', q:'Nilai 2⁻³ adalah…', pilihan:['−8','−6','\\frac{1}{6}','\\frac{1}{8}'], benar:'\\frac{1}{8}', bahas:'Pangkat negatif = kebalikan: 2⁻³ = \\frac{1}{2}³ = \\frac{1}{8}. Bukan −8 dan bukan −6.'},
        {t:'soal', q:'Lonceng A berbunyi tiap 15 menit, lonceng B tiap 20 menit. Keduanya berbunyi bersama setiap… menit.', pilihan:['60','35','300','45'], benar:'60', bahas:'Kata "bersama-sama lagi" = KPK. 15 = 3×5, 20 = 2²×5 → KPK = 2²×3×5 = 60.'}
      ]
    },
    {
      id:'pk-bil-4', judul:'Sisa pembagian (modulo) dan pola lanjutan', sub:'Sisa bagi, hari ke-n, sisa pangkat',
      langkah:[
        {t:'p', isi:'Kadang soal nggak minta hasil pembagian, tapi <b>sisanya</b>. 37 dibagi 5 hasilnya 7, <b>sisa 2</b> — angka 2 itu yang disebut modulo (ditulis 37 mod 5 = 2). Di UTBK modulo muncul dalam soal "sisa pembagian", "hari ke-100 jatuh hari apa", dan "angka terakhir / sisa pangkat".'},
        {t:'box', judul:'Aturan sisa pembagian', isi:'<ul><li>a mod b = sisa a dibagi b. Contoh: 17 mod 5 = 2 (karena 5 × 3 = 15, sisa 2)</li><li><b>Hari / jadwal berulang tiap k</b> → bagi dengan k, pakai sisanya: 100 hari lagi = 100 mod 7</li><li>Boleh dihitung bertahap: (a × b) mod k = ((a mod k) × (b mod k)) mod k</li><li>Sisa 2ⁿ dibagi 5 berulang tiap 4: 2, 4, 3, 1, 2, 4, 3, 1, …</li></ul>'},
        {t:'contoh', judul:'', soal:'Sisa 100 dibagi 7 adalah…', langkah:['7 × 14 = 98 (kelipatan 7 terbesar yang masih di bawah 100)','100 − 98 = 2'], jawab:'2'},
        {t:'cek', q:'Sisa 137 dibagi 5 adalah…', pilihan:['2','1','3','4'], benar:'2', bahas:'5 × 27 = 135 → 137 − 135 = 2. Sisa selalu lebih kecil dari pembaginya.'},
        {t:'contoh', judul:'', soal:'Hari ini hari Senin. 100 hari lagi hari apa?', langkah:['Pola hari berulang tiap 7 → 100 ÷ 7 = 14 sisa 2','Senin + 2 hari = Rabu'], jawab:'Rabu'},
        {t:'cek', q:'Hari ini hari Jumat. 45 hari lagi hari apa?', pilihan:['Senin','Minggu','Selasa','Kamis'], benar:'Senin', bahas:'45 ÷ 7 = 6 sisa 3 → Jumat + 3 hari = Senin.'},
        {t:'soal', q:'Sisa 1000 dibagi 7 adalah…', pilihan:['6','7','5','4'], benar:'6', bahas:'7 × 142 = 994 → 1000 − 994 = 6.'},
        {t:'soal', q:'Hari ini hari Rabu. 60 hari lagi hari apa?', pilihan:['Minggu','Sabtu','Senin','Jumat'], benar:'Minggu', bahas:'60 ÷ 7 = 8 sisa 4 → Rabu + 4 hari = Minggu.'},
        {t:'soal', q:'Sisa pembagian 2⁶ oleh 5 adalah…', pilihan:['4','2','3','1'], benar:'4', bahas:'Sisa 2 pangkat oleh 5 berulang 2, 4, 3, 1. 6 ÷ 4 sisa 2 → ambil suku ke-2: 4. (Cek: 64 ÷ 5 sisa 4.)'},
        {t:'soal', q:'Sisa 2027 dibagi 9 adalah…', pilihan:['2','5','3','7'], benar:'2', bahas:'9 × 225 = 2025 → 2027 − 2025 = 2.'}
      ]
    }
  ]
});

ADD_MODUL({
  id:'pk-aljabar', grup:'PK', nama:'Aljabar', catatan:'Di tryout lu: 8 soal, 1 benar. Ini TOPIK TERBESAR di PK (40% soal) — prioritas nomor satu.',
  pelajaran:[
    {
      id:'pk-alj-1', judul:'Bentuk aljabar: variabel, suku, substitusi', sub:'Huruf = bilangan yang belum diketahui',
      langkah:[
        {t:'p', isi:'<b>3x + 5</b> artinya "3 kali sebuah bilangan, ditambah 5". Huruf x itu cuma bilangan yang belum diketahui. Kalau x = 4, nilainya 3(4) + 5 = 17. Mengganti huruf dengan angka itu namanya <b>substitusi</b>.'},
        {t:'box', judul:'Aturan yang harus hafal', isi:'<ul><li><b>Suku sejenis</b> cuma bisa dijumlah: 3x + 2x = 5x. Tapi 3x + 2y tidak bisa disatuin.</li><li>a(b + c) = ab + ac → 5(2x − 3) = 10x − 15</li><li>(a + b)² = a² + 2ab + b² · (a − b)² = a² − 2ab + b²</li><li>(a + b)(a − b) = a² − b²</li></ul>'},
        {t:'contoh', judul:'', soal:'Sederhanakan 4x + 3y − 2x + 5y', langkah:['Kumpulkan suku x: 4x − 2x = 2x','Kumpulkan suku y: 3y + 5y = 8y','Hasil: 2x + 8y'], jawab:'2x + 8y'},
        {t:'cek', q:'Jika x = −3, nilai 2x² − 5 adalah…', pilihan:['13','−23','1','−11'], benar:'13', bahas:'(−3)² = 9 — bilangan negatif dikuadratkan jadi positif. Lalu 2 × 9 − 5 = 13. Kalau salah tanda jadi −23 (jebakan).'},
        {t:'contoh', judul:'', soal:'Jabarkan (x + 3)(x − 2)', langkah:['Kalikan tiap suku: x·x = x²','x·(−2) = −2x','3·x = 3x','3·(−2) = −6 → gabung: x² + x − 6'], jawab:'x² + x − 6'},
        {t:'cek', q:'(a + b)² = …', pilihan:['a² + b²','a² + 2ab + b²','a² − 2ab + b²','a² + ab + b²'], benar:'a² + 2ab + b²', bahas:'Ingat di tengah ada 2ab. (a+b)² bukan a²+b² — itu kesalahan paling sering.'},
        {t:'soal', q:'Jika a = 2 dan b = −3, nilai a² − ab = …', pilihan:['10','−2','−10','4'], benar:'10', bahas:'a² = 4. ab = 2 × (−3) = −6. Jadi 4 − (−6) = 10.'},
        {t:'soal', q:'Sederhanakan 5(2x − 3) + 4x', pilihan:['14x − 15','10x − 15','14x − 3','9x − 15'], benar:'14x − 15', bahas:'Buka kurung: 10x − 15. Tambah 4x: 14x − 15.'},
        {t:'soal', q:'Bentuk sederhana dari 12x² ÷ 3x adalah…', pilihan:['4x','4x²','9x','36x'], benar:'4x', bahas:'12 ÷ 3 = 4, dan x² ÷ x = x. Hasilnya 4x.'},
        {t:'soal', q:'x² − y² = (x − y)(… )', pilihan:['x + y','x − y','x² + y²','xy'], benar:'x + y', bahas:'Selisih dua kuadrat selalu (x − y)(x + y). Coba kali balik: x² + xy − xy − y² = x² − y² ✓'},
        {t:'soal', q:'(2x)³ = …', pilihan:['8x³','6x³','2x³','8x'], benar:'8x³', bahas:'Pangkat 3 berlaku untuk angka dan huruf: 2³ = 8 dan x³. Jadi 8x³ (bukan 6x³).'}
      ]
    },
    {
      id:'pk-alj-2', judul:'Persamaan & pertidaksamaan linear satu variabel', sub:'Timbangan: kiri = kanan',
      langkah:[
        {t:'p', isi:'Persamaan itu timbangan: kiri = kanan. Apa pun yang lu lakuin ke kiri, lakuin juga ke kanan. Tujuannya satu: <b>bikin x sendirian di satu sisi.</b> Pertidaksamaan (&lt;, &gt;, ≤, ≥) sama caranya, cuma ada satu aturan tambahan di bawah.'},
        {t:'box', judul:'3 langkah + 1 peringatan', isi:'<ol style="margin:4px 0 0 18px"><li>Buka kurung kalau ada.</li><li>Kumpulkan x di kiri, angka di kanan. <b>Pindah ruas = ganti tanda</b> (+ jadi −).</li><li>Bagi dengan angka di depan x.</li></ol><p style="margin:8px 0 0"><b>Peringatan:</b> pertidaksamaan kalau dikali/dibagi bilangan <b>negatif</b>, tanda &lt; &gt; nya <b>dibalik</b>.</p>'},
        {t:'contoh', judul:'', soal:'Selesaikan 3x + 7 = 22', langkah:['Kurangi 7 di kedua sisi: 3x = 22 − 7 = 15','Bagi 3: x = 15 ÷ 3 = 5'], jawab:'x = 5'},
        {t:'cek', q:'Selesaikan 2x − 5 = 11', pilihan:['8','3','16','6'], benar:'8', bahas:'2x = 11 + 5 = 16 → x = 8. (Kalau dapat 3, lu kurangin 5 — seharusnya ditambah karena pindah ruas.)'},
        {t:'contoh', judul:'', soal:'Selesaikan 5(x − 2) = 3x + 4', langkah:['Buka kurung: 5x − 10 = 3x + 4','x ke kiri, angka ke kanan: 5x − 3x = 4 + 10 → 2x = 14','x = 7'], jawab:'x = 7'},
        {t:'cek', q:'Pertidaksamaan −2x &lt; 6 →', pilihan:['x &gt; −3','x &lt; −3','x &gt; 3','x &lt; 3'], benar:'x &gt; −3', bahas:'Bagi kedua sisi dengan −2 → tanda dibalik: x > −3. Kalau lupa dibalik, jawabannya jadi x < −3 (salah).'},
        {t:'soal', q:'Selesaikan 4x + 3 = 2x + 11', pilihan:['4','2','7','8'], benar:'4', bahas:'4x − 2x = 11 − 3 → 2x = 8 → x = 4.'},
        {t:'soal', q:'Nilai x dari x/3 + 2 = 6 adalah…', pilihan:['12','8','18','4'], benar:'12', bahas:'x/3 = 6 − 2 = 4 → x = 4 × 3 = 12.'},
        {t:'soal', q:'Pertidaksamaan 3x − 5 ≤ 10 →', pilihan:['x ≤ 5','x ≥ 5','x ≤ 15','x ≤ 3'], benar:'x ≤ 5', bahas:'3x ≤ 15 → x ≤ 5. Dibagi bilangan positif, tanda tidak berubah.'},
        {t:'soal', q:'Dua kali suatu bilangan dikurangi 7 hasilnya 15. Bilangan itu adalah…', pilihan:['11','8','22','4'], benar:'11', bahas:'Terjemahkan: 2x − 7 = 15 → 2x = 22 → x = 11.'},
        {t:'soal', q:'Jika 5x + 2 = 3x + 10, nilai x + 3 = …', pilihan:['7','4','11','6'], benar:'7', bahas:'2x = 8 → x = 4. Yang ditanya x + 3 = 4 + 3 = 7. Jangan berhenti di x = 4 — baca lagi yang ditanya.'}
      ]
    },
    {
      id:'pk-alj-3', judul:'Sistem persamaan linear dua variabel (SPLDV)', sub:'Eliminasi & substitusi',
      langkah:[
        {t:'p', isi:'Kalau ada <b>dua huruf</b> (x dan y), butuh <b>dua persamaan</b>. Caranya ada dua: <b>eliminasi</b> (bikin koefisien satu huruf sama, lalu kurangkan supaya huruf itu hilang) atau <b>substitusi</b> (tulis y = … dari satu persamaan, masukkan ke persamaan lain).'},
        {t:'box', judul:'Kapan pakai yang mana', isi:'<ul><li><b>Eliminasi</b> paling cepat kalau koefisien x atau y sudah sama / tinggal dikali.</li><li><b>Substitusi</b> paling cepat kalau salah satu persamaan sudah berbentuk y = … atau x = …</li><li>Selalu <b>cek</b>: masukkan x dan y ke dua persamaan — dua-duanya harus benar.</li></ul>'},
        {t:'contoh', judul:'', soal:'Selesaikan 2x + y = 10 dan x − y = 2', langkah:['Jumlahkan kedua persamaan: y + (−y) = 0, jadi 3x = 12','x = 4','Masukkan ke x − y = 2 → 4 − y = 2 → y = 2','Cek: 2(4) + 2 = 10 ✓'], jawab:'x = 4, y = 2'},
        {t:'cek', q:'x + y = 7 dan x − y = 1. Nilai x = …', pilihan:['4','3','6','5'], benar:'4', bahas:'Jumlahkan: 2x = 8 → x = 4 (lalu y = 3). Cek: 4 + 3 = 7 ✓'},
        {t:'contoh', judul:'', soal:'Selesaikan 3x + 2y = 16 dan x = y + 2', langkah:['Substitusi x = y + 2 ke persamaan pertama: 3(y + 2) + 2y = 16','3y + 6 + 2y = 16 → 5y = 10 → y = 2','x = y + 2 = 4'], jawab:'x = 4, y = 2'},
        {t:'cek', q:'2x + y = 8 dan y = x + 2. Nilai x = …', pilihan:['2','3','4','1'], benar:'2', bahas:'Substitusi: 2x + (x + 2) = 8 → 3x = 6 → x = 2 (y = 4).'},
        {t:'soal', q:'4x + y = 11 dan 2x + y = 7. Nilai x = …', pilihan:['2','1','3','4'], benar:'2', bahas:'Kurangkan persamaan pertama dengan kedua: (4x − 2x) + (y − y) = 11 − 7 → 2x = 4 → x = 2 (y = 3).'},
        {t:'soal', q:'Harga 2 buku + 3 pulpen = Rp19.000. Harga 1 buku Rp2.000 lebih mahal dari 1 pulpen. Harga 1 pulpen adalah…', pilihan:['Rp3.000','Rp5.000','Rp2.000','Rp4.000'], benar:'Rp3.000', bahas:'b = p + 2.000. Substitusi: 2(p + 2.000) + 3p = 19.000 → 5p = 15.000 → p = 3.000. (Buku = 5.000.)'},
        {t:'soal', q:'x + 2y = 9 dan 2x − y = 8. Nilai x + y = …', pilihan:['7','5','6','8'], benar:'7', bahas:'Dari x = 9 − 2y → 2(9 − 2y) − y = 8 → 18 − 5y = 8 → y = 2, x = 5. Jadi x + y = 7.'},
        {t:'soal', q:'2x + 3y = 17 dan x − y = 1. Nilai y = …', pilihan:['3','4','2','5'], benar:'3', bahas:'x = y + 1 → 2(y + 1) + 3y = 17 → 5y + 2 = 17 → y = 3 (x = 4). Cek: 2(4) + 3(3) = 17 ✓'}
      ]
    },
    {
      id:'pk-alj-4', judul:'Pemfaktoran & persamaan kuadrat', sub:'Cari dua bilangan yang dikali = c, dijumlah = b',
      langkah:[
        {t:'p', isi:'Persamaan kuadrat bentuknya <b>ax² + bx + c = 0</b>. Cara tercepat di UTBK: <b>faktorkan</b>. Cari dua bilangan yang kalau dikali hasilnya c, kalau dijumlah hasilnya b. Kalau sudah jadi (x − p)(x − q) = 0, jawabannya x = p atau x = q.'},
        {t:'box', judul:'Rumus yang harus ada di kepala', isi:'<ul><li>x² + bx + c = (x + p)(x + q), dengan p·q = c dan p + q = b</li><li>x² − 25 = (x − 5)(x + 5) → selisih dua kuadrat</li><li>Rumus abc: x = [−b ± √(b² − 4ac)] / 2a</li><li>Jumlah akar x₁ + x₂ = −b/a · hasil kali x₁·x₂ = c/a</li></ul>'},
        {t:'contoh', judul:'', soal:'Selesaikan x² − 5x + 6 = 0', langkah:['Cari dua bilangan: dikali 6, dijumlah −5 → −2 dan −3','(x − 2)(x − 3) = 0','x = 2 atau x = 3'], jawab:'x = 2 atau x = 3'},
        {t:'cek', q:'Akar-akar persamaan x² + 7x + 12 = 0 adalah…', pilihan:['3 dan 4','−3 dan −4','2 dan 6','−2 dan −6'], benar:'−3 dan −4', bahas:'Dikali 12, dijumlah 7 → 3 dan 4. Karena tandanya + semua, keduanya negatif: −3 dan −4. Cek: (−3)(−4) = 12 ✓, (−3)+(−4) = −7 ✓'},
        {t:'contoh', judul:'', soal:'Faktorkan 2x² + 5x + 3', langkah:['Karena a = 2, cari dua bilangan: kali = a·c = 6, jumlah = b = 5 → 2 dan 3','Tulis ulang: 2x² + 2x + 3x + 3','Kelompokkan: 2x(x + 1) + 3(x + 1) = (2x + 3)(x + 1)'], jawab:'(2x + 3)(x + 1)'},
        {t:'cek', q:'Faktor dari 2x² + 5x + 3 adalah…', pilihan:['(2x + 3)(x + 1)','(2x + 1)(x + 3)','(2x + 3)(x − 1)','(x + 3)(x + 1)'], benar:'(2x + 3)(x + 1)', bahas:'Kali balik untuk cek: 2x² + 2x + 3x + 3 = 2x² + 5x + 3 ✓'},
        {t:'soal', q:'Diketahui x² − 3x − 10 = 0. Salah satu akarnya adalah…', pilihan:['5','2','−5','−1'], benar:'5', bahas:'Dikali −10, dijumlah −3 → −5 dan 2. Jadi (x − 5)(x + 2) = 0 → x = 5 atau x = −2.'},
        {t:'soal', q:'Jika x₁ dan x₂ adalah akar x² − 4x + 3 = 0, maka x₁ + x₂ = …', pilihan:['4','−4','3','−3'], benar:'4', bahas:'Jumlah akar = −b/a = −(−4)/1 = 4. (Akarnya 1 dan 3 → 1 + 3 = 4 ✓)'},
        {t:'soal', q:'Penyelesaian x² − 16 = 0 adalah…', pilihan:['4 atau −4','16 atau −16','8','4 saja'], benar:'4 atau −4', bahas:'x² = 16 → x = ±4. Jangan lupa angka negatif — selalu ada dua jawaban untuk x² = bilangan positif.'},
        {t:'soal', q:'Hasil kali akar-akar 2x² − 6x + 4 = 0 adalah…', pilihan:['2','3','4','−3'], benar:'2', bahas:'Hasil kali = c/a = \\frac{4}{2} = 2.'},
        {t:'soal', q:'Persamaan kuadrat yang akar-akarnya 2 dan −3 adalah…', pilihan:['x² + x − 6 = 0','x² − x − 6 = 0','x² + x + 6 = 0','x² − 5x − 6 = 0'], benar:'x² + x − 6 = 0', bahas:'(x − 2)(x + 3) = x² + 3x − 2x − 6 = x² + x − 6. Cara cepat: x² − (jumlah)x + (hasil kali) = x² − (−1)x + (−6).'}
      ]
    },
    {
      id:'pk-alj-5', judul:'Fungsi, grafik, dan soal terapan', sub:'f(x) = mesin, kemiringan garis, terjemah kalimat',
      langkah:[
        {t:'p', isi:'Fungsi <b>f(x)</b> itu mesin: masuk x, keluar f(x). f(x) = 2x − 3 artinya kalau x = 5, f(5) = 2(5) − 3 = 7. Grafik garis lurus <b>y = mx + c</b>: m = kemiringan, c = titik potong sumbu y. Soal terapan aljabar selalu dua langkah: <b>terjemahkan kalimat jadi persamaan</b>, lalu cari yang ditanya.'},
        {t:'box', judul:'Yang sering keluar', isi:'<ul><li>Kemiringan dari dua titik: <b>m = (y₂ − y₁)/(x₂ − x₁)</b></li><li>Dua garis <b>sejajar</b> → kemiringan sama. <b>Tegak lurus</b> → m₁ · m₂ = −1</li><li>Garis memotong sumbu y di titik (0, c)</li><li>Baca ulang: yang ditanya x, atau nilai fungsi, atau x + y?</li></ul>'},
        {t:'contoh', judul:'', soal:'f(x) = x² − 3x. Nilai f(4) = …', langkah:['Ganti x dengan 4: (4)² − 3(4)','16 − 12 = 4'], jawab:'4'},
        {t:'cek', q:'f(x) = 3x + 4. Nilai f(−2) = …', pilihan:['−2','2','10','−10'], benar:'−2', bahas:'3(−2) + 4 = −6 + 4 = −2.'},
        {t:'contoh', judul:'', soal:'Garis melalui (1, 2) dan (3, 6). Kemiringannya?', langkah:['m = (y₂ − y₁)/(x₂ − x₁) = (6 − 2)/(3 − 1)','= \\frac{4}{2} = 2'], jawab:'m = 2'},
        {t:'cek', q:'Jika garis A punya kemiringan 2, kemiringan garis yang tegak lurus A adalah…', pilihan:['−\\frac{1}{2}','2','\\frac{1}{2}','−2'], benar:'−\\frac{1}{2}', bahas:'Tegak lurus → m₁ · m₂ = −1. Jadi m₂ = −\\frac{1}{2}. (Sejajar = sama; tegak lurus = kebalikan dengan tanda beda.)'},
        {t:'soal', q:'f(x) = 2x² + x. Nilai f(3) = …', pilihan:['21','18','15','19'], benar:'21', bahas:'2(3²) + 3 = 2(9) + 3 = 18 + 3 = 21.'},
        {t:'soal', q:'Garis y = 2x + 5 memotong sumbu y di titik…', pilihan:['(0, 5)','(5, 0)','(0, 2)','(2, 0)'] , benar:'(0, 5)', bahas:'Sumbu y artinya x = 0 → y = 2(0) + 5 = 5. Titiknya (0, 5).'},
        {t:'soal', q:'Garis yang sejajar dengan y = 3x + 1 memiliki kemiringan…', pilihan:['3','−3','\\frac{1}{3}','−\\frac{1}{3}'], benar:'3', bahas:'Sejajar = kemiringan sama. m = 3.'},
        {t:'soal', q:'Total 40 tiket terjual Rp560.000. 24 di antaranya tiket anak, sisanya dewasa. Harga tiket dewasa dua kali harga tiket anak. Harga tiket dewasa adalah…', pilihan:['Rp20.000','Rp10.000','Rp15.000','Rp25.000'], benar:'Rp20.000', bahas:'Tiket anak = x, dewasa = 2x. Anak 24, dewasa 16. 24x + 16(2x) = 56x = 560.000 → x = 10.000. Dewasa = 20.000.'},
        {t:'soal', q:'Biaya sewa aula: C(n) = 5.000n + 20.000 untuk n tamu. Biaya untuk 12 tamu adalah…', pilihan:['Rp80.000','Rp60.000','Rp85.000','Rp70.000'], benar:'Rp80.000', bahas:'C(12) = 5.000(12) + 20.000 = 60.000 + 20.000 = 80.000.'}
      ]
    },
    {
      id:'pk-alj-6', judul:'Barisan dan deret: aritmetika & geometri', sub:'Un = a + (n−1)b, Sn, rasio',
      langkah:[
        {t:'p', isi:'Barisan aritmetika → <b>bedanya tetap</b> (ditambah b tiap suku): 3, 7, 11, 15, … Barisan geometri → <b>rasionya tetap</b> (dikali r tiap suku): 2, 6, 18, 54, … Yang ditanya di UTBK biasanya suku ke-n (Un) atau jumlah n suku pertama (Sn).'},
        {t:'box', judul:'Rumus barisan & deret', isi:'<ul><li><b>Aritmetika:</b> Un = a + (n − 1)b · Sn = n/2 × (2a + (n − 1)b) atau Sn = n/2 × (a + Un)</li><li><b>Geometri:</b> Un = a × r^(n−1) · Sn = a(rⁿ − 1) ÷ (r − 1)</li><li>a = suku pertama · b = beda = U₂ − U₁ · r = rasio = U₂ ÷ U₁ · n = nomor suku</li></ul>'},
        {t:'contoh', judul:'', soal:'Barisan 3, 7, 11, … Suku ke-10 adalah…', langkah:['Beda b = 7 − 3 = 4','U10 = a + (n − 1)b = 3 + 9 × 4','= 3 + 36 = 39'], jawab:'39'},
        {t:'cek', q:'Barisan 5, 8, 11, … Suku ke-12 adalah…', pilihan:['38','41','44','35'], benar:'38', bahas:'b = 8 − 5 = 3 → U12 = 5 + 11 × 3 = 5 + 33 = 38.'},
        {t:'contoh', judul:'', soal:'Barisan 2, 6, 18, … Suku ke-5 adalah…', langkah:['Rasio r = 6 ÷ 2 = 3','U5 = 2 × 3⁴ = 2 × 81 = 162'], jawab:'162'},
        {t:'cek', q:'Barisan 3, 6, 12, … Suku ke-6 adalah…', pilihan:['96','48','192','64'], benar:'96', bahas:'r = 6 ÷ 3 = 2 → U6 = 3 × 2⁵ = 3 × 32 = 96.'},
        {t:'soal', q:'Barisan 4, 9, 14, … Suku ke-8 adalah…', pilihan:['39','34','44','49'], benar:'39', bahas:'b = 5 → U8 = 4 + 7 × 5 = 39.'},
        {t:'soal', q:'Barisan 2, 8, 32, … Suku ke-5 adalah…', pilihan:['512','128','256','1024'], benar:'512', bahas:'r = 8 ÷ 2 = 4 → U5 = 2 × 4⁴ = 2 × 256 = 512.'},
        {t:'soal', q:'Jumlah 5 suku pertama barisan 2, 5, 8, … adalah…', pilihan:['40','35','45','50'], benar:'40', bahas:'a = 2, b = 3, n = 5 → Sn = 5/2 × (2×2 + 4×3) = 2,5 × 16 = 40.'},
        {t:'soal', q:'Jumlah 5 suku pertama barisan 2, 4, 8, … adalah…', pilihan:['62','64','32','60'], benar:'62', bahas:'a = 2, r = 2 → Sn = 2(2⁵ − 1)/(2 − 1) = 2 × 31 = 62.'}
      ]
    }
  ]
});

ADD_MODUL({
  id:'pk-geometri', grup:'PK', nama:'Geometri', catatan:'Di tryout lu: 4 soal, 0 benar. Semua soal geometri PK cuma minta panjang, luas, atau volume.',
  pelajaran:[
    {
      id:'pk-geo-1', judul:'Sudut, segitiga, Pythagoras, kesebangunan', sub:'3 modal untuk semua soal geometri',
      langkah:[
        {t:'p', isi:'Soal geometri PK kebanyakan cuma minta <b>panjang</b> atau <b>luas</b>. Modalnya tiga: jumlah sudut, Pythagoras, dan luas segitiga. Kalau tiga ini hafal, separuh soal geometri langsung bisa.'},
        {t:'box', judul:'Rumus wajib', isi:'<ul><li>Jumlah sudut segitiga = <b>180°</b>. Garis lurus = 180°. Satu putaran penuh = 360°.</li><li><b>Pythagoras:</b> a² + b² = c², dengan c = sisi miring (selalu di depan sudut siku-siku)</li><li>Triple yang sering keluar: <b>3-4-5</b>, 6-8-10, 5-12-13, 8-15-17</li><li>Luas segitiga = <b>½ × alas × tinggi</b> — tinggi harus tegak lurus alas, bukan sisi miring</li><li><b>Sebangun:</b> sudut sama, sisi sebanding → sisi A / sisi B = sisi A lain / sisi B lain</li></ul>'},
        {t:'contoh', judul:'', soal:'Segitiga siku-siku punya sisi tegak 6 dan 8. Berapa sisi miringnya?', langkah:['c² = 6² + 8² = 36 + 64 = 100','c = √100 = 10'], jawab:'10'},
        {t:'cek', q:'Segitiga siku-siku dengan sisi miring 13 dan satu sisi tegak 5. Sisi tegak yang lain adalah…', pilihan:['12','8','9','10'], benar:'12', bahas:'a² = 13² − 5² = 169 − 25 = 144 → a = 12. Ini triple 5-12-13.'},
        {t:'contoh', judul:'', soal:'Dua sudut segitiga adalah 65° dan 40°. Sudut ketiganya?', langkah:['Total sudut segitiga 180°','180 − 65 − 40 = 75'], jawab:'75°'},
        {t:'cek', q:'Luas segitiga dengan alas 10 cm dan tinggi 6 cm adalah…', pilihan:['30 cm²','60 cm²','16 cm²','36 cm²'], benar:'30 cm²', bahas:'Luas = ½ × 10 × 6 = 30. Ingat dikali ½ — kalau lupa, jawabannya 60 (jebakan).'},
        {t:'soal', q:'Dua sudut segitiga besarnya 40° dan 60°. Sudut ketiganya adalah…', pilihan:['80°','90°','100°','70°'], benar:'80°', bahas:'180 − 40 − 60 = 80.'},
        {t:'soal', q:'Luas segitiga dengan alas 14 cm dan tinggi 9 cm adalah…', pilihan:['63 cm²','126 cm²','23 cm²','72 cm²'], benar:'63 cm²', bahas:'½ × 14 × 9 = 7 × 9 = 63.'},
        {t:'soal', q:'Dua segitiga sebangun. Sisi A 4 cm bersesuaian dengan sisi B 6 cm. Kalau ada sisi A lain 10 cm, sisi B yang bersesuaian adalah…', pilihan:['15 cm','12 cm','16 cm','8 cm'], benar:'15 cm', bahas:'Perbandingan A : B = 4 : 6 = 2 : 3. Jadi 10 : x = 2 : 3 → x = 10 × \\frac{3}{2} = 15.'},
        {t:'soal', q:'Segitiga siku-siku sama kaki dengan kedua sisi tegak 7 cm. Sisi miringnya adalah…', pilihan:['7√2','14','7√3','12'], benar:'7√2', bahas:'c² = 7² + 7² = 98 → c = √98 = √49 × √2 = 7√2.'},
        {t:'soal', q:'Dua sudut bersebelahan pada sebuah garis lurus: satu 37°, lainnya x. Nilai x = …', pilihan:['143°','127°','137°','153°'], benar:'143°', bahas:'Sudut pada garis lurus berjumlah 180° → x = 180 − 37 = 143.'}
      ]
    },
    {
      id:'pk-geo-2', judul:'Segi empat dan lingkaran', sub:'Luas, keliling, juring',
      langkah:[
        {t:'p', isi:'Segi empat yang wajib hafal cuma lima, dan satu rumus lingkaran (plus satu turunannya, juring). Kuncinya: <b>kenali bangunnya dulu</b>, baru pakai rumusnya.'},
        {t:'box', judul:'Rumus bangun datar', isi:'<ul><li>Persegi: L = s² · K = 4s</li><li>Persegi panjang: L = p × l · K = 2(p + l)</li><li>Jajar genjang: L = alas × tinggi</li><li>Trapesium: L = ½ × (sisi sejajar 1 + sisi sejajar 2) × tinggi</li><li>Lingkaran: K = 2πr = πd · L = πr² · <b>d = 2r</b></li><li>Juring (potongan lingkaran): luas = (sudut ÷ 360) × πr²</li></ul><p style="margin:8px 0 0">π = \\frac{22}{7} kalau r kelipatan 7 · π = 3,14 kalau bukan.</p>'},
        {t:'contoh', judul:'', soal:'Trapesium dengan sisi sejajar 8 cm dan 14 cm, tinggi 5 cm. Luasnya?', langkah:['Jumlah sisi sejajar: 8 + 14 = 22','Kali tinggi lalu bagi 2: ½ × 22 × 5','= 55'], jawab:'55 cm²'},
        {t:'cek', q:'Luas trapesium dengan sisi sejajar 6 cm dan 10 cm, tinggi 4 cm adalah…', pilihan:['32 cm²','64 cm²','40 cm²','24 cm²'], benar:'32 cm²', bahas:'½ × (6 + 10) × 4 = ½ × 16 × 4 = 32.'},
        {t:'contoh', judul:'', soal:'Lingkaran dengan jari-jari 7 cm (π = \\frac{22}{7}). Luasnya?', langkah:['L = πr² = \\frac{22}{7} × 7²','= \\frac{22}{7} × 49 = 22 × 7','= 154'], jawab:'154 cm²'},
        {t:'cek', q:'Luas lingkaran dengan jari-jari 10 cm (π = 3,14) adalah…', pilihan:['314 cm²','31,4 cm²','62,8 cm²','628 cm²'], benar:'314 cm²', bahas:'L = 3,14 × 10² = 314. (62,8 itu kelilingnya — jebakan kalau ketukar rumus.)'},
        {t:'soal', q:'Keliling lingkaran dengan diameter 14 cm (π = \\frac{22}{7}) adalah…', pilihan:['44 cm','154 cm','88 cm','22 cm'], benar:'44 cm', bahas:'K = πd = \\frac{22}{7} × 14 = 44. (154 itu luasnya kalau r = 7.)'},
        {t:'soal', q:'Luas juring dengan sudut 90° pada lingkaran jari-jari 14 cm (π = \\frac{22}{7}) adalah…', pilihan:['154 cm²','616 cm²','77 cm²','308 cm²'], benar:'154 cm²', bahas:'\\frac{90}{360} = ¼. Luas lingkaran = \\frac{22}{7} × 196 = 616. Juring = ¼ × 616 = 154.'},
        {t:'soal', q:'Persegi panjang kelilingnya 26 cm dan panjangnya 8 cm. Luasnya…', pilihan:['40 cm²','34 cm²','48 cm²','18 cm²'], benar:'40 cm²', bahas:'K = 2(p + l) → 26 = 2(8 + l) → l = 5. Luas = 8 × 5 = 40.'},
        {t:'soal', q:'Jajar genjang dengan alas 12 cm dan tinggi 7 cm. Luasnya…', pilihan:['84 cm²','42 cm²','96 cm²','70 cm²'], benar:'84 cm²', bahas:'Luas jajar genjang = alas × tinggi = 12 × 7 = 84 (bukan dibagi 2 — itu rumus segitiga).'},
        {t:'soal', q:'Keliling lingkaran dengan jari-jari 5 cm (π = 3,14) adalah…', pilihan:['31,4 cm','78,5 cm','15,7 cm','62,8 cm'], benar:'31,4 cm', bahas:'K = 2πr = 2 × 3,14 × 5 = 31,4. (78,5 itu luasnya.)'}
      ]
    },
    {
      id:'pk-geo-3', judul:'Bangun ruang dan koordinat', sub:'Kubus, balok, tabung, kerucut, bola, jarak titik',
      langkah:[
        {t:'p', isi:'Bangun ruang di UTBK biasanya minta <b>volume</b> atau <b>luas permukaan</b>. Sering juga digabung (tabung + bola, kubus dipotong). Koordinat biasanya cuma minta jarak dua titik atau titik tengah.'},
        {t:'box', judul:'Rumus bangun ruang', isi:'<ul><li>Kubus: V = s³ · LP = 6s²</li><li>Balok: V = p·l·t · LP = 2(pl + pt + lt)</li><li>Tabung: V = πr²t</li><li>Kerucut: V = ⅓πr²t</li><li>Bola: V = \\frac{4}{3} πr³ · LP = 4πr²</li><li>Jarak dua titik = √((x₂ − x₁)² + (y₂ − y₁)²) · Titik tengah = rata-rata x dan y</li></ul>'},
        {t:'contoh', judul:'', soal:'Tabung jari-jari 7 cm, tinggi 10 cm (π = \\frac{22}{7}). Volumenya?', langkah:['V = πr²t = \\frac{22}{7} × 49 × 10','\\frac{22}{7} × 49 = 154','154 × 10 = 1.540'], jawab:'1.540 cm³'},
        {t:'cek', q:'Volume kubus dengan rusuk 5 cm adalah…', pilihan:['125 cm³','150 cm³','100 cm³','25 cm³'], benar:'125 cm³', bahas:'V = s³ = 5 × 5 × 5 = 125. (150 itu 6s² = luas permukaan.)'},
        {t:'contoh', judul:'', soal:'Jarak titik (1, 2) dan (4, 6)', langkah:['Selisih x: 4 − 1 = 3. Selisih y: 6 − 2 = 4.','√(3² + 4²) = √(9 + 16) = √25'], jawab:'5'},
        {t:'cek', q:'Jarak titik (0, 0) ke (6, 8) adalah…', pilihan:['10','14','12','8'], benar:'10', bahas:'√(6² + 8²) = √100 = 10. Triple 6-8-10.'},
        {t:'soal', q:'Luas permukaan kubus dengan rusuk 4 cm adalah…', pilihan:['96 cm²','64 cm²','48 cm²','16 cm²'], benar:'96 cm²', bahas:'LP = 6s² = 6 × 16 = 96. (64 itu volumenya.)'},
        {t:'soal', q:'Volume balok berukuran 12 cm × 5 cm × 4 cm adalah…', pilihan:['240 cm³','120 cm³','60 cm³','200 cm³'], benar:'240 cm³', bahas:'V = p·l·t = 12 × 5 × 4 = 240.'},
        {t:'soal', q:'Volume kerucut dengan jari-jari 7 cm dan tinggi 12 cm (π = \\frac{22}{7}) adalah…', pilihan:['616 cm³','1.848 cm³','1.232 cm³','308 cm³'], benar:'616 cm³', bahas:'V = ⅓ × \\frac{22}{7} × 49 × 12 = ⅓ × 1.848 = 616.'},
        {t:'soal', q:'Luas permukaan bola dengan jari-jari 10 cm (π = 3,14) adalah…', pilihan:['1.256 cm²','314 cm²','125,6 cm²','628 cm²'], benar:'1.256 cm²', bahas:'LP = 4πr² = 4 × 3,14 × 100 = 1.256.'},
        {t:'soal', q:'Titik tengah antara (2, 4) dan (8, 10) adalah…', pilihan:['(5, 7)','(6, 7)','(5, 6)','(10, 14)'], benar:'(5, 7)', bahas:'Rata-rata: x = (2+8)/2 = 5, y = (4+10)/2 = 7.'}
      ]
    }
  ]
});

ADD_MODUL({
  id:'pk-statpel', grup:'PK', nama:'Statistika & Peluang', catatan:'Di tryout lu: 3 soal, 0 benar. Rumusnya sedikit dan pasti keluar — poin gampang.',
  pelajaran:[
    {
      id:'pk-sta-1', judul:'Mean, median, modus, jangkauan', sub:'Olah data dasar',
      langkah:[
        {t:'p', isi:'Empat kata yang harus lu hafal: <b>mean</b> (rata-rata) = jumlah ÷ banyak data; <b>median</b> = nilai tengah setelah diurutkan; <b>modus</b> = paling sering muncul; <b>jangkauan</b> = terbesar − terkecil.'},
        {t:'box', judul:'Rumus data', isi:'<ul><li>Mean = Σx ÷ n</li><li><b>Median:</b> urutkan dulu! Ganjil → ambil tengah. Genap → rata-rata dua angka tengah.</li><li>Modus: angka yang paling banyak muncul (bisa lebih dari satu)</li><li>Jangkauan = data terbesar − data terkecil</li><li>Rata-rata gabungan = (n₁·x̄₁ + n₂·x̄₂) ÷ (n₁ + n₂)</li><li>Ditambah 1 data: total lama (n × x̄) + data baru, lalu bagi (n + 1)</li></ul>'},
        {t:'contoh', judul:'', soal:'Hitung mean dari 6, 8, 7, 9, 10', langkah:['Jumlah: 6 + 8 + 7 + 9 + 10 = 40','Banyak data: 5','Mean = 40 ÷ 5 = 8'], jawab:'8'},
        {t:'cek', q:'Mean dari data 4, 6, 8, 10 adalah…', pilihan:['7','8','6','28'], benar:'7', bahas:'Jumlah 28, banyak data 4 → 28 ÷ 4 = 7. (28 itu jumlahnya, bukan rata-rata.)'},
        {t:'contoh', judul:'', soal:'Median dari 5, 3, 9, 7, 6', langkah:['Urutkan: 3, 5, 6, 7, 9','Banyak data 5 (ganjil) → ambil yang paling tengah, posisi ke-3','Median = 6'], jawab:'6'},
        {t:'cek', q:'Median dari 8, 4, 6, 10 adalah…', pilihan:['7','6','8','6,5'], benar:'7', bahas:'Urutkan: 4, 6, 8, 10. Genap → rata-rata dua tengah: (6 + 8) ÷ 2 = 7.'},
        {t:'soal', q:'Rata-rata 5 data adalah 12. Setelah ditambah satu data baru, rata-ratanya jadi 13. Data baru itu bernilai…', pilihan:['18','13','16','12'], benar:'18', bahas:'Total lama = 5 × 12 = 60. Total baru = 6 × 13 = 78. Data baru = 78 − 60 = 18.'},
        {t:'soal', q:'Modus dari data 2, 3, 3, 5, 7, 3, 8 adalah…', pilihan:['3','5','7','8'], benar:'3', bahas:'Angka 3 muncul tiga kali, paling banyak.'},
        {t:'soal', q:'Jangkauan dari data 12, 7, 15, 9, 20 adalah…', pilihan:['13','12','15','8'], benar:'13', bahas:'Terbesar 20, terkecil 7 → 20 − 7 = 13.'},
        {t:'soal', q:'Rata-rata 20 siswa adalah 74 dan rata-rata 10 siswa lain adalah 86. Rata-rata gabungannya adalah…', pilihan:['78','80','79','76'], benar:'78', bahas:'(20 × 74 + 10 × 86) ÷ 30 = (1.480 + 860) ÷ 30 = 2.340 ÷ 30 = 78.'},
        {t:'soal', q:'Median dari data 3, 7, 5, 9, 11, 4 adalah…', pilihan:['6','5','7','8'], benar:'6', bahas:'Urutkan: 3, 4, 5, 7, 9, 11. Genap → (5 + 7) ÷ 2 = 6.'}
      ]
    },
    {
      id:'pk-sta-2', judul:'Peluang dasar', sub:'Dadu, koin, kartu, komplemen',
      langkah:[
        {t:'p', isi:'Peluang = banyak kejadian yang diinginkan ÷ banyak semua kemungkinan. Nilainya selalu antara 0 dan 1. Kalau yang ditanya "peluang TIDAK terjadi", pakai komplemen: <b>1 − P(A)</b> — biasanya jauh lebih cepat.'},
        {t:'box', judul:'Jumlah kemungkinan yang wajib hafal', isi:'<ul><li>1 koin → 2 · 2 koin → 4 · <b>2 dadu → 36</b> (6 × 6)</li><li>1 dadu → 6 · kartu bridge → 52 (4 As, 13 per jenis)</li><li>Komplemen: P(tidak A) = 1 − P(A)</li><li>Kejadian saling lepas (tidak bisa terjadi bersamaan): P(A atau B) = P(A) + P(B)</li><li>Kejadian bebas (2 kali lempar): P(A dan B) = P(A) × P(B)</li></ul>'},
        {t:'contoh', judul:'', soal:'Satu dadu dilempar. Peluang muncul angka 5 atau lebih?', langkah:['Angka 5 atau lebih: {5, 6} → 2 kemungkinan','Total kemungkinan dadu: 6','P = \\frac{2}{6} = \\frac{1}{3}'], jawab:'\\frac{1}{3}'},
        {t:'cek', q:'Satu dadu dilempar. Peluang muncul bilangan genap adalah…', pilihan:['\\frac{1}{2}','\\frac{1}{3}','\\frac{2}{3}','\\frac{1}{6}'], benar:'\\frac{1}{2}', bahas:'Genap: {2, 4, 6} → 3 dari 6 = \\frac{1}{2}.'},
        {t:'contoh', judul:'', soal:'Dua dadu dilempar. Peluang jumlahnya 7?', langkah:['Total kemungkinan: 6 × 6 = 36','Pasangan berjumlah 7: (1,6) (2,5) (3,4) (4,3) (5,2) (6,1) → 6 pasang','P = \\frac{6}{36} = \\frac{1}{6}'], jawab:'\\frac{1}{6}'},
        {t:'cek', q:'Dua koin dilempar. Peluang muncul tepat satu angka adalah…', pilihan:['\\frac{1}{2}','\\frac{1}{4}','\\frac{3}{4}','\\frac{1}{3}'], benar:'\\frac{1}{2}', bahas:'Kemungkinan: AA, AG, GA, GG → tepat satu angka = AG dan GA = 2 dari 4 = \\frac{1}{2}.'},
        {t:'soal', q:'Dari satu set kartu bridge (52 kartu), peluang terambil kartu As adalah…', pilihan:['\\frac{1}{13}','\\frac{1}{4}','\\frac{4}{13}','\\frac{1}{52}'], benar:'\\frac{1}{13}', bahas:'Ada 4 kartu As → \\frac{4}{52} = \\frac{1}{13}.'},
        {t:'soal', q:'Satu dadu dilempar. Peluang muncul angka lebih dari 4 adalah…', pilihan:['\\frac{1}{3}','\\frac{1}{2}','\\frac{1}{6}','\\frac{2}{3}'], benar:'\\frac{1}{3}', bahas:'Lebih dari 4: {5, 6} → \\frac{2}{6} = \\frac{1}{3}.'},
        {t:'soal', q:'Peluang hari ini tidak hujan adalah 0,7. Peluang hari ini hujan adalah…', pilihan:['0,3','0,7','0,5','1,7'], benar:'0,3', bahas:'Komplemen: 1 − 0,7 = 0,3.'},
        {t:'soal', q:'Dua dadu dilempar. Peluang jumlah mata dadunya 12 adalah…', pilihan:['\\frac{1}{36}','\\frac{1}{18}','\\frac{1}{12}','\\frac{1}{6}'], benar:'\\frac{1}{36}', bahas:'Jumlah 12 cuma dari (6,6) → 1 dari 36.'},
        {t:'soal', q:'Satu dadu dilempar. Peluang muncul bilangan prima adalah…', pilihan:['\\frac{1}{2}','\\frac{1}{3}','\\frac{2}{3}','\\frac{1}{6}'], benar:'\\frac{1}{2}', bahas:'Prima di dadu: {2, 3, 5} → \\frac{3}{6} = \\frac{1}{2}. (1 bukan prima.)'}
      ]
    },
    {
      id:'pk-sta-3', judul:'Aturan perkalian, permutasi, kombinasi', sub:'Kapan urutan penting, kapan tidak',
      langkah:[
        {t:'p', isi:'Kalau ada beberapa langkah, jumlah caranya <b>dikali</b>: 3 pilihan nasi × 4 pilihan lauk = 12 menu. <b>Permutasi</b> dipakai kalau <b>urutan penting</b> (ketua vs wakil beda). <b>Kombinasi</b> dipakai kalau <b>urutan tidak penting</b> (tim A-B sama dengan tim B-A).'},
        {t:'box', judul:'Rumus + ciri kalimatnya', isi:'<ul><li><b>Aturan perkalian:</b> a × b × c</li><li><b>Permutasi</b> (urutan penting: barisan, jabatan, kode): nPr = n! ÷ (n − r)!</li><li><b>Kombinasi</b> (urutan tidak penting: memilih tim, memilih menu): nCr = n! ÷ (r! (n − r)!)</li><li>Faktorial: 5! = 5 × 4 × 3 × 2 × 1 = 120</li><li>Cara cepat kombinasi kecil: 6C2 = (6 × 5) ÷ 2 = 15 · 6C3 = (6×5×4) ÷ (3×2×1) = 20</li></ul>'},
        {t:'contoh', judul:'', soal:'Menu: 3 jenis nasi, 4 lauk, 2 minuman. Berapa kombinasi menu?', langkah:['Tiap langkah dikali: 3 × 4 × 2','= 24'], jawab:'24'},
        {t:'cek', q:'Dari kota A ke B ada 4 jalan, dari B ke C ada 3 jalan. Banyak cara dari A ke C lewat B adalah…', pilihan:['12','7','24','9'], benar:'12', bahas:'4 × 3 = 12. Ingat dikali, bukan ditambah.'},
        {t:'contoh', judul:'', soal:'Dari 5 orang, berapa cara memilih 2 orang untuk jadi tim?', langkah:['Urutan tidak penting (memilih tim) → kombinasi','5C2 = (5 × 4) ÷ (2 × 1) = 20 ÷ 2 = 10'], jawab:'10'},
        {t:'cek', q:'Banyak cara memilih 2 orang dari 4 orang adalah…', pilihan:['6','12','8','4'], benar:'6', bahas:'4C2 = (4 × 3) ÷ 2 = 6.'},
        {t:'soal', q:'Banyak susunan huruf dari kata KATA adalah…', pilihan:['12','24','6','10'], benar:'12', bahas:'4 huruf dengan A dua kali: 4! ÷ 2! = 24 ÷ 2 = 12.'},
        {t:'soal', q:'Banyak cara 5 orang berbaris adalah…', pilihan:['120','60','24','25'], benar:'120', bahas:'5! = 5 × 4 × 3 × 2 × 1 = 120.'},
        {t:'soal', q:'Dari 6 orang akan dipilih 3 orang untuk satu tim. Banyak cara memilihnya…', pilihan:['20','120','18','15'], benar:'20', bahas:'6C3 = (6×5×4) ÷ (3×2×1) = 120 ÷ 6 = 20.'},
        {t:'soal', q:'PIN ATM terdiri dari 4 angka (angka boleh berulang). Banyak PIN yang mungkin adalah…', pilihan:['10.000','5.040','1.000','24'], benar:'10.000', bahas:'Tiap posisi 10 kemungkinan (0–9): 10 × 10 × 10 × 10 = 10.000.'},
        {t:'soal', q:'Dari 6 calon, berapa cara memilih 1 ketua dan 1 wakil ketua?', pilihan:['30','15','12','36'], benar:'30', bahas:'Ketua 6 pilihan, wakil 5 pilihan (urutan penting) → 6 × 5 = 30. Kalau yang ditanya "tim 2 orang" baru 15 (kombinasi).'}
      ]
    },
    {
      id:'pk-sta-4', judul:'Kuartil dan jangkauan interkuartil', sub:'Q1, Q2, Q3, JIK',
      langkah:[
        {t:'p', isi:'Kuartil membagi data <b>yang sudah diurutkan</b> jadi empat bagian. Q2 = median. Q1 = median dari separuh bawah, Q3 = median dari separuh atas. Selisih Q3 − Q1 disebut <b>jangkauan interkuartil</b> (JIK) — mengukur seberapa lebar 50% data tengah.'},
        {t:'box', judul:'Cara cepat untuk 7 data', isi:'<ul><li>Urutkan dulu: x₁, x₂, …, x₇</li><li>Q2 = x₄ (tengah) · Q1 = x₂ (median x₁–x₃) · Q3 = x₆ (median x₅–x₇)</li><li>JIK = Q3 − Q1 · Simpangan kuartil = ½ (Q3 − Q1)</li><li>Jangkauan biasa = x₇ − x₁</li><li>Data genap: belah dua sama banyak, Q1 = median belahan bawah</li></ul>'},
        {t:'contoh', judul:'', soal:'Data: 3, 5, 7, 8, 9, 11, 14. Tentukan Q1 dan Q3.', langkah:['Q2 = data tengah = 8','Separuh bawah: 3, 5, 7 → Q1 = 5','Separuh atas: 9, 11, 14 → Q3 = 11'], jawab:'Q1 = 5, Q3 = 11'},
        {t:'cek', q:'Kuartil pertama (Q1) dari data 2, 4, 6, 8, 10, 12, 14 adalah…', pilihan:['4','6','8','12'], benar:'4', bahas:'Q1 = median tiga data bawah (2, 4, 6) = 4.'},
        {t:'contoh', judul:'', soal:'Dari data 3, 5, 7, 8, 9, 11, 14, berapa jangkauan interkuartilnya?', langkah:['Q1 = 5, Q3 = 11','JIK = Q3 − Q1 = 11 − 5 = 6'], jawab:'6'},
        {t:'cek', q:'Jangkauan interkuartil dari data 2, 4, 6, 8, 10, 12, 14 adalah…', pilihan:['8','6','10','4'], benar:'8', bahas:'Q1 = 4, Q3 = 12 → JIK = 12 − 4 = 8.'},
        {t:'soal', q:'Kuartil pertama (Q1) dari data 5, 7, 9, 11, 13, 15, 17 adalah…', pilihan:['7','9','11','5'], benar:'7', bahas:'Q1 = median (5, 7, 9) = 7.'},
        {t:'soal', q:'Kuartil ketiga (Q3) dari data 5, 7, 9, 11, 13, 15, 17 adalah…', pilihan:['15','13','17','11'], benar:'15', bahas:'Q3 = median (13, 15, 17) = 15.'},
        {t:'soal', q:'Jangkauan interkuartil dari data 5, 7, 9, 11, 13, 15, 17 adalah…', pilihan:['8','6','10','12'], benar:'8', bahas:'Q3 − Q1 = 15 − 7 = 8.'},
        {t:'soal', q:'Simpangan kuartil dari data 5, 7, 9, 11, 13, 15, 17 adalah…', pilihan:['4','8','2','6'], benar:'4', bahas:'½ × JIK = ½ × 8 = 4.'}
      ]
    }
  ]
});

ADD_MODUL({
  id:'pm-bilangan', grup:'PM', nama:'Bilangan (soal cerita)', catatan:'Di tryout lu: 4 soal, 0 benar. PM = cerita sehari-hari; yang diuji urutan mengubah cerita jadi hitungan.',
  pelajaran:[
    {
      id:'pm-bil-1', judul:'Soal cerita persen dan perbandingan', sub:'Diskon bertingkat, kenaikan, resep',
      langkah:[
        {t:'p', isi:'Di PM, angkanya dibungkus cerita. Langkah pertama selalu sama: <b>tulis yang diketahui, tulis yang ditanya, baru ubah jadi operasi.</b> Untuk persen dan perbandingan, polanya sedikit dan berulang.'},
        {t:'box', judul:'Pola yang harus kenal', isi:'<ul><li>"20% dari" = <b>kali</b>: 0,2 × harga</li><li>"naik 20%" = kali <b>1,2</b>; "turun 20%" = kali <b>0,8</b>; "diskon 25%" = bayar <b>0,75</b> kali</li><li><b>Diskon bertingkat</b>: 20% lalu 10% → × 0,8 × 0,9 = <b>0,72</b> → total diskon 28%, bukan 30%</li><li><b>Perbandingan</b>: cari 1 bagian dulu. Kalau yang diketahui selisih: selisih bagian = selisih nyata</li></ul>'},
        {t:'contoh', judul:'', soal:'Toko A: harga Rp200.000 diskon 20% lalu 10%. Toko B: diskon 25%. Mana yang lebih murah?', langkah:['Toko A: 200.000 × 0,8 × 0,9 = 144.000','Toko B: 200.000 × 0,75 = 150.000','Toko A lebih murah Rp6.000. Diskon totalnya 28% (bukan 30%).'], jawab:'Toko A, selisih Rp6.000'},
        {t:'cek', q:'Harga Rp150.000 didiskon 20%, lalu diskon lagi 10% dari harga yang sudah turun. Harga akhirnya…', pilihan:['Rp108.000','Rp105.000','Rp120.000','Rp100.000'], benar:'Rp108.000', bahas:'150.000 × 0,8 × 0,9 = 108.000. Bukan 150.000 × 0,7 = 105.000 — persen diskon tidak dijumlah, tapi dikali.'},
        {t:'contoh', judul:'', soal:'Kelereng A : B = 5 : 3. Selisihnya 12 kelereng. Berapa kelereng A?', langkah:['Selisih bagian: 5 − 3 = 2 bagian = 12 → 1 bagian = 6','A = 5 × 6 = 30 (B = 18)','Cek: 30 − 18 = 12 ✓'], jawab:'30 kelereng'},
        {t:'cek', q:'Umur ayah : umur anak = 7 : 2. Selisih umur mereka 25 tahun. Umur anak adalah…', pilihan:['10 tahun','14 tahun','15 tahun','12 tahun'], benar:'10 tahun', bahas:'Selisih 5 bagian = 25 → 1 bagian = 5. Anak 2 × 5 = 10 (ayah 35). Cek selisih 25 ✓'},
        {t:'soal', q:'Baju Rp240.000 didiskon 25%, lalu dikenai pajak 10% dari harga setelah diskon. Total bayar…', pilihan:['Rp198.000','Rp180.000','Rp192.000','Rp200.000'], benar:'Rp198.000', bahas:'240.000 × 0,75 = 180.000. Pajak 10%: 180.000 × 1,1 = 198.000.'},
        {t:'soal', q:'Nilai ulangan naik dari 60 menjadi 72. Persentase kenaikannya…', pilihan:['20%','12%','25%','18%'], benar:'20%', bahas:'Kenaikan 12, dibagi nilai awal: \\frac{12}{60} = 0,2 = 20%. (Ingat: pembaginya nilai AWAL, bukan 72.)'},
        {t:'soal', q:'Tabungan Rp1.000.000 mendapat bunga 5% per tahun (bunga berbunga). Setelah 2 tahun menjadi…', pilihan:['Rp1.102.500','Rp1.100.000','Rp1.105.000','Rp1.120.000'], benar:'Rp1.102.500', bahas:'Tahun 1: ×1,05. Tahun 2: ×1,05 lagi → 1.000.000 × 1,05² = 1.102.500. Bukan 1.100.000 (itu bunga sederhana).'},
        {t:'soal', q:'Resep untuk 4 orang butuh 600 g beras. Untuk 10 orang, beras yang dibutuhkan…', pilihan:['1.500 g','1.200 g','2.000 g','1.400 g'], benar:'1.500 g', bahas:'Per orang: 600 ÷ 4 = 150 g. Untuk 10 orang: 1.500 g.'}
      ]
    },
    {
      id:'pm-bil-2', judul:'Jarak, kecepatan, waktu, dan laju kerja', sub:'J = K × W, bertemu, menyusul, keran',
      langkah:[
        {t:'p', isi:'Rumus intinya cuma satu: <b>jarak = kecepatan × waktu</b> (J = K × W). Dari situ turun K = J ÷ W dan W = J ÷ K. Soal "bertemu" dan "menyusul" selesai dengan menjumlah atau mengurangkan kecepatan.'},
        {t:'box', judul:'4 pola yang keluar terus', isi:'<ul><li>J = K × W · K = J ÷ W · W = J ÷ K</li><li><b>Bertemu</b> (dari dua arah): W = jarak ÷ (K₁ + K₂)</li><li><b>Menyusul</b>: hitung dulu selisih jarak saat yang kedua berangkat, lalu W = selisih jarak ÷ (K₁ − K₂)</li><li><b>Kerja bersama</b> (keran/mesin): 1/t = 1/t₁ + 1/t₂</li></ul>'},
        {t:'contoh', judul:'', soal:'Dua mobil berjarak 180 km berangkat bersamaan saling mendekat, kecepatan 40 dan 50 km/jam. Setelah berapa jam mereka bertemu?', langkah:['Mereka mendekat bersama-sama: 40 + 50 = 90 km/jam','Waktu = 180 ÷ 90 = 2 jam'], jawab:'2 jam'},
        {t:'cek', q:'Dua orang berjarak 100 km berjalan saling mendekat dengan kecepatan 45 dan 55 km/jam. Mereka bertemu setelah…', pilihan:['1 jam','2 jam','30 menit','1,5 jam'], benar:'1 jam', bahas:'45 + 55 = 100 km/jam. 100 ÷ 100 = 1 jam.'},
        {t:'contoh', judul:'', soal:'Adi berjalan 6 km/jam pukul 07.00. Budi menyusul dengan 8 km/jam pukul 08.00. Pukul berapa Budi menyusul Adi?', langkah:['Pukul 08.00 Adi sudah jalan 1 jam → 6 km di depan','Selisih kecepatan: 8 − 6 = 2 km/jam','Waktu menyusul: 6 ÷ 2 = 3 jam setelah 08.00','Budi menyusul pukul 11.00'], jawab:'pukul 11.00'},
        {t:'cek', q:'Keran A mengisi bak sampai penuh dalam 3 jam, keran B dalam 6 jam. Kalau dua keran dibuka bersama, bak penuh dalam…', pilihan:['2 jam','4,5 jam','1,5 jam','3 jam'], benar:'2 jam', bahas:'1/t = \\frac{1}{3} + \\frac{1}{6} = \\frac{2}{6} + \\frac{1}{6} = \\frac{3}{6} = \\frac{1}{2} → t = 2 jam.'},
        {t:'soal', q:'Kereta menempuh 210 km dalam 2,5 jam. Kecepatan rata-ratanya…', pilihan:['84 km/jam','90 km/jam','80 km/jam','105 km/jam'], benar:'84 km/jam', bahas:'K = J ÷ W = 210 ÷ 2,5 = 84 km/jam.'},
        {t:'soal', q:'Pesawat terbang 600 km/jam selama 45 menit. Jarak yang ditempuh…', pilihan:['450 km','400 km','270 km','500 km'], benar:'450 km', bahas:'45 menit = 0,75 jam. J = 600 × 0,75 = 450 km. (Satuan waktu harus jam — kalau lupa konversi, jawabannya kacau.)'},
        {t:'soal', q:'Ali naik sepeda 12 km/jam selama 15 menit. Jarak rumah ke sekolah…', pilihan:['3 km','4,5 km','2 km','3,5 km'], benar:'3 km', bahas:'15 menit = 0,25 jam. J = 12 × 0,25 = 3 km.'},
        {t:'soal', q:'Adi berangkat 06.00 dengan 4 km/jam. Budi berangkat 08.00 dengan 6 km/jam menyusul. Budi menyusul Adi pukul…', pilihan:['12.00','11.00','10.00','13.00'], benar:'12.00', bahas:'Pukul 08.00 Adi sudah 2 jam × 4 = 8 km di depan. Selisih kecepatan 2 km/jam → 8 ÷ 2 = 4 jam. 08.00 + 4 jam = 12.00.'},
        {t:'soal', q:'Kendaraan menghabiskan 8 liter bensin untuk 100 km. Untuk 350 km, bensin yang dibutuhkan…', pilihan:['28 liter','24 liter','32 liter','26 liter'], benar:'28 liter', bahas:'8 liter per 100 km → 350 km itu 3,5 kali 100 km → 8 × 3,5 = 28 liter.'}
      ]
    }
  ]
});

ADD_MODUL({
  id:'pm-geometri', grup:'PM', nama:'Geometri & pengukuran', catatan:'Di tryout lu: 4 soal, 1 benar. Skala, luas, dan volume yang dibungkus situasi nyata.',
  pelajaran:[
    {
      id:'pm-geo-1', judul:'Skala, denah, dan kesebangunan', sub:'Peta, maket, bayangan',
      langkah:[
        {t:'p', isi:'<b>Skala</b> = jarak di gambar ÷ jarak sebenarnya. Skala 1 : 200.000 artinya 1 cm di peta = 200.000 cm di lapangan = 2 km. Kesalahan paling sering: lupa mengubah satuan (cm → km).'},
        {t:'box', judul:'Konversi & rumus', isi:'<ul><li>Jarak sebenarnya = jarak gambar <b>× skala</b> → lalu ubah satuan</li><li>Jarak pada gambar = jarak sebenarnya ÷ skala</li><li>1 km = 100.000 cm · 1 m = 100 cm</li><li><b>Kesebangunan:</b> tinggi A ÷ tinggi B = bayangan A ÷ bayangan B</li></ul>'},
        {t:'contoh', judul:'', soal:'Peta berskala 1 : 250.000. Jarak dua kota di peta 4 cm. Jarak sebenarnya?', langkah:['4 × 250.000 = 1.000.000 cm','1.000.000 cm = 10.000 m = 10 km'], jawab:'10 km'},
        {t:'cek', q:'Peta berskala 1 : 100.000, jarak gambar 5 cm. Jarak sebenarnya…', pilihan:['5 km','50 km','0,5 km','500 km'], benar:'5 km', bahas:'5 × 100.000 = 500.000 cm = 5 km (dibagi 100.000 untuk jadi km).'},
        {t:'contoh', judul:'', soal:'Gedung tinggi 12 m punya bayangan 9 m. Pada saat yang sama tiang punya bayangan 3 m. Tinggi tiang?', langkah:['Perbandingan: 12 ÷ 9 = x ÷ 3','x = 12 × 3 ÷ 9 = 4'], jawab:'4 m'},
        {t:'cek', q:'Pohon tinggi 6 m punya bayangan 4 m. Pada saat yang sama, tiang yang bayangannya 2 m tingginya…', pilihan:['3 m','4,5 m','1,5 m','2 m'], benar:'3 m', bahas:'\\frac{6}{4} = x/2 → kali silang: 4x = 12 → x = 3 m. (Perbandingan tinggi : bayangan selalu sama di saat yang sama.)'},
        {t:'soal', q:'Peta berskala 1 : 500.000. Jarak sebenarnya dua kota 15 km. Jarak pada peta…', pilihan:['3 cm','30 cm','1,5 cm','7,5 cm'], benar:'3 cm', bahas:'15 km = 1.500.000 cm. Dibagi 500.000 = 3 cm.'},
        {t:'soal', q:'Rumah berukuran 8 m × 6 m digambar dengan skala 1 : 200. Luas rumah pada gambar…', pilihan:['12 cm²','24 cm²','48 cm²','6 cm²'], benar:'12 cm²', bahas:'8 m = 800 cm → 4 cm. 6 m = 600 cm → 3 cm. Luas gambar = 4 × 3 = 12 cm².'},
        {t:'soal', q:'Model mobil panjangnya 15 cm dengan skala 1 : 40. Panjang mobil sebenarnya…', pilihan:['6 m','60 m','2,4 m','4,5 m'], benar:'6 m', bahas:'15 × 40 = 600 cm = 6 m.'},
        {t:'soal', q:'Denah berskala 1 : 250. Sebuah ruang berukuran 5 cm × 4 cm pada denah. Luas sebenarnya…', pilihan:['125 m²','50 m²','20 m²','250 m²'], benar:'125 m²', bahas:'5 × 250 = 1.250 cm = 12,5 m. 4 × 250 = 1.000 cm = 10 m. Luas = 12,5 × 10 = 125 m².'}
      ]
    },
    {
      id:'pm-geo-2', judul:'Luas dan volume dalam soal nyata', sub:'Cat, kolam, kardus, satuan liter',
      langkah:[
        {t:'p', isi:'Konteks nyata: cat tembok (luas), kolam/tandon (volume), kardus (volume & luas permukaan). Kuncinya dua: <b>samakan satuan dulu</b>, lalu <b>bulatkan ke atas</b> kalau belanja (kaleng cat 1,8 → beli 2, bukan 1,8).'},
        {t:'box', judul:'Konversi & pola', isi:'<ul><li>1 m³ = 1.000 liter · 1 liter = 1 dm³ = 1.000 cm³</li><li>Volume balok = p × l × t · Volume kubus = s³</li><li>Luas permukaan kubus = 6s² · balok = 2(pl + pt + lt)</li><li>Kalau semua ukuran dikali k → <b>volume dikali k³</b>, luas dikali k²</li><li>Kebutuhan cat = luas dinding ÷ daya sebar per kaleng, lalu bulatkan ke atas</li></ul>'},
        {t:'contoh', judul:'', soal:'Kolam 4 m × 3 m × 1,5 m diisi penuh. Berapa liter airnya?', langkah:['Volume = 4 × 3 × 1,5 = 18 m³','18 m³ × 1.000 = 18.000 liter'], jawab:'18.000 liter'},
        {t:'cek', q:'Bak berukuran 2 m × 1 m × 0,5 m. Volumenya dalam liter…', pilihan:['1.000 liter','100 liter','10.000 liter','500 liter'], benar:'1.000 liter', bahas:'Volume = 2 × 1 × 0,5 = 1 m³ = 1.000 liter.'},
        {t:'contoh', judul:'', soal:'Dinding 6 m × 3 m akan dicat. Satu kaleng cat cukup untuk 10 m². Berapa kaleng yang harus dibeli?', langkah:['Luas = 6 × 3 = 18 m²','18 ÷ 10 = 1,8 kaleng','Harus dibeli 2 kaleng (tidak bisa setengah kaleng)'], jawab:'2 kaleng'},
        {t:'cek', q:'Dinding 5 m × 4 m. Satu kaleng cat cukup 8 m². Kaleng paling sedikit yang harus dibeli…', pilihan:['3 kaleng','2 kaleng','4 kaleng','2,5 kaleng'], benar:'3 kaleng', bahas:'20 ÷ 8 = 2,5 → dibulatkan KE ATAS jadi 3 kaleng. Kaleng tidak dijual setengah.'},
        {t:'soal', q:'Kardus berukuran 50 cm × 40 cm × 30 cm. Volumenya…', pilihan:['60.000 cm³','6.000 cm³','120.000 cm³','24.000 cm³'], benar:'60.000 cm³', bahas:'50 × 40 = 2.000. 2.000 × 30 = 60.000 cm³.'},
        {t:'soal', q:'Kolam 5 m × 4 m × 2 m terisi air tiga perempatnya. Banyak air dalam liter…', pilihan:['30.000 liter','40.000 liter','15.000 liter','300.000 liter'], benar:'30.000 liter', bahas:'Volume penuh = 40 m³. Tiga perempat = 30 m³ = 30.000 liter.'},
        {t:'soal', q:'Dus berbentuk kubus dengan rusuk 20 cm akan dilapisi kertas. Luas kertas minimal…', pilihan:['2.400 cm²','800 cm²','1.200 cm²','4.800 cm²'], benar:'2.400 cm²', bahas:'Luas permukaan kubus = 6s² = 6 × 400 = 2.400 cm².'},
        {t:'soal', q:'Akuarium 60 cm × 30 cm × 40 cm diisi air sampai ketinggian 25 cm. Volume air…', pilihan:['45 liter','72 liter','30 liter','45.000 liter'], benar:'45 liter', bahas:'60 × 30 × 25 = 45.000 cm³ = 45 liter. (Pakai tinggi air 25 cm, bukan tinggi akuarium 40 cm.)'},
        {t:'soal', q:'Sebuah kolam diperbesar sehingga semua ukurannya jadi 2 kali. Volumenya menjadi… kali semula.', pilihan:['8 kali','2 kali','4 kali','6 kali'], benar:'8 kali', bahas:'Semua panjang ×2 → volume ×2³ = 8 kali. (Luas permukaannya ×4.)'}
      ]
    }
  ]
});

ADD_MODUL({
  id:'pm-aljabar', grup:'PM', nama:'Aljabar (pemodelan)', catatan:'Di tryout lu: 4 soal, 1 benar. Yang diuji bukan hitungannya, tapi bisa nggak ngubah cerita jadi persamaan.',
  pelajaran:[
    {
      id:'pm-alj-1', judul:'Memodelkan soal cerita jadi persamaan', sub:'Umur, harga, campuran, keliling',
      langkah:[
        {t:'p', isi:'PM aljabar bukan soal "hitung x". Yang diuji: <b>bisa nggak lu mengubah cerita jadi persamaan.</b> Resepnya selalu tiga langkah: <b>(1) kasih nama</b> untuk yang belum diketahui, <b>(2) tulis kalimatnya sebagai persamaan</b>, <b>(3) selesaikan lalu cek jawabannya masuk akal atau tidak.</b>'},
        {t:'box', judul:'Kamus kalimat → simbol', isi:'<ul><li>"jumlah dua bilangan 30" → x + y = 30</li><li>"4 kali lebih besar" → y = 4x · "selisih 25" → y − x = 25</li><li><b>Umur:</b> sekarang x. n tahun lagi → x + n. n tahun lalu → x − n</li><li>"jumlah dua sisi" → persamaan dari keliling: 2(p + l) = K</li><li><b>Campuran:</b> (V₁ × kadar₁) + (V₂ × kadar₂) = V total × kadar akhir</li></ul>'},
        {t:'contoh', judul:'', soal:'Umur Ibu 3 kali umur Anak. 10 tahun lagi umur Ibu jadi 2 kali umur Anak. Umur Anak sekarang?', langkah:['Misal umur anak = x, maka ibu = 3x','10 tahun lagi: ibu 3x + 10, anak x + 10','3x + 10 = 2(x + 10) → 3x + 10 = 2x + 20','x = 10'], jawab:'10 tahun'},
        {t:'cek', q:'Jumlah dua bilangan 30. Bilangan yang besar 4 kali bilangan yang kecil. Bilangan kecilnya…', pilihan:['6','24','5','8'], benar:'6', bahas:'x + 4x = 30 → 5x = 30 → x = 6 (yang besar 24). Cek: 6 + 24 = 30 ✓'},
        {t:'contoh', judul:'', soal:'Harga 3 buku + 2 pensil = Rp28.000. Satu pensil Rp2.000 lebih murah dari satu buku. Harga satu buku?', langkah:['Misal buku = b, pensil = b − 2.000','3b + 2(b − 2.000) = 28.000','5b − 4.000 = 28.000 → 5b = 32.000','b = 6.400'], jawab:'Rp6.400'},
        {t:'cek', q:'Uang Misal Rp5.000 lebih banyak dari uang Budi. Jumlah uang mereka Rp35.000. Uang Budi…', pilihan:['Rp15.000','Rp20.000','Rp17.500','Rp25.000'], benar:'Rp15.000', bahas:'Budi = x, Misal = x + 5.000 → 2x + 5.000 = 35.000 → x = 15.000.'},
        {t:'soal', q:'Suatu bilangan dikali 3 lalu dikurangi 4 hasilnya 20. Bilangan itu…', pilihan:['8','12','6','24'], benar:'8', bahas:'3x − 4 = 20 → 3x = 24 → x = 8.'},
        {t:'soal', q:'Umur ayah sekarang 40 tahun, anak 10 tahun. Berapa tahun lagi umur ayah menjadi 2 kali umur anak?', pilihan:['20 tahun','10 tahun','15 tahun','25 tahun'], benar:'20 tahun', bahas:'40 + t = 2(10 + t) → 40 + t = 20 + 2t → t = 20. Cek: 60 dan 30 ✓'},
        {t:'soal', q:'Harga 2 kg mangga + 1 kg jeruk = Rp54.000. Harga 1 kg jeruk Rp18.000. Harga 1 kg mangga…', pilihan:['Rp18.000','Rp27.000','Rp20.000','Rp16.000'], benar:'Rp18.000', bahas:'2m + 18.000 = 54.000 → 2m = 36.000 → m = 18.000.'},
        {t:'soal', q:'Larutan 10 liter dengan kadar gula 20% ditambah 10 liter air. Kadar gula sekarang…', pilihan:['10%','20%','5%','15%'], benar:'10%', bahas:'Gula = 20% × 10 = 2 liter (tidak berubah). Volume total jadi 20 liter. Kadar = \\frac{2}{20} = 10%.'},
        {t:'soal', q:'Keliling persegi panjang 36 cm. Panjangnya 4 cm lebih dari lebarnya. Lebar persegi panjang itu…', pilihan:['7 cm','9 cm','11 cm','5 cm'], benar:'7 cm', bahas:'Lebar = x, panjang = x + 4. Keliling: 2(x + x + 4) = 36 → 4x + 8 = 36 → x = 7 (panjang 11). Cek: 2(7+11) = 36 ✓'}
      ]
    },
    {
      id:'pm-alj-2', judul:'Fungsi, grafik, dan tren', sub:'Baca grafik, temukan polanya, nyatakan hubungannya',
      langkah:[
        {t:'p', isi:'Banyak soal PM menyajikan tabel atau grafik lalu bertanya: "kalau trennya berlanjut, berapa nilainya?" atau "apa arti titik ini?". Yang diuji <b>membaca grafik</b>, bukan menghitung rumit. Kuncinya: cari <b>perubahan tiap satu langkah</b> (laju), lalu kalikan.'},
        {t:'box', judul:'Yang harus bisa dibaca', isi:'<ul><li>Kalau perubahan <b>tetap</b> tiap langkah → hubungan linear: nilai = awal + (perubahan × banyak langkah)</li><li>Laju perubahan = (nilai akhir − nilai awal) ÷ banyak langkah</li><li>Titik potong sumbu y: nilai saat x = 0 (nilai awal). Titik potong sumbu x: saat nilainya 0 (kapan habis)</li><li>Baca dulu sumbu &amp; satuan sebelum ngitung</li></ul>'},
        {t:'contoh', judul:'', soal:'Biaya sekolah: uang gedung Rp500.000 + Rp150.000 per bulan. Berapa total biaya sampai 8 bulan?', langkah:['Biaya per bulan × 8 = 150.000 × 8 = 1.200.000','Tambah uang gedung: 1.200.000 + 500.000 = 1.700.000'], jawab:'Rp1.700.000'},
        {t:'cek', q:'Total biaya = 500.000 + 150.000n. Kalau totalnya Rp2.000.000, berapa n?', pilihan:['10','12','8','15'], benar:'10', bahas:'150.000n = 2.000.000 − 500.000 = 1.500.000 → n = 10.'},
        {t:'contoh', judul:'', soal:'Tabel tinggi tanaman: minggu 1 = 3 cm, minggu 2 = 5 cm, minggu 3 = 7 cm. Kalau trennya berlanjut, tinggi minggu 6?', langkah:['Perubahan tiap minggu = 2 cm (tetap) → linear','Dari minggu 1 ke minggu 6 ada 5 langkah','3 + 2 × 5 = 13 cm'], jawab:'13 cm'},
        {t:'cek', q:'Tabel: minggu 1 = 5, minggu 2 = 7, minggu 3 = 9, minggu 4 = 11. Kalau trennya berlanjut, minggu 8 = …', pilihan:['19','21','17','23'], benar:'19', bahas:'Naik 2 tiap minggu. Dari minggu 1 ke minggu 8 ada 7 langkah → 5 + 2 × 7 = 19.'},
        {t:'soal', q:'Tiket masuk Rp20.000 untuk 2 jam pertama, lalu Rp5.000 tiap jam berikutnya. Total bayar kalau main 5 jam…', pilihan:['Rp35.000','Rp30.000','Rp40.000','Rp25.000'], benar:'Rp35.000', bahas:'2 jam pertama 20.000, sisa 3 jam × 5.000 = 15.000 → 35.000.'},
        {t:'soal', q:'Tabel: x = 0, 2, 4, 6 memberi y = 10, 16, 22, 28. Nilai y saat x = 10 adalah…', pilihan:['40','34','46','38'], benar:'40', bahas:'Setiap x naik 2, y naik 6 → y naik 3 per 1 x. y = 10 + 3x → 10 + 30 = 40.'},
        {t:'soal', q:'Kuota internet 100 GB, terpakai 4 GB per hari. Sisa kuota setelah 15 hari…', pilihan:['40 GB','60 GB','45 GB','35 GB'], benar:'40 GB', bahas:'100 − 4 × 15 = 100 − 60 = 40 GB.'},
        {t:'soal', q:'Grafik garis lurus melewati (0, 5) dan (4, 25). Laju perubahan per x adalah…', pilihan:['5','20','4','6'], benar:'5', bahas:'(25 − 5) ÷ (4 − 0) = 20 ÷ 4 = 5.'},
        {t:'soal', q:'Titik potong grafik dengan sumbu x menunjukkan…', pilihan:['nilai x saat y = 0','nilai y saat x = 0','nilai maksimum','kemiringan garis'], benar:'nilai x saat y = 0', bahas:'Sumbu x itu garis y = 0. Jadi titik potong sumbu x = nilai x ketika y nol (misalnya "kapan kuota habis").'}
      ]
    }
  ]
});

ADD_MODUL({
  id:'pm-data', grup:'PM', nama:'Data & ketidakpastian', catatan:'Di tryout lu: 8 soal, 5 benar. Ini yang paling kuat di PM — jaga, jangan sampai turun.',
  pelajaran:[
    {
      id:'pm-data-1', judul:'Membaca tabel, grafik, dan diagram', sub:'Teliti dulu, ngitung kemudian',
      langkah:[
        {t:'p', isi:'Soal jenis ini tidak butuh rumus — butuh <b>teliti</b>. Yang paling sering bikin salah: salah baca baris/kolom, lupa total, atau kelewat kata "tidak"/"bukan" di kalimat soal. Baca pelan dua kali sebelum ngitung.'},
        {t:'box', judul:'Yang dicek sebelum menjawab', isi:'<ul><li>Total baris harus sama dengan total kolom</li><li>Persentase = (bagian ÷ total) × 100%</li><li><b>Diagram lingkaran:</b> satu putaran = 360° = 100% → 1% = 3,6°</li><li>"Selisih" = besar − kecil · "berapa kali lipat" = besar ÷ kecil</li><li>Persentase kenaikan = (naik ÷ nilai <b>awal</b>) × 100%</li></ul>'},
        {t:'contoh', judul:'', soal:'Tabel: A = 40, B = 25, C = 15, D = 20. Berapa persen C?', langkah:['Total = 40 + 25 + 15 + 20 = 100','C = 15 ÷ 100 = 0,15 = 15%'], jawab:'15%'},
        {t:'cek', q:'Data: A = 30, B = 20, C = 50. Persentase B adalah…', pilihan:['20%','25%','30%','50%'], benar:'20%', bahas:'Total 100, B = 20 → 20%. (Kalau salah baca jadi A, dapatnya 30%.)'},
        {t:'contoh', judul:'', soal:'Diagram lingkaran: olahraga 40%, musik 25%, baca 20%, lainnya 15% dari 200 siswa. Yang suka baca berapa siswa?', langkah:['Baca 20% → 0,2','0,2 × 200 = 40'], jawab:'40 siswa'},
        {t:'cek', q:'Dari 200 siswa, 25% suka musik. Banyak siswa yang suka musik…', pilihan:['50','25','75','40'], benar:'50', bahas:'0,25 × 200 = 50.'},
        {t:'soal', q:'Penjualan: Januari 120, Februari 90, Maret 150, April 140. Persentase kenaikan dari Februari ke Maret…', pilihan:['66,7%','60%','40%','150%'], benar:'66,7%', bahas:'Naik 60, dibagi nilai AWAL (Februari = 90): \\frac{60}{90} = 0,667 = 66,7%.'},
        {t:'soal', q:'Ada 360 siswa. Pada diagram lingkaran, sektor A bersudut 90°. Banyak siswa di A…', pilihan:['90','120','180','60'], benar:'90', bahas:'90° ÷ 360° = ¼. ¼ × 360 = 90 siswa.'},
        {t:'soal', q:'Rata-rata penjualan 5 hari adalah 48. Empat hari pertama: 45, 50, 42, 55. Penjualan hari kelima…', pilihan:['48','45','50','52'], benar:'48', bahas:'Total 5 hari = 5 × 48 = 240. Total 4 hari = 192. Hari kelima = 240 − 192 = 48.'},
        {t:'soal', q:'Produksi 2024 = 800 ton, 2025 = 1.000 ton. Produksi 2025 berapa kali produksi 2024?', pilihan:['1,25 kali','1,2 kali','1,5 kali','0,8 kali'], benar:'1,25 kali', bahas:'1.000 ÷ 800 = 1,25. ("Kali lipat" = bagi; "selisih" = kurang.)'},
        {t:'soal', q:'Dari 250 siswa: 40% suka basket, 30% sepak bola, sisanya voli. Banyak siswa yang suka voli…', pilihan:['75','100','50','25'], benar:'75', bahas:'Sisa = 100% − 40% − 30% = 30%. 0,3 × 250 = 75.'}
      ]
    },
    {
      id:'pm-data-2', judul:'Peluang dan prediksi dari data', sub:'Perkiraan, harapan, "paling mungkin"',
      langkah:[
        {t:'p', isi:'Bagian "ketidakpastian" menguji dua hal: <b>memperkirakan dari data</b> (kalau 5 dari 50 gagal, berapa dari 200?) dan <b>memakai kata peluang dengan benar</b> ("paling mungkin" = peluang terbesar, "pasti" = peluang 1, "tidak mungkin" = 0).'},
        {t:'box', judul:'Rumus & arti kata', isi:'<ul><li>Peluang dari data = frekuensi kejadian ÷ total percobaan</li><li><b>Harapan</b> = peluang × banyak percobaan → mis. 10% × 200 = 20</li><li>"paling mungkin" → peluang terbesar · "pasti" → 1 · "tidak mungkin" → 0</li><li>Rata-rata ± variasi: angka di sekitar rata-rata itu wajar, bukan keanehan</li><li>Rata-rata tidak menjamin tiap orang (bisa ada yang di atas dan di bawah)</li></ul>'},
        {t:'contoh', judul:'', soal:'Dari 50 transaksi, 5 gagal. Kalau ada 200 transaksi, perkiraan yang gagal?', langkah:['Peluang gagal = \\frac{5}{50} = 0,1','Harapan = 0,1 × 200 = 20'], jawab:'20 transaksi'},
        {t:'cek', q:'Dari 80 siswa, 20 pernah ke luar negeri. Dari 400 siswa, perkiraan yang pernah ke luar negeri…', pilihan:['100','80','120','60'], benar:'100', bahas:'\\frac{20}{80} = 0,25. 0,25 × 400 = 100.'},
        {t:'contoh', judul:'', soal:'Kantong berisi 6 bola merah dan 4 bola biru. Peluang terambil bola biru?', langkah:['Total bola = 6 + 4 = 10','Biru 4 → P = \\frac{4}{10} = 0,4 = 40%'], jawab:'40%'},
        {t:'cek', q:'Kantong berisi 6 bola merah dan 4 bola biru. Peluang terambil bola merah…', pilihan:['60%','40%','6%','50%'], benar:'60%', bahas:'6 dari 10 = 0,6 = 60%.'},
        {t:'soal', q:'Dari 240 pengunjung, 60% membeli tiket. Banyak pengunjung yang membeli tiket…', pilihan:['144','120','160','96'], benar:'144', bahas:'0,6 × 240 = 144.'},
        {t:'soal', q:'Kantong berisi 3 bola merah, 5 hijau, 2 biru. Peluang terambil bola hijau…', pilihan:['50%','30%','20%','80%'], benar:'50%', bahas:'Total 10. Hijau 5 → \\frac{5}{10} = 50%.'},
        {t:'soal', q:'Dadu dilempar 300 kali. Perkiraan banyak munculnya angka 6…', pilihan:['50','60','30','100'], benar:'50', bahas:'Peluang angka 6 = \\frac{1}{6}. \\frac{1}{6} × 300 = 50.'},
        {t:'soal', q:'Toko menjual rata-rata 40 buku per hari, dengan variasi sekitar 5 buku. Pernyataan yang paling tepat…', pilihan:['Penjualan 35–45 buku per hari adalah hal yang wajar','Penjualan pasti 40 buku setiap hari','Penjualan tidak mungkin 38 buku','Penjualan pasti 45 buku'], benar:'Penjualan 35–45 buku per hari adalah hal yang wajar', bahas:'Rata-rata itu pusat, bukan jaminan. Angka di sekitar rata-rata masih wajar.'},
        {t:'soal', q:'Survei 200 orang: 62% memilih kandidat A. Dari 1.000 orang dengan proporsi yang sama, perkiraan yang memilih A…', pilihan:['620','6.200','310','62'], benar:'620', bahas:'62% × 1.000 = 620.'}
      ]
    }
  ]
});

/* ===== Mesin soal dinamis: helper + generator PK ===== */
var H={};
H.i=function(a,b){return a+Math.floor(Math.random()*(b-a+1));};
H.p=function(a){return a[Math.floor(Math.random()*a.length)];};
H.gcd=function(a,b){a=Math.abs(a);b=Math.abs(b);while(b){var t=b;b=a%b;a=t;}return a||1;};
H.fr=function(a,b){if(b<0){a=-a;b=-b;}var sg=a<0?'−':'';a=Math.abs(a);var g=H.gcd(a,b);a/=g;b/=g;return sg+(b===1?String(a):'\\frac{'+a+'}{'+b+'}');};
H.row=function(n){return String(n).replace(/\B(?=(\d{3})+(?!\d))/g,'.');};
H.rp=function(n){return 'Rp'+H.row(n);};
H.sup=function(n){var m={'0':'⁰','1':'¹','2':'²','3':'³','4':'⁴','5':'⁵','6':'⁶','7':'⁷','8':'⁸','9':'⁹'};return String(n).split('').map(function(c){return m[c]||c;}).join('');};
H.mn=function(n){return n<0?'−'+Math.abs(n):String(n);};
H.dec=function(x){return String(Math.round(x*1000)/1000).replace('.',',');};
H.lin=function(c,k){var s=(c===1?'':c===-1?'−':String(c).replace('-','−'))+'x';if(k>0)s+=' + '+k;else if(k<0)s+=' − '+Math.abs(k);return s;};
H.mk=function(correct,cands){
  var out=[],seen={};
  function add(x){ if(x===null||x===undefined) return; x=String(x); if(x==='NaN'||x===''||seen[x]) return; seen[x]=1; out.push(x); }
  add(correct);
  for(var i=0;i<(cands||[]).length && out.length<4;i++) add(cands[i]);
  var c=String(correct), guard=0, deltas=[1,-1,2,-2,3,-3,5,-5,10,-10];
  while(out.length<4 && guard<12){
    var m=c.match(/(−?\d+)(?!.*\d)/), alt=null;
    if(m){
      var num=parseInt(m[1].replace('−','-'),10);
      var d=deltas[guard%10];
      var rep=(num>=0 && num+d<0)?String(Math.abs(num+d)):String(num+d);
      alt=c.replace(m[0], rep.replace('-','−'));
      if(num<0 && num+d>0) alt=c.replace(m[0], String(num+d));
    }
    if(alt===null) alt=c+' ?';
    add(alt); guard++;
  }
  while(out.length<4) add(c+' ?');
  return out;
};
H.lcm=function(a,b){return a/H.gcd(a,b)*b;};

var GEN=window.GEN||(window.GEN={});
function G(n,f){GEN[n]=f;}
var GENMAP=window.GENMAP||(window.GENMAP={});

/* ---------- PECAHAN ---------- */
G('pecahanTambah',function(){
  var b=H.i(2,5), d=H.i(2,6); if(d===b) d=d+1;
  var a=H.i(1,b-1), c=H.i(1,d-1);
  var n=a*d+c*b, den=b*d, ans=H.fr(n,den);
  return {q:'Hitung '+H.fr(a,b)+' + '+H.fr(c,d),
    pilihan:H.mk(ans,[H.fr(a+c,b+d),H.fr(Math.abs(a*d-c*b),den),H.fr(a*c,den),H.fr(n+1,den),H.fr(n,den+1)]),
    benar:ans,
    bahas:'Samakan penyebut jadi '+den+': '+H.fr(a,b)+' = '+H.fr(a*d,den)+' dan '+H.fr(c,d)+' = '+H.fr(c*b,den)+'. Jumlahnya '+H.fr(n,den)+' = '+ans+'. Jawaban '+H.fr(a+c,b+d)+' itu jebakan: atas dan bawah dijumlah langsung.'};
});
G('pecahanKurang',function(){
  var b=H.i(2,6), d=H.i(2,5); if(d===b) d=d+1;
  var a=H.i(1,b-1), c=H.i(1,d-1);
  if(a*d-c*b<=0){ a=b-1; c=1; if(a*d-c*b<=0){ b=6; d=3; a=5; c=1; } }
  var n=a*d-c*b, den=b*d, ans=H.fr(n,den);
  return {q:'Hitung '+H.fr(a,b)+' − '+H.fr(c,d),
    pilihan:H.mk(ans,[H.fr(Math.abs(a-c),Math.abs(b-d)),H.fr(a+c,den),H.fr(n+1,den),H.fr(n,den+1)]),
    benar:ans,
    bahas:'Samakan penyebut jadi '+den+': '+H.fr(a,b)+' = '+H.fr(a*d,den)+' dan '+H.fr(c,d)+' = '+H.fr(c*b,den)+'. '+H.fr(a*d,den)+' − '+H.fr(c*b,den)+' = '+H.fr(n,den)+' = '+ans+'.'};
});
G('pecahanKali',function(){
  var b=H.i(2,6), d=H.i(2,6), a=H.i(1,b-1), c=H.i(1,d-1);
  var ans=H.fr(a*c,b*d);
  return {q:'Hitung '+H.fr(a,b)+' × '+H.fr(c,d),
    pilihan:H.mk(ans,[H.fr(a+c,b+d),H.fr(a*d,b*c),H.fr(a*c,b+d),H.fr(a*c+1,b*d)]),
    benar:ans,
    bahas:'Kali lurus: ('+a+' × '+c+') / ('+b+' × '+d+') = '+H.fr(a*c,b*d)+' = '+ans+'. Sederhanakan dengan membagi atas-bawah dengan FPB-nya.'};
});
G('pecahanBagi',function(){
  var b=H.i(2,6), d=H.i(2,6), a=H.i(1,b-1), c=H.i(1,d-1);
  var ans=H.fr(a*d,b*c);
  return {q:'Hitung '+H.fr(a,b)+' ÷ '+H.fr(c,d),
    pilihan:H.mk(ans,[H.fr(a*c,b*d),H.fr(b*c,a*d),H.fr(a*d+1,b*c),H.fr(a+c,b+d)]),
    benar:ans,
    bahas:'Bagi = kali kebalikannya: '+H.fr(a,b)+' × '+H.fr(d,c)+' = '+H.fr(a*d,b*c)+' = '+ans+'.'};
});
G('pecahanUrut',function(){
  var L=[];while(L.length<3){
    var b=H.p([2,3,4,5,6,8]), a=H.i(1,b-1), v=a/b, dup=false;
    L.forEach(function(x){if(x.v===v)dup=true;}); if(!dup)L.push({a:a,b:b,v:v});
  }
  L.sort(function(x,y){return x.v-y.v;});
  var s=L.map(function(x){return H.fr(x.a,x.b);});
  var ans=s.join(', ');
  var w1=s.slice().reverse().join(', ');
  var w2=[s[1],s[0],s[2]].join(', ');
  var w3=[s[0],s[2],s[1]].join(', ');
  return {q:'Urutan dari yang terkecil: '+s.slice().sort(function(){return Math.random()-0.5;}).join(', '),
    pilihan:H.mk(ans,[w1,w2,w3]),benar:ans,
    bahas:'Ubah ke desimal: '+s.join(' = ')+' → '+L.map(function(x){return H.dec(x.v);}).join(', ')+'. Urutan terkecil ke besar: '+ans+'.'};
});
G('pecahanCampuran',function(){
  var b=H.i(2,4), m1=H.i(1,3), a=H.i(1,b-1);
  var d=H.i(2,4), m2=H.i(1,3), c=H.i(1,d-1); if(d===b && c===a) c=1;
  var n=(m1*b+a)*d+(m2*d+c)*b, den=b*d;
  var g=H.gcd(n,den), ns=n/g, ds=den/g;
  var ans=ds===1?String(ns):(Math.floor(ns/ds)+'\\frac{'+(ns%ds)+'}{'+ds+'}');
  return {q:'Hitung '+m1+'\\frac{'+a+'}{'+b+'} + '+m2+'\\frac{'+c+'}{'+d+'}',
    pilihan:H.mk(ans,[Math.floor(ns/ds)+1+'\\frac{'+(ns%ds)+'}{'+ds+'}', (m1+m2)+'\\frac{'+(a+c)+'}{'+(b+d)+'}', H.fr(n,den+1), (ns+1)+'/'+ds+''].map(function(x){return String(x);})),
    benar:ans,
    bahas:'Ubah ke pecahan biasa: '+m1+' '+H.fr(a,b)+' = '+H.fr(m1*b+a,b)+' dan '+m2+' '+H.fr(c,d)+' = '+H.fr(m2*d+c,d)+'. Samakan penyebut: '+H.fr(n,den)+' = '+ans+'.'};
});
G('pecahanDariBilangan',function(){
  var b=H.i(2,5), a=H.i(1,b-1), k=H.i(2,8);
  var N=k*a, x=k*b, ans=String(x);
  return {q:'Kalau '+H.fr(a,b)+' dari sebuah bilangan adalah '+N+', bilangan itu adalah…',
    pilihan:H.mk(ans,[String(N+b),String(N*a),String(N-Math.floor(N/b)),String(k)]),
    benar:ans,
    bahas:N+' itu '+a+' bagian dari '+b+'. Satu bagian = '+N+' ÷ '+a+' = '+k+'. Jadi bilangan utuhnya = '+k+' × '+b+' = '+x+'. (Aljabar: '+H.fr(a,b)+' x = '+N+' → x = '+N+' × '+H.fr(b,a)+'.)'};
});

/* ---------- PERSEN, DESIMAL, RASIO ---------- */
G('persenDari',function(){
  var p=H.p([5,10,15,20,25,30,40,60,75]), N=H.p([80,120,150,200,240,300,400,500]);
  var ans=Math.round(p*N/100);
  return {q:p+'% dari '+N+' = ?',pilihan:H.mk(String(ans),[String(Math.round(p*N/10)),String(N-ans),String(p*N),String(ans+10)]),benar:String(ans),
    bahas:Math.round(p)+'% = '+H.dec(p/100)+'. '+H.dec(p/100)+' × '+N+' = '+ans+'.'};
});
G('persenNaikTurun',function(){
  var p=H.p([10,20,30,40]);
  var turun=p*p/100;
  return {q:'Harga naik '+p+'% lalu turun '+p+'%. Harga akhir dibanding harga awal…',
    pilihan:['Sama','Turun '+turun+'%','Naik '+turun+'%','Turun '+p+'%'],benar:'Turun '+turun+'%',
    bahas:'Kalikan berurutan: '+(1+p/100)+' × '+(1-p/100)+' = '+H.dec(1-turun/100)+' → '+Math.round(100-turun)+'% dari harga awal, jadi turun '+turun+'%. Persen tidak bisa dijumlah langsung.'};
});
G('desimalKePecahan',function(){
  var list=[[1,8],[3,8],[5,8],[7,8],[1,5],[2,5],[3,5],[4,5],[1,4],[3,4],[1,20],[3,20],[7,20],[9,20]];
  var x=H.p(list), a=x[0], b=x[1];
  var ans=H.fr(a,b), d=H.dec(a/b).replace('0,','0,');
  return {q:'Bentuk pecahan paling sederhana dari '+d+' adalah…',
    pilihan:H.mk(ans,[Math.round(a*100/b)+'/100',H.fr(a,b*10),H.fr(a+1,b),H.fr(a,b+2)]),benar:ans,
    bahas:d+' = '+H.row(a*1000/b)+'/1000 (atau '+Math.round(a*10/b)+'/100). Dibagi faktor yang sama → '+ans+'.'};
});
G('rasioTotal',function(){
  var a=H.i(2,5), b=H.i(3,7), k=H.i(4,12); if(a===b) b=b+1;
  var total=(a+b)*k*1000, ans=H.rp(a*k*1000);
  return {q:'Uang A : B = '+a+' : '+b+'. Totalnya '+H.rp(total)+'. Uang A adalah…',
    pilihan:H.mk(ans,[H.rp(b*k*1000),H.rp(Math.round(total*a/b/1000)*1000),H.rp(a*k*1000+1000),H.rp(total-a*k*1000-1000)]),benar:ans,
    bahas:'Total '+(a+b)+' bagian = '+H.rp(total)+' → 1 bagian = '+H.rp(total/(a+b))+'. A = '+a+' bagian = '+ans+'.'};
});
G('senilaiLaju',function(){
  var r=H.p([40,60,80,120,180]), t=H.p([2,3,4,6]);
  while(r%t!==0) t=2;
  var t2=H.p([5,6,7,8,9]); if(t2===t)t2=t+2;
  var ans=r/t*t2;
  return {q:'Printer mencetak '+r+' lembar dalam '+t+' jam. Dalam '+t2+' jam, berapa lembar?',
    pilihan:H.mk(String(ans),[String(r*t2),String(ans-10),String(r/t+t2),String(ans+10)]),benar:String(ans),
    bahas:'Per jam: '+r+' ÷ '+t+' = '+(r/t)+' lembar. Untuk '+t2+' jam: '+t2+' × '+(r/t)+' = '+ans+' lembar.'};
});

/* ---------- PANGKAT, AKAR, KPK/FPB, POLA ---------- */
G('pangkatKali',function(){
  var b=H.p([2,3,4,5]), m=H.i(2,5), n=H.i(2,5);
  var ans=b+H.sup(m+n);
  return {q:b+'^'+H.sup(m)+' × '+b+'^'+H.sup(n)+' = …',
    pilihan:H.mk(ans,[b+H.sup(m*n),(b*b)+H.sup(m+n),b+H.sup(m+n+1),b+H.sup(m+n-1)]),benar:ans,
    bahas:'Basis sama dan dikali → pangkat dijumlah: '+m+' + '+n+' = '+(m+n)+' → '+ans+'.'};
});
G('pangkatKoefisien',function(){
  var k=H.p([2,3,4]), n=H.p([2,3]);
  var ans=Math.pow(k,n)+'x'+H.sup(n);
  return {q:'('+k+'x)'+H.sup(n)+' = …',
    pilihan:H.mk(ans,[(k*n)+'x'+H.sup(n),k+'x'+H.sup(n),Math.pow(k,n)+'x',Math.pow(k,n+1)+'x'+H.sup(n)]),benar:ans,
    bahas:'Pangkat berlaku untuk angka dan huruf: '+k+(n===2?'²':'³')+' = '+Math.pow(k,n)+', x'+(n===2?'²':'³')+' = x'+H.sup(n)+'. Hasil: '+ans+'.'};
});
G('kpk',function(){
  var pr=H.p([[8,12],[6,8],[9,12],[4,10],[6,9],[10,15],[12,18],[15,20],[8,10],[14,21],[16,24]]);
  var a=pr[0], b=pr[1], ans=H.lcm(a,b);
  return {q:'KPK dari '+a+' dan '+b+' adalah…',pilihan:H.mk(String(ans),[String(a*b),String(Math.round(ans/2)),String(ans+a),String(a+b)]),benar:String(ans),
    bahas:'Faktorkan: '+a+' dan '+b+'. Ambil semua faktor prima dengan pangkat terbesar → KPK = '+ans+'.'};
});
G('kpkLonceng',function(){
  var pr=H.p([[15,20],[12,18],[10,15],[8,12],[6,8],[9,12]]);
  var a=pr[0], b=pr[1], ans=H.lcm(a,b);
  return {q:'Lonceng A berbunyi tiap '+a+' menit, lonceng B tiap '+b+' menit. Keduanya berbunyi bersama setiap… menit.',
    pilihan:H.mk(String(ans),[String(a*b),String(ans+a),String(Math.round(ans/2)),String(a+b)]),benar:String(ans),
    bahas:'Kata "bersama-sama lagi" = KPK. KPK('+a+', '+b+') = '+ans+' menit.'};
});
G('fpb',function(){
  var pr=H.p([[24,36],[18,27],[12,18],[20,30],[16,24],[36,48],[28,42],[24,40],[30,45],[16,20]]);
  var a=pr[0], b=pr[1], ans=H.gcd(a,b);
  return {q:'FPB dari '+a+' dan '+b+' adalah…',pilihan:H.mk(String(ans),[String(H.lcm(a,b)),String(ans*2),String(Math.min(a,b)),String(ans/2>=1?ans/2:ans+1)]),benar:String(ans),
    bahas:'Ambil faktor prima yang sama dengan pangkat terkecil dari '+a+' dan '+b+' → FPB = '+ans+'.'};
});
G('akarSederhana',function(){
  var m=H.p([2,3,5,6,7,10,11,13]), k=H.i(2,6);
  var n=k*k*m, ans=k+'√'+m;
  return {q:'√'+n+' = …',pilihan:H.mk(ans,[m+'√'+k,(k*k)+'√'+m,String(k*m),k+'√'+(m+1)]),benar:ans,
    bahas:n+' = '+k*k+' × '+m+' → √'+n+' = √'+k*k+' × √'+m+' = '+ans+'.'};
});
G('polaSelisih',function(){
  var s=H.i(1,5), d=H.i(2,5), c=H.p([1,2,3]);
  var t=[s]; for(var i=0;i<4;i++) t.push(t[t.length-1]+d+i*c);
  var next=t[4]+d+4*c;
  return {q:'Pola: '+t.join(', ')+', … Bilangan berikutnya adalah…',
    pilihan:H.mk(String(next),[String(next+1),String(t[4]+d),String(next-2),String(next+3)]),benar:String(next),
    bahas:'Selisihnya '+[d,d+c,d+2*c,d+3*c].join(', ')+' (selisihnya naik '+c+' terus). Selisih berikutnya '+(d+4*c)+' → '+t[4]+' + '+(d+4*c)+' = '+next+'.'};
});
G('pangkatNegatif',function(){
  var b=H.p([2,3,4,5]), n=H.p([2,3]);
  var ans=H.fr(1,Math.pow(b,n));
  return {q:'Nilai '+b+'⁻'+H.sup(n)+' adalah…',pilihan:H.mk(ans,['−'+Math.pow(b,n),'−'+b*n,H.fr(1,b*n),String(Math.pow(b,n))]),benar:ans,
    bahas:'Pangkat negatif = kebalikan: '+b+'⁻'+H.sup(n)+' = 1 / '+b+H.sup(n)+' = '+ans+'.'};
});

/* ---------- ALJABAR ---------- */
G('substitusiKuadrat',function(){
  var v=-H.i(2,6), a=H.i(2,4), c=H.i(1,9);
  var ans=a*v*v-c;
  return {q:'Jika x = '+H.mn(v)+', nilai '+a+'x² − '+c+' adalah…',
    pilihan:H.mk(String(ans),[String(-a*v*v-c),String(a*v-c),String(ans+2),String(a*v*v+c)]),benar:String(ans),
    bahas:'x² = ('+H.mn(v)+')² = '+v*v+' (negatif dikuadratkan jadi positif). Lalu '+a+' × '+v*v+' − '+c+' = '+ans+'.'};
});
G('substitusiDua',function(){
  var a=H.i(2,5), b=-H.i(2,5);
  var ans=a*a-a*b;
  return {q:'Jika a = '+a+' dan b = '+H.mn(b)+', nilai a² − ab = …',
    pilihan:H.mk(String(ans),[String(a*a+a*b),String(a*a-b),String(a-a*b),String(a*a)]),benar:String(ans),
    bahas:'a² = '+a*a+'. ab = '+a+' × ('+H.mn(b)+') = '+a*b+'. Jadi '+a*a+' − ('+a*b+') = '+ans+'.'};
});
G('distribusi',function(){
  var k=H.i(2,5), a=H.i(2,4), c=H.i(1,6), d=H.i(1,4);
  var coef=k*a+d, kon=-k*c;
  var ans=H.lin(coef,kon);
  return {q:'Sederhanakan '+k+'('+a+'x − '+c+') + '+d+'x',
    pilihan:H.mk(ans,[H.lin(k*a,kon),H.lin(coef,-c),H.lin(k*a+d,-k*c+c)]),benar:ans,
    bahas:'Buka kurung: '+k*a+'x − '+k*c+'. Tambah '+d+'x → '+ans+'.'};
});
G('bagiSuku',function(){
  var n=H.i(2,5), q=H.i(2,6), m=n*q;
  var ans=q+'x';
  return {q:'Bentuk sederhana dari '+m+'x² ÷ '+n+'x adalah…',
    pilihan:H.mk(ans,[q+'x²',(q+1)+'x',(m*n)+'x',String(q)]),benar:ans,
    bahas:m+' ÷ '+n+' = '+q+' dan x² ÷ x = x. Hasil: '+ans+'.'};
});
G('persLinearA',function(){
  var a=H.i(2,5), x=H.i(2,9), b=H.i(1,9), c=a*x+b;
  return {q:'Selesaikan '+a+'x + '+b+' = '+c,pilihan:H.mk('x = '+x,['x = '+(c+b),'x = '+(x+1),'x = '+(Math.round(c/a)),'x = '+(x-1)]),benar:'x = '+x,
    bahas:a+'x = '+c+' − '+b+' = '+(c-b)+' → x = '+(c-b)+' ÷ '+a+' = '+x+'.'};
});
G('persLinearB',function(){
  var a=H.i(3,6), c=H.i(1,2), x=H.i(2,8), b=H.i(1,8), d=a*x+b-c*x;
  return {q:'Selesaikan '+a+'x + '+b+' = '+(c===1?'x':c+'x')+' + '+d,pilihan:H.mk('x = '+x,['x = '+(x+1),'x = '+(a*x+b)+'','x = '+(Math.round((d-b)/(a+c))),'x = '+(x-1)]),benar:'x = '+x,
    bahas:'Kumpulkan x di kiri, angka di kanan: '+a+'x − '+c+'x = '+d+' − '+b+' → '+(a-c)+'x = '+(d-b)+' → x = '+x+'.'};
});
G('persLinearC',function(){
  var a=H.p([2,3,4,5]), x=a*H.i(2,6), b=H.i(1,7), c=x/a+b;
  return {q:'Nilai x dari \\frac{x}{'+a+'} + '+b+' = '+c+' adalah…',pilihan:H.mk(String(x),[String(c-b),String((c-b)*a+a),String(x-a),String(c*a)]),benar:String(x),
    bahas:'\\frac{x}{'+a+'} = '+c+' − '+b+' = '+(c-b)+' → x = '+(c-b)+' × '+a+' = '+x+'.'};
});
G('nilaiXPlus',function(){
  var a=H.i(4,7), c=H.i(1,3), x=H.i(2,8), b=H.i(1,8), k=H.i(2,5), d=a*x+b-c*x;
  return {q:'Jika '+a+'x + '+b+' = '+c+'x + '+d+', nilai x + '+k+' = …',pilihan:H.mk(String(x+k),[String(x),String(x+k+1),String(d-b+k)]),benar:String(x+k),
    bahas:(a-c)+'x = '+(d-b)+' → x = '+x+'. Yang ditanya x + '+k+' = '+x+' + '+k+' = '+(x+k)+'. Jangan berhenti di x.'};
});
G('pertidaksamaanNeg',function(){
  var a=H.i(2,5), x=H.i(2,6), c=a*x; // -a x < -c  -> x > x
  return {q:'Pertidaksamaan −'+a+'x &lt; −'+c+' →',pilihan:H.mk('x &gt; '+x,['x &lt; '+x,'x &gt; −'+x,'x &lt; −'+x,'x &gt; '+c]),benar:'x &gt; '+x,
    bahas:'Bagi kedua sisi dengan −'+a+' → tanda DIBALIK: x > '+c+' ÷ '+a+' = '+x+'.'};
});
G('pertidaksamaanPos',function(){
  var a=H.i(2,5), x=H.i(2,9), b=H.i(1,9), c=a*x-b; if(c<=0) c=c+10;
  return {q:'Pertidaksamaan '+a+'x − '+b+' ≤ '+c+' →',pilihan:H.mk('x ≤ '+(x+ (b?0:0)),['x ≥ '+x,'x ≤ '+(c+b),'x ≤ '+(x+1),'x ≥ '+(x+1)]),benar:'x ≤ '+x,
    bahas:'Langkah: '+'pindahkan '+b+' ke kanan → '+a+'x ≤ '+(c+b)+', lalu bagi '+a+' → x ≤ '+x+'. Dibagi bilangan positif, tanda tidak berubah.'};
});
G('terjemahKalimat',function(){
  var k=H.i(2,5), b=H.i(2,9), x=H.i(2,9), c=k*x-b;
  return {q:k===2?'Dua kali suatu bilangan dikurangi '+b+' hasilnya '+c+'. Bilangan itu adalah…':H.p(['Tiga','Empat','Lima'])+' kali suatu bilangan dikurangi '+b+' hasilnya '+c+'. Bilangan itu adalah…',
    pilihan:H.mk(String(x),[String(c+b),String(x+1),String(c-b>0?c-b:c),String(x*k)]),benar:String(x),
    bahas:'Terjemahkan: '+k+'x − '+b+' = '+c+' → '+k+'x = '+(c+b)+' → x = '+x+'.'};
});
G('spldv',function(){
  var x=H.i(3,9), y=H.i(1,4), p=H.i(2,4), q=H.i(1,3), r=H.i(2,4);
  var e1=p*x+q*y, e2=r*x-y;
  var ask=H.p(['x','y','x+y']);
  var ans= ask==='x'?String(x): ask==='y'?String(y): String(x+y);
  var cands= ask==='x'?[String(y),String(x+y),String(y-p),String(x+1)]: ask==='y'?[String(x),String(x+y),String(y+1),String(x-y)]:[String(x),String(y),String(x*y),String(x+5)];
  return {q:p+'x'+(q===1?' + y':' + '+q+'y')+' = '+e1+' dan '+r+'x − y = '+e2+' → nilai '+ask+' = …',
    pilihan:H.mk(ans,cands),benar:ans,
    bahas:'Dari persamaan kedua y = '+r+'x − '+e2+'. Substitusi ke pertama: '+p+'x + '+q+'('+r+'x − '+e2+') = '+e1+' → x = '+x+', lalu y = '+y+'. Jadi '+ask+' = '+ans+'.'};
});
G('spldvSub',function(){
  var x=H.i(2,8), k=H.i(2,6), p=H.i(2,4), y=x+k;
  var e1=p*x+y;
  return {q:p+'x + y = '+e1+' dan y = x + '+k+'. Nilai x = …',pilihan:H.mk(String(x),[String(y),String(x+1),String(e1-p*k),String(x+k+1)]),benar:String(x),
    bahas:'Substitusi y = x + '+k+' → '+p+'x + (x + '+k+') = '+e1+' → '+(p+1)+'x = '+(e1-k)+' → x = '+x+' (y = '+y+').'};
});
G('bukuPulpen',function(){
  var p0=H.p([2000,3000,4000]), d=H.p([1000,2000,3000]), m=H.i(2,4), n=H.i(2,4);
  var b0=p0+d, total=m*b0+n*p0;
  return {q:'Harga '+m+' buku + '+n+' pulpen = '+H.rp(total)+'. Harga 1 buku '+H.rp(d)+' lebih mahal dari 1 pulpen. Harga 1 pulpen adalah…',
    pilihan:H.mk(H.rp(p0),[H.rp(b0),H.rp(p0+1000),H.rp(p0-d>0?p0-d:p0+2000)]),benar:H.rp(p0),
    bahas:'b = p + '+H.row(d)+'. Substitusi: '+m+'(p + '+H.row(d)+') + '+n+'p = '+H.row(total)+' → '+(m+n)+'p = '+H.row(total-m*d)+' → p = '+H.rp(p0)+'.'};
});
G('kuadratFaktor',function(){
  var r1=H.i(1,7), r2=H.i(1,7); if(r1===r2) r2=r2+1;
  var mode=H.p(['neg','neg','pos','mix']);
  var b,c,roots;
  if(mode==='neg'){ b=r1+r2; c=r1*r2; roots=[-r1,-r2]; }
  else if(mode==='pos'){ b=-(r1+r2); c=r1*r2; roots=[r1,r2]; }
  else { b=r2-r1; c=-r1*r2; roots=[-r1,r2]; }
  var str=roots.slice().sort(function(a2,b2){return a2-b2;}).map(H.mn).join(' dan ');
  var flip=roots.map(function(v){return H.mn(-v);}).sort(function(a2,b2){return a2-b2;}).join(' dan ');
  return {q:'Akar-akar persamaan x² '+(b<0?'− '+Math.abs(b):'+ '+Math.abs(b))+'x '+(c<0?'− '+Math.abs(c):'+ '+Math.abs(c))+' = 0 adalah…',
    pilihan:H.mk(str,[flip,(r1+1)+' dan '+(r2+1),(r1-1)+' dan '+(r2+1),H.mn(r1*2)+' dan '+H.mn(r2)]),benar:str,
    bahas:'Cari dua bilangan: dikali '+H.mn(c)+', dijumlah '+H.mn(-b)+' → '+H.mn(roots[0])+' dan '+H.mn(roots[1])+'. Jadi (x − ('+H.mn(roots[0])+'))(x − ('+H.mn(roots[1])+')) = 0 → x = '+str+'.'};
});
G('kuadratLead',function(){
  var a=H.p([2,3]), r1=H.i(1,4), r2=H.i(1,4); if(r1===r2) r2=r2+1;
  var b=a*r2+r1, c=r1*r2;
  var ans='('+a+'x + '+r1+')(x + '+r2+')';
  return {q:'Faktor dari '+a+'x² + '+b+'x + '+c+' adalah…',
    pilihan:H.mk(ans,['('+a+'x + '+r2+')(x + '+r1+')','('+a+'x + '+r1+')(x − '+r2+')','(x + '+r1+')(x + '+r2+')']),benar:ans,
    bahas:'Kali balik untuk cek: '+a+'x² + '+a*r2+'x + '+r1+'x + '+r1*r2+' = '+a+'x² + '+b+'x + '+c+' ✓'};
});
G('kuadratJumlahAkar',function(){
  var p=H.i(1,8), q=H.i(1,8); if(p===q)q=q+1;
  var b=-(p+q), c=p*q, ans=String(p+q);
  return {q:'Jika x₁ dan x₂ adalah akar x² '+(b<0?'− '+Math.abs(b):'+ '+Math.abs(b))+'x + '+c+' = 0, maka x₁ + x₂ = …',
    pilihan:H.mk(ans,[H.mn(b),String(c),String(Math.abs(p-q)),String(p+q+1)]),benar:ans,
    bahas:'Jumlah akar = −b/a = −('+H.mn(b)+')/1 = '+(p+q)+'. (Akarnya '+p+' dan '+q+' → '+p+' + '+q+' = '+ans+' ✓)'};
});
G('kuadratSelisihKuadrat',function(){
  var k=H.i(3,14);
  return {q:'Penyelesaian x² − '+k*k+' = 0 adalah…',pilihan:H.mk(k+' atau −'+k,[String(k),String(k*k)+' atau −'+String(k*k),String(k)+' dan '+String(k+1)]),benar:k+' atau −'+k,
    bahas:'x² = '+k*k+' → x = ±√'+k*k+' = '+k+' atau −'+k+'. Selalu ada dua jawaban untuk x² = bilangan positif.'};
});
G('kuadratHasilKali',function(){
  var a=H.p([2,3]), p=H.i(1,6), q=H.i(1,6); if(p===q)q=q+1;
  var b=-a*(p+q), c=a*p*q, ans=String(p*q);
  return {q:'Hasil kali akar-akar '+a+'x² '+(b<0?'− '+Math.abs(b):'+ '+Math.abs(b))+'x + '+c+' = 0 adalah…',
    pilihan:H.mk(ans,[String(c),String(p+q),String(b)]),benar:ans,
    bahas:'Hasil kali = c/a = '+c+'/'+a+' = '+ans+'.'};
});
G('kuadratDariAkar',function(){
  var r1=H.i(-5,-1), r2=H.i(1,5);
  var b=-(r1+r2), c=r1*r2;
  var bs=(b===0?'':(b===1?' + x':(b===-1?' − x':(b>0?' + '+b+'x':' − '+Math.abs(b)+'x'))));
  var cs=(c===0?'':(c>0?' + '+c:' − '+Math.abs(c)));
  var ans='x²'+bs+cs+' = 0';
  var w1='x²'+(b===0?'':(b>0?' − '+(b===1?'x':b+'x'):' + '+(b===-1?'x':Math.abs(b)+'x')))+(c>0?' − '+c:' + '+Math.abs(c))+' = 0';
  var w2='x²'+(b===0?'':(b>0?' − '+(b===1?'x':b+'x'):' + '+(b===-1?'x':Math.abs(b)+'x')))+cs+' = 0';
  var w3='x²'+(b===0?'':(b>0?' + '+(b===1?'x':b+'x'):' − '+(b===-1?'x':Math.abs(b)+'x')))+(c>0?' − '+c:' + '+Math.abs(c))+' = 0';
  return {q:'Persamaan kuadrat yang akar-akarnya '+H.mn(r1)+' dan '+r2+' adalah…',
    pilihan:H.mk(ans,[w1,w2,w3]),benar:ans,
    bahas:'(x − ('+H.mn(r1)+'))(x − '+r2+') = 0 → jumlah akar '+(r1+r2)+', hasil kali '+c+'. Bentuk: x² − (jumlah)x + (hasil kali) = '+ans+'.'};
});

/* ---------- FUNGSI & TERAPAN ---------- */
G('fungsiLinear',function(){
  var a=H.i(2,5), b=H.i(1,9), v=-H.i(1,6), ans=a*v+b;
  return {q:'f(x) = '+a+'x + '+b+'. Nilai f('+H.mn(v)+') = …',pilihan:H.mk(String(ans),[String(-ans),String(a*Math.abs(v)+b),String(ans+b)]),benar:String(ans),
    bahas:'Ganti x dengan '+H.mn(v)+': '+a+'('+H.mn(v)+') + '+b+' = '+ans+'.'};
});
G('fungsiKuadrat',function(){
  var a=H.i(2,3), b=H.i(1,5), x=H.i(3,6), ans=a*x*x+b*x;
  return {q:'f(x) = '+a+'x² + '+b+'x. Nilai f('+x+') = …',pilihan:H.mk(String(ans),[String(a*x*x),String(a*x+b),String(ans-b),String(ans+2)]),benar:String(ans),
    bahas:a+'('+x+'²) + '+b+'('+x+') = '+a+'×'+x*x+' + '+b*x+' = '+ans+'.'};
});
G('garisSumbuY',function(){
  var m=H.i(2,5), c=H.i(-5,8);
  return {q:'Garis y = '+m+'x '+(c<0?'− '+Math.abs(c):'+ '+c)+' memotong sumbu y di titik…',
    pilihan:H.mk('(0, '+H.mn(c)+')',['('+H.mn(c)+', 0)','(0, '+m+')','('+m+', 0)']),benar:'(0, '+H.mn(c)+')',
    bahas:'Sumbu y artinya x = 0 → y = '+m+'(0) '+(c<0?'− '+Math.abs(c):'+ '+c)+' = '+H.mn(c)+'. Titiknya (0, '+H.mn(c)+').'};
});
G('tiketAnakDewasa',function(){
  var c=H.p([10000,12000,15000]), anak=H.i(16,30), dewasa=40-anak;
  var total=anak*c+dewasa*2*c, ans=H.rp(2*c);
  return {q:'Total 40 tiket terjual '+H.rp(total)+'. '+anak+' di antaranya tiket anak, sisanya dewasa. Harga tiket dewasa dua kali harga tiket anak. Harga tiket dewasa adalah…',
    pilihan:H.mk(ans,[H.rp(c),H.rp(c+5000),H.rp(2*c+5000)]),benar:ans,
    bahas:'Anak '+anak+', dewasa '+dewasa+'. Misal tiket anak = x → '+anak+'x + '+dewasa+'(2x) = '+(anak+2*dewasa)+'x = '+H.rp(total)+' → x = '+H.rp(c)+'. Dewasa = '+ans+'.'};
});
G('biayaLinear',function(){
  var a=H.p([4000,5000,6000,8000]), b=H.p([15000,20000,25000]), n=H.i(6,15), ans=a*n+b;
  return {q:'Biaya sewa: C(n) = '+H.row(a)+'n + '+H.row(b)+' untuk n tamu. Biaya untuk '+n+' tamu adalah…',
    pilihan:H.mk(H.rp(ans),[H.rp(a*n),H.rp(ans+5000),H.rp(b),H.rp(a+b)]),benar:H.rp(ans),
    bahas:'C('+n+') = '+H.row(a)+'('+n+') + '+H.row(b)+' = '+H.rp(a*n)+' + '+H.rp(b)+' = '+H.rp(ans)+'.'};
});
G('tabelLinear',function(){
  var s=H.i(3,9), d=H.i(2,5), n=H.i(6,10);
  var v1=s, v2=s+d, v3=s+2*d, v4=s+3*d, ans=s+d*(n-1);
  return {q:'Tabel: minggu 1 = '+v1+', minggu 2 = '+v2+', minggu 3 = '+v3+', minggu 4 = '+v4+'. Kalau trennya berlanjut, minggu '+n+' = …',
    pilihan:H.mk(String(ans),[String(ans+2),String(ans-2),String(s+d*n),String(ans+1)]),benar:String(ans),
    bahas:'Naik '+d+' tiap minggu (tetap) → linear. Dari minggu 1 ke minggu '+n+' ada '+(n-1)+' langkah → '+s+' + '+d+' × '+(n-1)+' = '+ans+'.'};
});

/* ---------- GEOMETRI ---------- */
G('pythagoras',function(){
  var fam=H.p([[3,4,5],[6,8,10],[5,12,13],[9,12,15],[8,15,17],[7,24,25],[12,16,20]]);
  var a=fam[0], b=fam[1], c=fam[2];
  if(H.p(['c','a'])==='a'){ // cari sisi tegak
    return {q:'Segitiga siku-siku dengan sisi miring '+c+' dan satu sisi tegak '+b+'. Sisi tegak yang lain adalah…',
      pilihan:H.mk(String(a),[String(c-b),String(a+1),String(b-1)]),benar:String(a),
      bahas:'a² = '+c+'² − '+b+'² = '+c*c+' − '+b*b+' = '+(c*c-b*b)+' → a = '+a+'. (Ini triple '+a+'-'+b+'-'+c+'.)'};
  }
  return {q:'Segitiga siku-siku punya sisi tegak '+a+' dan '+b+'. Sisi miringnya…',pilihan:H.mk(String(c),[String(a+b),String(c+1),String(b-a>0?b-a:c+2)]),benar:String(c),
    bahas:'c² = '+a+'² + '+b+'² = '+(a*a)+' + '+(b*b)+' = '+c*c+' → c = '+c+'.'};
});
G('bangunDatar',function(){
  var t=H.p(['segitiga','trapesium','jajargenjang','persegi']), a=H.i(6,18), h=H.i(4,12);
  if(t==='segitiga'){ var ans=H.dec(a*h/2); return {q:'Luas segitiga dengan alas '+a+' cm dan tinggi '+h+' cm adalah…',pilihan:H.mk(ans+' cm²',[a*h+' cm²',(a+h)+' cm²',(a*h/2+h)+' cm²',(a*h/2+3)+' cm²']),benar:ans+' cm²',bahas:'Luas = ½ × alas × tinggi = ½ × '+a+' × '+h+' = '+ans+' cm².'}; }
  if(t==='trapesium'){ var b2=a+H.i(2,8); var L=(a+b2)*h/2; return {q:'Luas trapesium dengan sisi sejajar '+a+' cm dan '+b2+' cm, tinggi '+h+' cm adalah…',pilihan:H.mk(L+' cm²',[(a+b2)*h+' cm²',(a+b2+h)+' cm²',(a*b2)+' cm²',(L+h)+' cm²']),benar:L+' cm²',bahas:'Luas = ½ × ('+a+' + '+b2+') × '+h+' = ½ × '+(a+b2)+' × '+h+' = '+L+' cm².'}; }
  if(t==='jajargenjang'){ var L2=a*h; return {q:'Jajar genjang dengan alas '+a+' cm dan tinggi '+h+' cm. Luasnya…',pilihan:H.mk(L2+' cm²',[(L2/2)+' cm²',((a+h)*2)+' cm²',(L2+h)+' cm²']),benar:L2+' cm²',bahas:'Luas jajar genjang = alas × tinggi = '+a+' × '+h+' = '+L2+' cm² (tidak dibagi 2).'}; }
  var p=a, l=h, K=2*(p+l);
  return {q:'Persegi panjang kelilingnya '+K+' cm dan panjangnya '+p+' cm. Luasnya…',pilihan:H.mk((p*l)+' cm²',[(K+p)+' cm²',(p*(l-1))+' cm²',(2*p+l)+' cm²']),benar:(p*l)+' cm²',bahas:'K = 2(p + l) → '+K+' = 2('+p+' + l) → l = '+l+'. Luas = '+p+' × '+l+' = '+(p*l)+' cm².'};
});
G('sudutSegitiga',function(){
  var a=H.i(30,80), b=H.i(30,80), c=180-a-b; if(c<20){a=50;b=60;c=70;}
  return {q:'Dua sudut segitiga besarnya '+a+'° dan '+b+'°. Sudut ketiganya adalah…',pilihan:H.mk(c+'°',[(180-a)+'°',(a+b)+'°',(c+10)+'°']),benar:c+'°',bahas:'180 − '+a+' − '+b+' = '+c+'°.'};
});
G('sudutGarisLurus',function(){
  var a=H.i(20,160);
  return {q:'Dua sudut bersebelahan pada sebuah garis lurus: satu '+a+'°, lainnya x. Nilai x = …',pilihan:H.mk((180-a)+'°',[(90-a>0?90-a:90+a)+'°',(180+a)+'°',(360-a)+'°']),benar:(180-a)+'°',bahas:'Sudut pada garis lurus berjumlah 180° → x = 180 − '+a+' = '+(180-a)+'°.'};
});
G('sebangun',function(){
  var a=H.i(3,8), k=H.p([1.5,2,2.5,3]), b=a*k, c=H.i(5,15), d=c*k;
  if(Math.round(b)!==b||Math.round(d)!==d) return GEN['sebangun']();
  return {q:'Dua segitiga sebangun. Sisi A '+a+' cm bersesuaian dengan sisi B '+b+' cm. Kalau ada sisi A lain '+c+' cm, sisi B yang bersesuaian adalah…',pilihan:H.mk(d+' cm',[(c+a)+' cm',(d+c)+' cm',(c-a)+' cm']),benar:d+' cm',bahas:'Perbandingan A : B = '+a+' : '+b+' = 1 : '+k+'. Jadi '+c+' : x = 1 : '+k+' → x = '+c+' × '+k+' = '+d+' cm.'};
});
G('segitigaSikuSamaKaki',function(){
  var s=H.i(3,10);
  return {q:'Segitiga siku-siku sama kaki dengan kedua sisi tegak '+s+' cm. Sisi miringnya…',pilihan:H.mk(s+'√2',[String(2*s),s+'√3',String(s*s)]),benar:s+'√2',bahas:'c² = '+s+'² + '+s+'² = '+(2*s*s)+' → c = √'+(2*s*s)+' = √'+s*s+' × √2 = '+s+'√2.'};
});
G('lingkaran',function(){
  var mode=H.p(['luas','keliling']);
  if(mode==='luas'){
    var r=H.p([7,14,21]);
    var L=22/7*r*r;
    return {q:'Luas lingkaran dengan jari-jari '+r+' cm (π = 22/7) adalah…',pilihan:H.mk(L+' cm²',[(2*22/7*r)+' cm²',(L/2)+' cm²',(r*r)+' cm²']),benar:L+' cm²',bahas:'L = πr² = 22/7 × '+r+'² = '+L+' cm².'};
  }
  var d=H.p([14,28,42]);
  var K=22/7*d;
  return {q:'Keliling lingkaran dengan diameter '+d+' cm (π = 22/7) adalah…',pilihan:H.mk(K+' cm',[(K*3.5)+' cm',(K/2)+' cm',(d*2)+' cm']),benar:K+' cm',bahas:'K = πd = 22/7 × '+d+' = '+K+' cm.'};
});
G('juring',function(){
  var s=H.p([45,90,120,180]), r=H.p([7,14]);
  var L=s/360*22/7*r*r;
  var pen=22/7*r*r;
  return {q:'Luas juring sudut '+s+'° pada lingkaran jari-jari '+r+' cm (π = 22/7) adalah…',pilihan:H.mk(Math.round(L)+' cm²',[pen+' cm²',(Math.round(L*2))+' cm²',(Math.round(L/2))+' cm²']),benar:Math.round(L)+' cm²',bahas:s+'/360 = '+(s/360)+'. Luas lingkaran = 22/7 × '+r+'² = '+pen+'. Juring = '+(s/360)+' × '+pen+' = '+Math.round(L)+' cm².'};
});
G('kubus',function(){
  var s=H.i(3,12);
  if(H.p(['v','lp'])==='v'){
    return {q:'Volume kubus dengan rusuk '+s+' cm adalah…',pilihan:H.mk((s*s*s)+' cm³',[(6*s*s)+' cm³',(3*s)+' cm³',(s*s)+' cm³']),benar:(s*s*s)+' cm³',bahas:'V = s³ = '+s+'³ = '+(s*s*s)+' cm³. ('+(6*s*s)+' itu luas permukaan.)'};
  }
  return {q:'Luas permukaan kubus dengan rusuk '+s+' cm adalah…',pilihan:H.mk((6*s*s)+' cm²',[(s*s*s)+' cm²',(4*s*s)+' cm²',(s*s)+' cm²']),benar:(6*s*s)+' cm²',bahas:'LP = 6s² = 6 × '+s*s+' = '+(6*s*s)+' cm².'};
});
G('balokVolume',function(){
  var p=H.i(8,15), l=H.i(4,10), t=H.i(3,8), V=p*l*t;
  return {q:'Volume balok berukuran '+p+' cm × '+l+' cm × '+t+' cm adalah…',pilihan:H.mk(V+' cm³',[(2*(p*l+p*t+l*t))+' cm³',(p+l+t)+' cm³',(Math.round(V/2))+' cm³']),benar:V+' cm³',bahas:'V = p × l × t = '+p+' × '+l+' × '+t+' = '+V+' cm³.'};
});
G('kerucutVolume',function(){
  var r=H.p([7,14]), t=H.p([6,9,12,15]);
  var V=Math.round(1/3*22/7*r*r*t);
  return {q:'Volume kerucut dengan jari-jari '+r+' cm dan tinggi '+t+' cm (π = 22/7) adalah…',pilihan:H.mk(V+' cm³',[(V*3)+' cm³',(Math.round(V*2))+' cm³',(Math.round(V/2))+' cm³']),benar:V+' cm³',bahas:'V = ⅓πr²t = ⅓ × 22/7 × '+r+'² × '+t+' = '+V+' cm³.'};
});
G('bolaLP',function(){
  var r=H.p([7,10,14,21]);
  var L=Math.round(4*(r===7||r===14||r===21?22/7:3.14)*r*r);
  return {q:'Luas permukaan bola dengan jari-jari '+r+' cm (π = '+(r%7===0?'22/7':'3,14')+') adalah…',pilihan:H.mk(L+' cm²',[Math.round(L/4)+' cm²',Math.round(L/2)+' cm²',(Math.round(L*2))+' cm²']),benar:L+' cm²',bahas:'LP = 4πr² = 4 × '+(r%7===0?'22/7':'3,14')+' × '+r+'² = '+L+' cm².'};
});
G('jarakTitik',function(){
  var fam=H.p([[6,8,10],[9,12,15],[8,15,17],[12,16,20],[5,12,13]]);
  var x=H.i(1,5), y=H.i(1,5);
  return {q:'Jarak titik ('+x+', '+y+') ke ('+(x+fam[0])+', '+(y+fam[1])+') adalah…',pilihan:H.mk(String(fam[2]),[String(fam[0]+fam[1]),String(fam[2]+1),String(fam[1]-fam[0])]),benar:String(fam[2]),
    bahas:'√(Δx² + Δy²) = √('+fam[0]+'² + '+fam[1]+'²) = √'+fam[2]*fam[2]+' = '+fam[2]+'.'};
});
G('titikTengah',function(){
  var x1=H.i(0,8)*2, y1=H.i(0,8)*2, x2=x1+H.i(1,6)*2, y2=y1+H.i(1,6)*2;
  var mx=(x1+x2)/2, my=(y1+y2)/2;
  return {q:'Titik tengah antara ('+x1+', '+y1+') dan ('+x2+', '+y2+') adalah…',pilihan:H.mk('('+mx+', '+my+')',['('+((x1+x2))+', '+my+')','('+mx+', '+((y1+y2))+')','('+x2+', '+y2+')']),benar:'('+mx+', '+my+')',
    bahas:'Rata-rata: x = ('+x1+'+'+x2+')/2 = '+mx+', y = ('+y1+'+'+y2+')/2 = '+my+'.'};
});

/* ---------- STATISTIKA & PELUANG ---------- */
G('meanData',function(){
  var n=5, m=H.i(5,15), v=[]; var s=0;
  for(var i=0;i<n-1;i++){ var x=m+H.i(-3,3); v.push(x); s+=x; }
  v.push(m*n-s);
  var arr=H.p([0,0,0,1])?v:v;
  var ans=String(m);
  return {q:'Mean dari data '+arr.join(', ')+' adalah…',pilihan:H.mk(ans,[String(m*n),String(m+1),String(arr.reduce(function(a,b){return a+b;},0))]),benar:ans,
    bahas:'Jumlah = '+arr.reduce(function(a,b){return a+b;},0)+', banyak data = 5 → mean = '+(m*5)+' ÷ 5 = '+m+'.'};
});
G('medianData',function(){
  var odd=H.p([true,false]);
  var v=[],n=odd?5:4;
  while(v.length<n){ var x=H.i(3,20); if(v.indexOf(x)<0) v.push(x); }
  v.sort(function(a,b){return a-b;});
  var ans= odd?String(v[2]):String((v[1]+v[2])/2).replace('.',',');
  return {q:'Median dari data '+v.slice().sort(function(){return Math.random()-0.5;}).join(', ')+' adalah…',pilihan:H.mk(ans,[odd?String(v[1]):String(v[1]),odd?String(v[3]):String(v[2]),String(v[v.length-1])]),benar:ans,
    bahas:'Urutkan: '+v.join(', ')+'. '+(odd?'Ganjil → ambil tengah: '+ans:'Genap → rata-rata dua tengah: ('+v[1]+' + '+v[2]+') ÷ 2 = '+ans)+'.'};
});
G('dataTambahan',function(){
  var n=H.p([4,5,6]), m=H.i(10,20), k=H.i(1,4), m2=m+k;
  var ans=(n+1)*m2-n*m;
  return {q:'Rata-rata '+n+' data adalah '+m+'. Setelah ditambah satu data baru, rata-ratanya jadi '+m2+'. Data baru itu bernilai…',pilihan:H.mk(String(ans),[String(m2),String(k),String((n+1)*m2)]),benar:String(ans),
    bahas:'Total lama = '+n+' × '+m+' = '+(n*m)+'. Total baru = '+(n+1)+' × '+m2+' = '+((n+1)*m2)+'. Data baru = '+((n+1)*m2)+' − '+(n*m)+' = '+ans+'.'};
});
G('modusData',function(){
  var m=H.i(2,9), v=[m,m,m];
  while(v.length<7){ var x=H.i(1,20); if(v.indexOf(x)<0) v.push(x); }
  v.sort(function(a,b){return a-b;});
  return {q:'Modus dari data '+v.join(', ')+' adalah…',pilihan:H.mk(String(m),[String(v[v.length-1]),String(v[0]),String(m+1)]),benar:String(m),
    bahas:'Angka '+m+' muncul 3 kali, paling banyak. Modus = nilai yang paling sering muncul.'};
});
G('jangkauan',function(){
  var mn=H.i(2,9), mx=mn+H.i(5,20);
  var v=[]; while(v.length<4){ var x=H.i(mn+1,mx-1); if(v.indexOf(x)<0) v.push(x); }
  v.push(mn); v.push(mx); v.sort(function(a,b){return a-b;});
  return {q:'Jangkauan dari data '+v.slice().sort(function(){return Math.random()-0.5;}).join(', ')+' adalah…',pilihan:H.mk(String(mx-mn),[String(mx),String(mn),String(mx-mn+2)]),benar:String(mx-mn),
    bahas:'Terbesar '+mx+', terkecil '+mn+' → jangkauan = '+mx+' − '+mn+' = '+(mx-mn)+'.'};
});
G('rataGabungan',function(){
  var n1=H.p([10,15,20,25]), n2=H.p([5,10,15]), m1=H.i(60,80), m2=m1+H.i(6,14);
  while((n1*m1+n2*m2)%(n1+n2)!==0){ m2=m2+1; }
  var ans=(n1*m1+n2*m2)/(n1+n2);
  return {q:'Rata-rata '+n1+' siswa adalah '+m1+' dan rata-rata '+n2+' siswa lain adalah '+m2+'. Rata-rata gabungannya…',pilihan:H.mk(String(ans),[String((m1+m2)/2).replace('.',','),String(m1+m2),String(Math.round(ans)+1)]),benar:String(ans),
    bahas:'('+n1+' × '+m1+' + '+n2+' × '+m2+') ÷ '+(n1+n2)+' = '+((n1*m1+n2*m2))+' ÷ '+(n1+n2)+' = '+ans+'. (Bukan ('+m1+'+'+m2+')/2 — itu jebakan rata-rata dari rata-rata.)'};
});
G('peluangDadu',function(){
  var mode=H.p(['genap','lebih','prima','kelipatan']);
  var f,teks;
  if(mode==='genap'){ f=3; teks='muncul bilangan genap'; }
  else if(mode==='lebih'){ var k=H.p([2,3,4]); f=6-k; teks='muncul angka lebih dari '+k; }
  else if(mode==='prima'){ f=3; teks='muncul bilangan prima'; }
  else { f=2; teks='muncul kelipatan 3'; }
  var ans=H.fr(f,6);
  return {q:'Satu dadu dilempar. Peluang '+teks+' adalah…',pilihan:H.mk(ans,[H.fr(f>1?f-1:f+1,6),H.fr(6-f,6),H.fr(f,12)]),benar:ans,
    bahas:'Kejadian yang diinginkan ada '+f+' dari 6 kemungkinan → '+f+'/6 = '+ans+'.'};
});
G('komplemenPersen',function(){
  var a=H.p([60,65,70,75,80,85,90]);
  var ans=H.dec((100-a)/100);
  return {q:'Peluang hari ini tidak hujan adalah '+H.dec(a/100)+'. Peluang hari ini hujan adalah…',pilihan:H.mk(ans,[H.dec(a/100),H.dec((200-a)/100),H.dec((100-a)/10)]),benar:ans,
    bahas:'Komplemen: 1 − '+H.dec(a/100)+' = '+ans+'.'};
});
G('duaDaduJumlah',function(){
  var s=H.p([3,4,5,6,7,8,9,10,11]);
  var c=6-Math.abs(s-7), ans=H.fr(c,36);
  return {q:'Dua dadu dilempar. Peluang jumlah mata dadunya '+s+' adalah…',pilihan:H.mk(ans,[H.fr(c,12),H.fr(c-1,36),H.fr(c+1,36)]),benar:ans,
    bahas:'Total kemungkinan 6 × 6 = 36. Pasangan berjumlah '+s+' ada '+c+' → '+c+'/36 = '+ans+'.'};
});
G('aturanPerkalian',function(){
  var a=H.i(3,6), b=H.i(3,6), c=H.i(2,4);
  var ans=a*b*c;
  return {q:'Dari kota A ke B ada '+a+' jalan, dari B ke C ada '+b+' jalan, dari C ke D ada '+c+' jalan. Banyak cara dari A ke D adalah…',pilihan:H.mk(String(ans),[String(a+b+c),String(ans+a),String(a*b)]),benar:String(ans),
    bahas:'Tiap langkah dikali: '+a+' × '+b+' × '+c+' = '+ans+'. (Dijumlah itu salah — '+a+'+'+b+'+'+c+' = '+(a+b+c)+'.)'};
});
G('kombinasi',function(){
  var mode=H.p(['2','3']);
  if(mode==='2'){ var n=H.i(4,9); var ans=n*(n-1)/2;
    return {q:'Banyak cara memilih 2 orang dari '+n+' orang adalah…',pilihan:H.mk(String(ans),[String(n*(n-1)),String(ans+1),String(n)]),benar:String(ans),bahas:'Urutan tidak penting → kombinasi. '+n+'C2 = ('+n+' × '+(n-1)+') ÷ 2 = '+ans+'.'};
  }
  var m=H.i(5,8); var a3=m*(m-1)*(m-2)/6;
  return {q:'Dari '+m+' orang akan dipilih 3 orang untuk satu tim. Banyak cara memilihnya…',pilihan:H.mk(String(a3),[String(m*(m-1)*(m-2)),String(a3+2),String(m*3)]),benar:String(a3),
    bahas:'Kombinasi: '+m+'C3 = ('+m+'×'+(m-1)+'×'+(m-2)+') ÷ (3×2×1) = '+a3+'.'};
});
G('permutasiBaris',function(){
  var n=H.i(4,6), f=1; for(var i=2;i<=n;i++) f*=i;
  return {q:'Banyak cara '+n+' orang berbaris adalah…',pilihan:H.mk(String(f),[String(f-1),String(n*n),String(f/2)]),benar:String(f),
    bahas:'Permutasi semua: '+n+'! = '+n+' × '+(n-1)+' × … × 1 = '+f+'.'};
});
G('pinAngka',function(){
  var n=H.p([3,4,5]), ans=Math.pow(10,n);
  return {q:'PIN ATM terdiri dari '+n+' angka (angka boleh berulang). Banyak PIN yang mungkin adalah…',pilihan:H.mk(H.row(ans),[H.row(n*10),H.row(ans/10),H.row(Math.pow(9,n))]),benar:H.row(ans),
    bahas:'Tiap posisi 10 kemungkinan (0–9): '+Array(n+1).join('10 × ').slice(0,-2)+' = '+H.row(ans)+'.'};
});
G('ketuaWakil',function(){
  var n=H.i(5,9), ans=n*(n-1);
  return {q:'Dari '+n+' calon, berapa cara memilih 1 ketua dan 1 wakil ketua?',pilihan:H.mk(String(ans),[String(n*(n-1)/2),String(n*n),String(ans+n)]),benar:String(ans),
    bahas:'Urutan penting (ketua beda dari wakil): '+n+' × '+(n-1)+' = '+ans+'. (Kalau yang ditanya tim 2 orang, baru '+n*(n-1)/2+'.)'};
});

/* ---------- PETA qid → generator (PK) ---------- */
Object.assign(GENMAP,{
  'pk-bil-1#3':'pecahanTambah','pk-bil-1#5':'pecahanBagi','pk-bil-1#6':'pecahanKurang','pk-bil-1#7':'pecahanUrut','pk-bil-1#8':'pecahanCampuran','pk-bil-1#9':'pecahanDariBilangan',
  'pk-bil-2#3':'persenDari','pk-bil-2#6':'persenNaikTurun','pk-bil-2#7':'desimalKePecahan','pk-bil-2#8':'persenDari','pk-bil-2#9':'rasioTotal','pk-bil-2#10':'senilaiLaju',
  'pk-bil-3#3':'pangkatKali','pk-bil-3#5':'kpk','pk-bil-3#6':'akarSederhana','pk-bil-3#7':'fpb','pk-bil-3#8':'polaSelisih','pk-bil-3#9':'pangkatNegatif','pk-bil-3#10':'kpkLonceng',
  'pk-alj-1#3':'substitusiKuadrat','pk-alj-1#6':'substitusiDua','pk-alj-1#7':'distribusi','pk-alj-1#8':'bagiSuku','pk-alj-1#10':'pangkatKoefisien',
  'pk-alj-2#3':'persLinearA','pk-alj-2#5':'pertidaksamaanNeg','pk-alj-2#6':'persLinearB','pk-alj-2#7':'persLinearC','pk-alj-2#8':'pertidaksamaanPos','pk-alj-2#9':'terjemahKalimat','pk-alj-2#10':'nilaiXPlus',
  'pk-alj-3#3':'spldv','pk-alj-3#5':'spldvSub','pk-alj-3#6':'spldv','pk-alj-3#7':'bukuPulpen','pk-alj-3#8':'spldv','pk-alj-3#9':'spldv',
  'pk-alj-4#3':'kuadratFaktor','pk-alj-4#5':'kuadratLead','pk-alj-4#6':'kuadratFaktor','pk-alj-4#7':'kuadratJumlahAkar','pk-alj-4#8':'kuadratSelisihKuadrat','pk-alj-4#9':'kuadratHasilKali','pk-alj-4#10':'kuadratDariAkar',
  'pk-alj-5#3':'fungsiLinear','pk-alj-5#6':'fungsiKuadrat','pk-alj-5#7':'garisSumbuY','pk-alj-5#9':'tiketAnakDewasa','pk-alj-5#10':'biayaLinear',
  'pk-geo-1#3':'pythagoras','pk-geo-1#5':'bangunDatar','pk-geo-1#6':'sudutSegitiga','pk-geo-1#7':'bangunDatar','pk-geo-1#8':'sebangun','pk-geo-1#9':'segitigaSikuSamaKaki','pk-geo-1#10':'sudutGarisLurus',
  'pk-geo-2#3':'bangunDatar','pk-geo-2#5':'lingkaran','pk-geo-2#6':'lingkaran','pk-geo-2#7':'juring','pk-geo-2#8':'bangunDatar','pk-geo-2#9':'bangunDatar','pk-geo-2#10':'lingkaran',
  'pk-geo-3#3':'kubus','pk-geo-3#5':'jarakTitik','pk-geo-3#6':'kubus','pk-geo-3#7':'balokVolume','pk-geo-3#8':'kerucutVolume','pk-geo-3#9':'bolaLP','pk-geo-3#10':'titikTengah',
  'pk-sta-1#3':'meanData','pk-sta-1#5':'medianData','pk-sta-1#6':'dataTambahan','pk-sta-1#7':'modusData','pk-sta-1#8':'jangkauan','pk-sta-1#9':'rataGabungan','pk-sta-1#10':'medianData',
  'pk-sta-2#3':'peluangDadu','pk-sta-2#7':'peluangDadu','pk-sta-2#8':'komplemenPersen','pk-sta-2#9':'duaDaduJumlah','pk-sta-2#10':'peluangDadu',
  'pk-sta-3#3':'aturanPerkalian','pk-sta-3#5':'kombinasi','pk-sta-3#7':'permutasiBaris','pk-sta-3#8':'kombinasi','pk-sta-3#9':'pinAngka','pk-sta-3#10':'ketuaWakil'
});

/* ===== Generator PM (soal cerita) ===== */

G('diskonBertingkat',function(){
  var P=H.p([150000,200000,250000,300000]), d1=H.p([10,20,25]), d2=H.p([10,20]);
  var ans=P*(1-d1/100)*(1-d2/100);
  return {q:'Harga '+H.rp(P)+' didiskon '+d1+'%, lalu diskon lagi '+d2+'% dari harga yang sudah turun. Harga akhirnya…',
    pilihan:H.mk(H.rp(ans),[H.rp(P*(1-(d1+d2)/100)),H.rp(P*(1-d1/100)),H.rp(ans+2000)]),benar:H.rp(ans),
    bahas:'Diskon bertingkat dikali, bukan dijumlah: '+H.rp(P)+' × '+H.dec(1-d1/100)+' × '+H.dec(1-d2/100)+' = '+H.rp(ans)+'. Total diskonnya '+Math.round(100-(1-d1/100)*(1-d2/100)*100)+'%, bukan '+(d1+d2)+'%.'};
});
G('diskonPajak',function(){
  var P=H.p([180000,240000,300000,400000]), d=H.p([10,20,25]), p=H.p([5,10,11]);
  var after=P*(1-d/100), ans=after*(1+p/100);
  return {q:'Barang '+H.rp(P)+' didiskon '+d+'%, lalu dikenai pajak '+p+'% dari harga setelah diskon. Total bayar…',
    pilihan:H.mk(H.rp(ans),[H.rp(after),H.rp(P*(1-d/100+p/100)),H.rp(P*(1+p/100))]),benar:H.rp(ans),
    bahas:H.rp(P)+' × '+H.dec(1-d/100)+' = '+H.rp(after)+'. Kena pajak '+p+'%: '+H.rp(after)+' × '+H.dec(1+p/100)+' = '+H.rp(ans)+'.'};
});
G('persenKenaikan',function(){
  var a=H.p([40,50,60,80,120,150,200]), p=H.p([10,20,25,50,100,5]);
  var b=a+a*p/100, ans=p+'%';
  return {q:'Nilai naik dari '+a+' menjadi '+b+'. Persentase kenaikannya…',
    pilihan:H.mk(ans,[Math.round((b-a)/b*100)+'%',(b-a)+'%',(p+5)+'%']),benar:ans,
    bahas:'Naik '+(b-a)+', dibagi nilai AWAL ('+a+'): '+(b-a)+'/'+a+' = '+H.dec((b-a)/a)+' = '+p+'%. Pembaginya nilai awal, bukan '+b+'.'};
});
G('bungaBerbunga',function(){
  var P=H.p([1000000,2000000,500000]), r=H.p([4,5,10]), n=2;
  var ans=Math.round(P*Math.pow(1+r/100,n));
  return {q:'Tabungan '+H.rp(P)+' mendapat bunga '+r+'% per tahun (bunga berbunga). Setelah 2 tahun menjadi…',
    pilihan:H.mk(H.rp(ans),[H.rp(P*(1+2*r/100)),H.rp(P*(1+r/100)),H.rp(ans-10000)]),benar:H.rp(ans),
    bahas:'Tahun 1: ×'+H.dec(1+r/100)+'. Tahun 2: ×'+H.dec(1+r/100)+' lagi → '+H.rp(P)+' × '+H.dec(Math.pow(1+r/100,2))+' = '+H.rp(ans)+'. (Bukan '+H.rp(P*(1+2*r/100))+' — itu bunga sederhana.)'};
});
G('senilaiResep',function(){
  var n1=H.p([2,3,4,5]), per=H.p([150,200,250,100,75]), n2=H.p([6,8,10,12]);
  var g=n1*per, ans=n2*per;
  return {q:'Resep untuk '+n1+' orang butuh '+g+' g bahan. Untuk '+n2+' orang, bahan yang dibutuhkan…',
    pilihan:H.mk(ans+' g',[String(g*n2),String(ans+g),String(ans-per)]),benar:ans+' g',
    bahas:'Per orang: '+g+' ÷ '+n1+' = '+per+' g. Untuk '+n2+' orang: '+n2+' × '+per+' = '+ans+' g.'};
});
G('rasioSelisih',function(){
  var pr=H.p([[7,2],[5,3],[4,3],[7,4],[9,5],[5,2],[8,3],[7,3]]);
  var a=pr[0], b=pr[1], k=H.i(2,9), selisih=k*(a-b), ans=k*b;
  return {q:'Umur ayah : umur anak = '+a+' : '+b+'. Selisih umur mereka '+selisih+' tahun. Umur anak adalah…',
    pilihan:H.mk(ans+' tahun',[(k*a)+' tahun',(ans+k)+' tahun',(selisih+b)+' tahun']),benar:ans+' tahun',
    bahas:'Selisih '+ (a-b)+' bagian = '+selisih+' → 1 bagian = '+k+'. Anak '+b+' bagian = '+ans+' (ayah '+k*a+'). Cek selisih '+(k*a-ans)+' ✓'};
});
G('bertemu',function(){
  var v1=H.p([40,45,50,55,60]), v2=H.p([45,50,55,60,65,70]), t=H.i(1,4);
  var D=(v1+v2)*t;
  return {q:'Dua orang berjarak '+D+' km berjalan saling mendekat dengan kecepatan '+v1+' dan '+v2+' km/jam. Mereka bertemu setelah…',
    pilihan:H.mk(t+' jam',[(t+1)+' jam',(t-1>=1?t-1:t+2)+' jam',Math.round(D/(v2-v1>0?v2-v1:v2))+' jam']),benar:t+' jam',
    bahas:'Mereka saling mendekat → kecepatan dijumlah: '+v1+' + '+v2+' = '+(v1+v2)+' km/jam. Waktu = '+D+' ÷ '+(v1+v2)+' = '+t+' jam.'};
});
G('kerjaBersama',function(){
  var pr=H.p([[3,6],[4,4],[4,12],[6,6],[5,20],[12,4],[6,12],[2,2],[6,3]]);
  var t1=pr[0], t2=pr[1], t=t1*t2/(t1+t2);
  return {q:'Keran A mengisi bak sampai penuh dalam '+t1+' jam, keran B dalam '+t2+' jam. Kalau dua keran dibuka bersama, bak penuh dalam…',
    pilihan:H.mk(t+' jam',[(t1+t2)+' jam',(t+1)+' jam',Math.round((t1+t2)/2)+' jam']),benar:t+' jam',
    bahas:'1/t = 1/'+t1+' + 1/'+t2+' = '+H.fr(t1+t2,t1*t2)+' → t = '+t+' jam.'};
});
G('kecepatan',function(){
  var K=H.p([60,72,80,84,90,96,100]), T=H.p([2,2.5,3,4]);
  if(K%2!==0) K=K+1;
  var D=K*T;
  return {q:'Kereta menempuh '+D+' km dalam '+H.dec(T)+' jam. Kecepatan rata-ratanya…',
    pilihan:H.mk(K+' km/jam',[(K+8)+' km/jam',(K-6)+' km/jam',Math.round(D*T)+' km/jam']),benar:K+' km/jam',
    bahas:'K = jarak ÷ waktu = '+D+' ÷ '+H.dec(T)+' = '+K+' km/jam.'};
});
G('jarakMenit',function(){
  var pr=H.p([[12,15],[24,15],[36,20],[48,45],[60,30],[72,25],[18,20],[84,15]]);
  var v=pr[0], m=pr[1], d=v*m/60;
  return {q:'Bersepeda '+v+' km/jam selama '+m+' menit. Jarak yang ditempuh…',
    pilihan:H.mk(H.dec(d)+' km',[H.dec(v*m)+' km',H.dec(d*2)+' km',H.dec(d+5)+' km']),benar:H.dec(d)+' km',
    bahas:m+' menit = '+H.dec(m/60)+' jam. J = '+v+' × '+H.dec(m/60)+' = '+H.dec(d)+' km. (Satuan waktu harus jam.)'};
});
G('menyusul',function(){
  var pr=H.p([[4,6],[6,8],[8,10],[5,10],[6,9],[10,15],[4,8],[3,6],[6,12]]);
  var v1=pr[0], v2=pr[1], ahead=v1*2, t=ahead/(v2-v1);
  var jam=8+t;
  return {q:'Adi berangkat 06.00 dengan '+v1+' km/jam. Budi berangkat 08.00 dengan '+v2+' km/jam menyusul. Budi menyusul Adi pukul…',
    pilihan:H.mk(jam+'.00',[(jam+1)+'.00',(jam-1)+'.00',(jam+2)+'.00']),benar:jam+'.00',
    bahas:'Pukul 08.00 Adi sudah 2 jam × '+v1+' = '+ahead+' km di depan. Selisih kecepatan '+(v2-v1)+' km/jam → waktu = '+ahead+' ÷ '+(v2-v1)+' = '+t+' jam. 08.00 + '+t+' jam = '+jam+'.00.'};
});
G('lajuBensin',function(){
  var l=H.p([6,8,10,12]), dist=H.p([150,200,250,300,350,400,450]);
  var ans=Math.round(l*dist/100*10)/10;
  return {q:'Kendaraan menghabiskan '+l+' liter bensin untuk 100 km. Untuk '+dist+' km, bensin yang dibutuhkan…',
    pilihan:H.mk(H.dec(ans)+' liter',[H.dec(l*dist/10)+' liter',H.dec(ans+2)+' liter',H.dec(ans-2)+' liter']),benar:H.dec(ans)+' liter',
    bahas:l+' liter per 100 km → '+dist+' km itu '+(dist/100)+' kali 100 km → '+l+' × '+(dist/100)+' = '+H.dec(ans)+' liter.'};
});
G('duaBilangan',function(){
  var k=H.i(2,5), m=H.i(2,9), S=m*(k+1);
  return {q:'Jumlah dua bilangan '+S+'. Bilangan yang besar '+k+' kali bilangan yang kecil. Bilangan kecilnya…',
    pilihan:H.mk(String(m),[String(k*m),String(m+1),String(S-k)]),benar:String(m),
    bahas:'x + '+k+'x = '+S+' → '+(k+1)+'x = '+S+' → x = '+m+' (yang besar '+k*m+').'};
});
G('selisihUang',function(){
  var B=H.i(8,25)*1000, d=H.p([2000,3000,5000,7000]), T=2*B+d;
  return {q:'Uang Misal '+H.rp(d)+' lebih banyak dari uang Budi. Jumlah uang mereka '+H.rp(T)+'. Uang Budi…',
    pilihan:H.mk(H.rp(B),[H.rp(B+d),H.rp(T-B),H.rp(Math.round(T/2))]),benar:H.rp(B),
    bahas:'Budi = x, Misal = x + '+H.row(d)+' → 2x + '+H.row(d)+' = '+H.row(T)+' → x = '+H.rp(B)+'.'};
});
G('kaliKurang',function(){
  var k=H.p([2,3,4,5]), b=H.i(2,9), x=H.i(3,9), c=k*x-b;
  return {q:'Suatu bilangan dikali '+k+' lalu dikurangi '+b+' hasilnya '+c+'. Bilangan itu adalah…',
    pilihan:H.mk(String(x),[String(c+b),String(x+1),String(c-b>0?c-b:c+5)]),benar:String(x),
    bahas:'Terjemahkan: '+k+'x − '+b+' = '+c+' → '+k+'x = '+(c+b)+' → x = '+x+'.'};
});
G('umurDuaKali',function(){
  var B=H.i(8,14), t=H.i(3,15), A=2*B+t;
  return {q:'Umur ayah sekarang '+A+' tahun, anak '+B+' tahun. Berapa tahun lagi umur ayah menjadi 2 kali umur anak?',
    pilihan:H.mk(t+' tahun',[(t+5)+' tahun',(t-2>0?t-2:t+3)+' tahun',String(A-2*B+2)+' tahun']),benar:t+' tahun',
    bahas:'('+A+' + t) = 2('+B+' + t) → '+A+' + t = '+(2*B)+' + 2t → t = '+A+' − '+(2*B)+' = '+t+'. Cek: '+(A+t)+' dan '+(B+t)+' ✓'};
});
G('hargaJeruk',function(){
  var m=H.i(2,4), J=H.p([12000,16000,18000,20000]), M=H.i(8,18)*1000, T=m*M+J;
  return {q:'Harga '+m+' kg mangga + 1 kg jeruk = '+H.rp(T)+'. Harga 1 kg jeruk '+H.rp(J)+'. Harga 1 kg mangga…',
    pilihan:H.mk(H.rp(M),[H.rp(T-J),H.rp(Math.round((T-J)/m)+2000),H.rp(M+2000)]),benar:H.rp(M),
    bahas:m+'m + '+H.row(J)+' = '+H.row(T)+' → '+m+'m = '+H.row(T-J)+' → m = '+H.rp(M)+'.'};
});
G('campuranKadar',function(){
  var V=H.p([4,6,8,10,12]), p=H.p([10,20,25,30,40,50]), W=H.p([2,4,6,10,15,20]);
  while(V*p%(V+W)!==0){ W=W+2; if(W>40) break; }
  var ans=V*p/(V+W);
  return {q:'Larutan '+V+' liter dengan kadar '+p+'% ditambah '+W+' liter air. Kadar sekarang…',
    pilihan:H.mk(H.dec(ans)+'%',[p+'%',H.dec(ans/2)+'%',H.dec(Math.round(p*V/(V+W)*10)/10+2)+'%']),benar:H.dec(ans)+'%',
    bahas:'Zatnya tetap: '+p+'% × '+V+' L = '+H.dec(p*V/100)+' L. Volume total jadi '+(V+W)+' L → kadar = '+H.dec(p*V/100)+'/'+(V+W)+' = '+H.dec(ans)+'%.'};
});
G('kelilingPPselisih',function(){
  var l=H.i(4,12), d=H.i(2,8), K=2*(l+l+d);
  return {q:'Keliling persegi panjang '+K+' cm. Panjangnya '+d+' cm lebih dari lebarnya. Lebar persegi panjang itu…',
    pilihan:H.mk(l+' cm',[(l+d)+' cm',(l+1)+' cm',(K/4)+' cm']),benar:l+' cm',
    bahas:'Lebar x, panjang x + '+d+'. 2(x + x + '+d+') = '+K+' → 4x + '+(2*d)+' = '+K+' → x = '+l+' (panjang '+(l+d)+').'};
});
G('biayaLinearCariN',function(){
  var a=H.p([300000,400000,500000,600000]), b=H.p([100000,120000,150000,200000]), n=H.i(4,14);
  var T=a+b*n;
  return {q:'Total biaya = '+H.row(a)+' + '+H.row(b)+'n. Kalau totalnya '+H.rp(T)+', berapa n?',
    pilihan:H.mk(String(n),[String(n+2),String(n-1),String(Math.round(T/b))]),benar:String(n),
    bahas:H.row(b)+'n = '+H.row(T)+' − '+H.row(a)+' = '+H.row(b*n)+' → n = '+n+'.'};
});
G('tiketJam',function(){
  var p1=H.p([15000,20000,25000]), p2=H.p([3000,4000,5000,6000]), h=H.i(4,8);
  var ans=p1+(h-2)*p2;
  return {q:'Tiket masuk '+H.rp(p1)+' untuk 2 jam pertama, lalu '+H.rp(p2)+' tiap jam berikutnya. Total bayar kalau main '+h+' jam…',
    pilihan:H.mk(H.rp(ans),[H.rp(p1+p2*h),H.rp(ans-p2),H.rp(p1+p2*(h-1))]),benar:H.rp(ans),
    bahas:'2 jam pertama '+H.rp(p1)+'. Sisa '+(h-2)+' jam × '+H.rp(p2)+' = '+H.rp((h-2)*p2)+' → total '+H.rp(ans)+'.'};
});
G('tabelXy',function(){
  var a=H.i(2,5), b=H.i(5,15);
  var y0=b, y2=b+2*a, y4=b+4*a, y6=b+6*a;
  var ans=b+10*a;
  return {q:'Tabel: x = 0, 2, 4, 6 memberi y = '+y0+', '+y2+', '+y4+', '+y6+'. Nilai y saat x = 10 adalah…',
    pilihan:H.mk(String(ans),[String(ans+2*a),String(b+9*a),String(y6+a)]),benar:String(ans),
    bahas:'Setiap x naik 2, y naik '+(2*a)+' → y naik '+a+' per 1 x. y = '+(b?'':'')+y0+' + '+a+'x → '+y0+' + '+a+' × 10 = '+ans+'.'};
});
G('kuotaSisa',function(){
  var T=H.p([60,80,100,120,150]), d=H.p([3,4,5,6,8]), n=H.i(6,15);
  var ans=T-d*n;
  return {q:'Kuota '+T+' GB, terpakai '+d+' GB per hari. Sisa kuota setelah '+n+' hari…',
    pilihan:H.mk(ans+' GB',[(T-d*Math.round(n/2))+' GB',(ans+d)+' GB',(T-n)+' GB']),benar:ans+' GB',
    bahas:T+' − '+d+' × '+n+' = '+T+' − '+(d*n)+' = '+ans+' GB.'};
});
G('lajuGrafik',function(){
  var a=H.i(2,7), b=H.i(2,10), dx=H.p([2,3,4,5]);
  return {q:'Grafik garis lurus melewati (0, '+b+') dan ('+dx+', '+(b+a*dx)+'). Laju perubahan per x adalah…',
    pilihan:H.mk(String(a),[String(a*dx),String(b),String(a+b)]),benar:String(a),
    bahas:'('+(b+a*dx)+' − '+b+') ÷ ('+dx+' − 0) = '+(a*dx)+' ÷ '+dx+' = '+a+'.'};
});
G('persenTabel',function(){
  var A=H.i(20,60), B=H.i(15,40), C=H.i(20,50);
  var tot=A+B+C, ans=Math.round(B/tot*100);
  return {q:'Data: A = '+A+', B = '+B+', C = '+C+'. Persentase B adalah…',
    pilihan:H.mk(ans+'%',[Math.round(A/tot*100)+'%',Math.round(C/tot*100)+'%',(100-ans)+'%']),benar:ans+'%',
    bahas:'Total = '+tot+'. B = '+B+' → '+B+'/'+tot+' = '+H.dec(B/tot)+' = '+ans+'%.'};
});
G('persenSiswa',function(){
  var N=H.p([120,160,200,240,300,400,500]), p=H.p([15,20,25,30,40,50,60,75]);
  var ans=N*p/100;
  return {q:'Dari '+N+' orang, '+p+'% suka musik. Banyak orang yang suka musik…',
    pilihan:H.mk(String(ans),[String(N-ans),String(Math.round(N/p)),String(ans+N/10)]),benar:String(ans),
    bahas:p+'% × '+N+' = '+H.dec(p/100)+' × '+N+' = '+ans+'.'};
});
G('kenaikanPersenTabel',function(){
  var f=H.p([80,90,100,120,150,200]), p=H.p([10,20,25,50,60]), m=f+f*p/100;
  var m2=m+10, m3=m-10;
  return {q:'Penjualan: Januari '+f+', Februari '+m+', Maret '+m2+', April '+m3+'. Persentase kenaikan dari Januari ke Februari…',
    pilihan:H.mk(p+'%',[Math.round((m-f)/m*100)+'%',(m-f)+'%',(p+10)+'%']),benar:p+'%',
    bahas:'Naik '+(m-f)+', dibagi nilai AWAL (Januari = '+f+'): '+(m-f)+'/'+f+' = '+H.dec((m-f)/f)+' = '+p+'%.'};
});
G('sudutLingkaran',function(){
  var N=H.p([180,240,300,360,720]), s=H.p([45,60,72,90,120,135]);
  while(N*s%360!==0){ N=N+120; if(N>2000) break; }
  var ans=N*s/360;
  return {q:'Ada '+N+' siswa. Pada diagram lingkaran, sektor A bersudut '+s+'°. Banyak siswa di A…',
    pilihan:H.mk(String(ans),[String(Math.round(N/4)),String(ans+N/10),String(N-s)]),benar:String(ans),
    bahas:s+'° ÷ 360° = '+H.dec(s/360)+'. '+H.dec(s/360)+' × '+N+' = '+ans+' siswa.'};
});
G('rataHilang',function(){
  var m=H.i(30,70), n=5, v=[], s=0;
  for(var i=0;i<4;i++){ var x=m+H.i(-8,8); v.push(x); s+=x; }
  var last=m*n-s;
  return {q:'Rata-rata penjualan '+n+' hari adalah '+m+'. Empat hari pertama: '+v.join(', ')+'. Penjualan hari kelima…',
    pilihan:H.mk(String(last),[String(m),String(last+2),String(m*n)]),benar:String(last),
    bahas:'Total '+n+' hari = '+n+' × '+m+' = '+(m*n)+'. Total 4 hari = '+s+'. Hari kelima = '+(m*n)+' − '+s+' = '+last+'.'};
});
G('kaliLipat',function(){
  var a=H.p([400,500,800,1000,1200]), k=H.p([1.25,1.5,2,1.2]);
  var b=a*k;
  if(Math.round(b)!==b) return GEN['kaliLipat']();
  return {q:'Produksi tahun lalu '+H.row(a)+' ton, tahun ini '+H.row(b)+' ton. Produksi tahun ini berapa kali tahun lalu?',
    pilihan:H.mk(H.dec(k)+' kali',[H.dec(b-a>0?(b-a)/a:1)+' kali',H.dec(k+0.5)+' kali',H.dec(1/k)+' kali']),benar:H.dec(k)+' kali',
    bahas:'"Berapa kali" = bagi: '+H.row(b)+' ÷ '+H.row(a)+' = '+H.dec(k)+' kali. (Kalau ditanya selisih: '+H.row(b-a)+' ton.)'};
});
G('sisaPersen',function(){
  var N=H.p([200,250,300,360,400,500]), p1=H.p([35,40,45,50]), p2=H.p([25,30,35]);
  var rest=100-p1-p2, ans=N*rest/100;
  if(rest<10){p1=40;p2=30;rest=30;ans=N*3/10;}
  return {q:'Dari '+N+' siswa: '+p1+'% suka basket, '+p2+'% sepak bola, sisanya voli. Banyak siswa yang suka voli…',
    pilihan:H.mk(String(ans),[String(N*p1/100),String(N*p2/100),String(rest)]),benar:String(ans),
    bahas:'Sisa = 100% − '+p1+'% − '+p2+'% = '+rest+'%. '+rest+'% × '+N+' = '+ans+' siswa.'};
});
G('perkiraanProporsi',function(){
  var n=H.p([50,80,100,120,200]), a=H.i(5,Math.round(n/2)), N=H.p([300,400,500,800,1000]);
  var ans=Math.round(a/n*N);
  return {q:'Dari '+n+' orang, '+a+' pernah ke luar negeri. Dari '+N+' orang, perkiraan yang pernah ke luar negeri…',
    pilihan:H.mk(String(ans),[String(a*2),String(ans+n/5),String(N-a)]),benar:String(ans),
    bahas:'Proporsi = '+a+'/'+n+' = '+H.dec(a/n)+'. '+H.dec(a/n)+' × '+N+' = '+ans+' orang.'};
});
G('peluangBola',function(){
  var r=H.i(3,9), b=H.i(2,8);
  var tot=r+b, p=r/tot*100;
  if(Math.round(p*10)!==p*10) return GEN['peluangBola']();
  var ans=Math.round(p)+'%';
  return {q:'Kantong berisi '+r+' bola merah dan '+b+' bola biru. Peluang terambil bola merah…',
    pilihan:H.mk(ans,[Math.round(100-p)+'%',Math.round(p/2)+'%',r+'%']),benar:ans,
    bahas:'Total bola = '+r+' + '+b+' = '+tot+'. Merah '+r+' → '+r+'/'+tot+' = '+H.dec(r/tot)+' = '+ans+'.'};
});
G('peluangBolaTiga',function(){
  var r=H.i(2,5), g=H.i(3,7), b=H.i(1,4);
  var tot=r+g+b, p=g/tot*100;
  if(Math.round(p)!==p) return GEN['peluangBolaTiga']();
  var ans=p+'%';
  return {q:'Kantong berisi '+r+' bola merah, '+g+' hijau, '+b+' biru. Peluang terambil bola hijau…',
    pilihan:H.mk(ans,[Math.round(r/tot*100)+'%',Math.round(b/tot*100)+'%',Math.round(100-p)+'%']),benar:ans,
    bahas:'Total = '+tot+'. Hijau '+g+' → '+g+'/'+tot+' = '+ans+'.'};
});
G('frekuensiHarapan',function(){
  var T=H.p([120,180,240,300,360,600]);
  var ans=Math.round(T/6);
  return {q:'Dadu dilempar '+T+' kali. Perkiraan banyak munculnya angka 6…',
    pilihan:H.mk(String(ans),[String(ans*2),String(Math.round(T/2)),String(ans-10)]),benar:String(ans),
    bahas:'Peluang angka 6 = 1/6. Harapan = 1/6 × '+T+' = '+ans+'.'};
});

/* ---------- skala, pengukuran, volume ---------- */
G('skalaJarakKm',function(){
  var S=H.p([100000,200000,250000,500000]), c=H.p([2,3,4,5,6]);
  var ans=c*S/100000;
  return {q:'Peta berskala 1 : '+H.row(S)+', jarak gambar '+c+' cm. Jarak sebenarnya…',
    pilihan:H.mk(ans+' km',[(ans*10)+' km',H.dec(ans/10)+' km',ans+' m']),benar:ans+' km',
    bahas:c+' × '+H.row(S)+' = '+H.row(c*S)+' cm = '+ans+' km. (1 km = 100.000 cm.)'};
});
G('skalaPetaCm',function(){
  var S=H.p([100000,200000,250000,500000]), km=H.p([3,4,5,6,8,10,12,15]);
  var ans=km*100000/S;
  return {q:'Peta berskala 1 : '+H.row(S)+'. Jarak sebenarnya dua kota '+km+' km. Jarak pada peta…',
    pilihan:H.mk(H.dec(ans)+' cm',[H.dec(ans*10)+' cm',H.dec(ans/10)+' cm',H.dec(ans+3)+' cm']),benar:H.dec(ans)+' cm',
    bahas:km+' km = '+H.row(km*100000)+' cm. Dibagi '+H.row(S)+' = '+H.dec(ans)+' cm.'};
});
G('skalaLuasGambar',function(){
  var p=H.p([6,8,10,12]), l=H.p([4,6,8,9]), S=H.p([100,200,250,400]);
  var pc=p*100/S, lc=l*100/S;
  if(Math.round(pc*10)!==pc*10||Math.round(lc*10)!==lc*10) return GEN['skalaLuasGambar']();
  var ans=pc*lc;
  return {q:'Rumah berukuran '+p+' m × '+l+' m digambar dengan skala 1 : '+S+'. Luas rumah pada gambar…',
    pilihan:H.mk(H.dec(ans)+' cm²',[H.dec(p*l)+' cm²',H.dec(ans*2)+' cm²',H.dec(pc+lc)+' cm²']),benar:H.dec(ans)+' cm²',
    bahas:p+' m = '+H.row(p*100)+' cm → '+H.dec(pc)+' cm. '+l+' m = '+H.row(l*100)+' cm → '+H.dec(lc)+' cm. Luas gambar = '+H.dec(pc)+' × '+H.dec(lc)+' = '+H.dec(ans)+' cm².'};
});
G('skalaAsli',function(){
  var S=H.p([20,25,40,50,100,200]), c=H.p([8,10,12,15,16,18,20]);
  var m=c*S/100;
  return {q:'Model mobil panjangnya '+c+' cm dengan skala 1 : '+S+'. Panjang mobil sebenarnya…',
    pilihan:H.mk(H.dec(m)+' m',[H.dec(m*10)+' m',H.dec(m/10)+' m',H.dec(c*S)+' cm']),benar:H.dec(m)+' m',
    bahas:c+' × '+S+' = '+H.row(c*S)+' cm = '+H.dec(m)+' m.'};
});
G('sebangunBayangan',function(){
  var h=H.i(3,12), b=H.i(2,8), b2=H.i(2,8);
  var h2=h*b2/b;
  if(Math.round(h2*10)!==h2*10) return GEN['sebangunBayangan']();
  return {q:'Pohon tinggi '+h+' m punya bayangan '+b+' m. Pada saat yang sama, tiang yang bayangannya '+b2+' m tingginya…',
    pilihan:H.mk(H.dec(h2)+' m',[H.dec(h+b2-b)+' m',H.dec(h2+1)+' m',H.dec(h-b2)+' m']),benar:H.dec(h2)+' m',
    bahas:h+'/'+b+' = x/'+b2+' → kali silang: '+b+'x = '+(h*b2)+' → x = '+H.dec(h2)+' m.'};
});
G('volumeLiter',function(){
  var p=H.i(2,6), l=H.i(2,5), t=H.p([0.5,1,1.5,2,3]);
  var V=p*l*t;
  return {q:'Bak berukuran '+p+' m × '+l+' m × '+H.dec(t)+' m. Volumenya dalam liter…',
    pilihan:H.mk(H.row(V*1000)+' liter',[H.row(V*100)+' liter',H.row(V*10)+' liter',H.row(V)+' liter']),benar:H.row(V*1000)+' liter',
    bahas:'Volume = '+p+' × '+l+' × '+H.dec(t)+' = '+H.dec(V)+' m³. 1 m³ = 1.000 liter → '+H.row(V*1000)+' liter.'};
});
G('kebutuhanCat',function(){
  var p=H.p([3,4,5,6,8]), l=H.p([3,4,5,6]), c=H.p([6,8,10,12]);
  var area=p*l, n=Math.ceil(area/c);
  return {q:'Dinding '+p+' m × '+l+' m. Satu kaleng cat cukup '+c+' m². Kaleng paling sedikit yang harus dibeli…',
    pilihan:H.mk(n+' kaleng',[(n-1>0?n-1:n+1)+' kaleng',(n+1)+' kaleng',H.dec(area/c)+' kaleng']),benar:n+' kaleng',
    bahas:'Luas = '+p+' × '+l+' = '+area+' m². '+area+' ÷ '+c+' = '+H.dec(area/c)+' → dibulatkan KE ATAS jadi '+n+' kaleng.'};
});
G('balokVolumeCm',function(){
  var p=H.p([40,50,60]), l=H.p([30,40,50]), t=H.p([20,25,30]);
  var V=p*l*t;
  return {q:'Kardus berukuran '+p+' cm × '+l+' cm × '+t+' cm. Volumenya…',
    pilihan:H.mk(H.row(V)+' cm³',[H.row(V/10)+' cm³',H.row(V*2)+' cm³',H.row(2*(p*l+p*t+l*t))+' cm²']),benar:H.row(V)+' cm³',
    bahas:'V = '+p+' × '+l+' × '+t+' = '+H.row(V)+' cm³.'};
});
G('volumeSebagian',function(){
  var p=H.p([4,5,6,8]), l=H.p([3,4,5]), t=H.p([2,3]), frac=H.p([[3,4,'tiga perempat'],[1,2,'setengah'],[2,3,'dua per tiga']]);
  var V=p*l*t, ans=V*frac[0]/frac[1]*1000;
  if(Math.round(ans)!==ans) return GEN['volumeSebagian']();
  return {q:'Kolam '+p+' m × '+l+' m × '+t+' m terisi air '+frac[2]+'nya. Banyak air dalam liter…',
    pilihan:H.mk(H.row(ans)+' liter',[H.row(V*1000)+' liter',H.row(ans/2)+' liter',H.row(ans*10)+' liter']),benar:H.row(ans)+' liter',
    bahas:'Volume penuh = '+V+' m³. '+frac[2]+' dari '+V+' = '+H.dec(V*frac[0]/frac[1])+' m³ = '+H.row(ans)+' liter.'};
});
G('kubusLP',function(){
  var s=H.i(8,20);
  return {q:'Dus berbentuk kubus dengan rusuk '+s+' cm akan dilapisi kertas. Luas kertas minimal…',
    pilihan:H.mk(H.row(6*s*s)+' cm²',[H.row(s*s)+' cm²',H.row(4*s*s)+' cm²',H.row(s*s*s)+' cm²']),benar:H.row(6*s*s)+' cm²',
    bahas:'Luas permukaan kubus = 6s² = 6 × '+s+'² = '+H.row(6*s*s)+' cm².'};
});
G('akuariumAir',function(){
  var p=H.p([40,60,80]), l=H.p([20,30,40]), t=H.p([30,40,50]), w=H.p([15,20,25,30]);
  if(w>=t) w=t-10;
  var V=p*l*w;
  return {q:'Akuarium '+p+' cm × '+l+' cm × '+t+' cm diisi air sampai ketinggian '+w+' cm. Volume air…',
    pilihan:H.mk(H.dec(V/1000)+' liter',[H.dec(p*l*t/1000)+' liter',H.dec(V/100)+' liter',H.dec(V/1000+10)+' liter']),benar:H.dec(V/1000)+' liter',
    bahas:'Pakai tinggi AIR ('+w+' cm), bukan tinggi akuarium: '+p+' × '+l+' × '+w+' = '+H.row(V)+' cm³ = '+H.dec(V/1000)+' liter.'};
});
G('skalaVolume',function(){
  var k=H.p([2,3,4]);
  var ans=k*k*k;
  return {q:'Sebuah kolam diperbesar sehingga semua ukurannya jadi '+k+' kali. Volumenya menjadi… kali semula.',
    pilihan:H.mk(ans+' kali',[k+' kali',(k*k)+' kali',(ans+k)+' kali']),benar:ans+' kali',
    bahas:'Semua panjang ×'+k+' → volume ×'+k+'³ = '+ans+' kali. (Luas permukaannya ×'+k*k+'.)'};
});

/* ---------- peta qid → generator (PM) ---------- */
Object.assign(GENMAP,{
  'pm-bil-1#3':'diskonBertingkat','pm-bil-1#5':'rasioSelisih','pm-bil-1#6':'diskonPajak','pm-bil-1#7':'persenKenaikan','pm-bil-1#8':'bungaBerbunga','pm-bil-1#9':'senilaiResep',
  'pm-bil-2#3':'bertemu','pm-bil-2#5':'kerjaBersama','pm-bil-2#6':'kecepatan','pm-bil-2#7':'jarakMenit','pm-bil-2#8':'jarakMenit','pm-bil-2#9':'menyusul','pm-bil-2#10':'lajuBensin',
  'pm-geo-1#3':'skalaJarakKm','pm-geo-1#5':'sebangunBayangan','pm-geo-1#6':'skalaPetaCm','pm-geo-1#7':'skalaLuasGambar','pm-geo-1#8':'skalaAsli','pm-geo-1#9':'skalaLuasGambar',
  'pm-geo-2#3':'volumeLiter','pm-geo-2#5':'kebutuhanCat','pm-geo-2#6':'balokVolumeCm','pm-geo-2#7':'volumeSebagian','pm-geo-2#8':'kubusLP','pm-geo-2#9':'akuariumAir','pm-geo-2#10':'skalaVolume',
  'pm-alj-1#3':'duaBilangan','pm-alj-1#5':'selisihUang','pm-alj-1#6':'kaliKurang','pm-alj-1#7':'umurDuaKali','pm-alj-1#8':'hargaJeruk','pm-alj-1#9':'campuranKadar','pm-alj-1#10':'kelilingPPselisih',
  'pm-alj-2#3':'biayaLinearCariN','pm-alj-2#5':'tabelLinear','pm-alj-2#6':'tiketJam','pm-alj-2#7':'tabelXy','pm-alj-2#8':'kuotaSisa','pm-alj-2#9':'lajuGrafik',
  'pm-data-1#3':'persenTabel','pm-data-1#5':'persenSiswa','pm-data-1#6':'kenaikanPersenTabel','pm-data-1#7':'sudutLingkaran','pm-data-1#8':'rataHilang','pm-data-1#9':'kaliLipat','pm-data-1#10':'sisaPersen',
  'pm-data-2#3':'perkiraanProporsi','pm-data-2#5':'peluangBola','pm-data-2#6':'persenSiswa','pm-data-2#7':'peluangBolaTiga','pm-data-2#8':'frekuensiHarapan','pm-data-2#10':'perkiraanProporsi'
});

/* ===== Tambahan materi: modulo, barisan & deret, kuartil ===== */
function G(n,f){ GEN[n]=f; }
var GMAP=window.GENMAP||(window.GENMAP={});

G('modulo',function(){
  var b=H.i(3,9), q=H.i(4,20), r=H.i(1,b-1), a=q*b+r;
  return {q:'Sisa '+a+' dibagi '+b+' adalah…',pilihan:H.mk(String(r),[String(q),String(b-r),String(r+b),String(a%7)]),benar:String(r),
    bahas:b+' × '+q+' = '+(q*b)+' (yang paling dekat di bawah '+a+'). '+a+' − '+(q*b)+' = '+r+'. Jadi '+a+' = '+b+' × '+q+' sisa '+r+'.'};
});
G('hariNanti',function(){
  var h=['Senin','Selasa','Rabu','Kamis','Jumat','Sabtu','Minggu'], i=H.i(0,6), n=H.i(23,140);
  if(n%7===0) n=n+1;
  var sisa=n%7, ans=h[(i+sisa)%7];
  var others=h.filter(function(x){return x!==ans;});
  return {q:'Hari ini hari '+h[i]+'. '+n+' hari lagi hari apa?',pilihan:H.mk(ans,others.slice(0,3)),benar:ans,
    bahas:'Pola berulang tiap 7 hari → pakai sisa: '+n+' ÷ 7 = '+Math.floor(n/7)+' sisa '+sisa+'. '+h[i]+' + '+sisa+' hari = '+ans+'.'};
});
G('sisaPangkat',function(){
  var n=H.i(4,20), cyc=[2,4,3,1], ans=cyc[(n-1)%4];
  var opts=cyc.map(function(x){return String(x);}).filter(function(x){return x!==String(ans);});
  return {q:'Sisa pembagian 2'+H.sup(n)+' oleh 5 adalah…',pilihan:H.mk(String(ans),opts),benar:String(ans),
    bahas:'Sisa 2 pangkat oleh 5 berulang tiap 4: 2, 4, 3, 1 (2, 4, 8→3, 16→1, 32→2 …). '+n+' ÷ 4 = '+Math.floor(n/4)+' sisa '+(n%4===0?4:n%4)+' → ambil suku ke-'+(n%4===0?4:n%4)+' dari pola: '+ans+'.'};
});
G('barisanArit',function(){
  var a=H.i(1,9), b=H.i(2,7), n=H.i(6,15), ans=a+(n-1)*b;
  return {q:'Barisan '+a+', '+(a+b)+', '+(a+2*b)+', … Suku ke-'+n+' adalah…',pilihan:H.mk(String(ans),[String(a+n*b),String(a+(n-1)*b+1),String(ans-b),String(ans+b)]),benar:String(ans),
    bahas:'Beda = '+(a+b)+' − '+a+' = '+b+'. Un = a + (n−1)b = '+a+' + '+(n-1)+' × '+b+' = '+ans+'.'};
});
G('barisanGeom',function(){
  var a=H.i(2,5), r=H.p([2,3]), n=H.i(4,6), ans=a*Math.pow(r,n-1);
  return {q:'Barisan '+a+', '+(a*r)+', '+(a*r*r)+', … Suku ke-'+n+' adalah…',pilihan:H.mk(String(ans),[String(a*Math.pow(r,n)),String(a*r*(n-1)),String(ans*r)]),benar:String(ans),
    bahas:'Rasio = '+(a*r)+' ÷ '+a+' = '+r+'. Un = a × r^(n−1) = '+a+' × '+r+H.sup(n-1)+' = '+ans+'.'};
});
G('jumlahArit',function(){
  var a=H.i(1,8), b=H.i(2,6), n=H.p([5,6,8,10]), ans=Math.round(n*(2*a+(n-1)*b)/2);
  return {q:'Jumlah '+n+' suku pertama barisan '+a+', '+(a+b)+', '+(a+2*b)+', … adalah…',pilihan:H.mk(String(ans),[String(a+(n-1)*b),String(ans*2),String(ans+b)]),benar:String(ans),
    bahas:'Sn = n/2 × (2a + (n−1)b) = '+n+'/2 × ('+(2*a)+' + '+(n-1)+'×'+b+') = '+(n/2)+' × '+(2*a+(n-1)*b)+' = '+ans+'.'};
});
G('jumlahGeom',function(){
  var a=H.p([2,3]), r=H.p([2,3]), n=H.i(4,6), ans=a*(Math.pow(r,n)-1)/(r-1);
  return {q:'Jumlah '+n+' suku pertama barisan '+a+', '+(a*r)+', '+(a*r*r)+', … adalah…',pilihan:H.mk(String(ans),[String(a*Math.pow(r,n)),String(ans/(r-1)),String(a*r*(n-1))]),benar:String(ans),
    bahas:'Sn = a(rⁿ − 1)/(r − 1) = '+a+'('+r+H.sup(n)+' − 1)/'+(r-1)+' = '+ans+'.'};
});
H.data7=function(){ var v=[]; while(v.length<7){ var x=H.i(2,40); if(v.indexOf(x)<0) v.push(x); } return v.sort(function(p,q){return p-q;}); };
G('kuartilQ1',function(){
  var v=H.data7();
  return {q:'Kuartil pertama (Q1) dari data '+v.join(', ')+' adalah…',pilihan:H.mk(String(v[1]),[String(v[2]),String(v[3]),String(v[0]),String(v[5])]),benar:String(v[1]),
    bahas:'7 data terurut: '+v.join(', ')+'. Q2 (median) = data ke-4 = '+v[3]+'. Q1 = median 3 data bawah ('+v.slice(0,3).join(', ')+') = '+v[1]+'.'};
});
G('kuartilQ3',function(){
  var v=H.data7();
  return {q:'Kuartil ketiga (Q3) dari data '+v.join(', ')+' adalah…',pilihan:H.mk(String(v[5]),[String(v[4]),String(v[3]),String(v[6])]),benar:String(v[5]),
    bahas:'7 data terurut: '+v.join(', ')+'. Q3 = median 3 data atas ('+v.slice(4).join(', ')+') = '+v[5]+'.'};
});
G('jik',function(){
  var v=H.data7(), ans=v[5]-v[1];
  return {q:'Jangkauan interkuartil (Q3 − Q1) dari data '+v.join(', ')+' adalah…',pilihan:H.mk(String(ans),[String(v[6]-v[0]),String(v[3]-v[1]),String(ans+2)]),benar:String(ans),
    bahas:'Q1 = '+v[1]+', Q3 = '+v[5]+' → JIK = '+v[5]+' − '+v[1]+' = '+ans+'. (Jangkauan biasa = '+v[6]+' − '+v[0]+' = '+(v[6]-v[0])+'.)'};
});
G('simpanganKuartil',function(){
  var v=H.data7(), jik=v[5]-v[1], ans=H.dec(jik/2);
  return {q:'Simpangan kuartil dari data '+v.join(', ')+' adalah…',pilihan:H.mk(ans+'',[H.dec(jik),H.dec(jik/2+1),String(jik)]),benar:ans,
    bahas:'Q3 − Q1 = '+v[5]+' − '+v[1]+' = '+jik+'. Simpangan kuartil = ½ × '+jik+' = '+ans+'.'};
});

Object.assign(GMAP,{
  'pk-bil-4#3':'modulo','pk-bil-4#5':'hariNanti','pk-bil-4#6':'modulo','pk-bil-4#7':'hariNanti','pk-bil-4#8':'sisaPangkat','pk-bil-4#9':'modulo',
  'pk-alj-6#3':'barisanArit','pk-alj-6#5':'barisanGeom','pk-alj-6#6':'barisanArit','pk-alj-6#7':'barisanGeom','pk-alj-6#8':'jumlahArit','pk-alj-6#9':'jumlahGeom',
  'pk-sta-4#3':'kuartilQ1','pk-sta-4#5':'jik','pk-sta-4#6':'kuartilQ1','pk-sta-4#7':'kuartilQ3','pk-sta-4#8':'jik','pk-sta-4#9':'simpanganKuartil'
});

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


var KEY='snbt700-v1', DAY=86400000;
var S={lessons:{},log:{},uji:{},streak:{hari:0,tgl:''},skills:{},pros:{}};
try{var raw=localStorage.getItem(KEY); if(raw){var p=JSON.parse(raw); for(var k in p) S[k]=p[k];}}catch(e){}
function save(){try{localStorage.setItem(KEY,JSON.stringify(S));}catch(e){}}

var LESSONS=[];
window.MODUL.forEach(function(m){
  m.pelajaran.forEach(function(pl,i){ LESSONS.push(Object.assign({},pl,{modul:m,idx:i})); });
});
var QMAP={};
LESSONS.forEach(function(les){
  les.langkah.forEach(function(st,i){
    if(st.t==='cek'||st.t==='soal'){
      if(typeof st.benar==='string'){ st.benar=st.pilihan.indexOf(st.benar); }
      var qid=les.id+'#'+i; st.qid=qid;
      QMAP[qid]={qid:qid,q:st.q,pilihan:st.pilihan,benar:st.benar,bahas:st.bahas,lessonId:les.id,modulId:les.modul.id,judul:les.judul};
    }
  });
});

function fmt(s){
  if(s===null||s===undefined) return '';
  return String(s).replace(/\\frac\{([^{}]+)\}\{([^{}]+)\}/g,function(m,a,b){
    return '<span class="frac"><span class="fn">'+a+'</span><span class="fd">'+b+'</span></span>';
  });
}
function materialize(qid){
  var src=QMAP[qid]||{q:'',pilihan:['-'],benar:0,bahas:''};
  var o=null;
  if(window.GENMAP&&window.GEN&&GENMAP[qid]&&GEN[GENMAP[qid]]){
    try{ o=GEN[GENMAP[qid]](); }catch(err){ o=null; }
  }
  if(!o) o={q:src.q,pilihan:src.pilihan.slice(),benar:src.benar,bahas:src.bahas};
  var bt=(typeof o.benar==='number')?o.pilihan[o.benar]:o.benar;
  var opts=shuffle((o.pilihan||[]).slice());
  if(opts.indexOf(bt)<0 || opts.length<2){ opts=(o.pilihan||[]).slice(); }
  return {qid:qid,q:o.q,pilihan:opts,benar:opts.indexOf(bt),bt:bt,bahas:o.bahas};
}
var app=document.getElementById('app'); var L=null,U=null,R=null;

function go(x){ var h='#/'+x; if(location.hash===h){router();} else location.hash=h; }
function tandaiHari(){
  var t=new Date().toDateString(); if(S.streak.tgl===t) return;
  var y=new Date(Date.now()-DAY).toDateString();
  S.streak.hari=(S.streak.tgl===y)?((S.streak.hari||1)+1):1;
  S.streak.tgl=t; save();
}
function dueList(){
  return Object.keys(S.log).map(function(k){return S.log[k];})
    .filter(function(e){return !e.due||e.due<=Date.now();})
    .sort(function(a,b){return (a.due||0)-(b.due||0);});
}
var INTERVAL=[1,3,7,14,30,60];
function dueSkills(){ return Object.keys(S.skills||{}).filter(function(k){return S.skills[k].due<=Date.now();}).sort(function(a,b){return S.skills[a].due-S.skills[b].due;}); }
function lesById(id){ return LESSONS.filter(function(l){return l.id===id;})[0]; }
function skillPass(id){ var k=S.skills[id]||{fase:0,lulus:0,gagal:0}; k.fase=Math.min((k.fase||0)+1,INTERVAL.length-1); k.lulus=(k.lulus||0)+1; k.gagal=0; k.due=Date.now()+INTERVAL[k.fase]*DAY; k.last=Date.now(); S.skills[id]=k; save(); }
function skillFail(id){ var k=S.skills[id]||{fase:0,lulus:0,gagal:0}; k.fase=0; k.gagal=(k.gagal||0)+1; k.due=Date.now()+DAY; k.last=Date.now(); S.skills[id]=k; save(); }
function badge(id,n){var el=document.getElementById(id); if(!el)return; el.textContent=n; el.className='badge'+(n?'':' zero');}
function refresh(){
  var selesai=LESSONS.filter(function(l){return S.lessons[l.id]&&S.lessons[l.id].selesai;}).length;
  var pct=LESSONS.length?Math.round(100*selesai/LESSONS.length):0;
  document.getElementById('prog').style.width=pct+'%';
  badge('bDue',dueList().length); badge('bLog',Object.keys(S.log).length); badge('bCek',dueSkills().length);
  document.getElementById('foot').innerHTML='Progres '+selesai+'/'+LESSONS.length+' pelajaran · prosedur hafal '+Object.keys(S.pros||{}).length+' · streak '+S.streak.hari+' hari · <a href="#/panduan">Cara pakai</a> · <a href="javascript:resetSemua()">Reset progres</a>';
}
function resetSemua(){
  if(confirm('Hapus semua progres, log salah, dan riwayat?')){ try{localStorage.removeItem(KEY);}catch(e){} location.reload(); }
}

/* ---------------- HOME ---------------- */
function viewHome(){
  var selesai=LESSONS.filter(function(l){return S.lessons[l.id]&&S.lessons[l.id].selesai;}).length;
  var nxt=LESSONS.filter(function(l){return !(S.lessons[l.id]&&S.lessons[l.id].selesai);})[0];
  var due=dueList();
  var ds=dueSkills();
  var lemah=Object.keys(S.skills||{}).filter(function(k){return (S.skills[k].gagal||0)>=2;});
  var atas='';
  if(ds.length){
    var l0=lesById(ds[0]);
    atas+='<div class="card" style="border-left:4px solid var(--blue)"><b>Cek prosedur jatuh tempo: '+ds.length+'</b>'+
       '<div class="hint">Prosedur yang lu pelajari beberapa hari lalu dicek lagi — angka baru, tanpa lihat catatan.'+(l0?' Sekarang: <b>'+l0.judul+'</b>':'')+'</div>'+
       '<div class="foot"><button class="btn" onclick="go(\'cek/'+ds[0]+'\')">Cek prosedur (3 soal) →</button></div></div>';
  }
  if(lemah.length){ var l1=lesById(lemah[0]);
    atas+='<div class="card" style="border-left:4px solid var(--no)"><b>Sering lupa: '+(l1?l1.judul:lemah[0])+'</b><div class="hint">Sudah 2 kali gagal cek prosedur. Ulangi pelajarannya dulu sebelum lanjut ke topik baru.</div><div class="foot"><button class="btn ghost" onclick="go(\'pelajaran/'+lemah[0]+'\')">Ulangi pelajaran →</button></div></div>';
  }
  var h=atas+'<div class="card hero">';
  if(nxt){
    h+='<div class="bt">Lanjut belajar</div><div style="font-size:20px;font-weight:700;letter-spacing:-.3px">'+nxt.judul+'</div>'+
       '<div class="hint">'+nxt.modul.grup+' · '+nxt.modul.nama+' · pelajaran ke-'+(nxt.idx+1)+' · '+nxt.langkah.filter(function(s){return s.t==='cek'||s.t==='soal';}).length+' soal</div>'+
       '<div class="foot"><button class="btn" onclick="go(\'pelajaran/'+nxt.id+'\')">Mulai sekarang →</button></div>';
  } else {
    h+='<div class="bt">Semua pelajaran selesai</div><div style="font-size:18px;font-weight:600">Sekarang uji campuran tiap topik.</div>';
  }
  h+='</div>';
  if(due.length){
    h+='<div class="card" style="border-left:4px solid var(--amb)"><b>Review hari ini: '+due.length+' soal</b>'+
       '<div class="hint">Ini soal yang pernah lu salah. Ngulang yang salah itu yang bikin nilai naik — bukan nambah soal baru.</div>'+
       '<div class="foot"><button class="btn ghost" onclick="go(\'review\')">Kerjakan review →</button></div></div>';
  }
  h+='<div class="grid2">'+
     '<div class="stat"><b>'+selesai+'/'+LESSONS.length+'</b><small>pelajaran lulus (skor ≥ 80%)</small></div>'+
     '<div class="stat"><b>'+Object.keys(S.log).length+'</b><small>soal ada di Log Salah</small></div>'+
     '<div class="stat"><b>'+S.streak.hari+'</b><small>hari berturut-turut belajar</small></div>'+
     '<div class="stat"><b>'+Object.keys(S.pros||{}).length+'/'+Object.keys(window.PROSEDUR||{}).length+'</b><small>prosedur hafal (urutan langkah)</small></div>'+
     '</div>';

  var grup=['PANDUAN','PK','PM'], gjudul={PANDUAN:'Panduan — cara belajar (baca ini dulu, 3 menit)',PK:'PK — Pengetahuan Kuantitatif (20 soal, 20 menit)',PM:'PM — Penalaran Matematika (20 soal, 42 menit)'};
  grup.forEach(function(g){
    h+='<h2>'+gjudul[g]+'</h2>';
    window.MODUL.filter(function(m){return m.grup===g;}).forEach(function(m){
      var done=m.pelajaran.filter(function(pl){return S.lessons[pl.id]&&S.lessons[pl.id].selesai;}).length;
      var uj=S.uji[m.id];
      h+='<div class="card"><div class="modhead"><div><div class="nama">'+m.nama+'</div><div class="cat">'+m.catatan+'</div></div>'+
         '<div class="pill'+(done===m.pelajaran.length?' ok':'')+'">'+done+'/'+m.pelajaran.length+'</div></div><div>';
      m.pelajaran.forEach(function(pl,i){
        var st=S.lessons[pl.id]||{};
        var cls='lessonrow'+(st.selesai?' done':'');
        h+='<div class="'+cls+'" onclick="go(\'pelajaran/'+pl.id+'\')"><div class="num">'+(st.selesai?'✓':(i+1))+'</div>'+
           '<div><div class="ttl">'+pl.judul+'</div><div class="meta">'+(st.skor?('skor '+st.skor+'%'):pl.sub||'')+'</div></div>'+
           '<div class="go">'+(st.selesai?'ulangi':'buka')+' →</div></div>';
      });
      h+='</div>';
      if(done===m.pelajaran.length){
        h+='<div class="foot"><button class="btn ghost sm" onclick="go(\'uji/'+m.id+'\')">Uji topik: 10 soal campuran'+(uj?' (terbaik '+uj.skor+'%)':'')+'</button></div>';
      }
      h+='</div>';
    });
  });
  app.innerHTML=h; window.scrollTo(0,0);
}

/* ---------------- PELAJARAN ---------------- */
function openLesson(id){
  var les=LESSONS.filter(function(x){return x.id===id;})[0];
  if(!les){go('');return;}
  L={les:les,ptr:0,ans:{},first:{},rev:{},mat:{}};
  tandaiHari(); refresh(); renderLesson(false);
}
function revStep(i){ L.rev[i]=(L.rev[i]||0)+1; renderLesson(true); }
function pick(k){
  if(!L) return; var i=L.ptr, st=L.les.langkah[i]; if(!st||(st.t!=='cek'&&st.t!=='soal')) return;
  if(L.ans[i]&&L.ans[i].ok) return;
  if(!L.mat[i]) L.mat[i]=materialize(st.qid);
  var m=L.mat[i], ok=(k===m.benar);
  if(L.first[i]===undefined) L.first[i]=ok;
  L.ans[i]={k:k,ok:ok};
  if(!ok){
    var e=S.log[st.qid]||{};
    e.qid=st.qid; e.q=m.q; e.pilihan=m.pilihan; e.benar=m.benar; e.bahas=m.bahas;
    e.lessonId=L.les.id; e.judul=L.les.judul; e.modul=L.les.modul.nama;
    e.jawab=k; e.tgl=Date.now(); e.due=Date.now()+DAY; e.fase=0; e.ulang=(e.ulang||0)+1;
    S.log[st.qid]=e; save(); refresh();
  }
  renderLesson(true);
}
function stepNext(){
  if(!L) return;
  L.ptr++;
  if(L.ptr>=L.les.langkah.length){ openProsedur(L.les,true); return; }
  renderLesson(true);
}
function stepHTML(i){
  var st=L.les.langkah[i], a=L.ans[i], h='';
  if(st.t==='p') return '<div class="step s-p"><p>'+fmt(st.isi)+'</p></div>';
  if(st.t==='box') return '<div class="step box"><div class="bt">'+(st.judul||'Catatan')+'</div>'+fmt(st.isi)+'</div>';
  if(st.t==='contoh'){
    var n=L.rev[i]||0;
    h+='<div class="step contoh"><div class="bt">Contoh'+(st.judul?' · '+st.judul:'')+'</div><div class="q">'+fmt(st.soal)+'</div><ol class="rng">';
    for(var j=0;j<n;j++) h+='<li>'+fmt(st.langkah[j])+'</li>';
    h+='</ol>';
    if(n<st.langkah.length) h+='<button class="btn ghost sm" onclick="revStep('+i+')">Lihat langkah '+(n+1)+' dari '+st.langkah.length+'</button>';
    else h+='<div class="jawab">Jawaban: <b>'+fmt(st.jawab)+'</b></div>';
    return h+'</div>';
  }
  var m=L.mat[i]; if(!m){ m=materialize(st.qid); L.mat[i]=m; }
  h+='<div class="step '+(st.t==='cek'?'cek':'soal')+'" id="step-'+i+'"><div class="tag">'+(st.t==='cek'?'Cek paham':'Latihan')+'</div><div class="q">'+fmt(m.q)+'</div><div class="opts">';
  m.pilihan.forEach(function(o,k){
    var cls='opt';
    if(a){ if(k===m.benar) cls+=' ok'; else if(k===a.k) cls+=' no'; }
    h+='<button class="'+cls+'"'+(a&&a.ok?' disabled':'')+' onclick="pick('+k+')">'+fmt(o)+'</button>';
  });
  h+='</div>';
  if(a){
    if(a.ok) h+='<div class="fb ok"><b>Benar.</b> '+fmt(m.bahas)+'</div>';
    else h+='<div class="fb no"><b>Belum tepat.</b> '+fmt(m.bahas)+'<br>Baca lagi, lalu <b>coba lagi</b> — pilih jawaban yang benar.</div>';
  }
  return h+'</div>';
}
function renderLesson(scroll){
  var les=L.les;
  var totalSteps=les.langkah.length;
  var qTotal=les.langkah.filter(function(s){return s.t==='cek'||s.t==='soal';}).length;
  var h='<div class="crumb">'+les.modul.grup+' · '+les.modul.nama+' · pelajaran '+(les.idx+1)+'/'+les.modul.pelajaran.length+' · '+qTotal+' soal</div>'+
        '<h1>'+les.judul+'</h1>'+
        '<div class="hint">Ikuti urut dari atas. Tiap pertanyaan harus dijawab benar dulu untuk lanjut. Kalau salah, baca penjelasannya lalu coba lagi.</div>'+
        '<div class="steps" id="steps">';
  for(var i=0;i<=Math.min(L.ptr,totalSteps-1);i++) h+=stepHTML(i);
  h+='</div>';
  if(L.ptr<totalSteps){
    var st=les.langkah[L.ptr], isQ=(st.t==='cek'||st.t==='soal');
    if(!isQ||(L.ans[L.ptr]&&L.ans[L.ptr].ok)) h+='<div class="foot"><button class="btn" onclick="stepNext()">Lanjut →</button></div>';
  }
  app.innerHTML=h;
  if(scroll) window.scrollTo({top:document.body.scrollHeight,behavior:'smooth'});
  else window.scrollTo(0,0);
  refresh();
}
function finishLesson(){
  var les=L.les;
  var qs=les.langkah.map(function(s,i){return {s:s,i:i};}).filter(function(x){return x.s.t==='cek'||x.s.t==='soal';});
  var benar=qs.filter(function(x){return L.first[x.i];}).length;
  var skor=Math.round(100*benar/qs.length);
  var prev=S.lessons[les.id]||{};
  if(skor>=80){ S.lessons[les.id]={selesai:true,skor:Math.max(skor,prev.skor||0),tgl:Date.now()}; }
  else if(!prev.selesai){ S.lessons[les.id]={selesai:false,skor:skor,tgl:Date.now()}; }
  if(skor>=80 && window.PROSEDUR && PROSEDUR[les.id]){
    var kk=S.skills[les.id]; if(!kk){ S.skills[les.id]={fase:0,due:Date.now()+DAY,lulus:0,gagal:0}; } else { kk.due=Date.now()+DAY; }
  }
  save();
  var need=Math.ceil(qs.length*0.8);
  var idx=LESSONS.map(function(x){return x.id;}).indexOf(les.id);
  var nxt=LESSONS[idx+1];
  var h='<div class="card hero"><div class="bt">Selesai · '+les.judul+'</div><div class="bigres">'+skor+'%</div>'+
        '<div class="hint">'+benar+' benar dari '+qs.length+' soal (percobaan pertama)</div>';
  if(skor>=80){
    h+='<p><b>Lulus.</b> Targetnya '+need+' dari '+qs.length+' — lu sudah lewat. Dua hal akan balik lagi: soal yang tadi salah (menu Review) dan <b>prosedur topik ini</b> (menu Cek prosedur — besok, lalu 3, 7, 14, 30 hari lagi, pakai angka baru).</p>';
    if(nxt) h+='<div class="foot"><button class="btn" onclick="go(\'pelajaran/'+nxt.id+'\')">Lanjut: '+nxt.judul+' →</button>'+(window.PROSEDUR&&PROSEDUR[les.id]?'<button class="btn ghost" onclick="go(\'drill/les:'+les.id+'\')">Drill topik ini</button>':'')+'<button class="btn ghost" onclick="go(\'\')">Beranda</button></div>';
    else h+='<div class="foot"><button class="btn" onclick="go(\'\')">Ke beranda</button></div>';
  } else {
    h+='<p><b>Belum lulus.</b> Targetnya '+need+' dari '+qs.length+'. Jangan lanjut dulu — ulangi pelajaran ini. Baca lagi bagian yang tadi bikin salah, lalu kerjakan ulang.</p>'+
       '<div class="foot"><button class="btn" onclick="go(\'pelajaran/'+les.id+'\')">Ulangi pelajaran ini</button>'+
       (nxt?'<button class="btn ghost" onclick="go(\'pelajaran/'+nxt.id+'\')">Lanjut saja (tidak disarankan)</button>':'')+'</div>';
  }
  h+='</div>';
  if(Object.keys(S.log).length) h+='<p class="muted">Yang tadi salah sudah masuk <a href="#/log">Log Salah</a>. Jangan dihapus sampai lu bisa kerjain lagi tanpa lihat.</p>';
  app.innerHTML=h; window.scrollTo(0,0); refresh();
}

/* ---------------- UJI TOPIK ---------------- */
function shuffle(a){for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1));var t=a[i];a[i]=a[j];a[j]=t;}return a;}
function openUji(mid){
  var m=window.MODUL.filter(function(x){return x.id===mid;})[0]; if(!m){go('');return;}
  var pool=[];
  m.pelajaran.forEach(function(pl){ pl.langkah.forEach(function(st){ if(st.t==='cek'||st.t==='soal') pool.push(st.qid); }); });
  var qids=shuffle(pool.slice()).slice(0,Math.min(10,pool.length));
  U={m:m,qs:qids.map(function(q){return materialize(q);}),i:0,benar:0,chosen:null,log:[]};
  tandaiHari(); renderUji();
}
function ujiPick(k){
  if(!U||U.chosen!==null) return;
  var it=U.qs[U.i]; U.chosen=k; var ok=(k===it.benar);
  if(ok) U.benar++; U.log.push({qid:it.qid,k:k,ok:ok});
  if(!ok){ var qm=QMAP[it.qid]||{}; var e=S.log[it.qid]||{qid:it.qid,tgl:0,fase:0,ulang:0};
    e.qid=it.qid; e.q=it.q; e.pilihan=it.pilihan; e.benar=it.benar; e.bahas=it.bahas;
    e.judul=qm.judul||''; e.modul=U.m.nama;
    e.jawab=k; e.tgl=Date.now(); e.due=Date.now()+DAY; e.fase=0; e.ulang=(e.ulang||0)+1; S.log[it.qid]=e; save(); }
  renderUji();
}
function ujiNext(){ if(!U||U.chosen===null) return; U.i++; U.chosen=null; renderUji(); }
function renderUji(){
  var m=U.m;
  if(U.i>=U.qs.length){
    var skor=Math.round(100*U.benar/U.qs.length);
    var prev=S.uji[m.id];
    if(!prev||skor>prev.skor){ S.uji[m.id]={skor:skor,tgl:Date.now()}; save(); }
    var h='<div class="crumb">Uji topik · '+m.grup+' · '+m.nama+'</div><div class="card hero"><div class="bt">Hasil</div><div class="bigres">'+skor+'%</div><div class="hint">'+U.benar+' benar dari '+U.qs.length+' soal</div>';
    if(U.benar>=8) h+='<p><b>Lulus (target 8/10).</b> Topik ini sudah layak ditinggal — rawat lewat Review.</p>';
    else h+='<p><b>Belum lulus.</b> Ulang pelajaran di topik ini yang belum hijau, lalu uji lagi. Ingat: yang salah sudah otomatis masuk Log Salah.</p>';
    h+='<div class="foot"><button class="btn" onclick="go(\'\')">Beranda</button><button class="btn ghost" onclick="openUji(\''+m.id+'\')">Uji ulang</button></div></div>';
    app.innerHTML=h; window.scrollTo(0,0); refresh(); return;
  }
  var it=U.qs[U.i], k=U.chosen;
  var h='<div class="crumb">Uji topik · '+m.grup+' · '+m.nama+' · soal '+(U.i+1)+'/'+U.qs.length+'</div><div class="hint">Tanpa timer. Boleh coret-coret di kertas.</div>'+
        '<div class="step" style="margin-top:12px"><div class="tag">Soal '+(U.i+1)+'</div><div class="q">'+fmt(it.q)+'</div><div class="opts">';
  it.pilihan.forEach(function(o,j){
    var cls='opt'; if(k!==null){ if(j===it.benar) cls+=' ok'; else if(j===k) cls+=' no'; }
    h+='<button class="'+cls+'"'+(k!==null?' disabled':'')+' onclick="ujiPick('+j+')">'+fmt(o)+'</button>';
  });
  h+='</div>';
  if(k!==null) h+='<div class="fb '+(k===it.benar?'ok':'no')+'"><b>'+(k===it.benar?'Benar.':'Belum tepat.')+'</b> '+fmt(it.bahas)+'</div><div class="foot"><button class="btn" onclick="ujiNext()">'+(U.i+1<U.qs.length?'Soal berikutnya →':'Lihat hasil →')+'</button></div>';
  app.innerHTML=h+'</div>'; window.scrollTo(0,0); refresh();
}

/* ---------------- REVIEW ---------------- */
function freshItem(e){
  var o=null;
  if(window.GENMAP&&window.GEN&&GENMAP[e.qid]&&GEN[GENMAP[e.qid]]){
    try{ var g=GEN[GENMAP[e.qid]](); var bt=(typeof g.benar==='number')?g.pilihan[g.benar]:g.benar;
      var opts=shuffle(g.pilihan.slice()); o={qid:e.qid,q:g.q,pilihan:opts,benar:opts.indexOf(bt),bahas:g.bahas}; }catch(err){ o=null; }
  }
  if(!o){ var bt2=e.pilihan[e.benar]; var o2=shuffle(e.pilihan.slice()); o={qid:e.qid,q:e.q,pilihan:o2,benar:o2.indexOf(bt2),bahas:e.bahas}; }
  return o;
}
function openReview(){ R={list:dueList(),i:0,chosen:null,ok:null,item:null}; renderReview(); }
function revPick(k){
  if(!R||R.chosen!==null) return;
  var e=R.list[R.i], it=R.item; R.chosen=k; var ok=(k===it.benar); R.ok=ok;
  e.q=it.q; e.pilihan=it.pilihan; e.benar=it.benar; e.bahas=it.bahas;
  if(ok){
    e.fase=Math.min((e.fase||0)+1,5);
    var iv=[1,3,7,14,30][Math.min(e.fase,4)];
    e.due=Date.now()+iv*DAY; e.lastOk=Date.now();
  } else { e.fase=0; e.due=Date.now()+DAY; e.jawab=k; e.ulang=(e.ulang||0)+1; }
  S.log[e.qid]=e; save(); refresh(); renderReview();
}
function revNext(){ if(!R||R.chosen===null) return; R.i++; R.chosen=null; R.ok=null; R.item=null; if(R.i>=R.list.length){R.i=R.list.length;} renderReview(); }
function renderReview(){
  if(R.i>=R.list.length){
    app.innerHTML='<div class="card hero"><div class="bt">Review</div><div style="font-size:20px;font-weight:700">Beres untuk hari ini ✓</div><p class="muted">Tidak ada soal yang jatuh tempo. Kembali besok — soal yang lu benar hari ini akan muncul lagi 3 hari lagi. Jangan buka soal baru kalau masih ada yang bisa diulang.</p><div class="foot"><button class="btn" onclick="go(\'\')">Beranda</button></div></div>';
    window.scrollTo(0,0); return;
  }
  var e=R.list[R.i];
  if(!R.item) R.item=freshItem(e);
  var it=R.item, k=R.chosen;
  var h='<div class="crumb">Review · '+(R.i+1)+'/'+R.list.length+'</div><div class="hint">Soal yang pernah lu salah'+(e.modul?' · '+e.modul:'')+(e.judul?' · '+e.judul:'')+'</div>'+
        '<div class="step reviewcard" style="margin-top:12px"><div class="tag">Ulang'+(it.q!==e.q?' · angka baru':'')+'</div><div class="q">'+fmt(it.q)+'</div><div class="opts">';
  it.pilihan.forEach(function(o,j){
    var cls='opt'; if(k!==null){ if(j===it.benar) cls+=' ok'; else if(j===k) cls+=' no'; }
    h+='<button class="'+cls+'"'+(k!==null?' disabled':'')+' onclick="revPick('+j+')">'+fmt(o)+'</button>';
  });
  h+='</div>';
  if(k!==null) h+='<div class="fb '+(R.ok?'ok':'no')+'"><b>'+(R.ok?'Benar.':'Belum tepat.')+'</b> '+fmt(it.bahas)+'</div><div class="foot"><button class="btn" onclick="revNext()">'+(R.i+1<R.list.length?'Berikutnya →':'Selesai →')+'</button></div>';
  app.innerHTML=h+'</div>'; window.scrollTo(0,0);
}

/* ---------------- LOG SALAH ---------------- */
function viewLog(){
  var keys=Object.keys(S.log);
  var h='<h1>Log Salah</h1><p class="hint">Semua soal yang pernah lu jawab salah. Yang ini nilainya paling mahal: ngerjain ulang yang salah lebih berguna daripada nambah soal baru.</p>';
  if(!keys.length){ h+='<div class="card">Belum ada. Kosong itu bagus.</div>'; app.innerHTML=h; refresh(); return; }
  var arr=keys.map(function(k){return S.log[k];}).sort(function(a,b){return (b.tgl||0)-(a.tgl||0);});
  h+='<div class="list">';
  arr.forEach(function(e){
    var due=(e.due&&e.due<=Date.now());
    h+='<div class="card"><div class="row"><div class="tag">'+(e.modul||'')+(e.judul?' · '+e.judul:'')+'</div>'+
       '<button class="btn ghost sm" onclick="hapusLog(\''+e.qid+'\')">Hapus</button></div>'+
       '<div class="q">'+fmt(e.q)+'</div>'+
       '<div class="muted">Jawaban lu: <span style="color:var(--no)">'+fmt(e.pilihan[e.jawab])+'</span> · Benar: <span style="color:var(--ok)">'+fmt(e.pilihan[e.benar])+'</span></div>'+
       '<div class="fb ok" style="margin-top:8px">'+fmt(e.bahas)+'</div>'+
       '<div class="muted" style="margin-top:6px">'+(due?'Jatuh tempo review sekarang.':'Muncul di review '+new Date(e.due).toLocaleDateString('id-ID',{day:'numeric',month:'short'})+(e.fase? ' · fase '+e.fase:''))+'</div>'+
       '</div>';
  });
  h+='</div>';
  app.innerHTML=h; window.scrollTo(0,0); refresh();
}
function hapusLog(qid){ delete S.log[qid]; save(); viewLog(); }

/* ---------------- PANDUAN ---------------- */
function viewPanduan(){
  app.innerHTML='<h1>Cara pakai media ini</h1>'+
  '<p>Lu nggak perlu tahu cara belajar. Tinggal ikuti urutan di beranda. Aturannya cuma lima:</p>'+
  '<ol><li><b>Satu pelajaran per sesi (30–40 menit).</b> Buka, baca dari atas, jawab tiap pertanyaan, klik Lanjut. Jangan loncat ke bawah.</li>'+
  '<li><b>Semua pertanyaan harus benar untuk lanjut.</b> Kalau salah, baca penjelasannya, coba lagi. Itu memang jalannya.</li>'+
  '<li><b>Lulus = 80% percobaan pertama.</b> Kalau di bawah itu, ulangi pelajarannya besok. Jangan lanjut ke pelajaran berikutnya.</li>'+
  '<li><b>Review tiap kali buka.</b> Kalau tombol Review ada angkanya, kerjakan itu dulu sebelum pelajaran baru — 10 menit aja.</li>'+
  '<li><b>Yang salah masuk Log Salah otomatis.</b> 3 hari setelahnya dia muncul di Review. Jawab benar tanpa lihat → jadwal ulangnya makin jauh (3, 7, 14, 30 hari). Jawab salah → ulang lagi besok.</li>'+
  '<li><b>Soal hitungan dinamis.</b> Tiap kali pelajaran (atau soal Review) dibuka lagi, angkanya diacak ulang — jadi nggak bisa dihafal. Soal konsep/definisi teksnya tetap, tapi urutan pilihannya selalu diacak.</li>'+
  '<li><b>Kartu prosedur.</b> Tiap selesai pelajaran, lu harus menyusun urutan langkahnya dari ingatan. Itu yang bikin lu hafal <i>caranya</i>, bukan cuma jawabannya.</li>'+
  '<li><b>Cek prosedur (berkala).</b> 1 hari, lalu 3, 7, 14, 30 hari setelah lulus, app ngecek lagi pakai 3 soal angka baru — walaupun lu nggak salah. Lulus (≥2 dari 3) → jaraknya makin jauh. Gagal → diulang besok dan pelajarannya disuruh ulang.</li></ol>'+
  '<p class="muted">Urutan pelajarannya disusun dari prasyarat: bilangan → aljabar → geometri → statistika/peluang. Itu urutan yang membuat tiap pelajaran berikutnya masuk akal. Kalau terasa berat di tengah, berarti ada pelajaran prasyarat yang belum lulus — balik ke situ.</p>'+
  '<p class="muted">Data progres disimpan di browser ini (localStorage). Kalau buka dari HP/browser lain, progresnya mulai dari nol. Jangan pakai mode privat/incognito.</p>'+
  '<div class="foot"><button class="btn" onclick="go(\'\')">Beranda</button></div>';
  window.scrollTo(0,0);
}

/* ---------------- KARTU PROSEDUR ---------------- */
var PR=null;
function openProsedur(lesId, dariPelajaran){
  var les=(typeof lesId==='string')?lesById(lesId):lesId;
  var pr=(window.PROSEDUR&&PROSEDUR[les.id]);
  if(!pr){ if(dariPelajaran) finishLesson(); else go('prosedur'); return; }
  var idx=pr.langkah.map(function(_,i){return i;});
  PR={les:les,pr:pr,pool:shuffle(idx),order:[],wrongChip:null,pesan:'',ok:false,dari:!!dariPelajaran};
  renderProsedur();
}
function prPick(i){
  if(!PR||PR.ok||PR.order.indexOf(i)>=0) return;
  if(i===PR.order.length){
    PR.order.push(i); PR.pesan=''; PR.wrongChip=null;
    if(PR.order.length===PR.pr.langkah.length){ PR.ok=true; S.pros[PR.les.id]=true; save(); refresh(); }
    renderProsedur();
  } else {
    PR.wrongChip=i; PR.pesan='Langkah ke-'+(PR.order.length+1)+' belum tepat. Tanya diri sendiri: langkah mana yang paling awal dikerjakan?';
    renderProsedur();
    setTimeout(function(){ if(PR&&PR.wrongChip===i){ PR.wrongChip=null; renderProsedur(); } },1300);
  }
}
function renderProsedur(){
  var pr=PR.pr, les=PR.les, h='';
  h+='<div class="crumb">Kartu prosedur · '+les.modul.grup+' · '+les.modul.nama+'</div>';
  h+='<h1>'+pr.nama+'</h1>';
  h+='<div class="hint">Dipakai kalau: '+String(pr.kapan).replace(/^Kalau /,'')+'</div>';
  h+='<div class="step box" style="margin-top:12px"><div class="bt">Tugas</div>Susun urutan langkahnya <b>dari ingatan</b> — tanpa buka catatan. Klik langkah di bawah untuk mengisi urutan 1, 2, dst.</div>';
  h+='<div class="bt" style="margin:14px 0 0">Langkah (diacak)</div>';
  h+='<div class="chips">';
  PR.pool.forEach(function(i){
    var used=PR.order.indexOf(i)>=0;
    var cls='chip'+(used?' used':'')+(PR.wrongChip===i?' bad':'');
    h+='<button class="'+cls+'"'+(used||PR.ok?' disabled':'')+' onclick="prPick('+i+')">'+fmt(pr.langkah[i])+'</button>';
  });
  h+='</div><div class="bt" style="margin-top:14px">Urutan lu</div><ol class="ord">';
  PR.order.forEach(function(i){ h+='<li>'+fmt(pr.langkah[i])+'</li>'; });
  if(!PR.ok) h+='<li class="ph">'+(PR.order.length+1)+'. …</li>';
  h+='</ol>';
  if(PR.pesan&&!PR.ok) h+='<div class="fb no">'+PR.pesan+'</div>';
  if(PR.ok){
    h+='<div class="step box" style="border-left-color:var(--ok);background:var(--okbg)"><div class="bt" style="color:var(--ok)">Urutannya benar — ini yang harus dihafal</div><ol class="ord">';
    pr.langkah.forEach(function(s){ h+='<li>'+fmt(s)+'</li>'; });
    h+='</ol><div style="margin-top:8px"><b>Jebakan:</b> '+fmt(pr.jebakan)+'</div></div>';
    h+=PR.dari?'<div class="foot"><button class="btn" onclick="finishLesson()">Lanjut ke hasil →</button></div>':'<div class="foot"><button class="btn" onclick="go(\'prosedur\')">Kembali ke daftar prosedur</button></div>';
  }
  app.innerHTML=h; window.scrollTo(0,PR.ok?document.body.scrollHeight:0); refresh();
}
function viewProsedur(){
  var total=0, done=0, h='<h1>Prosedur</h1><p class="hint">Urutan langkah tiap topik — ini yang bikin lu bisa ngerjain soal yang angkanya beda-beda. Klik untuk menyusun ulang urutannya dari ingatan.</p>';
  var cards='';
  window.MODUL.forEach(function(m){
    if(m.grup==='PANDUAN') return;
    var rows='';
    m.pelajaran.forEach(function(pl){
      var pr=(window.PROSEDUR&&PROSEDUR[pl.id]); if(!pr) return;
      total++; var ok=!!S.pros[pl.id]; if(ok) done++;
      rows+='<div class="lessonrow'+(ok?' done':'')+'" onclick="openProsedur(\''+pl.id+'\',false)"><div class="num">'+(ok?'✓':'·')+'</div><div><div class="ttl">'+pr.nama+'</div><div class="meta">'+pl.judul+'</div></div><div class="go">'+(ok?'latih ulang':'susun')+' →</div></div>';
    });
    if(rows) cards+='<div class="card"><div class="modhead"><div class="nama">'+m.grup+' · '+m.nama+'</div></div>'+rows+'</div>';
  });
  h+='<div class="hint" style="margin-bottom:8px"><b>Hafal: '+done+'/'+total+' prosedur</b></div>'+cards;
  app.innerHTML=h; window.scrollTo(0,0); refresh();
}

/* ---------------- CEK PROSEDUR (berkala) ---------------- */
var C=null;
function openCek(id){
  var les=lesById(id); if(!les){go('');return;}
  var pool=[]; les.langkah.forEach(function(st){ if(st.t==='cek'||st.t==='soal') pool.push(st.qid); });
  var qids=shuffle(pool.slice()).slice(0,Math.min(3,pool.length));
  C={les:les,qs:qids.map(function(q){return materialize(q);}),i:0,benar:0,chosen:null};
  tandaiHari(); renderCek();
}
function cekPick(k){ if(!C||C.chosen!==null) return; var it=C.qs[C.i]; C.chosen=k; if(k===it.benar) C.benar++; renderCek(); }
function cekNext(){ if(!C||C.chosen===null) return; C.i++; C.chosen=null; renderCek(); }
function renderCek(){
  var les=C.les;
  if(C.i>=C.qs.length){
    var lulus=C.benar>=2;
    if(lulus) skillPass(les.id); else skillFail(les.id);
    var k=S.skills[les.id]||{fase:0};
    var h='<div class="crumb">Cek prosedur · '+les.modul.nama+'</div><div class="card hero"><div class="bt">Cek prosedur · '+les.judul+'</div><div class="bigres">'+C.benar+'/'+C.qs.length+'</div>';
    if(lulus) h+='<p><b>Lulus.</b> Prosedur ini masih nempel. Pengecekan berikutnya '+INTERVAL[Math.min(k.fase,INTERVAL.length-1)]+' hari lagi, angka baru.</p>';
    else h+='<p><b>Belum.</b> Berarti prosedur ini mulai lupa — normal. Ulangi pelajarannya dan susun ulang kartu prosedurnya, nanti dicek lagi besok.</p>';
    h+='<div class="foot">'+(lulus?'':'<button class="btn" onclick="go(\'pelajaran/'+les.id+'\')">Ulangi pelajaran</button>')+'<button class="btn'+(lulus?'':' ghost')+'" onclick="go(\'\')">Beranda</button></div></div>';
    app.innerHTML=h; window.scrollTo(0,0); refresh(); return;
  }
  var it=C.qs[C.i], k2=C.chosen;
  var h='<div class="crumb">Cek prosedur · '+les.modul.nama+' · '+les.judul+' · '+(C.i+1)+'/'+C.qs.length+'</div><div class="hint">Angka baru, tanpa lihat catatan — ini cek prosedurnya, bukan hafalan jawaban.</div>'+
    '<div class="step" style="margin-top:12px"><div class="tag">Soal '+(C.i+1)+'</div><div class="q">'+fmt(it.q)+'</div><div class="opts">';
  it.pilihan.forEach(function(o,j){ var cls='opt'; if(k2!==null){ if(j===it.benar) cls+=' ok'; else if(j===k2) cls+=' no'; }
    h+='<button class="'+cls+'"'+(k2!==null?' disabled':'')+' onclick="cekPick('+j+')">'+fmt(o)+'</button>'; });
  h+='</div>';
  if(k2!==null) h+='<div class="fb '+(k2===it.benar?'ok':'no')+'"><b>'+(k2===it.benar?'Benar.':'Belum tepat.')+'</b> '+fmt(it.bahas)+'</div><div class="foot"><button class="btn" onclick="cekNext()">'+(C.i+1<C.qs.length?'Berikutnya →':'Lihat hasil →')+'</button></div>';
  app.innerHTML=h+'</div>'; window.scrollTo(0,0); refresh();
}

/* ---------------- DRILL ---------------- */
var D=null;
function drillPool(target){
  var m;
  if(target.indexOf('mod:')===0){ m=window.MODUL.filter(function(x){return x.id===target.slice(4);})[0]; if(!m) return null;
    var q=[]; m.pelajaran.forEach(function(pl){ pl.langkah.forEach(function(st){ if(st.t==='cek'||st.t==='soal') q.push(st.qid); }); });
    return {judul:'Bab: '+m.nama, sub:m.grup+' · '+m.nama, qids:q};
  }
  var les=lesById(target.slice(4)); if(!les) return null;
  var q2=[]; les.langkah.forEach(function(st){ if(st.t==='cek'||st.t==='soal') q2.push(st.qid); });
  return {judul:les.judul, sub:les.modul.grup+' · '+les.modul.nama, qids:q2};
}
function viewDrill(){
  var h='<h1>Drill</h1><p class="hint">Latihan berulang satu sub-bab atau satu bab penuh — pilih jumlah soalnya. Semua soal diambil baru (angka berubah tiap soal), dan yang salah otomatis masuk Log Salah.</p>';
  window.MODUL.forEach(function(m){
    if(m.grup==='PANDUAN') return;
    var rows='';
    m.pelajaran.forEach(function(pl){
      var nq=pl.langkah.filter(function(s){return s.t==='cek'||s.t==='soal';}).length;
      rows+='<div class="lessonrow" onclick="go(\'drill/les:'+pl.id+'\')"><div class="num">▸</div><div><div class="ttl">'+pl.judul+'</div><div class="meta">'+(pl.sub||'')+' · '+nq+' pola soal</div></div><div class="go">drill →</div></div>';
    });
    h+='<div class="card"><div class="modhead"><div><div class="nama">'+m.grup+' · '+m.nama+'</div><div class="cat">'+m.catatan+'</div></div></div>'+
       '<div class="foot" style="margin-top:10px"><button class="btn ghost sm" onclick="go(\'drill/mod:'+m.id+'\')">Drill seluruh bab ini</button></div>'+rows+'</div>';
  });
  app.innerHTML=h; window.scrollTo(0,0); refresh();
}
function viewDrillPicker(target){
  var p=drillPool(target); if(!p){go('drill');return;}
  var ket={10:'pemanasan (10–15 menit)',20:'latihan biasa (20–30 menit)',30:'latihan panjang',50:'drill berat (45–60 menit)'};
  var h='<div class="crumb">Drill · '+p.sub+'</div><h1>'+p.judul+'</h1><div class="hint">Pilih jumlah soal. Tiap soal angkanya baru — ngulang 50 soal pun nggak ada yang sama persis.</div>';
  h+='<div class="card"><div class="chips">';
  [10,20,30,50].forEach(function(n){ h+='<button class="chip" onclick="startDrill(\''+target+'\','+n+')"><b>'+n+' soal</b> — '+ket[n]+'</button>'; });
  h+='</div></div><div class="foot"><button class="btn ghost" onclick="go(\'drill\')">← Kembali</button></div>';
  app.innerHTML=h; window.scrollTo(0,0);
}
function startDrill(target, n){
  var p=drillPool(target); if(!p) return;
  var bag=[], qs=[];
  for(var i=0;i<n;i++){
    if(!bag.length) bag=shuffle(p.qids.slice());
    var qid=bag.pop();
    qs.push(materialize(qid));
  }
  D={judul:p.judul, sub:p.sub, target:target, n:n, qs:qs, i:0, benar:0, chosen:null, t0:Date.now(), qT:Date.now(), ms:0};
  tandaiHari(); renderDrill();
}
function drillPick(k){
  if(!D||D.chosen!==null) return;
  var it=D.qs[D.i]; D.chosen=k; D.ms+=Date.now()-D.qT;
  if(k===it.benar) D.benar++;
  else { var qm=QMAP[it.qid]||{}; var e=S.log[it.qid]||{qid:it.qid,tgl:0,fase:0,ulang:0};
    e.qid=it.qid; e.q=it.q; e.pilihan=it.pilihan; e.benar=it.benar; e.bahas=it.bahas; e.judul=qm.judul||D.judul; e.modul=D.sub;
    e.jawab=k; e.tgl=Date.now(); e.due=Date.now()+DAY; e.fase=0; e.ulang=(e.ulang||0)+1; S.log[it.qid]=e; save(); }
  renderDrill();
}
function drillNext(){ if(!D||D.chosen===null) return; D.i++; D.chosen=null; D.qT=Date.now(); renderDrill(); }
function mmss(ms){ var s=Math.round(ms/1000), m=Math.floor(s/60); s=s%60; return m+':'+(s<10?'0':'')+s; }
function renderDrill(){
  if(D.i>=D.n){
    var skor=Math.round(100*D.benar/D.n), total=Date.now()-D.t0, avg=Math.round(D.ms/D.n/1000);
    var h='<div class="crumb">Drill · '+D.sub+'</div><div class="card hero"><div class="bt">Hasil drill · '+D.judul+'</div><div class="bigres">'+D.benar+'/'+D.n+'</div>'+
      '<div class="hint">skor '+skor+'% · waktu total '+mmss(total)+' · rata-rata '+avg+' detik per soal</div>';
    if(skor>=80) h+='<p><b>Bagus.</b> '+D.benar+' dari '+D.n+' benar.</p>';
    else h+='<p><b>Belum.</b> Yang salah sudah masuk Log Salah → nanti muncul di Review dengan angka baru. Ulangi pelajarannya kalau masih di bawah 60%.</p>';
    h+='<div class="foot"><button class="btn" onclick="startDrill(\''+D.target+'\','+D.n+')">Drill lagi (soal baru)</button><button class="btn ghost" onclick="go(\'drill\')">Ganti target</button><button class="btn ghost" onclick="go(\'\')">Beranda</button></div></div>';
    app.innerHTML=h; window.scrollTo(0,0); refresh(); return;
  }
  var it=D.qs[D.i], k=D.chosen;
  var h='<div class="crumb">Drill · '+D.sub+' · soal '+(D.i+1)+'/'+D.n+'</div>'+
    '<div class="hint">Benar '+D.benar+' · waktu berjalan '+mmss(Date.now()-D.t0)+' — angka baru, tanpa lihat catatan.</div>'+
    '<div class="step" style="margin-top:12px"><div class="tag">Soal '+(D.i+1)+'</div><div class="q">'+fmt(it.q)+'</div><div class="opts">';
  it.pilihan.forEach(function(o,j){ var cls='opt'; if(k!==null){ if(j===it.benar) cls+=' ok'; else if(j===k) cls+=' no'; }
    h+='<button class="'+cls+'"'+(k!==null?' disabled':'')+' onclick="drillPick('+j+')">'+fmt(o)+'</button>'; });
  h+='</div>';
  if(k!==null) h+='<div class="fb '+(k===it.benar?'ok':'no')+'"><b>'+(k===it.benar?'Benar.':'Belum tepat.')+'</b> '+fmt(it.bahas)+'</div><div class="foot"><button class="btn" onclick="drillNext()">'+(D.i+1<D.n?'Soal berikutnya →':'Lihat hasil →')+'</button></div>';
  app.innerHTML=h+'</div>'; window.scrollTo(0,0); refresh();
}

/* ---------------- ROUTER ---------------- */
function router(){
  var h=location.hash.replace(/^#\/?/,'');
  var parts=h.split('/');
  var v=parts[0], a=parts[1];
  L=null; U=null; R=null;
  if(v==='pelajaran'&&a) openLesson(a);
  else if(v==='uji'&&a) openUji(a);
  else if(v==='drill'){ if(a) viewDrillPicker(a); else viewDrill(); }
  else if(v==='prosedur') viewProsedur();
  else if(v==='cek'&&a) openCek(a);
  else if(v==='review') openReview();
  else if(v==='log') viewLog();
  else if(v==='panduan') viewPanduan();
  else viewHome();
  refresh();
}
window.addEventListener('hashchange',router);
router();
