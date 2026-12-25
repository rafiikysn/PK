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
