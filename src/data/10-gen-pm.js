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
