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
