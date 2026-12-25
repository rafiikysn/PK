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
