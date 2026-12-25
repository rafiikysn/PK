/* ===== Mesin soal dinamis: helper + generator PK ===== */
var H={};
H.i=function(a,b){return a+Math.floor(Math.random()*(b-a+1));};
H.p=function(a){return a[Math.floor(Math.random()*a.length)];};
H.gcd=function(a,b){a=Math.abs(a);b=Math.abs(b);while(b){var t=b;b=a%b;a=t;}return a||1;};
H.fr=function(a,b){if(b<0){a=-a;b=-b;}var sg=a<0?'−':'';a=Math.abs(a);var g=H.gcd(a,b);a/=g;b/=g;return sg+(b===1?String(a):'\\frac{'+a+'}{'+b+'}');};
H.row=function(n){return String(n).replace(/\B(?=(\d{3})+(?!\d))/g,'.');};
H.rp=function(n){return 'Rp'+H.row(n);};
H.sup=function(n){var m={'0':'⁰','1':'¹','2':'²','3':'³','4':'⁴','5':'⁵','6':'⁶','7':'⁷','8':'⁸','9':'⁹'};return String(n).split('').map(function(c){return m[c]||c;}).join('');};
H.mn=function(n){return n<0?'−'+Math.abs(n):String(n);};
H.dec=function(x){return String(Math.round(x*1000)/1000).replace('.',',');};
H.lin=function(c,k){var s=(c===1?'':c===-1?'−':String(c).replace('-','−'))+'x';if(k>0)s+=' + '+k;else if(k<0)s+=' − '+Math.abs(k);return s;};
H.mk=function(correct,cands){
  var out=[],seen={};
  function add(x){ if(x===null||x===undefined) return; x=String(x); if(x==='NaN'||x===''||seen[x]) return; seen[x]=1; out.push(x); }
  add(correct);
  for(var i=0;i<(cands||[]).length && out.length<4;i++) add(cands[i]);
  var c=String(correct), guard=0, deltas=[1,-1,2,-2,3,-3,5,-5,10,-10];
  while(out.length<4 && guard<12){
    var m=c.match(/(−?\d+)(?!.*\d)/), alt=null;
    if(m){
      var num=parseInt(m[1].replace('−','-'),10);
      var d=deltas[guard%10];
      var rep=(num>=0 && num+d<0)?String(Math.abs(num+d)):String(num+d);
      alt=c.replace(m[0], rep.replace('-','−'));
      if(num<0 && num+d>0) alt=c.replace(m[0], String(num+d));
    }
    if(alt===null) alt=c+' ?';
    add(alt); guard++;
  }
  while(out.length<4) add(c+' ?');
  return out;
};
H.lcm=function(a,b){return a/H.gcd(a,b)*b;};

var GEN=window.GEN||(window.GEN={});
function G(n,f){GEN[n]=f;}
var GENMAP=window.GENMAP||(window.GENMAP={});

/* ---------- PECAHAN ---------- */
G('pecahanTambah',function(){
  var b=H.i(2,5), d=H.i(2,6); if(d===b) d=d+1;
  var a=H.i(1,b-1), c=H.i(1,d-1);
  var n=a*d+c*b, den=b*d, ans=H.fr(n,den);
  return {q:'Hitung '+H.fr(a,b)+' + '+H.fr(c,d),
    pilihan:H.mk(ans,[H.fr(a+c,b+d),H.fr(Math.abs(a*d-c*b),den),H.fr(a*c,den),H.fr(n+1,den),H.fr(n,den+1)]),
    benar:ans,
    bahas:'Samakan penyebut jadi '+den+': '+H.fr(a,b)+' = '+H.fr(a*d,den)+' dan '+H.fr(c,d)+' = '+H.fr(c*b,den)+'. Jumlahnya '+H.fr(n,den)+' = '+ans+'. Jawaban '+H.fr(a+c,b+d)+' itu jebakan: atas dan bawah dijumlah langsung.'};
});
G('pecahanKurang',function(){
  var b=H.i(2,6), d=H.i(2,5); if(d===b) d=d+1;
  var a=H.i(1,b-1), c=H.i(1,d-1);
  if(a*d-c*b<=0){ a=b-1; c=1; if(a*d-c*b<=0){ b=6; d=3; a=5; c=1; } }
  var n=a*d-c*b, den=b*d, ans=H.fr(n,den);
  return {q:'Hitung '+H.fr(a,b)+' − '+H.fr(c,d),
    pilihan:H.mk(ans,[H.fr(Math.abs(a-c),Math.abs(b-d)),H.fr(a+c,den),H.fr(n+1,den),H.fr(n,den+1)]),
    benar:ans,
    bahas:'Samakan penyebut jadi '+den+': '+H.fr(a,b)+' = '+H.fr(a*d,den)+' dan '+H.fr(c,d)+' = '+H.fr(c*b,den)+'. '+H.fr(a*d,den)+' − '+H.fr(c*b,den)+' = '+H.fr(n,den)+' = '+ans+'.'};
});
G('pecahanKali',function(){
  var b=H.i(2,6), d=H.i(2,6), a=H.i(1,b-1), c=H.i(1,d-1);
  var ans=H.fr(a*c,b*d);
  return {q:'Hitung '+H.fr(a,b)+' × '+H.fr(c,d),
    pilihan:H.mk(ans,[H.fr(a+c,b+d),H.fr(a*d,b*c),H.fr(a*c,b+d),H.fr(a*c+1,b*d)]),
    benar:ans,
    bahas:'Kali lurus: ('+a+' × '+c+') / ('+b+' × '+d+') = '+H.fr(a*c,b*d)+' = '+ans+'. Sederhanakan dengan membagi atas-bawah dengan FPB-nya.'};
});
G('pecahanBagi',function(){
  var b=H.i(2,6), d=H.i(2,6), a=H.i(1,b-1), c=H.i(1,d-1);
  var ans=H.fr(a*d,b*c);
  return {q:'Hitung '+H.fr(a,b)+' ÷ '+H.fr(c,d),
    pilihan:H.mk(ans,[H.fr(a*c,b*d),H.fr(b*c,a*d),H.fr(a*d+1,b*c),H.fr(a+c,b+d)]),
    benar:ans,
    bahas:'Bagi = kali kebalikannya: '+H.fr(a,b)+' × '+H.fr(d,c)+' = '+H.fr(a*d,b*c)+' = '+ans+'.'};
});
G('pecahanUrut',function(){
  var L=[];while(L.length<3){
    var b=H.p([2,3,4,5,6,8]), a=H.i(1,b-1), v=a/b, dup=false;
    L.forEach(function(x){if(x.v===v)dup=true;}); if(!dup)L.push({a:a,b:b,v:v});
  }
  L.sort(function(x,y){return x.v-y.v;});
  var s=L.map(function(x){return H.fr(x.a,x.b);});
  var ans=s.join(', ');
  var w1=s.slice().reverse().join(', ');
  var w2=[s[1],s[0],s[2]].join(', ');
  var w3=[s[0],s[2],s[1]].join(', ');
  return {q:'Urutan dari yang terkecil: '+s.slice().sort(function(){return Math.random()-0.5;}).join(', '),
    pilihan:H.mk(ans,[w1,w2,w3]),benar:ans,
    bahas:'Ubah ke desimal: '+s.join(' = ')+' → '+L.map(function(x){return H.dec(x.v);}).join(', ')+'. Urutan terkecil ke besar: '+ans+'.'};
});
G('pecahanCampuran',function(){
  var b=H.i(2,4), m1=H.i(1,3), a=H.i(1,b-1);
  var d=H.i(2,4), m2=H.i(1,3), c=H.i(1,d-1); if(d===b && c===a) c=1;
  var n=(m1*b+a)*d+(m2*d+c)*b, den=b*d;
  var g=H.gcd(n,den), ns=n/g, ds=den/g;
  var ans=ds===1?String(ns):(Math.floor(ns/ds)+'\\frac{'+(ns%ds)+'}{'+ds+'}');
  return {q:'Hitung '+m1+'\\frac{'+a+'}{'+b+'} + '+m2+'\\frac{'+c+'}{'+d+'}',
    pilihan:H.mk(ans,[Math.floor(ns/ds)+1+'\\frac{'+(ns%ds)+'}{'+ds+'}', (m1+m2)+'\\frac{'+(a+c)+'}{'+(b+d)+'}', H.fr(n,den+1), (ns+1)+'/'+ds+''].map(function(x){return String(x);})),
    benar:ans,
    bahas:'Ubah ke pecahan biasa: '+m1+' '+H.fr(a,b)+' = '+H.fr(m1*b+a,b)+' dan '+m2+' '+H.fr(c,d)+' = '+H.fr(m2*d+c,d)+'. Samakan penyebut: '+H.fr(n,den)+' = '+ans+'.'};
});
G('pecahanDariBilangan',function(){
  var b=H.i(2,5), a=H.i(1,b-1), k=H.i(2,8);
  var N=k*a, x=k*b, ans=String(x);
  return {q:'Kalau '+H.fr(a,b)+' dari sebuah bilangan adalah '+N+', bilangan itu adalah…',
    pilihan:H.mk(ans,[String(N+b),String(N*a),String(N-Math.floor(N/b)),String(k)]),
    benar:ans,
    bahas:N+' itu '+a+' bagian dari '+b+'. Satu bagian = '+N+' ÷ '+a+' = '+k+'. Jadi bilangan utuhnya = '+k+' × '+b+' = '+x+'. (Aljabar: '+H.fr(a,b)+' x = '+N+' → x = '+N+' × '+H.fr(b,a)+'.)'};
});

