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
