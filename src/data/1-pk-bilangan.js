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