/* ---------- PERSEN, DESIMAL, RASIO ---------- */
G('persenDari',function(){
  var p=H.p([5,10,15,20,25,30,40,60,75]), N=H.p([80,120,150,200,240,300,400,500]);
  var ans=Math.round(p*N/100);
  return {q:p+'% dari '+N+' = ?',pilihan:H.mk(String(ans),[String(Math.round(p*N/10)),String(N-ans),String(p*N),String(ans+10)]),benar:String(ans),
    bahas:Math.round(p)+'% = '+H.dec(p/100)+'. '+H.dec(p/100)+' × '+N+' = '+ans+'.'};
});
G('persenNaikTurun',function(){
  var p=H.p([10,20,30,40]);
  var turun=p*p/100;
  return {q:'Harga naik '+p+'% lalu turun '+p+'%. Harga akhir dibanding harga awal…',
    pilihan:['Sama','Turun '+turun+'%','Naik '+turun+'%','Turun '+p+'%'],benar:'Turun '+turun+'%',
    bahas:'Kalikan berurutan: '+(1+p/100)+' × '+(1-p/100)+' = '+H.dec(1-turun/100)+' → '+Math.round(100-turun)+'% dari harga awal, jadi turun '+turun+'%. Persen tidak bisa dijumlah langsung.'};
});
G('desimalKePecahan',function(){
  var list=[[1,8],[3,8],[5,8],[7,8],[1,5],[2,5],[3,5],[4,5],[1,4],[3,4],[1,20],[3,20],[7,20],[9,20]];
  var x=H.p(list), a=x[0], b=x[1];
  var ans=H.fr(a,b), d=H.dec(a/b).replace('0,','0,');
  return {q:'Bentuk pecahan paling sederhana dari '+d+' adalah…',
    pilihan:H.mk(ans,[Math.round(a*100/b)+'/100',H.fr(a,b*10),H.fr(a+1,b),H.fr(a,b+2)]),benar:ans,
    bahas:d+' = '+H.row(a*1000/b)+'/1000 (atau '+Math.round(a*10/b)+'/100). Dibagi faktor yang sama → '+ans+'.'};
});
G('rasioTotal',function(){
  var a=H.i(2,5), b=H.i(3,7), k=H.i(4,12); if(a===b) b=b+1;
  var total=(a+b)*k*1000, ans=H.rp(a*k*1000);
  return {q:'Uang A : B = '+a+' : '+b+'. Totalnya '+H.rp(total)+'. Uang A adalah…',
    pilihan:H.mk(ans,[H.rp(b*k*1000),H.rp(Math.round(total*a/b/1000)*1000),H.rp(a*k*1000+1000),H.rp(total-a*k*1000-1000)]),benar:ans,
    bahas:'Total '+(a+b)+' bagian = '+H.rp(total)+' → 1 bagian = '+H.rp(total/(a+b))+'. A = '+a+' bagian = '+ans+'.'};
});
G('senilaiLaju',function(){
  var r=H.p([40,60,80,120,180]), t=H.p([2,3,4,6]);
  while(r%t!==0) t=2;
  var t2=H.p([5,6,7,8,9]); if(t2===t)t2=t+2;
  var ans=r/t*t2;
  return {q:'Printer mencetak '+r+' lembar dalam '+t+' jam. Dalam '+t2+' jam, berapa lembar?',
    pilihan:H.mk(String(ans),[String(r*t2),String(ans-10),String(r/t+t2),String(ans+10)]),benar:String(ans),
    bahas:'Per jam: '+r+' ÷ '+t+' = '+(r/t)+' lembar. Untuk '+t2+' jam: '+t2+' × '+(r/t)+' = '+ans+' lembar.'};
});

/* ---------- PANGKAT, AKAR, KPK/FPB, POLA ---------- */
G('pangkatKali',function(){
  var b=H.p([2,3,4,5]), m=H.i(2,5), n=H.i(2,5);
  var ans=b+H.sup(m+n);
  return {q:b+'^'+H.sup(m)+' × '+b+'^'+H.sup(n)+' = …',
    pilihan:H.mk(ans,[b+H.sup(m*n),(b*b)+H.sup(m+n),b+H.sup(m+n+1),b+H.sup(m+n-1)]),benar:ans,
    bahas:'Basis sama dan dikali → pangkat dijumlah: '+m+' + '+n+' = '+(m+n)+' → '+ans+'.'};
});
G('pangkatKoefisien',function(){
  var k=H.p([2,3,4]), n=H.p([2,3]);
  var ans=Math.pow(k,n)+'x'+H.sup(n);
  return {q:'('+k+'x)'+H.sup(n)+' = …',
    pilihan:H.mk(ans,[(k*n)+'x'+H.sup(n),k+'x'+H.sup(n),Math.pow(k,n)+'x',Math.pow(k,n+1)+'x'+H.sup(n)]),benar:ans,
    bahas:'Pangkat berlaku untuk angka dan huruf: '+k+(n===2?'²':'³')+' = '+Math.pow(k,n)+', x'+(n===2?'²':'³')+' = x'+H.sup(n)+'. Hasil: '+ans+'.'};
});
G('kpk',function(){
  var pr=H.p([[8,12],[6,8],[9,12],[4,10],[6,9],[10,15],[12,18],[15,20],[8,10],[14,21],[16,24]]);
  var a=pr[0], b=pr[1], ans=H.lcm(a,b);
  return {q:'KPK dari '+a+' dan '+b+' adalah…',pilihan:H.mk(String(ans),[String(a*b),String(Math.round(ans/2)),String(ans+a),String(a+b)]),benar:String(ans),
    bahas:'Faktorkan: '+a+' dan '+b+'. Ambil semua faktor prima dengan pangkat terbesar → KPK = '+ans+'.'};
});
G('kpkLonceng',function(){
  var pr=H.p([[15,20],[12,18],[10,15],[8,12],[6,8],[9,12]]);
  var a=pr[0], b=pr[1], ans=H.lcm(a,b);
  return {q:'Lonceng A berbunyi tiap '+a+' menit, lonceng B tiap '+b+' menit. Keduanya berbunyi bersama setiap… menit.',
    pilihan:H.mk(String(ans),[String(a*b),String(ans+a),String(Math.round(ans/2)),String(a+b)]),benar:String(ans),
    bahas:'Kata "bersama-sama lagi" = KPK. KPK('+a+', '+b+') = '+ans+' menit.'};
});
G('fpb',function(){
  var pr=H.p([[24,36],[18,27],[12,18],[20,30],[16,24],[36,48],[28,42],[24,40],[30,45],[16,20]]);
  var a=pr[0], b=pr[1], ans=H.gcd(a,b);
  return {q:'FPB dari '+a+' dan '+b+' adalah…',pilihan:H.mk(String(ans),[String(H.lcm(a,b)),String(ans*2),String(Math.min(a,b)),String(ans/2>=1?ans/2:ans+1)]),benar:String(ans),
    bahas:'Ambil faktor prima yang sama dengan pangkat terkecil dari '+a+' dan '+b+' → FPB = '+ans+'.'};
});
G('akarSederhana',function(){
  var m=H.p([2,3,5,6,7,10,11,13]), k=H.i(2,6);
  var n=k*k*m, ans=k+'√'+m;
  return {q:'√'+n+' = …',pilihan:H.mk(ans,[m+'√'+k,(k*k)+'√'+m,String(k*m),k+'√'+(m+1)]),benar:ans,
    bahas:n+' = '+k*k+' × '+m+' → √'+n+' = √'+k*k+' × √'+m+' = '+ans+'.'};
});
G('polaSelisih',function(){
  var s=H.i(1,5), d=H.i(2,5), c=H.p([1,2,3]);
  var t=[s]; for(var i=0;i<4;i++) t.push(t[t.length-1]+d+i*c);
  var next=t[4]+d+4*c;
  return {q:'Pola: '+t.join(', ')+', … Bilangan berikutnya adalah…',
    pilihan:H.mk(String(next),[String(next+1),String(t[4]+d),String(next-2),String(next+3)]),benar:String(next),
    bahas:'Selisihnya '+[d,d+c,d+2*c,d+3*c].join(', ')+' (selisihnya naik '+c+' terus). Selisih berikutnya '+(d+4*c)+' → '+t[4]+' + '+(d+4*c)+' = '+next+'.'};
});
G('pangkatNegatif',function(){
  var b=H.p([2,3,4,5]), n=H.p([2,3]);
  var ans=H.fr(1,Math.pow(b,n));
  return {q:'Nilai '+b+'⁻'+H.sup(n)+' adalah…',pilihan:H.mk(ans,['−'+Math.pow(b,n),'−'+b*n,H.fr(1,b*n),String(Math.pow(b,n))]),benar:ans,
    bahas:'Pangkat negatif = kebalikan: '+b+'⁻'+H.sup(n)+' = 1 / '+b+H.sup(n)+' = '+ans+'.'};
});

