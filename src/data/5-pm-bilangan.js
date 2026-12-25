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
