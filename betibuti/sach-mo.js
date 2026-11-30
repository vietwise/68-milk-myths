// Betibuti - Sách sữa 68: phần đọc thử miễn phí và mở cả cuốn.
// Dùng chung cho index.html, sach-doc.html, sach-nghe.html, 68-ngo-nhan.html (cùng localStorage).
// Muốn đổi số bài miễn phí hay giá: chỉ sửa khối CAU bên dưới.
(function(){
var CAU={
  mienPhi:5,            // số ngộ nhận đầu được đọc, nghe miễn phí (Lời nói đầu luôn miễn phí)
  gia:null,             // giá bản điện tử, ví dụ '199.000đ'; để null thì bảng mua ghi "nhắn Zalo để biết giá"
  giaIn:'386.000đ',     // giá sách in, để so sánh
  zalo:'https://zalo.me/0977206471'
};
function doc(k,d){try{var v=localStorage.getItem(k);return v==null?d:JSON.parse(v)}catch(e){return d}}
var EN=(function(){try{return (localStorage.getItem('bbt-ngon-ngu')||'vi')!=='vi'}catch(e){return false}})();
// Cả cuốn mở khi: có mã sách (mua một lần, dùng mãi), hoặc gói Pro còn hạn, hoặc đang trong 72 giờ dùng thử Pro.
function coMaSach(){var s=doc('bbt-sach',null);return !!(s&&s.code)}
function coPro(){var l=doc('bbt-pro',null);return !!(l&&l.han&&l.han>=new Date().toISOString().slice(0,10))}
function conThu(){var t=doc('bbt-thu',null);return !!(t&&t+72*3600e3>Date.now())}
function mo(){return coMaSach()||coPro()||conThu()}
// n: số ngộ nhận (1..68), 'intro'/'loi-noi-dau' (Lời nói đầu), 'outro'/'phu-luc' (Lời kết, Phụ lục)
function duoc(n){
  if(mo())return true;
  if(n==='intro'||n==='loi-noi-dau')return true;
  if(n==='outro'||n==='phu-luc')return false;
  if(typeof n==='string'){var m=n.match(/^nn-(\d+)$/);if(!m)return false;n=+m[1]}
  return n>=1&&n<=CAU.mienPhi;
}
function giaChu(){return CAU.gia?CAU.gia:(EN?'message us on Zalo for the price':'nhắn Zalo để biết giá')}
function the(cach){
  var tde=EN?'You have reached the end of the free preview':'Bạn đã đọc hết phần đọc thử';
  var y=EN?'The free preview has the Foreword and the first '+CAU.mienPhi+' myths. Unlock the whole e-book (read, listen, mini game, all 68 myths) with a one-time purchase.':
    'Phần đọc thử gồm Lời nói đầu và '+CAU.mienPhi+' ngộ nhận đầu. Mở cả cuốn bản điện tử (đọc, nghe, mini game đủ 68 ngộ nhận), mua một lần, dùng mãi.';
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
window.Sach68={CAU:CAU,mo:mo,coMaSach:coMaSach,duoc:duoc,the:the,gan:gan,khoa:khoa,mua:muaNgay,giaChu:giaChu,
  // Mini game: chương được chơi miễn phí khi thẻ đầu của chương nằm trong phần đọc thử
  chuong:function(soDau){return mo()||soDau<=CAU.mienPhi}};
})();