/* ---------- ALJABAR ---------- */
G('substitusiKuadrat',function(){
  var v=-H.i(2,6), a=H.i(2,4), c=H.i(1,9);
  var ans=a*v*v-c;
  return {q:'Jika x = '+H.mn(v)+', nilai '+a+'x² − '+c+' adalah…',
    pilihan:H.mk(String(ans),[String(-a*v*v-c),String(a*v-c),String(ans+2),String(a*v*v+c)]),benar:String(ans),
    bahas:'x² = ('+H.mn(v)+')² = '+v*v+' (negatif dikuadratkan jadi positif). Lalu '+a+' × '+v*v+' − '+c+' = '+ans+'.'};
});
G('substitusiDua',function(){
  var a=H.i(2,5), b=-H.i(2,5);
  var ans=a*a-a*b;
  return {q:'Jika a = '+a+' dan b = '+H.mn(b)+', nilai a² − ab = …',
    pilihan:H.mk(String(ans),[String(a*a+a*b),String(a*a-b),String(a-a*b),String(a*a)]),benar:String(ans),
    bahas:'a² = '+a*a+'. ab = '+a+' × ('+H.mn(b)+') = '+a*b+'. Jadi '+a*a+' − ('+a*b+') = '+ans+'.'};
});
G('distribusi',function(){
  var k=H.i(2,5), a=H.i(2,4), c=H.i(1,6), d=H.i(1,4);
  var coef=k*a+d, kon=-k*c;
  var ans=H.lin(coef,kon);
  return {q:'Sederhanakan '+k+'('+a+'x − '+c+') + '+d+'x',
    pilihan:H.mk(ans,[H.lin(k*a,kon),H.lin(coef,-c),H.lin(k*a+d,-k*c+c)]),benar:ans,
    bahas:'Buka kurung: '+k*a+'x − '+k*c+'. Tambah '+d+'x → '+ans+'.'};
});
G('bagiSuku',function(){
  var n=H.i(2,5), q=H.i(2,6), m=n*q;
  var ans=q+'x';
  return {q:'Bentuk sederhana dari '+m+'x² ÷ '+n+'x adalah…',
    pilihan:H.mk(ans,[q+'x²',(q+1)+'x',(m*n)+'x',String(q)]),benar:ans,
    bahas:m+' ÷ '+n+' = '+q+' dan x² ÷ x = x. Hasil: '+ans+'.'};
});
G('persLinearA',function(){
  var a=H.i(2,5), x=H.i(2,9), b=H.i(1,9), c=a*x+b;
  return {q:'Selesaikan '+a+'x + '+b+' = '+c,pilihan:H.mk('x = '+x,['x = '+(c+b),'x = '+(x+1),'x = '+(Math.round(c/a)),'x = '+(x-1)]),benar:'x = '+x,
    bahas:a+'x = '+c+' − '+b+' = '+(c-b)+' → x = '+(c-b)+' ÷ '+a+' = '+x+'.'};
});
G('persLinearB',function(){
  var a=H.i(3,6), c=H.i(1,2), x=H.i(2,8), b=H.i(1,8), d=a*x+b-c*x;
  return {q:'Selesaikan '+a+'x + '+b+' = '+(c===1?'x':c+'x')+' + '+d,pilihan:H.mk('x = '+x,['x = '+(x+1),'x = '+(a*x+b)+'','x = '+(Math.round((d-b)/(a+c))),'x = '+(x-1)]),benar:'x = '+x,
    bahas:'Kumpulkan x di kiri, angka di kanan: '+a+'x − '+c+'x = '+d+' − '+b+' → '+(a-c)+'x = '+(d-b)+' → x = '+x+'.'};
});
G('persLinearC',function(){
  var a=H.p([2,3,4,5]), x=a*H.i(2,6), b=H.i(1,7), c=x/a+b;
  return {q:'Nilai x dari \\frac{x}{'+a+'} + '+b+' = '+c+' adalah…',pilihan:H.mk(String(x),[String(c-b),String((c-b)*a+a),String(x-a),String(c*a)]),benar:String(x),
    bahas:'\\frac{x}{'+a+'} = '+c+' − '+b+' = '+(c-b)+' → x = '+(c-b)+' × '+a+' = '+x+'.'};
});
G('nilaiXPlus',function(){
  var a=H.i(4,7), c=H.i(1,3), x=H.i(2,8), b=H.i(1,8), k=H.i(2,5), d=a*x+b-c*x;
  return {q:'Jika '+a+'x + '+b+' = '+c+'x + '+d+', nilai x + '+k+' = …',pilihan:H.mk(String(x+k),[String(x),String(x+k+1),String(d-b+k)]),benar:String(x+k),
    bahas:(a-c)+'x = '+(d-b)+' → x = '+x+'. Yang ditanya x + '+k+' = '+x+' + '+k+' = '+(x+k)+'. Jangan berhenti di x.'};
});
G('pertidaksamaanNeg',function(){
  var a=H.i(2,5), x=H.i(2,6), c=a*x; // -a x < -c  -> x > x
  return {q:'Pertidaksamaan −'+a+'x &lt; −'+c+' →',pilihan:H.mk('x &gt; '+x,['x &lt; '+x,'x &gt; −'+x,'x &lt; −'+x,'x &gt; '+c]),benar:'x &gt; '+x,
    bahas:'Bagi kedua sisi dengan −'+a+' → tanda DIBALIK: x > '+c+' ÷ '+a+' = '+x+'.'};
});
G('pertidaksamaanPos',function(){
  var a=H.i(2,5), x=H.i(2,9), b=H.i(1,9), c=a*x-b; if(c<=0) c=c+10;
  return {q:'Pertidaksamaan '+a+'x − '+b+' ≤ '+c+' →',pilihan:H.mk('x ≤ '+(x+ (b?0:0)),['x ≥ '+x,'x ≤ '+(c+b),'x ≤ '+(x+1),'x ≥ '+(x+1)]),benar:'x ≤ '+x,
    bahas:'Langkah: '+'pindahkan '+b+' ke kanan → '+a+'x ≤ '+(c+b)+', lalu bagi '+a+' → x ≤ '+x+'. Dibagi bilangan positif, tanda tidak berubah.'};
});
G('terjemahKalimat',function(){
  var k=H.i(2,5), b=H.i(2,9), x=H.i(2,9), c=k*x-b;
  return {q:k===2?'Dua kali suatu bilangan dikurangi '+b+' hasilnya '+c+'. Bilangan itu adalah…':H.p(['Tiga','Empat','Lima'])+' kali suatu bilangan dikurangi '+b+' hasilnya '+c+'. Bilangan itu adalah…',
    pilihan:H.mk(String(x),[String(c+b),String(x+1),String(c-b>0?c-b:c),String(x*k)]),benar:String(x),
    bahas:'Terjemahkan: '+k+'x − '+b+' = '+c+' → '+k+'x = '+(c+b)+' → x = '+x+'.'};
});
G('spldv',function(){
  var x=H.i(3,9), y=H.i(1,4), p=H.i(2,4), q=H.i(1,3), r=H.i(2,4);
  var e1=p*x+q*y, e2=r*x-y;
  var ask=H.p(['x','y','x+y']);
  var ans= ask==='x'?String(x): ask==='y'?String(y): String(x+y);
  var cands= ask==='x'?[String(y),String(x+y),String(y-p),String(x+1)]: ask==='y'?[String(x),String(x+y),String(y+1),String(x-y)]:[String(x),String(y),String(x*y),String(x+5)];
  return {q:p+'x'+(q===1?' + y':' + '+q+'y')+' = '+e1+' dan '+r+'x − y = '+e2+' → nilai '+ask+' = …',
    pilihan:H.mk(ans,cands),benar:ans,
    bahas:'Dari persamaan kedua y = '+r+'x − '+e2+'. Substitusi ke pertama: '+p+'x + '+q+'('+r+'x − '+e2+') = '+e1+' → x = '+x+', lalu y = '+y+'. Jadi '+ask+' = '+ans+'.'};
});
G('spldvSub',function(){
  var x=H.i(2,8), k=H.i(2,6), p=H.i(2,4), y=x+k;
  var e1=p*x+y;
  return {q:p+'x + y = '+e1+' dan y = x + '+k+'. Nilai x = …',pilihan:H.mk(String(x),[String(y),String(x+1),String(e1-p*k),String(x+k+1)]),benar:String(x),
    bahas:'Substitusi y = x + '+k+' → '+p+'x + (x + '+k+') = '+e1+' → '+(p+1)+'x = '+(e1-k)+' → x = '+x+' (y = '+y+').'};
});
G('bukuPulpen',function(){
  var p0=H.p([2000,3000,4000]), d=H.p([1000,2000,3000]), m=H.i(2,4), n=H.i(2,4);
  var b0=p0+d, total=m*b0+n*p0;
  return {q:'Harga '+m+' buku + '+n+' pulpen = '+H.rp(total)+'. Harga 1 buku '+H.rp(d)+' lebih mahal dari 1 pulpen. Harga 1 pulpen adalah…',
    pilihan:H.mk(H.rp(p0),[H.rp(b0),H.rp(p0+1000),H.rp(p0-d>0?p0-d:p0+2000)]),benar:H.rp(p0),
    bahas:'b = p + '+H.row(d)+'. Substitusi: '+m+'(p + '+H.row(d)+') + '+n+'p = '+H.row(total)+' → '+(m+n)+'p = '+H.row(total-m*d)+' → p = '+H.rp(p0)+'.'};
});
G('kuadratFaktor',function(){
  var r1=H.i(1,7), r2=H.i(1,7); if(r1===r2) r2=r2+1;
  var mode=H.p(['neg','neg','pos','mix']);
  var b,c,roots;
  if(mode==='neg'){ b=r1+r2; c=r1*r2; roots=[-r1,-r2]; }
  else if(mode==='pos'){ b=-(r1+r2); c=r1*r2; roots=[r1,r2]; }
  else { b=r2-r1; c=-r1*r2; roots=[-r1,r2]; }
  var str=roots.slice().sort(function(a2,b2){return a2-b2;}).map(H.mn).join(' dan ');
  var flip=roots.map(function(v){return H.mn(-v);}).sort(function(a2,b2){return a2-b2;}).join(' dan ');
  return {q:'Akar-akar persamaan x² '+(b<0?'− '+Math.abs(b):'+ '+Math.abs(b))+'x '+(c<0?'− '+Math.abs(c):'+ '+Math.abs(c))+' = 0 adalah…',
    pilihan:H.mk(str,[flip,(r1+1)+' dan '+(r2+1),(r1-1)+' dan '+(r2+1),H.mn(r1*2)+' dan '+H.mn(r2)]),benar:str,
    bahas:'Cari dua bilangan: dikali '+H.mn(c)+', dijumlah '+H.mn(-b)+' → '+H.mn(roots[0])+' dan '+H.mn(roots[1])+'. Jadi (x − ('+H.mn(roots[0])+'))(x − ('+H.mn(roots[1])+')) = 0 → x = '+str+'.'};
});
G('kuadratLead',function(){
  var a=H.p([2,3]), r1=H.i(1,4), r2=H.i(1,4); if(r1===r2) r2=r2+1;
  var b=a*r2+r1, c=r1*r2;
  var ans='('+a+'x + '+r1+')(x + '+r2+')';
  return {q:'Faktor dari '+a+'x² + '+b+'x + '+c+' adalah…',
    pilihan:H.mk(ans,['('+a+'x + '+r2+')(x + '+r1+')','('+a+'x + '+r1+')(x − '+r2+')','(x + '+r1+')(x + '+r2+')']),benar:ans,
    bahas:'Kali balik untuk cek: '+a+'x² + '+a*r2+'x + '+r1+'x + '+r1*r2+' = '+a+'x² + '+b+'x + '+c+' ✓'};
});
G('kuadratJumlahAkar',function(){
  var p=H.i(1,8), q=H.i(1,8); if(p===q)q=q+1;
  var b=-(p+q), c=p*q, ans=String(p+q);
  return {q:'Jika x₁ dan x₂ adalah akar x² '+(b<0?'− '+Math.abs(b):'+ '+Math.abs(b))+'x + '+c+' = 0, maka x₁ + x₂ = …',
    pilihan:H.mk(ans,[H.mn(b),String(c),String(Math.abs(p-q)),String(p+q+1)]),benar:ans,
    bahas:'Jumlah akar = −b/a = −('+H.mn(b)+')/1 = '+(p+q)+'. (Akarnya '+p+' dan '+q+' → '+p+' + '+q+' = '+ans+' ✓)'};
});
G('kuadratSelisihKuadrat',function(){
  var k=H.i(3,14);
  return {q:'Penyelesaian x² − '+k*k+' = 0 adalah…',pilihan:H.mk(k+' atau −'+k,[String(k),String(k*k)+' atau −'+String(k*k),String(k)+' dan '+String(k+1)]),benar:k+' atau −'+k,
    bahas:'x² = '+k*k+' → x = ±√'+k*k+' = '+k+' atau −'+k+'. Selalu ada dua jawaban untuk x² = bilangan positif.'};
});
G('kuadratHasilKali',function(){
  var a=H.p([2,3]), p=H.i(1,6), q=H.i(1,6); if(p===q)q=q+1;
  var b=-a*(p+q), c=a*p*q, ans=String(p*q);
  return {q:'Hasil kali akar-akar '+a+'x² '+(b<0?'− '+Math.abs(b):'+ '+Math.abs(b))+'x + '+c+' = 0 adalah…',
    pilihan:H.mk(ans,[String(c),String(p+q),String(b)]),benar:ans,
    bahas:'Hasil kali = c/a = '+c+'/'+a+' = '+ans+'.'};
});
G('kuadratDariAkar',function(){
  var r1=H.i(-5,-1), r2=H.i(1,5);
  var b=-(r1+r2), c=r1*r2;
  var bs=(b===0?'':(b===1?' + x':(b===-1?' − x':(b>0?' + '+b+'x':' − '+Math.abs(b)+'x'))));
  var cs=(c===0?'':(c>0?' + '+c:' − '+Math.abs(c)));
  var ans='x²'+bs+cs+' = 0';
  var w1='x²'+(b===0?'':(b>0?' − '+(b===1?'x':b+'x'):' + '+(b===-1?'x':Math.abs(b)+'x')))+(c>0?' − '+c:' + '+Math.abs(c))+' = 0';
  var w2='x²'+(b===0?'':(b>0?' − '+(b===1?'x':b+'x'):' + '+(b===-1?'x':Math.abs(b)+'x')))+cs+' = 0';
  var w3='x²'+(b===0?'':(b>0?' + '+(b===1?'x':b+'x'):' − '+(b===-1?'x':Math.abs(b)+'x')))+(c>0?' − '+c:' + '+Math.abs(c))+' = 0';
  return {q:'Persamaan kuadrat yang akar-akarnya '+H.mn(r1)+' dan '+r2+' adalah…',
    pilihan:H.mk(ans,[w1,w2,w3]),benar:ans,
    bahas:'(x − ('+H.mn(r1)+'))(x − '+r2+') = 0 → jumlah akar '+(r1+r2)+', hasil kali '+c+'. Bentuk: x² − (jumlah)x + (hasil kali) = '+ans+'.'};
});

