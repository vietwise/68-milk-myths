/* Huy chương sữa mẹ Betibuti, bản quốc tế (mini app độc lập, tách từ betibuti/huy-chuong.html).
   Công thức giữ nguyên bản Betibuti: bảng USD theo tháng 1–36 của Mothers' Milk Tool (Việt Nam),
   từ tháng 37 nối tiếp nhịp tháng 25–36, tính tới 120 tháng; quá 120 tháng là Huy chương Vô cực (chị Hồng 02/12).
   Chữ giao diện ở i18n.js và i18n-more.js. */
(function(){
'use strict';
var $=function(id){return document.getElementById(id)};
var LINK_APP='https://vietwise.github.io/68-milk-myths/milk-medal/';
/* Kho chung cho bản đồ toàn cầu: dán URL /exec của Apps Script (apps-script/ban-do-toan-cau.gs). Trống = chỉ lưu trên máy. */
var SHARED_MAP_URL='';  // cùng một URL cho bản đồ và thống kê toàn cầu; là kho chung với app Betibuti (betibuti/apps-script/huy-chuong.gs), dán giống APPS_SCRIPT_URL trong betibuti/huy-chuong.html

/* ---------- Ngôn ngữ ---------- */
var I=window.I18N||{};
var THU_TU=['en','vi','es','fr','pt','de','it','ru','tr','ar','hi','bn','id','ms','th','km','zh-CN','zh-TW','ja','ko','fil','sw'];
var LOCALE={'zh-CN':'zh-CN','zh-TW':'zh-TW',fil:'fil-PH'};
var L='en';
function str(k){var a=I[L]&&I[L].s[k];if(a==null)a=I.en.s[k];if(a==null)a=I.vi.s[k];return a==null?k:a}
function T(k,v){var s=str(k);v=v||{};
  if(typeof s==='object'){var f='other';try{f=new Intl.PluralRules(loc()).select(+v.n||0)}catch(e){}s=s[f]||s.other}
  return String(s).replace(/\{(\w+)\}/g,function(m,x){return v[x]!=null?v[x]:m})}
function loc(){return LOCALE[L]||L}
function nf(n,d){try{return new Intl.NumberFormat(loc(),{maximumFractionDigits:d||0}).format(n)}catch(e){return String(Math.round(n))}}
function chonNguBanDau(){
  var q=(location.search.match(/[?&]lang=([\w-]+)/)||[])[1];if(q&&I[q])return q;
  try{var s=localStorage.getItem('mm-lang');if(s&&(I[s]||s==='gt'))return s}catch(e){}
  var ds=navigator.languages||[navigator.language||'en'];
  for(var i=0;i<ds.length;i++){var c=ds[i]||'';if(I[c])return c;var g=c.split('-')[0];
    if(g==='zh')return /TW|HK|MO|Hant/i.test(c)?'zh-TW':'zh-CN';if(g==='tl')return 'fil';if(I[g])return g}
  return 'en'}

/* ---------- Tiền tệ: tỷ giá tham khảo, mẹ sửa được ---------- */
var TIEN={USD:1,VND:25500,EUR:0.92,GBP:0.78,CHF:0.88,SEK:10.5,NOK:10.8,PLN:4,RUB:90,UAH:41,TRY:34,SAR:3.75,AED:3.67,EGP:49,MAD:10,NGN:1550,KES:129,TZS:2600,UGX:3700,ZAR:18,INR:85,PKR:280,BDT:120,IDR:16000,MYR:4.5,SGD:1.35,THB:35,KHR:4100,LAK:21500,MMK:2100,PHP:57,CNY:7.2,TWD:32,HKD:7.8,JPY:150,KRW:1380,AUD:1.5,NZD:1.65,CAD:1.38,MXN:18.5,BRL:5.5,COP:4100,CLP:950,PEN:3.7};
var TIEN_NGU={vi:'VND',en:'USD',es:'EUR',fr:'EUR',pt:'BRL',de:'EUR',it:'EUR',ru:'RUB',tr:'TRY',ar:'SAR',hi:'INR',bn:'BDT',id:'IDR',ms:'MYR',th:'THB',km:'KHR','zh-CN':'CNY','zh-TW':'TWD',ja:'JPY',ko:'KRW',fil:'PHP',sw:'KES'};
var TIEN_VUNG={VN:'VND',US:'USD',GB:'GBP',IE:'EUR',FR:'EUR',DE:'EUR',ES:'EUR',IT:'EUR',PT:'EUR',NL:'EUR',BE:'EUR',AT:'EUR',FI:'EUR',GR:'EUR',CH:'CHF',SE:'SEK',NO:'NOK',PL:'PLN',RU:'RUB',UA:'UAH',TR:'TRY',SA:'SAR',AE:'AED',EG:'EGP',MA:'MAD',NG:'NGN',KE:'KES',TZ:'TZS',UG:'UGX',ZA:'ZAR',IN:'INR',PK:'PKR',BD:'BDT',ID:'IDR',MY:'MYR',SG:'SGD',TH:'THB',KH:'KHR',LA:'LAK',MM:'MMK',PH:'PHP',CN:'CNY',TW:'TWD',HK:'HKD',JP:'JPY',KR:'KRW',AU:'AUD',NZ:'NZD',CA:'CAD',MX:'MXN',BR:'BRL',CO:'COP',CL:'CLP',PE:'PEN'};
function tienMacDinh(){var ds=navigator.languages||[navigator.language||''];for(var i=0;i<ds.length;i++){var c=ds[i]||'',m=c.match(/-([A-Z]{2})$/i),g=c.split('-')[0];if(m&&TIEN_VUNG[m[1].toUpperCase()]&&(g===L.split('-')[0]||(g==='tl'&&L==='fil')))return TIEN_VUNG[m[1].toUpperCase()]}return TIEN_NGU[L]||'USD'}
function cur(){return S.cur||'USD'}
function tyGia(c){c=c||cur();return (S.tg&&S.tg[c])||TIEN[c]||1}
function tenTien(c){try{return new Intl.DisplayNames([loc()],{type:'currency'}).of(c)}catch(e){return c}}
function tienGonVN(d){if(d>=1e9)return (Math.round(d/1e7)/100).toString().replace('.',',')+' tỷ đồng';if(d>=1e6)return Math.round(d/1e6)+' triệu đồng';return nf(d)+' đồng'}
/* usd -> chuỗi tiền theo đơn vị c. gon=true: viết gọn (in lên huy chương, tóm tắt) */
function tien(usd,c,gon){c=c||cur();var v=usd*tyGia(c);
  if(c==='VND'&&L==='vi')return gon?tienGonVN(v):nf(v)+' đồng';
  try{var o={style:'currency',currency:c,maximumFractionDigits:0};if(gon&&v>=1e6){o.notation='compact';o.maximumFractionDigits=1}return new Intl.NumberFormat(loc(),o).format(v)}catch(e){return nf(v)+' '+c}}
function soTien(usd,c){c=c||cur();var v=usd*tyGia(c);if(c==='VND'&&L==='vi')return nf(v);try{return new Intl.NumberFormat(loc(),{maximumFractionDigits:0}).format(v)}catch(e){return nf(v)}}

/* ---------- Công thức (giữ nguyên Betibuti) ---------- */
var MMT_USD=[1776.14236,3802.28184,5924.35046,7970.83857,10034.76833,11813.81764,13467.86838,14680.06373,16124.81457,18133.51241,19633.49516,21078.24596,22194.23313,23310.22029,24426.20746,25542.19463,26658.18179,27774.16896,28890.15612,30006.14329,31122.13046,32238.11762,33354.10479,34470.09196,35190.08368,35910.0754,36630.06712,37350.05884,38070.05056,38790.04228,39510.034,40230.02572,40950.01744,41670.00916,42390.00088,43109.9926];
var MMT_TANG=(MMT_USD[35]-MMT_USD[24])/11;
var MAX_THANG=120;      // tính số lít, tiền tới 120 tháng
var NHAP_MAX=360;       // ô nhập cho phép quá 120 tháng: khi đó là Huy chương Vô cực
function mmtUsd(m){m=Math.max(1,Math.min(MAX_THANG,m|0));return m<=36?MMT_USD[m-1]:MMT_USD[35]+MMT_TANG*(m-36)}
function voCuc(m){return (m|0)>MAX_THANG}

/* ---------- Trạng thái ---------- */
function doc(){try{return JSON.parse(localStorage.getItem('milk-medal'))||{}}catch(e){return {}}}
function luu(){try{localStorage.setItem('milk-medal',JSON.stringify(S))}catch(e){}}
function sach(s,n){return String(s||'').replace(/[<>{}`\\\u0000-\u001F]/g,' ').replace(/\s+/g,' ').trim().slice(0,n)}
var S=doc();S.dat=S.dat||{};S.beKhac=S.beKhac||[];S.tg=S.tg||{};S.tu=S.tu||[];
L=chonNguBanDau();if(L==='gt')L='en';
var TAO={loai:'thang',thang:6,mau:'vang',nen:'hong',ngoc:[],gia:'loc'};
if(S.tao)Object.assign(TAO,S.tao);
function tenBe(){return String(S.tenBe||'').trim()||T('baby')}
function tuoiNgay(){if(!S.ngaySinh)return null;var d=new Date(S.ngaySinh+'T00:00:00');if(isNaN(d))return null;return Math.floor((Date.now()-d)/864e5)}
function thangNhap(){var v=parseInt($('mmtThang').value,10);if(!isFinite(v)||v<1)v=1;return Math.min(NHAP_MAX,v)}
function dsBe(){var a=[{ten:tenBe(),thang:thangNhap()}];S.beKhac.forEach(function(b,i){a.push({ten:String(b.ten||'').trim()||T('babyN',{n:i+2}),thang:b.thang||1})});return a}
function tongMe(){var t={lit:0,usd:0,thang:0,n:0};dsBe().forEach(function(b){var ux=mmtUsd(b.thang);t.usd+=ux;t.lit+=ux/100;t.thang+=b.thang;t.n++});return t}

/* ---------- Vẽ huy chương ---------- */
var MAU_HC={
  vang:{k:'cGold',goc:'#F2C21B',sang:'#FFE88A',toi:'#B98A06',so:'#D23A5C',xoay:0,bh:1,gm:1},
  do:{k:'cRed',goc:'#D2342C',sang:'#F2847A',toi:'#8A1A12',so:'#FFFFFF',xoay:-48,bh:1,gm:1.35},
  xanh:{k:'cBlue',goc:'#2C4EA6',sang:'#7C98E6',toi:'#16306E',so:'#FFFFFF',xoay:170,bh:.7,gm:1.45},
  bac:{k:'cSilver',goc:'#A8A8A8',sang:'#E6E6E6',toi:'#6A6A6A',so:'#C8302A',xoay:0,bh:.06,gm:1.1},
  hong:{k:'cPink',goc:'#EB5CAC',sang:'#F8B8DC',toi:'#9C2C6C',so:'#FFFFFF',xoay:-80,bh:.72,gm:1.25},
  la:{k:'cGreen',goc:'#3FA34D',sang:'#A3DE95',toi:'#1F6B2B',so:'#FFFFFF',xoay:72,bh:.55,gm:1.5},
  tim:{k:'cPurple',goc:'#8E5BD1',sang:'#C9AEF2',toi:'#55308A',so:'#FFE680',xoay:-145,bh:.75,gm:1.35}
};
var NGOC={
  hieuky:{k:'gCurious',m:['#FBE3A0','#F6D57A','#F2C94C','#D9AE45','#B08A30'],quang:'rgba(255,214,90,.85)'},
  thichnghi:{k:'gAdapt',m:['#F6C0A4','#F19E77','#EE7B48','#D0602F','#A84E2A'],quang:'rgba(255,140,90,.8)'},
  benchi:{k:'gPersist',m:['#9097FF','#5560FF','#2234F5','#0A16D8','#0412B0'],quang:'rgba(60,80,255,.9)'},
  anlac:{k:'gPeace',m:['#FFFFFF','#F4F4EC','#FBFBF4','#D6D6D0','#B8B8B2'],quang:'rgba(255,255,255,.95)'}
};
var NGOC_THU_TU=['hieuky','thichnghi','benchi','anlac'];
function veKimCuong(x,cx,cy,w,k){var c=NGOC[k];if(!c)return;var m=c.m,h=w*.8,Lf=cx-w/2,Tp=cy-h/2;
  function P(a,b){return [Lf+a*w,Tp+b*h]}
  var t0=P(.2,0),t1=P(.4,0),t2=P(.6,0),t3=P(.8,0),g0=P(0,.3),g1=P(.33,.3),g2=P(.67,.3),g3=P(1,.3),d=P(.5,1);
  function duong(ds){x.beginPath();ds.forEach(function(p,i){i?x.lineTo(p[0],p[1]):x.moveTo(p[0],p[1])});x.closePath()}
  x.save();x.shadowColor=c.quang;x.shadowBlur=w*.35;x.fillStyle=m[2];duong([t0,t3,g3,d,g0]);x.fill();x.restore();
  [[[g0,t0,g1],m[1]],[[t0,t1,g1],m[0]],[[t1,t2,g2,g1],m[1]],[[t2,t3,g2],m[0]],[[t3,g3,g2],m[3]],[[g0,g1,d],m[3]],[[g1,g2,d],m[2]],[[g2,g3,d],m[4]]].forEach(function(f){x.fillStyle=f[1];duong(f[0]);x.fill()});
  x.strokeStyle='rgba(60,40,20,.22)';x.lineWidth=Math.max(1,w*.02);x.lineJoin='round';duong([t0,t3,g3,d,g0]);x.stroke()}
function anhKimCuong(k,n){var c=document.createElement('canvas');c.width=c.height=n||64;veKimCuong(c.getContext('2d'),c.width/2,c.height/2+2,c.width*.68,k);return c.toDataURL()}
var HC_MAU=new Image(),HC_LOGO=new Image(),HC_CHO=[],HC_DA=0;
function hcKhiSan(fn){if(HC_DA>=2)fn();else HC_CHO.push(fn)}
function hcXong(){HC_DA++;if(HC_DA>=2){var c=HC_CHO;HC_CHO=[];c.forEach(function(f){try{f()}catch(e){}})}}
HC_MAU.onload=hcXong;HC_LOGO.onload=hcXong;HC_MAU.src='img/medal.webp';HC_LOGO.src='img/betibuti-green.webp';
var HC_TAM={x:502/1003,y:483/970,r:205/1003},HC_DEM={};
function hcDoiMau(k,nho){
  var kk=k+(nho?'-nho':'');if(HC_DEM[kk])return HC_DEM[kk];
  var im=HC_MAU,tl=nho?Math.min(1,440/im.width):1,c=document.createElement('canvas');c.width=Math.round(im.width*tl);c.height=Math.round(im.height*tl);var x=c.getContext('2d');x.drawImage(im,0,0,c.width,c.height);
  var m=MAU_HC[k]||MAU_HC.vang;
  if(k!=='vang'){var d=x.getImageData(0,0,c.width,c.height),p=d.data,xo=m.xoay/360;
    for(var i=0;i<p.length;i+=4){if(!p[i+3])continue;
      var r=p[i]/255,g=p[i+1]/255,b=p[i+2]/255,mx=Math.max(r,g,b),mn=Math.min(r,g,b),l=(mx+mn)/2,h=0,s=0,dd=mx-mn;
      if(dd){s=l>.5?dd/(2-mx-mn):dd/(mx+mn);h=mx===r?(g-b)/dd+(g<b?6:0):mx===g?(b-r)/dd+2:(r-g)/dd+4;h/=6}
      h=(h+xo+1)%1;s=Math.min(1,s*m.bh);l=Math.pow(l,m.gm);
      var q=l<.5?l*(1+s):l+s-l*s,pp=2*l-q;
      p[i]=255*hcH(pp,q,h+1/3);p[i+1]=255*hcH(pp,q,h);p[i+2]=255*hcH(pp,q,h-1/3)}
    x.putImageData(d,0,0)}
  HC_DEM[kk]=c;return c}
function hcH(p,q,t){if(t<0)t+=1;if(t>1)t-=1;if(t<1/6)return p+(q-p)*6*t;if(t<1/2)return q;if(t<2/3)return p+(q-p)*(2/3-t)*6;return p}
var F='"Quicksand","Nunito",system-ui,-apple-system,"Segoe UI",sans-serif';
function vuaChu(x,txt,w,co,dam){var s=co;x.font=dam+' '+Math.round(s)+'px '+F;while(x.measureText(txt).width>w&&s>co*.55){s*=.94;x.font=dam+' '+Math.round(s)+'px '+F}}
function tieuDeHC(o){var n=(o.ds||[]).length||2;return o.loai==='72h'?T('mTitle72'):o.loai==='vc'?T('mTitleInf'):o.loai==='me'?T('mTitleMom',{n:n}):T('mTitleMonths')}
function tenHC(o){var b=o.loai==='me'?'':(o.be?tenCua(o):String(S.tenBe||'').trim()),m=String(S.tenMe||'').trim();return [b,m].filter(Boolean).join(' · ')}
function giaChu(o){if(!o.gia||o.gia==='an')return '';var ux=0,cong='';
  if(o.loai==='me')(o.ds||[]).forEach(function(t){ux+=mmtUsd(t)});else if(o.loai==='thang')ux=mmtUsd(o.thang);else if(o.loai==='vc'){ux=mmtUsd(MAX_THANG);cong='+'}else return '';
  return T('medalValue',{l:nf(Math.round(ux/100))+cong,v:tien(ux,o.gia==='usd'?'USD':cur(),true)+cong})}
function veHuyChuong(cv,o){
  var Sz=cv.width,x=cv.getContext('2d'),m=MAU_HC[o.mau]||MAU_HC.vang;
  x.clearRect(0,0,Sz,Sz);x.direction='ltr';
  x.fillStyle=o.nen==='xanh'?'#C8DEE7':'#F2C6CC';x.beginPath();if(x.roundRect)x.roundRect(0,0,Sz,Sz,Sz*.05);else x.rect(0,0,Sz,Sz);x.fill();
  x.fillStyle='#1E8A3C';x.textAlign='center';x.textBaseline='alphabetic';
  var td=tieuDeHC(o);vuaChu(x,td,Sz*.92,Sz*.062,'800');x.fillText(td,Sz/2,Sz*.095);
  var tn=tenHC(o);if(tn){x.fillStyle='#B03A7A';vuaChu(x,tn,Sz*.9,Sz*.042,'700');x.fillText(tn,Sz/2,Sz*.15)}
  if(HC_DA<2){hcKhiSan(function(){veHuyChuong(cv,o)});return}
  var ds=NGOC_THU_TU.filter(function(k){return (o.ngoc||[]).indexOf(k)>=0}),n=ds.length,gc=giaChu(o);
  var mh=(n?Sz*.55:Sz*.66)-(gc?Sz*.085:0)-(tn?Sz*.05:0)-Sz*.035,anh=hcDoiMau(o.mau,Sz<=640),mw=mh*anh.width/anh.height,mx0=(Sz-mw)/2,my0=tn?Sz*.175:Sz*.125;
  x.drawImage(anh,mx0,my0,mw,mh);
  var cx=mx0+mw*HC_TAM.x,cy=my0+mh*HC_TAM.y,R=mw*HC_TAM.r;
  x.save();x.shadowColor='rgba(0,0,0,.28)';x.shadowBlur=R*.06;x.shadowOffsetY=R*.025;x.textBaseline='middle';x.fillStyle=m.so;
  if(o.loai==='72h'){
    x.font='700 '+Math.round(R*.8)+'px '+F;x.fillText('72',cx,cy-R*.3);
    vuaChu(x,T('m72a'),R*1.5,R*.3,'700');x.fillText(T('m72a'),cx,cy+R*.28);vuaChu(x,T('m72b'),R*1.4,R*.3,'700');x.fillText(T('m72b'),cx,cy+R*.62);
  }else if(o.loai==='vc'){
    x.strokeStyle=m.so;x.lineWidth=R*.13;x.lineCap='round';x.beginPath();
    for(var t=0;t<=Math.PI*2+.01;t+=.05){var d=1+Math.sin(t)*Math.sin(t),px=cx+R*.62*Math.cos(t)/d,py=cy-R*.18+R*.62*Math.sin(t)*Math.cos(t)/d;if(t===0)x.moveTo(px,py);else x.lineTo(px,py)}
    x.stroke();var u=T('mInfSub');vuaChu(x,u,R*1.4,R*.3,'700');x.fillText(u,cx,cy+R*.5);
  }else{
    var so=String(o.loai==='me'?((o.ds||[]).length||2):(o.thang||6));x.font='700 '+Math.round(so.length>2?R*.85:so.length>1?R*1.08:R*1.3)+'px '+F;x.fillText(so,cx,cy-R*.12);
    var dv=o.loai==='me'?T('mBabyUnit',{n:+so}):T('mUnit',{n:+so});vuaChu(x,dv,R*1.3,R*.36,'700');x.fillText(dv,cx,cy+R*.6);
  }
  x.restore();
  var gy=my0+mh+Sz*.035;
  if(gc){var py=my0+mh+Sz*.012,ph=Sz*.062;vuaChu(x,gc,Sz*.86,Sz*.036,'700');var pw=Math.min(Sz*.94,x.measureText(gc).width+Sz*.07);
    x.save();x.fillStyle='rgba(255,255,255,.88)';x.strokeStyle=m.goc;x.lineWidth=Math.max(2,Sz*.005);x.beginPath();if(x.roundRect)x.roundRect((Sz-pw)/2,py,pw,ph,ph/2);else x.rect((Sz-pw)/2,py,pw,ph);x.fill();x.stroke();
    x.fillStyle='#8A5A00';x.textBaseline='middle';x.fillText(gc,Sz/2,py+ph/2+Sz*.002);x.restore();gy+=Sz*.088}
  ds.forEach(function(k,i){var gx=Sz/2+(i-(n-1)/2)*Sz*.19,rr=Sz*.038;veKimCuong(x,gx,gy,rr*2.3,k);
    var tg=T(NGOC[k].k);x.fillStyle='#5A2A40';vuaChu(x,tg,Sz*.18,Sz*.032,'600');x.textBaseline='alphabetic';x.fillText(tg,gx,gy+rr+Sz*.036)});
  var lw=Sz*.3,lh=lw*HC_LOGO.height/HC_LOGO.width,ly=(n?Sz*.968:Sz*.958)-lh;
  x.drawImage(HC_LOGO,(Sz-lw)/2,ly,lw,lh);
  var cl=T('club');x.fillStyle='#0AA044';vuaChu(x,cl,Sz*.6,Sz*.034,'800');x.textBaseline='alphabetic';x.fillText(cl,Sz/2,ly-Sz*.008);
}

/* ---------- Bước 1: tính ---------- */
function bangLit(){var r=[['p1','0,58','18'],['p6','0,65','118'],['p12','0,51','211'],['p24','0,37','345'],['p36','0,24','431']],b=$('bangLit');b.textContent='';
  r.forEach(function(d){var tr=document.createElement('tr');[T(d[0]),'≈ '+nf(+d[1].replace(',','.'),2),T('litresN',{n:+d[2],l:nf(+d[2])})].forEach(function(t){var td=document.createElement('td');td.textContent=t;tr.appendChild(td)});b.appendChild(tr)})}
function tinh(){var m=thangNhap();$('mmtThang').value=m;var ux=mmtUsd(m),vc=voCuc(m);
  $('mmtLit').textContent=nf(ux/100)+(vc?'+':'');$('mmtUsd').textContent=nf(ux)+(vc?'+':'');
  var c=cur();$('oLoc').hidden=c==='USD';$('mmtLoc').textContent=soTien(ux)+(vc?'+':'');$('tenTien').textContent=c==='VND'&&L==='vi'?'đồng':tenTien(c);
  $('kqThang').innerHTML='';$('kqThang').appendChild(document.createTextNode(T('resultGiven',{n:m})));
  $('mmtUoc').hidden=m<=36;$('mmtUoc').textContent=vc?T('infNote'):T('estNote');
  S.thang=m;luu();veTongMe();tomTat()}
function veTongMe(){var o=$('tongMe'),ds=dsBe();$('nhanThang').textContent=ds.length>1?T('monthsOf',{name:ds[0].ten}):T('monthsLabel');
  if(ds.length<2){o.hidden=true;return}o.hidden=false;o.textContent='';
  ds.forEach(function(b){var ux=mmtUsd(b.thang),d=document.createElement('div');d.className='dong';var a=document.createElement('span');a.textContent='👶 '+b.ten+' · '+T('nMonths',{n:b.thang})+' '+(voCuc(b.thang)?'♾️':'');var c=document.createElement('span');c.textContent=T('litApprox',{l:nf(ux/100),v:tien(ux,null,true)});d.appendChild(a);d.appendChild(c);o.appendChild(d)});
  var t=tongMe(),g=document.createElement('div');g.className='tong';g.textContent=T('totalLine',{n:t.n,l:nf(t.lit),v:tien(t.usd,null,true)});o.appendChild(g)}
function veDsBe(){var o=$('dsBe');o.textContent='';
  S.beKhac.forEach(function(b,i){var d=document.createElement('div');d.className='dongbe';
    var l1=document.createElement('label');l1.textContent=T('babyNameN',{n:i+2});var t=document.createElement('input');t.type='text';t.maxLength=24;t.placeholder=T('babyN',{n:i+2});t.value=b.ten||'';t.oninput=function(){b.ten=sach(this.value,24);luu();veTongMe();veTao()};l1.appendChild(t);
    var l2=document.createElement('label');l2.textContent=T('monthsShort');var n=document.createElement('input');n.type='number';n.min=1;n.max=NHAP_MAX;n.inputMode='numeric';n.value=b.thang||1;n.oninput=function(){var v=parseInt(this.value,10);if(!isFinite(v))return;b.thang=Math.min(NHAP_MAX,Math.max(1,v));if(TAO.be===i+1)TAO.thang=b.thang;luu();veTongMe();veTao()};l2.appendChild(n);
    var x=document.createElement('button');x.type='button';x.className='xoabe';x.textContent='✕';x.setAttribute('aria-label',T('removeBaby',{n:i+2}));x.onclick=function(){S.beKhac.splice(i,1);if(TAO.be){TAO.be=0;TAO.thang=thangNhap()}luu();veDsBe();veTao()};
    d.appendChild(l1);d.appendChild(l2);d.appendChild(x);o.appendChild(d)});
  $('btnThemBe').textContent=S.beKhac.length?T('addAnother'):T('addBaby');veTongMe()}
function veTien(){var s=$('chonTien'),c=cur();s.textContent='';
  Object.keys(TIEN).forEach(function(k){var o=document.createElement('option');o.value=k;o.textContent=k+' · '+tenTien(k);s.appendChild(o)});s.value=c;
  $('nhanTyGia').textContent=T('rateLabel');$('tyGia').value=tyGia();$('maTien').textContent=c;$('oTyGia').hidden=c==='USD';
  $('btnTyGiaGoc').textContent='↺ '+nf(TIEN[c],4);$('cf2').textContent=c==='USD'?'':T('formula2',{cur:c,rate:nf(tyGia(),4)});
  $('giaLoc').textContent=c==='VND'&&L==='vi'?'Tiền Việt':c;$('giaLoc').hidden=c==='USD'}
function datTyGia(v){v=parseFloat(String(v).replace(',','.'));var c=cur();if(!isFinite(v)||v<=0)v=TIEN[c];S.tg[c]=v;luu();veTien();tinh();veTao()}

/* ---------- Bước 2: tạo ---------- */
function veTao(){
  var ds=dsBe();$('loaiMe').hidden=ds.length<2;if(ds.length<2&&TAO.loai==='me')TAO.loai='thang';if(!ds[TAO.be||0])TAO.be=0;
  if(TAO.loai==='me')TAO.ds=ds.map(function(b){return b.thang});
  if(TAO.loai==='thang'&&voCuc(TAO.thang))TAO.loai='vc';
  if(cur()==='USD'&&TAO.gia==='loc')TAO.gia='usd';
  document.querySelectorAll('[data-loai]').forEach(function(b){b.setAttribute('aria-pressed',b.dataset.loai===TAO.loai)});
  document.querySelectorAll('[data-mau]').forEach(function(b){b.setAttribute('aria-pressed',b.dataset.mau===TAO.mau)});
  document.querySelectorAll('[data-nen]').forEach(function(b){b.setAttribute('aria-pressed',b.dataset.nen===TAO.nen)});
  document.querySelectorAll('[data-ngoc]').forEach(function(b){b.setAttribute('aria-pressed',TAO.ngoc.indexOf(b.dataset.ngoc)>=0)});
  document.querySelectorAll('[data-gia]').forEach(function(b){b.setAttribute('aria-pressed',b.dataset.gia===(TAO.gia||'an'))});
  var cb=$('dsChonBe');cb.hidden=ds.length<2||TAO.loai==='me';cb.textContent='';
  if(!cb.hidden)ds.forEach(function(b,i){var n=document.createElement('button');n.type='button';n.textContent='👶 '+b.ten;n.setAttribute('aria-pressed',(TAO.be||0)===i);n.onclick=function(){TAO.be=i;TAO.thang=b.thang;TAO.loai=voCuc(b.thang)?'vc':'thang';veTao()};cb.appendChild(n)});
  $('oThang').hidden=TAO.loai!=='thang';$('thangChu').textContent=T('monthsFrom1',{n:TAO.thang});
  $('giaGoiY').textContent=TAO.loai==='me'?T('valHintMom'):TAO.loai==='72h'?T('valHintOther'):TAO.loai==='vc'?T('valHintInf'):TAO.thang>36?T('valHint37'):'';
  veHuyChuong($('xemHC'),TAO);S.tao=TAO;luu();veLaiKe();tomTat()}
var hgKe=null;function veLaiKe(){clearTimeout(hgKe);hgKe=setTimeout(function(){veKe();veCuaBe()},350)}
function datThang(n){n=parseInt(n,10);if(!isFinite(n))n=1;n=Math.min(NHAP_MAX,Math.max(1,n));$('mmtThang').value=n;if(!TAO.be){TAO.thang=n;if(TAO.loai==='thang'||TAO.loai==='vc')TAO.loai=voCuc(n)?'vc':'thang'}tinh();veTao()}

/* ---------- Bước 3: khoe ---------- */
var hcDang=null,blobDang=null,urlDang=null;
function tenCua(o){if(o.loai==='me')return S.tenMe||T('mom');var ds=dsBe();return o.be&&ds[o.be]?ds[o.be].ten:tenBe()}
function cauKhoe(o){var ten=tenCua(o);if(o.loai==='me'){var ds=o.ds||[];return T('bragMom',{name:ten,n:ds.length||2,m:ds.reduce(function(a,b){return a+(+b||0)},0)})}
  return o.loai==='72h'?T('brag72',{name:ten}):o.loai==='vc'?T('bragInf',{name:ten}):T('bragMonths',{name:ten,n:o.thang})}
function chuKhoe(o){var gc=giaChu(o),ng=(o.ngoc||[]).map(function(k){return NGOC[k]&&T(NGOC[k].k)}).filter(Boolean);
  return '🏅 '+cauKhoe(o)+'!'+(gc?'\n💰 '+T('shareValue',{v:gc}):'')+(ng.length?'\n💎 '+T('shareGems',{list:ng.join(', ')}):'')+'\n'+(S.tenMe?T('shareMom',{mom:S.tenMe}):T('shareNoMom'))+'\n'+T('slogan')+'\n'+T('shareApp',{url:linkChiaSe()})+'\n'+T('hashtags')}
function linkChiaSe(){return LINK_APP+'?lang='+L}
function catDong(x,txt,w){var tu=txt.split(' '),r=[],d='';if(tu.length<3&&x.measureText(txt).width>w){tu=Array.from(txt)}var noi=tu.length>txt.split(' ').length?'':' ';tu.forEach(function(t){var th=d?d+noi+t:t;if(x.measureText(th).width>w&&d){r.push(d);d=t}else d=th});if(d)r.push(d);return r}
function taiFont(){return document.fonts&&document.fonts.load?Promise.all([document.fonts.load('600 60px Quicksand'),document.fonts.load('700 34px Quicksand'),document.fonts.load('800 40px Nunito')]).catch(function(){}):Promise.resolve()}
function veAnh(o){return taiFont().then(function(){
  var N=1080,cv=document.createElement('canvas');cv.width=cv.height=N;var x=cv.getContext('2d');x.direction='ltr';
  var g=x.createLinearGradient(0,0,N,N);g.addColorStop(0,'#FFF6D6');g.addColorStop(.5,'#FFFFFF');g.addColorStop(1,'#FDE8F3');x.fillStyle=g;x.fillRect(0,0,N,N);
  x.fillStyle='#E8C054';x.fillRect(0,0,N,14);x.fillRect(0,N-14,N,14);
  var m=document.createElement('canvas');m.width=m.height=720;veHuyChuong(m,o);x.drawImage(m,(N-720)/2,36);
  var y=828;x.textAlign='center';x.fillStyle='#12282B';x.font='600 46px '+F;
  var dong=catDong(x,'🏅 '+cauKhoe(o)+'!',N-120);if(dong.length>2){x.font='600 38px '+F;dong=catDong(x,'🏅 '+cauKhoe(o)+'!',N-120).slice(0,3)}
  dong.forEach(function(d){x.fillText(d,N/2,y);y+=54});
  x.fillStyle='#EB5CAC';x.font='600 32px '+F;var tt=o.loai==='me'?T('proudFamily'):S.tenMe?T('proudMom',{mom:S.tenMe}):T('proudMomNo');x.fillText(tt,N/2,y+4,N-100);
  x.fillStyle='#8A5A00';x.font='600 26px '+F;x.fillText(T('slogan'),N/2,N-78,N-80);
  x.fillStyle='#0B7FA6';x.font='600 26px '+F;x.fillText('Wise-GDP-Calculator · vietwise.github.io/68-milk-myths/milk-medal',N/2,N-38,N-80);
  return cv})}
function veKhoe(){var o=hcDang;if(!o)return;$('csGoiY').hidden=true;blobDang=null;
  veAnh(o).then(function(cv){cv.toBlob(function(b){if(o!==hcDang)return;blobDang=b;if(urlDang)URL.revokeObjectURL(urlDang);urlDang=URL.createObjectURL(b);$('anhKhoe').src=urlDang;$('anhKhoe').alt=cauKhoe(o)},'image/png')})}
function moKhoe(o,khongDoi){hcDang=o;veKhoe();if(!khongDoi)diBuoc(3)}

/* ---------- Ba bước ---------- */
var BUOC=1,DA_XONG=0;
function tomTat(){if(!$('tom1'))return;var m=thangNhap(),ux=mmtUsd(m),tm=tongMe();
  $('tom1').textContent=DA_XONG>=1&&tm.n>1?'✓ '+T('sumMany',{n:tm.n,l:nf(tm.lit),v:tien(tm.usd,null,true)}):DA_XONG>=1?'✓ '+T('sumOne',{m:T('nMonths',{n:m}),l:nf(ux/100),v:tien(ux,null,true)}):T('s1Hint');
  var lo=TAO.loai==='72h'?T('t72'):TAO.loai==='vc'?T('tInf'):TAO.loai==='me'?T('tMom'):T('nMonths',{n:TAO.thang});
  $('tom2').textContent=DA_XONG>=2?'✓ '+lo+' · '+T((MAU_HC[TAO.mau]||MAU_HC.vang).k):DA_XONG>=1?T('s2Hint'):T('waitStep1');
  $('tom3').textContent=DA_XONG>=2?T('s3Hint'):T('notYet')}
function diBuoc(n,cuon){BUOC=n;if(n-1>DA_XONG)DA_XONG=n-1;[1,2,3].forEach(function(i){var mo=i===n;$('r'+i).hidden=!mo;$('b'+i).classList.toggle('mo',mo);$('b'+i).classList.toggle('xong',!mo&&i<=DA_XONG);$('b'+i).classList.toggle('cho',!mo&&i>DA_XONG+1);$('b'+i).querySelector('.daubuoc').setAttribute('aria-expanded',mo)});tomTat();
  if(n===3&&!hcDang)moKhoe(JSON.parse(JSON.stringify(TAO)),true);
  if(cuon!==false)try{$('b'+n).scrollIntoView({behavior:'smooth',block:'start'})}catch(e){}}

/* ---------- Kệ huy chương ---------- */
var HC=[
 {k:'72h',ngay:3,o:{loai:'72h',mau:'vang',nen:'hong'}},
 {k:'1',ngay:30,o:{loai:'thang',thang:1,mau:'hong',nen:'hong'}},
 {k:'6',ngay:182,o:{loai:'thang',thang:6,mau:'vang',nen:'hong'}},
 {k:'12',ngay:365,o:{loai:'thang',thang:12,mau:'do',nen:'hong'}},
 {k:'24',ngay:730,o:{loai:'thang',thang:24,mau:'xanh',nen:'hong'}},
 {k:'36',ngay:1095,o:{loai:'thang',thang:36,mau:'bac',nen:'hong'}},
 {k:'48',ngay:1461,o:{loai:'thang',thang:48,mau:'vang',nen:'xanh'}},
 {k:'60',ngay:1826,o:{loai:'thang',thang:60,mau:'la',nen:'xanh'}},
 {k:'vc',ngay:3684,o:{loai:'vc',mau:'vang',nen:'xanh'}}
];
function tenMoc(h){return h.k==='72h'?T('moc72'):h.k==='vc'?T('mocInf'):T('nMonths',{n:+h.k})}
function cauMoc(h){var o=h.o;return cauKhoe(Object.assign({},o))}
function thangTuoi(t){if(t<31)return T('ageD',{n:t});var th=Math.floor(t/30.44);return th<24?T('ageM',{n:th}):th%12?T('ageYM',{y:Math.floor(th/12),m:th%12}):T('ageY',{y:th/12})}
function oHC(h){return Object.assign({},h.o,{ngoc:TAO.ngoc.slice(),gia:TAO.gia})}
function veKe(){
  var t=tuoiNgay(),ke=$('ke'),keD=$('keDat');ke.textContent='';keD.textContent='';var soDat=0;
  HC.forEach(function(h){var dat=!!S.dat[h.k],du=t!=null&&t>=h.ngay;if(dat)soDat++;
    var o=document.createElement('div');o.className='hc'+(dat?' dat':du?' san':' khoa');
    var im=document.createElement('canvas');im.width=im.height=360;im.setAttribute('role','img');im.setAttribute('aria-label',tenMoc(h));o.appendChild(im);veHuyChuong(im,oHC(h));
    var m=document.createElement('div');m.className='moc';m.textContent=(dat?'✨ ':du?'🎁 ':'🔒 ')+tenMoc(h);o.appendChild(m);
    var tt=document.createElement('div');tt.className='tt';tt.textContent=dat?T('stDone'):t==null?T('stNeedDob'):du?T('stReady'):T('stLeft',{n:h.ngay-t});o.appendChild(tt);
    var b=document.createElement('button');b.type='button';
    if(dat){b.className='bKhoe';b.textContent=T('btnShow');b.onclick=function(){moKhoe(oHC(h))}}
    else{b.className='bDat';b.textContent=T('btnAchieved');b.disabled=!du;b.onclick=function(){S.dat[h.k]=Date.now();luu();veKe();vui(T('congrats',{s:cauMoc(h)}));setTimeout(function(){moKhoe(oHC(h))},900)}}
    o.appendChild(b);
    if(dat){var bo=document.createElement('button');bo.type='button';bo.className='goiy bo';bo.textContent=T('unmark');bo.onclick=function(){delete S.dat[h.k];luu();veKe()};o.appendChild(bo)}
    (dat?keD:ke).appendChild(o)});
  $('soDat').textContent=soDat+'/'+HC.length;demKe();
  $('keGoiY').hidden=t!=null;if(t==null){$('tien').hidden=true;return}$('tien').hidden=false;
  var sau=HC.filter(function(h){return h.ngay>t})[0],truoc=HC.filter(function(h){return h.ngay<=t}).pop(),a=truoc?truoc.ngay:0;
  if(sau){$('tienChu').textContent='💪 '+T('progress',{name:tenBe(),age:thangTuoi(t),n:sau.ngay-t,moc:tenMoc(sau)});$('tienThanh').style.width=Math.round((t-a)/(sau.ngay-a)*100)+'%'}
  else{$('tienChu').textContent='🌳 '+T('progressDone',{name:tenBe(),age:thangTuoi(t)});$('tienThanh').style.width='100%'}}
function demKe(){var n=$('keDat').children.length+$('keCuaBe').children.length,m=$('ke').children.length;$('soNhan').textContent=n?'('+n+')':'';$('soToi').textContent=m?'('+m+')':'';$('chuaNhan').hidden=n>0;$('ke').parentNode.hidden=!m}
function veCuaBe(){var ke=$('keCuaBe');ke.textContent='';
  S.tu.slice().reverse().forEach(function(o){var d=document.createElement('div');d.className='hc dat';var c=document.createElement('canvas');c.width=c.height=360;d.appendChild(c);
    var b=document.createElement('button');b.type='button';b.className='bKhoe';b.textContent=T('btnShow');b.onclick=function(){moKhoe(o)};d.appendChild(b);
    var x=document.createElement('button');x.type='button';x.className='goiy bo';x.textContent=T('delete');x.onclick=function(){var i=S.tu.indexOf(o);if(i>=0){S.tu.splice(i,1);luu();veCuaBe()}};d.appendChild(x);
    ke.appendChild(d);veHuyChuong(c,o)});demKe()}

/* ---------- Chia sẻ ---------- */
async function chep(t){try{await navigator.clipboard.writeText(t);return true}catch(e){try{var ta=document.createElement('textarea');ta.value=t;document.body.appendChild(ta);ta.select();var r=document.execCommand('copy');ta.remove();return r}catch(e2){return false}}}
function bao(t){$('csGoiY').textContent=t;$('csGoiY').hidden=false}
async function taiAnh(){if(!blobDang)return false;var ten='breast-milk-medal-'+(hcDang.loai==='thang'?hcDang.thang+'m':hcDang.loai)+'.png';
  try{var a=document.createElement('a');a.href=URL.createObjectURL(blobDang);a.download=ten;document.body.appendChild(a);a.click();a.remove();return true}catch(e){return false}}
$('btnShare').onclick=async function(){var t=chuKhoe(hcDang);
  try{if(blobDang){var f=new File([blobDang],'breast-milk-medal.png',{type:'image/png'});if(navigator.canShare&&navigator.canShare({files:[f]})){await navigator.share({files:[f],text:t});vui(T('shareThanks'));return}}
    if(navigator.share){await navigator.share({title:T('docTitle'),text:t,url:linkChiaSe()});return}}catch(e){if(e&&e.name==='AbortError')return}
  await chep(t);bao(T('noShare'))};
$('csFB').onclick=function(){chep(chuKhoe(hcDang));this.href='https://www.facebook.com/sharer/sharer.php?u='+encodeURIComponent(linkChiaSe());bao(T('fbMsg'))};
$('csWA').onclick=async function(){var t=chuKhoe(hcDang);
  if(L==='vi'){try{if(navigator.share){await navigator.share({text:t,url:linkChiaSe()});return}}catch(e){if(e&&e.name==='AbortError')return}var ok=await chep(t);bao(ok?T('zaloMsg'):T('dlFirst'));return}
  window.open('https://wa.me/?text='+encodeURIComponent(t),'_blank','noopener');bao(T('waMsg'))};
$('csAnh').onclick=async function(){var ok=await taiAnh();bao(ok?T('dlOk'):T('dlFail'))};
$('csChep').onclick=async function(){var ok=await chep(chuKhoe(hcDang));bao(ok?T('copyOk'):T('copyFail'))};

/* ---------- Vui ---------- */
var hopVui=document.createElement('div');hopVui.className='vui';hopVui.setAttribute('role','status');document.body.appendChild(hopVui);var hg=null;
function vui(t){hopVui.textContent=t;hopVui.classList.add('hien');clearTimeout(hg);hg=setTimeout(function(){hopVui.classList.remove('hien')},3200);
  if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;var k=['💗','🏅','🌸','💞','✨'];
  for(var i=0;i<16;i++){(function(i){var s=document.createElement('span');s.className='timbay';s.textContent=k[i%k.length];s.style.left=(50+(Math.random()-.5)*60)+'vw';s.style.bottom='70px';s.style.setProperty('--dx',((Math.random()-.5)*160)+'px');s.style.animationDelay=(i*50)+'ms';document.body.appendChild(s);setTimeout(function(){s.remove()},2000+i*50)})(i)}}

/* ---------- Bản đồ toàn cầu ----------
   Vị trí làm tròn 0,02 độ (~2 km). Chưa đồng ý thì không lưu gì. Chưa có SHARED_MAP_URL thì chỉ lưu trên máy này. */
var VAI={need:{mau:'#EB5CAC',k:'roleNeed'},help:{mau:'#2E9E0B',k:'roleHelp'},pro:{mau:'#0B7FA6',k:'rolePro'}};
var MAP=null,LOP=null,diemChon=null,dauChon=null,DS={};
function maMay(){var k='mm-id',v=null;try{v=localStorage.getItem(k)}catch(e){}if(!v){v='mm-'+Date.now().toString(36)+'-'+Math.random().toString(36).slice(2,10);try{localStorage.setItem(k,v)}catch(e){}}return v}
/* Mã bí mật của máy (mm-id) chỉ gửi lên kho; khóa công khai trên bản đồ = 16 ký tự đầu SHA-256 của mã đó (kho tính giống vậy). */
var KHOA='toi';
function tinhKhoa(){try{var b=new TextEncoder().encode(maMay());return crypto.subtle.digest('SHA-256',b).then(function(h){KHOA=Array.from(new Uint8Array(h)).map(function(x){return ('0'+x.toString(16)).slice(-2)}).join('').slice(0,16)}).catch(function(){})}catch(e){return Promise.resolve()}}
function lam(x){return Math.round(x*50)/50}
function km(a,b){var R=6371,r=Math.PI/180,d1=(b.lat-a.lat)*r,d2=(b.lng-a.lng)*r,h=Math.sin(d1/2)*Math.sin(d1/2)+Math.cos(a.lat*r)*Math.cos(b.lat*r)*Math.sin(d2/2)*Math.sin(d2/2);return 2*R*Math.asin(Math.sqrt(h))}
function giaTriCuaToi(){var t=tongMe();return {l:Math.round(t.lit),n:t.n,vc:dsBe().some(function(b){return voCuc(b.thang)})}}
function taiDS(){if(SHARED_MAP_URL){return fetch(SHARED_MAP_URL+'?a=ds').then(function(r){return r.json()}).then(function(j){DS=(j&&j.ds)||{};veMap()}).catch(function(){DS={};if(S.ban)DS[KHOA]=S.ban;veMap()})}
  DS={};if(S.ban)DS[KHOA]=S.ban;veMap();return Promise.resolve()}
function guiBan(d){if(!SHARED_MAP_URL)return Promise.resolve(true);return fetch(SHARED_MAP_URL,{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify(d?{a:'luu',id:maMay(),d:d}:{a:'xoa',id:maMay()})}).then(function(r){return r.json()}).then(function(j){return !!(j&&j.ok)}).catch(function(){return false})}
function moMap(){var o=$('banDo');if(MAP||!window.L||!o)return;
  try{MAP=window.L.map(o,{worldCopyJump:true,minZoom:2,zoomControl:true}).setView([16,106],2);
    window.L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',{maxZoom:14,subdomains:'abc',attribution:'© OpenStreetMap'}).addTo(MAP);
    MAP.attributionControl.setPrefix('<a href="https://leafletjs.com" target="_blank" rel="noopener">Leaflet</a>');LOP=window.L.layerGroup().addTo(MAP);
    MAP.on('click',function(e){chonDiem(e.latlng.lat,e.latlng.lng)})}catch(e){MAP=null;o.classList.add('loi');o.textContent=T('mapFail')}}
function chonDiem(lat,lng){diemChon={lat:lam(lat),lng:lam(((lng+540)%360)-180)};
  if(MAP){if(dauChon)dauChon.remove();dauChon=window.L.circleMarker([diemChon.lat,diemChon.lng],{radius:9,color:'#12282B',weight:3,fillColor:'#fff',fillOpacity:1}).addTo(MAP)}
  $('viTriGoiY').textContent=T('spotChosen');veDsGan()}
function popup(d){var w=document.createElement('div');var b=document.createElement('b');b.textContent=d.ten||T('mom');w.appendChild(b);
  var v=document.createElement('div');v.textContent=T(VAI[d.vai]?VAI[d.vai].k:'roleNeed');v.style.color=(VAI[d.vai]||VAI.need).mau;w.appendChild(v);
  if(d.nx){var n=document.createElement('div');n.textContent=d.nx;w.appendChild(n)}
  if(d.l){var l=document.createElement('div');l.textContent='🏅 '+T('mapMilk',{l:nf(d.l),n:d.n||1})+(d.vc?' ♾️':'');w.appendChild(l)}return w}
function veMap(){var dem={need:0,help:0,pro:0};Object.keys(DS).forEach(function(k){var d=DS[k];if(d&&dem[d.vai]!=null)dem[d.vai]++});
  var ct=$('chuThich');ct.textContent='';['need','help','pro'].forEach(function(k){var s=document.createElement('span');var c=document.createElement('i');c.className='cham';c.style.background=VAI[k].mau;s.appendChild(c);s.appendChild(document.createTextNode(T(VAI[k].k)+' '+dem[k]));ct.appendChild(s)});
  var s=document.createElement('span');var c=document.createElement('i');c.className='cham';c.style.background='#fff';c.style.borderColor='#12282B';s.appendChild(c);s.appendChild(document.createTextNode(T('you')));ct.appendChild(s);
  if(MAP&&LOP){LOP.clearLayers();Object.keys(DS).forEach(function(k){var d=DS[k];if(!d||!isFinite(d.lat))return;var la=(VAI[d.vai]||VAI.need);
    window.L.circleMarker([d.lat,d.lng],{radius:k===KHOA?10:8,color:k===KHOA?'#12282B':'#fff',weight:2,fillColor:la.mau,fillOpacity:.95}).bindPopup(popup(d)).addTo(LOP)})}
  $('btnAn').hidden=!S.ban;$('btnDongY').textContent=S.ban?T('update'):T('agree');veDsGan()}
function veDsGan(){var o=$('dsGan');o.textContent='';var goc=diemChon||(S.ban&&{lat:S.ban.lat,lng:S.ban.lng});
  var ds=Object.keys(DS).filter(function(k){return k!==KHOA&&DS[k]&&isFinite(DS[k].lat)}).map(function(k){var d=DS[k];return {d:d,km:goc?km(goc,d):null}});
  if(goc)ds.sort(function(a,b){return a.km-b.km});
  if(!ds.length){var p=document.createElement('p');p.className='goiy';p.textContent=T('listEmpty');o.appendChild(p);return}
  ds.slice(0,30).forEach(function(x){var b=document.createElement('button');b.type='button';b.className='nguoi';
    var h=document.createElement('div');h.className='h1';var c=document.createElement('i');c.className='cham';c.style.background=(VAI[x.d.vai]||VAI.need).mau;h.appendChild(c);
    var t=document.createElement('span');t.className='ten';t.textContent=x.d.ten||T('mom');h.appendChild(t);
    if(x.km!=null){var k=document.createElement('span');k.className='km';k.textContent='~'+nf(x.km<10?Math.round(x.km*10)/10:x.km,1)+' km';h.appendChild(k)}b.appendChild(h);
    var n=document.createElement('div');n.className='nx';n.textContent=(x.d.nx||T(VAI[x.d.vai]?VAI[x.d.vai].k:'roleNeed'))+(x.d.l?' · 🏅 '+T('mapMilk',{l:nf(x.d.l),n:x.d.n||1}):'');b.appendChild(n);
    b.onclick=function(){if(MAP){MAP.setView([x.d.lat,x.d.lng],9);try{$('banDo').scrollIntoView({behavior:'smooth',block:'center'})}catch(e){}}};o.appendChild(b)})}
$('btnViTri').onclick=function(){var b=this;if(!navigator.geolocation){$('viTriGoiY').textContent=T('geoFail');return}
  b.disabled=true;navigator.geolocation.getCurrentPosition(function(p){b.disabled=false;chonDiem(p.coords.latitude,p.coords.longitude);if(MAP)MAP.setView([diemChon.lat,diemChon.lng],8)},function(){b.disabled=false;$('viTriGoiY').textContent=T('geoFail')},{enableHighAccuracy:false,timeout:12000,maximumAge:600000})};
$('btnDongY').onclick=async function(){var goc=diemChon||(S.ban&&{lat:S.ban.lat,lng:S.ban.lng});if(!goc){vui(T('pickFirst'));return}
  var d={ten:sach($('mName').value,24)||(S.tenMe||''),vai:$('mRole').value,nx:sach($('mNote').value,80),lat:goc.lat,lng:goc.lng,t:Date.now()};
  if($('mMilk').checked){var g=giaTriCuaToi();d.l=g.l;d.n=g.n;d.vc=g.vc}
  var ok=await guiBan(d);if(!ok){vui(T('saveFail'));return}S.ban=d;luu();DS[KHOA]=d;veMap();vui(T('shownOk'))};
$('btnAn').onclick=async function(){await guiBan(null);delete S.ban;luu();delete DS[KHOA];veMap();vui(T('hiddenOk'))};

/* ---------- Quốc gia, châu lục, thống kê toàn cầu ----------
   Mỗi máy góp một dòng ẩn danh (khi bật ô Góp số liệu): quốc gia, số bé, tổng tháng, lít, USD, có Vô cực không.
   Không gửi tên, ngày sinh, vị trí. Chưa có SHARED_MAP_URL thì thống kê chỉ gồm số của máy này. */
var CHAU={
 AF:'DZ AO BJ BW BF BI CV CM CF TD KM CD CG CI DJ EG GQ ER SZ ET GA GM GH GN GW KE LS LR LY MG MW ML MR MU MA MZ NA NE NG RW ST SN SC SL SO ZA SS SD TZ TG TN UG ZM ZW',
 AS:'AF AM AZ BH BD BT BN KH CN CY GE HK IN ID IR IQ IL JP JO KZ KW KG LA LB MO MY MV MN MM NP KP OM PK PS PH QA SA SG KR LK SY TW TJ TH TL TR TM AE UZ VN YE',
 EU:'AL AD AT BY BE BA BG HR CZ DK EE FI FR DE GR HU IS IE IT XK LV LI LT LU MT MD MC ME NL MK NO PL PT RO RU SM RS SK SI ES SE CH UA GB VA',
 NA:'AG BS BB BZ CA CR CU DM DO SV GD GT HT HN JM MX NI PA PR KN LC VC TT US',
 SA:'AR BO BR CL CO EC GY PY PE SR UY VE',
 OC:'AU FJ KI MH FM NR NZ PW PG WS SB TO TV VU'};
var QG_CHAU={};Object.keys(CHAU).forEach(function(c){CHAU[c].split(' ').forEach(function(q){QG_CHAU[q]=c})});
var NGU_QG={vi:'VN',en:'US',es:'ES',fr:'FR',pt:'BR',de:'DE',it:'IT',ru:'RU',tr:'TR',ar:'SA',hi:'IN',bn:'BD',id:'ID',ms:'MY',th:'TH',km:'KH','zh-CN':'CN','zh-TW':'TW',ja:'JP',ko:'KR',fil:'PH',sw:'KE'};
function tenQG(q){try{return new Intl.DisplayNames([loc()],{type:'region'}).of(q)}catch(e){return q}}
function qgMacDinh(){var g=L.split('-')[0],ds=navigator.languages||[navigator.language||''];for(var i=0;i<ds.length;i++){var c=ds[i]||'',m=c.match(/-([A-Z]{2})$/i);if(m&&c.split('-')[0]===g&&QG_CHAU[m[1].toUpperCase()])return m[1].toUpperCase()}return NGU_QG[L]||''}
function dsQGXep(ma){return (ma||Object.keys(QG_CHAU)).map(function(q){return {q:q,t:tenQG(q)}}).sort(function(a,b){return a.t.localeCompare(b.t,loc())})}
function veQuocGia(){var s=$('quocGia'),v=S.qg||'';s.textContent='';var o=document.createElement('option');o.value='';o.textContent='—';s.appendChild(o);
  dsQGXep().forEach(function(x){var o=document.createElement('option');o.value=x.q;o.textContent=x.t;s.appendChild(o)});s.value=v}
var TK=[],LOC={chau:'',qg:''};
function dongCuaToi(){var t=tongMe();return {qg:S.qg||'',be:t.n,th:t.thang,lit:Math.round(t.lit),usd:Math.round(t.usd),vc:dsBe().some(function(b){return voCuc(b.thang)})}}
function gopSoLieu(){if(!$('gopSo').checked||!S.qg)return;var d=dongCuaToi(),dau=JSON.stringify(d);S.gop=d;luu();
  if(!SHARED_MAP_URL){taiTK();return}if(S.daGop===dau)return;
  fetch(SHARED_MAP_URL,{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify({a:'tk',id:maMay(),d:d})}).then(function(r){return r.json()}).then(function(j){if(j&&j.ok){S.daGop=dau;luu();taiTK()}}).catch(function(){})}
function taiTK(){if(SHARED_MAP_URL){return fetch(SHARED_MAP_URL+'?a=tk').then(function(r){return r.json()}).then(function(j){TK=(j&&j.rows)||[];veTK()}).catch(function(){TK=S.gop?[S.gop]:[];veTK()})}
  TK=S.gop&&S.gop.qg?[S.gop]:[];veTK();return Promise.resolve()}
function veLocChau(){var o=$('locChau');o.textContent='';[['','world'],['AF','cAF'],['AS','cAS'],['EU','cEU'],['NA','cNA'],['SA','cSA'],['OC','cOC']].forEach(function(c){
    var b=document.createElement('button');b.type='button';b.textContent=(c[0]?'':'🌍 ')+T(c[1]);b.setAttribute('aria-pressed',LOC.chau===c[0]&&!LOC.qg);b.onclick=function(){LOC.chau=c[0];LOC.qg='';veTK()};o.appendChild(b)});
  var s=$('locQG');s.textContent='';var o0=document.createElement('option');o0.value='';o0.textContent=T('allCountries');s.appendChild(o0);
  dsQGXep(LOC.chau?CHAU[LOC.chau].split(' '):null).forEach(function(x){var o=document.createElement('option');o.value=x.q;o.textContent=x.t;s.appendChild(o)});s.value=LOC.qg}
function veTK(){if(!$('theTK'))return;veLocChau();
  var r=TK.filter(function(d){return d&&(d.qg?(!LOC.chau||QG_CHAU[d.qg]===LOC.chau)&&(!LOC.qg||d.qg===LOC.qg):!LOC.chau&&!LOC.qg)});
  var me=r.length,be=0,lit=0,usd=0,theoQG={};r.forEach(function(d){be+=+d.be||0;lit+=+d.lit||0;usd+=+d.usd||0;if(!d.qg)return;var x=theoQG[d.qg]=theoQG[d.qg]||{me:0,lit:0};x.me++;x.lit+=+d.lit||0});
  $('tkMe').textContent=nf(me);$('tkBe').textContent=nf(be);$('tkLit').textContent=nf(lit);$('tkTien').textContent=tien(usd,null,true);
  var o=$('dsQG');o.textContent='';var ds=Object.keys(theoQG).map(function(q){return {q:q,me:theoQG[q].me,lit:theoQG[q].lit}}).sort(function(a,b){return b.lit-a.lit}).slice(0,10);
  if(!ds.length){var p=document.createElement('p');p.className='goiy';p.textContent=T('noStats');o.appendChild(p);return}
  var max=ds[0].lit||1;ds.forEach(function(x){var d=document.createElement('div');d.className='dongqg';var a=document.createElement('span');a.textContent=tenQG(x.q);var b=document.createElement('span');b.className='sl';b.textContent=T('stRow',{me:nf(x.me),l:nf(x.lit)});
    var g=document.createElement('div');g.className='tg';var i=document.createElement('i');i.style.width=Math.max(3,Math.round(x.lit/max*100))+'%';g.appendChild(i);d.appendChild(a);d.appendChild(b);d.appendChild(g);o.appendChild(d)})}
$('locQG').onchange=function(){LOC.qg=this.value;if(LOC.qg)LOC.chau=QG_CHAU[LOC.qg]||'';veTK()};
$('quocGia').onchange=function(){S.qg=this.value;if(!S.curTuChon&&TIEN_VUNG[S.qg]){S.cur=TIEN_VUNG[S.qg];veTien();tinh();veTao()}luu()};
$('gopSo').checked=S.gopSo==null?true:!!S.gopSo;$('gopSo').onchange=function(){S.gopSo=this.checked;luu();if(!this.checked){delete S.gop;delete S.daGop;luu();if(SHARED_MAP_URL)fetch(SHARED_MAP_URL,{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify({a:'tkxoa',id:maMay()})}).then(taiTK).catch(function(){});else taiTK()}else gopSoLieu()};

/* ---------- Áp ngôn ngữ ---------- */
function apNgu(){
  var g=I[L]||I.en;document.documentElement.lang=loc();document.documentElement.dir=g.dir||'ltr';document.title=T('docTitle');
  document.querySelectorAll('[data-i]').forEach(function(e){e.textContent=T(e.dataset.i)});
  document.querySelectorAll('[data-ih]').forEach(function(e){e.innerHTML=T(e.dataset.ih)});
  document.querySelectorAll('[data-ph]').forEach(function(e){e.placeholder=T(e.dataset.ph)});
  document.querySelectorAll('[data-al]').forEach(function(e){e.setAttribute('aria-label',T(e.dataset.al))});
  document.querySelectorAll('[data-mau]').forEach(function(b){var t=T(MAU_HC[b.dataset.mau].k);b.title=t;b.setAttribute('aria-label',t)});
  document.querySelectorAll('[data-ngoc]').forEach(function(b){b.lastChild.textContent=T(NGOC[b.dataset.ngoc].k)});
  $('mMilkChu').textContent=T('showMilk');$('csWA').textContent=L==='vi'?'Zalo':'WhatsApp';$('csWA').className='cs '+(L==='vi'?'zl':'wa');
  $('mapLocal').hidden=!!SHARED_MAP_URL;$('tkLocal').hidden=!!SHARED_MAP_URL;veQuocGia();
  bangLit();veTien();veDsBe();tinh();veTao();veKe();veCuaBe();veMap();veTK();if(hcDang)veKhoe()}
function dungNguChon(){var s=$('chonNgu');s.textContent='';
  THU_TU.filter(function(k){return I[k]}).forEach(function(k){var o=document.createElement('option');o.value=k;o.textContent=I[k].name;s.appendChild(o)});
  var o=document.createElement('option');o.value='gt';o.textContent='🌐 '+T('otherLang');s.appendChild(o);s.value=L}
var gtDa=false;
function moGoogleDich(){$('gtBox').hidden=false;if(gtDa)return;gtDa=true;
  window.gtInit=function(){try{new google.translate.TranslateElement({pageLanguage:'en',layout:google.translate.TranslateElement.InlineLayout.SIMPLE},'google_translate_element')}catch(e){}};
  var sc=document.createElement('script');sc.src='https://translate.google.com/translate_a/element.js?cb=gtInit';document.head.appendChild(sc)}
$('chonNgu').onchange=function(){var v=this.value;try{localStorage.setItem('mm-lang',v)}catch(e){}
  if(v==='gt'){L='en';apNgu();dungNguChon();this.value='gt';moGoogleDich();return}
  $('gtBox').hidden=true;var cu=L;L=v;if(!S.curTuChon){S.cur=TIEN_VUNG[S.qg]||tienMacDinh();luu()}apNgu();dungNguChon();
  try{history.replaceState(null,'','?lang='+L+location.hash)}catch(e){}};

/* ---------- Gắn sự kiện ---------- */
$('tenBe').value=S.tenBe||'';$('ngaySinh').value=S.ngaySinh||'';$('tenMe').value=S.tenMe||'';
try{$('ngaySinh').max=new Date().toISOString().slice(0,10)}catch(e){}
$('tenBe').oninput=function(){S.tenBe=sach(this.value,24);luu();veTongMe();veTao()};
var hgMe=null;$('tenMe').oninput=function(){S.tenMe=sach(this.value,30);luu();veTao();clearTimeout(hgMe);hgMe=setTimeout(function(){if(hcDang)veKhoe()},400)};
$('ngaySinh').onchange=function(){S.ngaySinh=this.value;luu();veKe();var t=tuoiNgay();if(t!=null&&t>=30){TAO.loai='thang';datThang(Math.floor(t/30.44))}};
$('mmtThang').oninput=function(){if(this.value!=='')datThang(this.value)};$('mmtThang').onkeydown=function(e){if(e.key==='Enter')datThang(this.value)};
$('bTru').onclick=function(){datThang(thangNhap()-1)};$('bCong').onclick=function(){datThang(thangNhap()+1)};
$('btnThemBe').onclick=function(){if(S.beKhac.length>=5)return;S.beKhac.push({ten:'',thang:Math.min(MAX_THANG,thangNhap())});luu();veDsBe();veTao();var ip=$('dsBe').querySelectorAll('input[type=text]');if(ip.length)ip[ip.length-1].focus()};
$('chonTien').onchange=function(){S.cur=this.value;S.curTuChon=true;if(TAO.gia==='usd'&&S.cur!=='USD')TAO.gia='loc';luu();veTien();tinh();veTao()};
$('tyGia').onchange=function(){datTyGia(this.value)};$('btnTyGiaGoc').onclick=function(){delete S.tg[cur()];luu();veTien();tinh();veTao()};
Object.keys(MAU_HC).forEach(function(k){var b=document.createElement('button');b.type='button';b.style.background='linear-gradient(135deg,'+MAU_HC[k].sang+','+MAU_HC[k].goc+' 60%,'+MAU_HC[k].toi+')';b.dataset.mau=k;$('dsMau').appendChild(b)});
NGOC_THU_TU.forEach(function(k){var b=document.createElement('button');b.type='button';b.dataset.ngoc=k;var im=document.createElement('img');im.src=anhKimCuong(k,64);im.alt='';im.className='kc';b.appendChild(im);b.appendChild(document.createTextNode(''));$('dsNgoc').appendChild(b)});
document.querySelectorAll('[data-loai]').forEach(function(b){b.onclick=function(){TAO.loai=b.dataset.loai;if(TAO.loai==='thang'&&voCuc(TAO.thang))TAO.thang=MAX_THANG;veTao()}});
document.querySelectorAll('[data-mau]').forEach(function(b){b.onclick=function(){TAO.mau=b.dataset.mau;veTao()}});
document.querySelectorAll('[data-nen]').forEach(function(b){b.onclick=function(){TAO.nen=b.dataset.nen;veTao()}});
document.querySelectorAll('[data-gia]').forEach(function(b){b.onclick=function(){TAO.gia=b.dataset.gia;veTao()}});
document.querySelectorAll('[data-ngoc]').forEach(function(b){b.onclick=function(){var k=b.dataset.ngoc,i=TAO.ngoc.indexOf(k);if(i>=0)TAO.ngoc.splice(i,1);else TAO.ngoc.push(k);veTao()}});
$('btnSuaThang').onclick=function(){diBuoc(1);setTimeout(function(){$('mmtThang').focus()},400)};
$('btnKhoeHC').onclick=function(){moKhoe(JSON.parse(JSON.stringify(TAO)))};
$('tiep1').onclick=function(){veTao();gopSoLieu();diBuoc(2)};
document.querySelectorAll('.daubuoc').forEach(function(b){b.onclick=function(){var n=+b.dataset.b;if(n===BUOC)return;if(n===3)hcDang=null;diBuoc(n)}});
document.querySelectorAll('[data-ve]').forEach(function(b){b.onclick=function(){diBuoc(+b.dataset.ve)}});
$('btnLuuHC').onclick=function(){if(S.tu.length>=30)S.tu.shift();S.tu.push(Object.assign(JSON.parse(JSON.stringify(TAO)),{t:Date.now()}));luu();veCuaBe();vui(T('saved',{name:tenBe()}))};
if(S.ban){$('mName').value=S.ban.ten||'';$('mRole').value=S.ban.vai||'need';$('mNote').value=S.ban.nx||''}

/* ---------- Khởi động ---------- */
if(S.qg==null)S.qg=qgMacDinh();if(!S.cur)S.cur=(TIEN_VUNG[S.qg]&&!S.curTuChon)?TIEN_VUNG[S.qg]:tienMacDinh();
(function(){var t=tuoiNgay();var m=S.thang||(t!=null&&t>=30?Math.floor(t/30.44):6);$('mmtThang').value=Math.min(NHAP_MAX,Math.max(1,m));if(!S.tao)TAO.thang=thangNhap()})();
dungNguChon();
try{if(localStorage.getItem('mm-lang')==='gt'){$('chonNgu').value='gt';moGoogleDich()}}catch(e){}
/* ---------- Cài app + thu gọn các phần (03/12) ---------- */
var hoiCai=null,daCai=(window.matchMedia&&matchMedia('(display-mode: standalone)').matches)||navigator.standalone===true;
(function(){var d=$('caiApp');if(daCai){d.hidden=true}else{d.open=S.moCai!==false;d.addEventListener('toggle',function(){S.moCai=d.open;luu()})}
  window.addEventListener('beforeinstallprompt',function(e){e.preventDefault();hoiCai=e;$('nutCaiBox').hidden=false});
  window.addEventListener('appinstalled',function(){$('nutCaiBox').hidden=true;hoiCai=null;$('caiApp').hidden=true});
  $('nutCai').onclick=function(){if(!hoiCai)return;hoiCai.prompt();hoiCai.userChoice.then(function(){hoiCai=null;$('nutCaiBox').hidden=true}).catch(function(){})};
  S.gap=S.gap||{};document.querySelectorAll('.gaph').forEach(function(h){var sec=h.parentNode,k=sec.id;
    function dat(g){sec.classList.toggle('gap',g);h.setAttribute('aria-expanded',String(!g));if(!g&&k==='theMap'&&MAP)setTimeout(function(){MAP.invalidateSize()},60)}
    dat(!!S.gap[k]);function doi(){var g=!sec.classList.contains('gap');S.gap[k]=g;luu();dat(g)}
    h.addEventListener('click',function(e){if(e.target.closest('a,button,input,select'))return;doi()});
    h.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();doi()}});h.title=T('tapToggle')})})();
apNgu();diBuoc(1,false);moMap();tinhKhoa().then(taiDS);taiTK();
taiFont().then(function(){veTao();veCuaBe()});hcKhiSan(function(){veTao();veCuaBe()});
})();
