// Betibuti - Sách sữa 68: 72 giờ đọc thử trọn cuốn, sau đó mua một lần để dùng tiếp.
// Dùng chung cho index.html, sach-doc.html, sach-nghe.html, 68-ngo-nhan.html (cùng localStorage).
// Muốn đổi giờ thử hay giá: chỉ sửa khối CAU bên dưới.
(function(){
var CAU={
  gioThu:72,            // giờ đọc thử trọn cuốn, tính từ lần đầu mở Sách sữa trên máy này (chị chốt 1/12/2026)
  mienPhi:0,            // số ngộ nhận đầu vẫn mở sau khi hết giờ thử (0 = khoá hết, cả Lời nói đầu)
  gia:'190.000đ',       // giá bản điện tử (chị chốt 30/11); để null thì bảng mua ghi "nhắn Zalo để biết giá"
  giaIn:'386.000đ',     // giá sách in, để so sánh
  zalo:'https://zalo.me/0977206471'
};
var KT='bbt-thu-sach';
function doc(k,d){try{var v=localStorage.getItem(k);return v==null?d:JSON.parse(v)}catch(e){return d}}
function ghi(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}
var EN=(function(){try{return (localStorage.getItem('bbt-ngon-ngu')||'vi')!=='vi'}catch(e){return false}})();
// Cả cuốn mở khi: có mã sách (mua một lần, dùng mãi), gói Pro còn hạn, đang trong 72 giờ thử Pro, hoặc đang trong giờ thử Sách.
function coMaSach(){var s=doc('bbt-sach',null);return !!(s&&s.code)}
function coPro(){var l=doc('bbt-pro',null);return !!(l&&l.han&&l.han>=new Date().toISOString().slice(0,10))}
function conThuPro(){var t=doc('bbt-thu',null);return !!(t&&t+72*3600e3>Date.now())}
function batDauThu(){if(!doc(KT,null))ghi(KT,Date.now())}
function daThu(){return !!doc(KT,null)}
function msThu(){var t=doc(KT,null);if(!t)return CAU.gioThu*3600e3;return Math.max(0,t+CAU.gioThu*3600e3-Date.now())}
function conThu(){return msThu()>0}
function gioCon(){return Math.ceil(msThu()/3600e3)}
function daMua(){return coMaSach()||coPro()||conThuPro()}
function mo(){return daMua()||conThu()}
// n: số ngộ nhận (1..68), 'intro'/'loi-noi-dau', 'outro'/'phu-luc'
function duoc(n){
  if(mo())return true;
  if(!CAU.mienPhi)return false;
  if(n==='intro'||n==='loi-noi-dau')return true;
  if(n==='outro'||n==='phu-luc')return false;
  if(typeof n==='string'){var m=n.match(/^nn-(\d+)$/);if(!m)return false;n=+m[1]}
  return n>=1&&n<=CAU.mienPhi;
}
function giaChu(){return CAU.gia?CAU.gia:(EN?'message us on Zalo for the price':'nhắn Zalo để biết giá')}
var NUT='background:none;border:0;padding:0;color:#EB5CAC;text-decoration:underline;font:inherit;cursor:pointer';
// Dòng báo ở đầu mỗi trang Sách: còn bao nhiêu giờ thử, hoặc đã hết giờ thử. Đã mua thì không hiện gì.
function dong(){
  if(daMua())return '';
  var mua='<button type="button" data-bbt-mua style="'+NUT+'">'+(EN?'Unlock the whole book':'Mở cả cuốn')+' ('+giaChu()+')</button>';
  var y=conThu()?(EN?'📖 Free trial of the whole book: about '+gioCon()+' hours left. ':'📖 Bạn đang đọc thử trọn cuốn miễn phí, còn khoảng '+gioCon()+' giờ. '):
    (EN?'📖 Your '+CAU.gioThu+'-hour free trial has ended. ':'📖 Đã hết '+CAU.gioThu+' giờ đọc thử miễn phí. ');
  return '<div class="bbt-dong" style="margin:12px 0;padding:10px 14px;border-radius:14px;background:#FDE8F3;color:#111;font-size:14.5px;line-height:1.5">'+y+mua+'</div>';
}
function the(cach){
  var tde=EN?'Your free trial has ended':'Đã hết '+CAU.gioThu+' giờ đọc thử';
  var y=EN?'You have read the whole book free for '+CAU.gioThu+' hours. Unlock the e-book (read, listen, mini game, all 68 myths) with a one-time purchase to keep going.':
    'Bạn đã được đọc thử trọn cuốn '+CAU.gioThu+' giờ. Mở cả cuốn bản điện tử (đọc, nghe, mini game đủ 68 ngộ nhận) để đọc tiếp, mua một lần, dùng mãi. Chỗ bạn đọc dở vẫn được giữ nguyên.';
  return '<div class="bbt-khoa" style="background:var(--the,#fff);border:2px solid #EB5CAC;border-radius:20px;padding:18px 16px;text-align:center;margin:12px 0;color:var(--chu,#111)">'+
    '<div style="font-size:34px;line-height:1">🔒📖</div>'+
    '<h3 style="margin:8px 0 6px;color:#EB5CAC;font-size:19px">'+tde+'</h3>'+
    '<p style="margin:0 0 10px;font-size:15px;line-height:1.5">'+y+'</p>'+
    '<p style="margin:0 0 12px;font-size:14px;line-height:1.5;color:var(--chu2,#4F5B5E)">'+(EN?'E-book: ':'Bản điện tử: ')+'<b style="color:#EB5CAC;font-size:17px">'+giaChu()+'</b>'+(EN?' · Printed book: ':' · Sách in: ')+CAU.giaIn+'</p>'+
    '<button type="button" data-bbt-mua style="display:block;width:100%;padding:13px 16px;border:0;border-radius:14px;background:#EB5CAC;color:#fff;font:600 16px/1.3 var(--f-td,inherit);cursor:pointer">'+(EN?'Unlock the whole book':'Mở cả cuốn')+'</button>'+
    (cach==='hop'?'<button type="button" data-bbt-sau style="display:block;width:100%;margin-top:8px;padding:11px 16px;border:2px solid #BDEFF2;border-radius:14px;background:transparent;color:#0B7FA6;font:600 15px/1.3 var(--f-td,inherit);cursor:pointer">'+(EN?'Later':'Để sau')+'</button>':'')+
    '<p style="margin:10px 0 0;font-size:13px;color:var(--chu2,#4F5B5E)">'+(EN?'Already have a code? Tap Unlock to enter it. Pro Sữa Mẹ includes the whole book.':'Đã có mã? Bấm Mở cả cuốn để nhập mã. Gói Pro Sữa Mẹ đã gồm cả cuốn.')+'</p></div>';
}
function muaNgay(){
  if(window.parent&&window.parent!==window){try{window.parent.postMessage({bbtDi:'mua-sach'},'*');return}catch(e){}}
  location.href='index.html#mua-sach';
}
function gan(goc){(goc||document).querySelectorAll('[data-bbt-mua]').forEach(function(b){b.onclick=muaNgay})}
// Hộp nổi (dùng cho Sách nghe và Mini game)
function khoa(){
  if(document.querySelector('.bbt-khoa-nen'))return;
  var o=document.createElement('div');o.className='bbt-khoa-nen';o.setAttribute('role','dialog');o.setAttribute('aria-modal','true');
  o.style.cssText='position:fixed;inset:0;z-index:99;background:rgba(0,0,0,.45);display:flex;align-items:center;justify-content:center;padding:16px';
  o.innerHTML='<div style="max-width:420px;width:100%">'+the('hop')+'</div>';
  document.body.appendChild(o);
  var dong=function(){if(o.parentNode)o.parentNode.removeChild(o)};
  o.querySelector('[data-bbt-mua]').onclick=function(){dong();muaNgay()};
  o.querySelector('[data-bbt-sau]').onclick=dong;
  o.onclick=function(e){if(e.target===o)dong()};
}
// Mở một trang của Sách (đọc, nghe, mini game) là bắt đầu tính giờ thử trên máy này.
if(/sach-doc|sach-nghe|68-ngo-nhan/.test(location.pathname))batDauThu();
window.Sach68={CAU:CAU,mo:mo,daMua:daMua,coMaSach:coMaSach,duoc:duoc,the:the,dong:dong,gan:gan,khoa:khoa,mua:muaNgay,giaChu:giaChu,
  batDauThu:batDauThu,daThu:daThu,conThu:conThu,gioCon:gioCon,
  // Mini game: chương chơi được khi còn giờ thử, đã mua, hoặc thẻ đầu của chương nằm trong phần miễn phí
  chuong:function(soDau){return mo()||(CAU.mienPhi>0&&soDau<=CAU.mienPhi)}};
})();