/* ---------- FUNGSI & TERAPAN ---------- */
G('fungsiLinear',function(){
  var a=H.i(2,5), b=H.i(1,9), v=-H.i(1,6), ans=a*v+b;
  return {q:'f(x) = '+a+'x + '+b+'. Nilai f('+H.mn(v)+') = …',pilihan:H.mk(String(ans),[String(-ans),String(a*Math.abs(v)+b),String(ans+b)]),benar:String(ans),
    bahas:'Ganti x dengan '+H.mn(v)+': '+a+'('+H.mn(v)+') + '+b+' = '+ans+'.'};
});
G('fungsiKuadrat',function(){
  var a=H.i(2,3), b=H.i(1,5), x=H.i(3,6), ans=a*x*x+b*x;
  return {q:'f(x) = '+a+'x² + '+b+'x. Nilai f('+x+') = …',pilihan:H.mk(String(ans),[String(a*x*x),String(a*x+b),String(ans-b),String(ans+2)]),benar:String(ans),
    bahas:a+'('+x+'²) + '+b+'('+x+') = '+a+'×'+x*x+' + '+b*x+' = '+ans+'.'};
});
G('garisSumbuY',function(){
  var m=H.i(2,5), c=H.i(-5,8);
  return {q:'Garis y = '+m+'x '+(c<0?'− '+Math.abs(c):'+ '+c)+' memotong sumbu y di titik…',
    pilihan:H.mk('(0, '+H.mn(c)+')',['('+H.mn(c)+', 0)','(0, '+m+')','('+m+', 0)']),benar:'(0, '+H.mn(c)+')',
    bahas:'Sumbu y artinya x = 0 → y = '+m+'(0) '+(c<0?'− '+Math.abs(c):'+ '+c)+' = '+H.mn(c)+'. Titiknya (0, '+H.mn(c)+').'};
});
G('tiketAnakDewasa',function(){
  var c=H.p([10000,12000,15000]), anak=H.i(16,30), dewasa=40-anak;
  var total=anak*c+dewasa*2*c, ans=H.rp(2*c);
  return {q:'Total 40 tiket terjual '+H.rp(total)+'. '+anak+' di antaranya tiket anak, sisanya dewasa. Harga tiket dewasa dua kali harga tiket anak. Harga tiket dewasa adalah…',
    pilihan:H.mk(ans,[H.rp(c),H.rp(c+5000),H.rp(2*c+5000)]),benar:ans,
    bahas:'Anak '+anak+', dewasa '+dewasa+'. Misal tiket anak = x → '+anak+'x + '+dewasa+'(2x) = '+(anak+2*dewasa)+'x = '+H.rp(total)+' → x = '+H.rp(c)+'. Dewasa = '+ans+'.'};
});
G('biayaLinear',function(){
  var a=H.p([4000,5000,6000,8000]), b=H.p([15000,20000,25000]), n=H.i(6,15), ans=a*n+b;
  return {q:'Biaya sewa: C(n) = '+H.row(a)+'n + '+H.row(b)+' untuk n tamu. Biaya untuk '+n+' tamu adalah…',
    pilihan:H.mk(H.rp(ans),[H.rp(a*n),H.rp(ans+5000),H.rp(b),H.rp(a+b)]),benar:H.rp(ans),
    bahas:'C('+n+') = '+H.row(a)+'('+n+') + '+H.row(b)+' = '+H.rp(a*n)+' + '+H.rp(b)+' = '+H.rp(ans)+'.'};
});
G('tabelLinear',function(){
  var s=H.i(3,9), d=H.i(2,5), n=H.i(6,10);
  var v1=s, v2=s+d, v3=s+2*d, v4=s+3*d, ans=s+d*(n-1);
  return {q:'Tabel: minggu 1 = '+v1+', minggu 2 = '+v2+', minggu 3 = '+v3+', minggu 4 = '+v4+'. Kalau trennya berlanjut, minggu '+n+' = …',
    pilihan:H.mk(String(ans),[String(ans+2),String(ans-2),String(s+d*n),String(ans+1)]),benar:String(ans),
    bahas:'Naik '+d+' tiap minggu (tetap) → linear. Dari minggu 1 ke minggu '+n+' ada '+(n-1)+' langkah → '+s+' + '+d+' × '+(n-1)+' = '+ans+'.'};
});

