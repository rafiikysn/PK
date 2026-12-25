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
