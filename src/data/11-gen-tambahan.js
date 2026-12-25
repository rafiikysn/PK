/* ===== Tambahan materi: modulo, barisan & deret, kuartil ===== */
function G(n,f){ GEN[n]=f; }
var GMAP=window.GENMAP||(window.GENMAP={});

G('modulo',function(){
  var b=H.i(3,9), q=H.i(4,20), r=H.i(1,b-1), a=q*b+r;
  return {q:'Sisa '+a+' dibagi '+b+' adalah…',pilihan:H.mk(String(r),[String(q),String(b-r),String(r+b),String(a%7)]),benar:String(r),
    bahas:b+' × '+q+' = '+(q*b)+' (yang paling dekat di bawah '+a+'). '+a+' − '+(q*b)+' = '+r+'. Jadi '+a+' = '+b+' × '+q+' sisa '+r+'.'};
});
G('hariNanti',function(){
  var h=['Senin','Selasa','Rabu','Kamis','Jumat','Sabtu','Minggu'], i=H.i(0,6), n=H.i(23,140);
  if(n%7===0) n=n+1;
  var sisa=n%7, ans=h[(i+sisa)%7];
  var others=h.filter(function(x){return x!==ans;});
  return {q:'Hari ini hari '+h[i]+'. '+n+' hari lagi hari apa?',pilihan:H.mk(ans,others.slice(0,3)),benar:ans,
    bahas:'Pola berulang tiap 7 hari → pakai sisa: '+n+' ÷ 7 = '+Math.floor(n/7)+' sisa '+sisa+'. '+h[i]+' + '+sisa+' hari = '+ans+'.'};
});
G('sisaPangkat',function(){
  var n=H.i(4,20), cyc=[2,4,3,1], ans=cyc[(n-1)%4];
  var opts=cyc.map(function(x){return String(x);}).filter(function(x){return x!==String(ans);});
  return {q:'Sisa pembagian 2'+H.sup(n)+' oleh 5 adalah…',pilihan:H.mk(String(ans),opts),benar:String(ans),
    bahas:'Sisa 2 pangkat oleh 5 berulang tiap 4: 2, 4, 3, 1 (2, 4, 8→3, 16→1, 32→2 …). '+n+' ÷ 4 = '+Math.floor(n/4)+' sisa '+(n%4===0?4:n%4)+' → ambil suku ke-'+(n%4===0?4:n%4)+' dari pola: '+ans+'.'};
});
G('barisanArit',function(){
  var a=H.i(1,9), b=H.i(2,7), n=H.i(6,15), ans=a+(n-1)*b;
  return {q:'Barisan '+a+', '+(a+b)+', '+(a+2*b)+', … Suku ke-'+n+' adalah…',pilihan:H.mk(String(ans),[String(a+n*b),String(a+(n-1)*b+1),String(ans-b),String(ans+b)]),benar:String(ans),
    bahas:'Beda = '+(a+b)+' − '+a+' = '+b+'. Un = a + (n−1)b = '+a+' + '+(n-1)+' × '+b+' = '+ans+'.'};
});
G('barisanGeom',function(){
  var a=H.i(2,5), r=H.p([2,3]), n=H.i(4,6), ans=a*Math.pow(r,n-1);
  return {q:'Barisan '+a+', '+(a*r)+', '+(a*r*r)+', … Suku ke-'+n+' adalah…',pilihan:H.mk(String(ans),[String(a*Math.pow(r,n)),String(a*r*(n-1)),String(ans*r)]),benar:String(ans),
    bahas:'Rasio = '+(a*r)+' ÷ '+a+' = '+r+'. Un = a × r^(n−1) = '+a+' × '+r+H.sup(n-1)+' = '+ans+'.'};
});
G('jumlahArit',function(){
  var a=H.i(1,8), b=H.i(2,6), n=H.p([5,6,8,10]), ans=Math.round(n*(2*a+(n-1)*b)/2);
  return {q:'Jumlah '+n+' suku pertama barisan '+a+', '+(a+b)+', '+(a+2*b)+', … adalah…',pilihan:H.mk(String(ans),[String(a+(n-1)*b),String(ans*2),String(ans+b)]),benar:String(ans),
    bahas:'Sn = n/2 × (2a + (n−1)b) = '+n+'/2 × ('+(2*a)+' + '+(n-1)+'×'+b+') = '+(n/2)+' × '+(2*a+(n-1)*b)+' = '+ans+'.'};
});
G('jumlahGeom',function(){
  var a=H.p([2,3]), r=H.p([2,3]), n=H.i(4,6), ans=a*(Math.pow(r,n)-1)/(r-1);
  return {q:'Jumlah '+n+' suku pertama barisan '+a+', '+(a*r)+', '+(a*r*r)+', … adalah…',pilihan:H.mk(String(ans),[String(a*Math.pow(r,n)),String(ans/(r-1)),String(a*r*(n-1))]),benar:String(ans),
    bahas:'Sn = a(rⁿ − 1)/(r − 1) = '+a+'('+r+H.sup(n)+' − 1)/'+(r-1)+' = '+ans+'.'};
});
H.data7=function(){ var v=[]; while(v.length<7){ var x=H.i(2,40); if(v.indexOf(x)<0) v.push(x); } return v.sort(function(p,q){return p-q;}); };
G('kuartilQ1',function(){
  var v=H.data7();
  return {q:'Kuartil pertama (Q1) dari data '+v.join(', ')+' adalah…',pilihan:H.mk(String(v[1]),[String(v[2]),String(v[3]),String(v[0]),String(v[5])]),benar:String(v[1]),
    bahas:'7 data terurut: '+v.join(', ')+'. Q2 (median) = data ke-4 = '+v[3]+'. Q1 = median 3 data bawah ('+v.slice(0,3).join(', ')+') = '+v[1]+'.'};
});
G('kuartilQ3',function(){
  var v=H.data7();
  return {q:'Kuartil ketiga (Q3) dari data '+v.join(', ')+' adalah…',pilihan:H.mk(String(v[5]),[String(v[4]),String(v[3]),String(v[6])]),benar:String(v[5]),
    bahas:'7 data terurut: '+v.join(', ')+'. Q3 = median 3 data atas ('+v.slice(4).join(', ')+') = '+v[5]+'.'};
});
G('jik',function(){
  var v=H.data7(), ans=v[5]-v[1];
  return {q:'Jangkauan interkuartil (Q3 − Q1) dari data '+v.join(', ')+' adalah…',pilihan:H.mk(String(ans),[String(v[6]-v[0]),String(v[3]-v[1]),String(ans+2)]),benar:String(ans),
    bahas:'Q1 = '+v[1]+', Q3 = '+v[5]+' → JIK = '+v[5]+' − '+v[1]+' = '+ans+'. (Jangkauan biasa = '+v[6]+' − '+v[0]+' = '+(v[6]-v[0])+'.)'};
});
G('simpanganKuartil',function(){
  var v=H.data7(), jik=v[5]-v[1], ans=H.dec(jik/2);
  return {q:'Simpangan kuartil dari data '+v.join(', ')+' adalah…',pilihan:H.mk(ans+'',[H.dec(jik),H.dec(jik/2+1),String(jik)]),benar:ans,
    bahas:'Q3 − Q1 = '+v[5]+' − '+v[1]+' = '+jik+'. Simpangan kuartil = ½ × '+jik+' = '+ans+'.'};
});

Object.assign(GMAP,{
  'pk-bil-4#3':'modulo','pk-bil-4#5':'hariNanti','pk-bil-4#6':'modulo','pk-bil-4#7':'hariNanti','pk-bil-4#8':'sisaPangkat','pk-bil-4#9':'modulo',
  'pk-alj-6#3':'barisanArit','pk-alj-6#5':'barisanGeom','pk-alj-6#6':'barisanArit','pk-alj-6#7':'barisanGeom','pk-alj-6#8':'jumlahArit','pk-alj-6#9':'jumlahGeom',
  'pk-sta-4#3':'kuartilQ1','pk-sta-4#5':'jik','pk-sta-4#6':'kuartilQ1','pk-sta-4#7':'kuartilQ3','pk-sta-4#8':'jik','pk-sta-4#9':'simpanganKuartil'
});