/* ---------- GEOMETRI ---------- */
G('pythagoras',function(){
  var fam=H.p([[3,4,5],[6,8,10],[5,12,13],[9,12,15],[8,15,17],[7,24,25],[12,16,20]]);
  var a=fam[0], b=fam[1], c=fam[2];
  if(H.p(['c','a'])==='a'){ // cari sisi tegak
    return {q:'Segitiga siku-siku dengan sisi miring '+c+' dan satu sisi tegak '+b+'. Sisi tegak yang lain adalah…',
      pilihan:H.mk(String(a),[String(c-b),String(a+1),String(b-1)]),benar:String(a),
      bahas:'a² = '+c+'² − '+b+'² = '+c*c+' − '+b*b+' = '+(c*c-b*b)+' → a = '+a+'. (Ini triple '+a+'-'+b+'-'+c+'.)'};
  }
  return {q:'Segitiga siku-siku punya sisi tegak '+a+' dan '+b+'. Sisi miringnya…',pilihan:H.mk(String(c),[String(a+b),String(c+1),String(b-a>0?b-a:c+2)]),benar:String(c),
    bahas:'c² = '+a+'² + '+b+'² = '+(a*a)+' + '+(b*b)+' = '+c*c+' → c = '+c+'.'};
});
G('bangunDatar',function(){
  var t=H.p(['segitiga','trapesium','jajargenjang','persegi']), a=H.i(6,18), h=H.i(4,12);
  if(t==='segitiga'){ var ans=H.dec(a*h/2); return {q:'Luas segitiga dengan alas '+a+' cm dan tinggi '+h+' cm adalah…',pilihan:H.mk(ans+' cm²',[a*h+' cm²',(a+h)+' cm²',(a*h/2+h)+' cm²',(a*h/2+3)+' cm²']),benar:ans+' cm²',bahas:'Luas = ½ × alas × tinggi = ½ × '+a+' × '+h+' = '+ans+' cm².'}; }
  if(t==='trapesium'){ var b2=a+H.i(2,8); var L=(a+b2)*h/2; return {q:'Luas trapesium dengan sisi sejajar '+a+' cm dan '+b2+' cm, tinggi '+h+' cm adalah…',pilihan:H.mk(L+' cm²',[(a+b2)*h+' cm²',(a+b2+h)+' cm²',(a*b2)+' cm²',(L+h)+' cm²']),benar:L+' cm²',bahas:'Luas = ½ × ('+a+' + '+b2+') × '+h+' = ½ × '+(a+b2)+' × '+h+' = '+L+' cm².'}; }
  if(t==='jajargenjang'){ var L2=a*h; return {q:'Jajar genjang dengan alas '+a+' cm dan tinggi '+h+' cm. Luasnya…',pilihan:H.mk(L2+' cm²',[(L2/2)+' cm²',((a+h)*2)+' cm²',(L2+h)+' cm²']),benar:L2+' cm²',bahas:'Luas jajar genjang = alas × tinggi = '+a+' × '+h+' = '+L2+' cm² (tidak dibagi 2).'}; }
  var p=a, l=h, K=2*(p+l);
  return {q:'Persegi panjang kelilingnya '+K+' cm dan panjangnya '+p+' cm. Luasnya…',pilihan:H.mk((p*l)+' cm²',[(K+p)+' cm²',(p*(l-1))+' cm²',(2*p+l)+' cm²']),benar:(p*l)+' cm²',bahas:'K = 2(p + l) → '+K+' = 2('+p+' + l) → l = '+l+'. Luas = '+p+' × '+l+' = '+(p*l)+' cm².'};
});
G('sudutSegitiga',function(){
  var a=H.i(30,80), b=H.i(30,80), c=180-a-b; if(c<20){a=50;b=60;c=70;}
  return {q:'Dua sudut segitiga besarnya '+a+'° dan '+b+'°. Sudut ketiganya adalah…',pilihan:H.mk(c+'°',[(180-a)+'°',(a+b)+'°',(c+10)+'°']),benar:c+'°',bahas:'180 − '+a+' − '+b+' = '+c+'°.'};
});
G('sudutGarisLurus',function(){
  var a=H.i(20,160);
  return {q:'Dua sudut bersebelahan pada sebuah garis lurus: satu '+a+'°, lainnya x. Nilai x = …',pilihan:H.mk((180-a)+'°',[(90-a>0?90-a:90+a)+'°',(180+a)+'°',(360-a)+'°']),benar:(180-a)+'°',bahas:'Sudut pada garis lurus berjumlah 180° → x = 180 − '+a+' = '+(180-a)+'°.'};
});
G('sebangun',function(){
  var a=H.i(3,8), k=H.p([1.5,2,2.5,3]), b=a*k, c=H.i(5,15), d=c*k;
  if(Math.round(b)!==b||Math.round(d)!==d) return GEN['sebangun']();
  return {q:'Dua segitiga sebangun. Sisi A '+a+' cm bersesuaian dengan sisi B '+b+' cm. Kalau ada sisi A lain '+c+' cm, sisi B yang bersesuaian adalah…',pilihan:H.mk(d+' cm',[(c+a)+' cm',(d+c)+' cm',(c-a)+' cm']),benar:d+' cm',bahas:'Perbandingan A : B = '+a+' : '+b+' = 1 : '+k+'. Jadi '+c+' : x = 1 : '+k+' → x = '+c+' × '+k+' = '+d+' cm.'};
});
G('segitigaSikuSamaKaki',function(){
  var s=H.i(3,10);
  return {q:'Segitiga siku-siku sama kaki dengan kedua sisi tegak '+s+' cm. Sisi miringnya…',pilihan:H.mk(s+'√2',[String(2*s),s+'√3',String(s*s)]),benar:s+'√2',bahas:'c² = '+s+'² + '+s+'² = '+(2*s*s)+' → c = √'+(2*s*s)+' = √'+s*s+' × √2 = '+s+'√2.'};
});
G('lingkaran',function(){
  var mode=H.p(['luas','keliling']);
  if(mode==='luas'){
    var r=H.p([7,14,21]);
    var L=22/7*r*r;
    return {q:'Luas lingkaran dengan jari-jari '+r+' cm (π = 22/7) adalah…',pilihan:H.mk(L+' cm²',[(2*22/7*r)+' cm²',(L/2)+' cm²',(r*r)+' cm²']),benar:L+' cm²',bahas:'L = πr² = 22/7 × '+r+'² = '+L+' cm².'};
  }
  var d=H.p([14,28,42]);
  var K=22/7*d;
  return {q:'Keliling lingkaran dengan diameter '+d+' cm (π = 22/7) adalah…',pilihan:H.mk(K+' cm',[(K*3.5)+' cm',(K/2)+' cm',(d*2)+' cm']),benar:K+' cm',bahas:'K = πd = 22/7 × '+d+' = '+K+' cm.'};
});
G('juring',function(){
  var s=H.p([45,90,120,180]), r=H.p([7,14]);
  var L=s/360*22/7*r*r;
  var pen=22/7*r*r;
  return {q:'Luas juring sudut '+s+'° pada lingkaran jari-jari '+r+' cm (π = 22/7) adalah…',pilihan:H.mk(Math.round(L)+' cm²',[pen+' cm²',(Math.round(L*2))+' cm²',(Math.round(L/2))+' cm²']),benar:Math.round(L)+' cm²',bahas:s+'/360 = '+(s/360)+'. Luas lingkaran = 22/7 × '+r+'² = '+pen+'. Juring = '+(s/360)+' × '+pen+' = '+Math.round(L)+' cm².'};
});
G('kubus',function(){
  var s=H.i(3,12);
  if(H.p(['v','lp'])==='v'){
    return {q:'Volume kubus dengan rusuk '+s+' cm adalah…',pilihan:H.mk((s*s*s)+' cm³',[(6*s*s)+' cm³',(3*s)+' cm³',(s*s)+' cm³']),benar:(s*s*s)+' cm³',bahas:'V = s³ = '+s+'³ = '+(s*s*s)+' cm³. ('+(6*s*s)+' itu luas permukaan.)'};
  }
  return {q:'Luas permukaan kubus dengan rusuk '+s+' cm adalah…',pilihan:H.mk((6*s*s)+' cm²',[(s*s*s)+' cm²',(4*s*s)+' cm²',(s*s)+' cm²']),benar:(6*s*s)+' cm²',bahas:'LP = 6s² = 6 × '+s*s+' = '+(6*s*s)+' cm².'};
});
G('balokVolume',function(){
  var p=H.i(8,15), l=H.i(4,10), t=H.i(3,8), V=p*l*t;
  return {q:'Volume balok berukuran '+p+' cm × '+l+' cm × '+t+' cm adalah…',pilihan:H.mk(V+' cm³',[(2*(p*l+p*t+l*t))+' cm³',(p+l+t)+' cm³',(Math.round(V/2))+' cm³']),benar:V+' cm³',bahas:'V = p × l × t = '+p+' × '+l+' × '+t+' = '+V+' cm³.'};
});
G('kerucutVolume',function(){
  var r=H.p([7,14]), t=H.p([6,9,12,15]);
  var V=Math.round(1/3*22/7*r*r*t);
  return {q:'Volume kerucut dengan jari-jari '+r+' cm dan tinggi '+t+' cm (π = 22/7) adalah…',pilihan:H.mk(V+' cm³',[(V*3)+' cm³',(Math.round(V*2))+' cm³',(Math.round(V/2))+' cm³']),benar:V+' cm³',bahas:'V = ⅓πr²t = ⅓ × 22/7 × '+r+'² × '+t+' = '+V+' cm³.'};
});
G('bolaLP',function(){
  var r=H.p([7,10,14,21]);
  var L=Math.round(4*(r===7||r===14||r===21?22/7:3.14)*r*r);
  return {q:'Luas permukaan bola dengan jari-jari '+r+' cm (π = '+(r%7===0?'22/7':'3,14')+') adalah…',pilihan:H.mk(L+' cm²',[Math.round(L/4)+' cm²',Math.round(L/2)+' cm²',(Math.round(L*2))+' cm²']),benar:L+' cm²',bahas:'LP = 4πr² = 4 × '+(r%7===0?'22/7':'3,14')+' × '+r+'² = '+L+' cm².'};
});
G('jarakTitik',function(){
  var fam=H.p([[6,8,10],[9,12,15],[8,15,17],[12,16,20],[5,12,13]]);
  var x=H.i(1,5), y=H.i(1,5);
  return {q:'Jarak titik ('+x+', '+y+') ke ('+(x+fam[0])+', '+(y+fam[1])+') adalah…',pilihan:H.mk(String(fam[2]),[String(fam[0]+fam[1]),String(fam[2]+1),String(fam[1]-fam[0])]),benar:String(fam[2]),
    bahas:'√(Δx² + Δy²) = √('+fam[0]+'² + '+fam[1]+'²) = √'+fam[2]*fam[2]+' = '+fam[2]+'.'};
});
G('titikTengah',function(){
  var x1=H.i(0,8)*2, y1=H.i(0,8)*2, x2=x1+H.i(1,6)*2, y2=y1+H.i(1,6)*2;
  var mx=(x1+x2)/2, my=(y1+y2)/2;
  return {q:'Titik tengah antara ('+x1+', '+y1+') dan ('+x2+', '+y2+') adalah…',pilihan:H.mk('('+mx+', '+my+')',['('+((x1+x2))+', '+my+')','('+mx+', '+((y1+y2))+')','('+x2+', '+y2+')']),benar:'('+mx+', '+my+')',
    bahas:'Rata-rata: x = ('+x1+'+'+x2+')/2 = '+mx+', y = ('+y1+'+'+y2+')/2 = '+my+'.'};
});

