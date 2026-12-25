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
