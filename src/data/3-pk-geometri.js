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