/* ---------- STATISTIKA & PELUANG ---------- */
G('meanData',function(){
  var n=5, m=H.i(5,15), v=[]; var s=0;
  for(var i=0;i<n-1;i++){ var x=m+H.i(-3,3); v.push(x); s+=x; }
  v.push(m*n-s);
  var arr=H.p([0,0,0,1])?v:v;
  var ans=String(m);
  return {q:'Mean dari data '+arr.join(', ')+' adalah…',pilihan:H.mk(ans,[String(m*n),String(m+1),String(arr.reduce(function(a,b){return a+b;},0))]),benar:ans,
    bahas:'Jumlah = '+arr.reduce(function(a,b){return a+b;},0)+', banyak data = 5 → mean = '+(m*5)+' ÷ 5 = '+m+'.'};
});
G('medianData',function(){
  var odd=H.p([true,false]);
  var v=[],n=odd?5:4;
  while(v.length<n){ var x=H.i(3,20); if(v.indexOf(x)<0) v.push(x); }
  v.sort(function(a,b){return a-b;});
  var ans= odd?String(v[2]):String((v[1]+v[2])/2).replace('.',',');
  return {q:'Median dari data '+v.slice().sort(function(){return Math.random()-0.5;}).join(', ')+' adalah…',pilihan:H.mk(ans,[odd?String(v[1]):String(v[1]),odd?String(v[3]):String(v[2]),String(v[v.length-1])]),benar:ans,
    bahas:'Urutkan: '+v.join(', ')+'. '+(odd?'Ganjil → ambil tengah: '+ans:'Genap → rata-rata dua tengah: ('+v[1]+' + '+v[2]+') ÷ 2 = '+ans)+'.'};
});
G('dataTambahan',function(){
  var n=H.p([4,5,6]), m=H.i(10,20), k=H.i(1,4), m2=m+k;
  var ans=(n+1)*m2-n*m;
  return {q:'Rata-rata '+n+' data adalah '+m+'. Setelah ditambah satu data baru, rata-ratanya jadi '+m2+'. Data baru itu bernilai…',pilihan:H.mk(String(ans),[String(m2),String(k),String((n+1)*m2)]),benar:String(ans),
    bahas:'Total lama = '+n+' × '+m+' = '+(n*m)+'. Total baru = '+(n+1)+' × '+m2+' = '+((n+1)*m2)+'. Data baru = '+((n+1)*m2)+' − '+(n*m)+' = '+ans+'.'};
});
G('modusData',function(){
  var m=H.i(2,9), v=[m,m,m];
  while(v.length<7){ var x=H.i(1,20); if(v.indexOf(x)<0) v.push(x); }
  v.sort(function(a,b){return a-b;});
  return {q:'Modus dari data '+v.join(', ')+' adalah…',pilihan:H.mk(String(m),[String(v[v.length-1]),String(v[0]),String(m+1)]),benar:String(m),
    bahas:'Angka '+m+' muncul 3 kali, paling banyak. Modus = nilai yang paling sering muncul.'};
});
G('jangkauan',function(){
  var mn=H.i(2,9), mx=mn+H.i(5,20);
  var v=[]; while(v.length<4){ var x=H.i(mn+1,mx-1); if(v.indexOf(x)<0) v.push(x); }
  v.push(mn); v.push(mx); v.sort(function(a,b){return a-b;});
  return {q:'Jangkauan dari data '+v.slice().sort(function(){return Math.random()-0.5;}).join(', ')+' adalah…',pilihan:H.mk(String(mx-mn),[String(mx),String(mn),String(mx-mn+2)]),benar:String(mx-mn),
    bahas:'Terbesar '+mx+', terkecil '+mn+' → jangkauan = '+mx+' − '+mn+' = '+(mx-mn)+'.'};
});
G('rataGabungan',function(){
  var n1=H.p([10,15,20,25]), n2=H.p([5,10,15]), m1=H.i(60,80), m2=m1+H.i(6,14);
  while((n1*m1+n2*m2)%(n1+n2)!==0){ m2=m2+1; }
  var ans=(n1*m1+n2*m2)/(n1+n2);
  return {q:'Rata-rata '+n1+' siswa adalah '+m1+' dan rata-rata '+n2+' siswa lain adalah '+m2+'. Rata-rata gabungannya…',pilihan:H.mk(String(ans),[String((m1+m2)/2).replace('.',','),String(m1+m2),String(Math.round(ans)+1)]),benar:String(ans),
    bahas:'('+n1+' × '+m1+' + '+n2+' × '+m2+') ÷ '+(n1+n2)+' = '+((n1*m1+n2*m2))+' ÷ '+(n1+n2)+' = '+ans+'. (Bukan ('+m1+'+'+m2+')/2 — itu jebakan rata-rata dari rata-rata.)'};
});
G('peluangDadu',function(){
  var mode=H.p(['genap','lebih','prima','kelipatan']);
  var f,teks;
  if(mode==='genap'){ f=3; teks='muncul bilangan genap'; }
  else if(mode==='lebih'){ var k=H.p([2,3,4]); f=6-k; teks='muncul angka lebih dari '+k; }
  else if(mode==='prima'){ f=3; teks='muncul bilangan prima'; }
  else { f=2; teks='muncul kelipatan 3'; }
  var ans=H.fr(f,6);
  return {q:'Satu dadu dilempar. Peluang '+teks+' adalah…',pilihan:H.mk(ans,[H.fr(f>1?f-1:f+1,6),H.fr(6-f,6),H.fr(f,12)]),benar:ans,
    bahas:'Kejadian yang diinginkan ada '+f+' dari 6 kemungkinan → '+f+'/6 = '+ans+'.'};
});
G('komplemenPersen',function(){
  var a=H.p([60,65,70,75,80,85,90]);
  var ans=H.dec((100-a)/100);
  return {q:'Peluang hari ini tidak hujan adalah '+H.dec(a/100)+'. Peluang hari ini hujan adalah…',pilihan:H.mk(ans,[H.dec(a/100),H.dec((200-a)/100),H.dec((100-a)/10)]),benar:ans,
    bahas:'Komplemen: 1 − '+H.dec(a/100)+' = '+ans+'.'};
});
G('duaDaduJumlah',function(){
  var s=H.p([3,4,5,6,7,8,9,10,11]);
  var c=6-Math.abs(s-7), ans=H.fr(c,36);
  return {q:'Dua dadu dilempar. Peluang jumlah mata dadunya '+s+' adalah…',pilihan:H.mk(ans,[H.fr(c,12),H.fr(c-1,36),H.fr(c+1,36)]),benar:ans,
    bahas:'Total kemungkinan 6 × 6 = 36. Pasangan berjumlah '+s+' ada '+c+' → '+c+'/36 = '+ans+'.'};
});
G('aturanPerkalian',function(){
  var a=H.i(3,6), b=H.i(3,6), c=H.i(2,4);
  var ans=a*b*c;
  return {q:'Dari kota A ke B ada '+a+' jalan, dari B ke C ada '+b+' jalan, dari C ke D ada '+c+' jalan. Banyak cara dari A ke D adalah…',pilihan:H.mk(String(ans),[String(a+b+c),String(ans+a),String(a*b)]),benar:String(ans),
    bahas:'Tiap langkah dikali: '+a+' × '+b+' × '+c+' = '+ans+'. (Dijumlah itu salah — '+a+'+'+b+'+'+c+' = '+(a+b+c)+'.)'};
});
G('kombinasi',function(){
  var mode=H.p(['2','3']);
  if(mode==='2'){ var n=H.i(4,9); var ans=n*(n-1)/2;
    return {q:'Banyak cara memilih 2 orang dari '+n+' orang adalah…',pilihan:H.mk(String(ans),[String(n*(n-1)),String(ans+1),String(n)]),benar:String(ans),bahas:'Urutan tidak penting → kombinasi. '+n+'C2 = ('+n+' × '+(n-1)+') ÷ 2 = '+ans+'.'};
  }
  var m=H.i(5,8); var a3=m*(m-1)*(m-2)/6;
  return {q:'Dari '+m+' orang akan dipilih 3 orang untuk satu tim. Banyak cara memilihnya…',pilihan:H.mk(String(a3),[String(m*(m-1)*(m-2)),String(a3+2),String(m*3)]),benar:String(a3),
    bahas:'Kombinasi: '+m+'C3 = ('+m+'×'+(m-1)+'×'+(m-2)+') ÷ (3×2×1) = '+a3+'.'};
});
G('permutasiBaris',function(){
  var n=H.i(4,6), f=1; for(var i=2;i<=n;i++) f*=i;
  return {q:'Banyak cara '+n+' orang berbaris adalah…',pilihan:H.mk(String(f),[String(f-1),String(n*n),String(f/2)]),benar:String(f),
    bahas:'Permutasi semua: '+n+'! = '+n+' × '+(n-1)+' × … × 1 = '+f+'.'};
});
G('pinAngka',function(){
  var n=H.p([3,4,5]), ans=Math.pow(10,n);
  return {q:'PIN ATM terdiri dari '+n+' angka (angka boleh berulang). Banyak PIN yang mungkin adalah…',pilihan:H.mk(H.row(ans),[H.row(n*10),H.row(ans/10),H.row(Math.pow(9,n))]),benar:H.row(ans),
    bahas:'Tiap posisi 10 kemungkinan (0–9): '+Array(n+1).join('10 × ').slice(0,-2)+' = '+H.row(ans)+'.'};
});
G('ketuaWakil',function(){
  var n=H.i(5,9), ans=n*(n-1);
  return {q:'Dari '+n+' calon, berapa cara memilih 1 ketua dan 1 wakil ketua?',pilihan:H.mk(String(ans),[String(n*(n-1)/2),String(n*n),String(ans+n)]),benar:String(ans),
    bahas:'Urutan penting (ketua beda dari wakil): '+n+' × '+(n-1)+' = '+ans+'. (Kalau yang ditanya tim 2 orang, baru '+n*(n-1)/2+'.)'};
});

/* ---------- PETA qid → generator (PK) ---------- */
Object.assign(GENMAP,{
  'pk-bil-1#3':'pecahanTambah','pk-bil-1#5':'pecahanBagi','pk-bil-1#6':'pecahanKurang','pk-bil-1#7':'pecahanUrut','pk-bil-1#8':'pecahanCampuran','pk-bil-1#9':'pecahanDariBilangan',
  'pk-bil-2#3':'persenDari','pk-bil-2#6':'persenNaikTurun','pk-bil-2#7':'desimalKePecahan','pk-bil-2#8':'persenDari','pk-bil-2#9':'rasioTotal','pk-bil-2#10':'senilaiLaju',
  'pk-bil-3#3':'pangkatKali','pk-bil-3#5':'kpk','pk-bil-3#6':'akarSederhana','pk-bil-3#7':'fpb','pk-bil-3#8':'polaSelisih','pk-bil-3#9':'pangkatNegatif','pk-bil-3#10':'kpkLonceng',
  'pk-alj-1#3':'substitusiKuadrat','pk-alj-1#6':'substitusiDua','pk-alj-1#7':'distribusi','pk-alj-1#8':'bagiSuku','pk-alj-1#10':'pangkatKoefisien',
  'pk-alj-2#3':'persLinearA','pk-alj-2#5':'pertidaksamaanNeg','pk-alj-2#6':'persLinearB','pk-alj-2#7':'persLinearC','pk-alj-2#8':'pertidaksamaanPos','pk-alj-2#9':'terjemahKalimat','pk-alj-2#10':'nilaiXPlus',
  'pk-alj-3#3':'spldv','pk-alj-3#5':'spldvSub','pk-alj-3#6':'spldv','pk-alj-3#7':'bukuPulpen','pk-alj-3#8':'spldv','pk-alj-3#9':'spldv',
  'pk-alj-4#3':'kuadratFaktor','pk-alj-4#5':'kuadratLead','pk-alj-4#6':'kuadratFaktor','pk-alj-4#7':'kuadratJumlahAkar','pk-alj-4#8':'kuadratSelisihKuadrat','pk-alj-4#9':'kuadratHasilKali','pk-alj-4#10':'kuadratDariAkar',
  'pk-alj-5#3':'fungsiLinear','pk-alj-5#6':'fungsiKuadrat','pk-alj-5#7':'garisSumbuY','pk-alj-5#9':'tiketAnakDewasa','pk-alj-5#10':'biayaLinear',
  'pk-geo-1#3':'pythagoras','pk-geo-1#5':'bangunDatar','pk-geo-1#6':'sudutSegitiga','pk-geo-1#7':'bangunDatar','pk-geo-1#8':'sebangun','pk-geo-1#9':'segitigaSikuSamaKaki','pk-geo-1#10':'sudutGarisLurus',
  'pk-geo-2#3':'bangunDatar','pk-geo-2#5':'lingkaran','pk-geo-2#6':'lingkaran','pk-geo-2#7':'juring','pk-geo-2#8':'bangunDatar','pk-geo-2#9':'bangunDatar','pk-geo-2#10':'lingkaran',
  'pk-geo-3#3':'kubus','pk-geo-3#5':'jarakTitik','pk-geo-3#6':'kubus','pk-geo-3#7':'balokVolume','pk-geo-3#8':'kerucutVolume','pk-geo-3#9':'bolaLP','pk-geo-3#10':'titikTengah',
  'pk-sta-1#3':'meanData','pk-sta-1#5':'medianData','pk-sta-1#6':'dataTambahan','pk-sta-1#7':'modusData','pk-sta-1#8':'jangkauan','pk-sta-1#9':'rataGabungan','pk-sta-1#10':'medianData',
  'pk-sta-2#3':'peluangDadu','pk-sta-2#7':'peluangDadu','pk-sta-2#8':'komplemenPersen','pk-sta-2#9':'duaDaduJumlah','pk-sta-2#10':'peluangDadu',
  'pk-sta-3#3':'aturanPerkalian','pk-sta-3#5':'kombinasi','pk-sta-3#7':'permutasiBaris','pk-sta-3#8':'kombinasi','pk-sta-3#9':'pinAngka','pk-sta-3#10':'ketuaWakil'
});
