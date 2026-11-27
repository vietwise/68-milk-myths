// Betibuti - Gói Pro: mã ngắn 8 ký tự, kiểm qua Sheet sổ mã (Apps Script). App không tự gửi gì ngoài việc kiểm mã.
(function(){
var GATEWAY='https://script.google.com/macros/s/AKfycbwiGzc09IY6e15BozkuNw05tPTaORridK_IxffSrIWnNSsB0ufbvrgqlT3eTrJoCTOo/exec';
var ZALO='https://zalo.me/0977206471';
var K='bbt-pro';
function doc(k,d){try{var v=localStorage.getItem(k);return v==null?d:JSON.parse(v)}catch(e){return d}}
function ghi(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}
var may=doc('bbt-may',null);if(!may){may=Array.from(crypto.getRandomValues(new Uint8Array(9)),function(b){return b.toString(36).padStart(2,'0')}).join('');ghi('bbt-may',may)}
function lic(){return doc(K,null)}
function co(){var l=lic();return !!(l&&l.han&&l.han>=new Date().toISOString().slice(0,10))}
function esc(t){return String(t==null?'':t).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
var CAN=['ngonhan','ca'];
function canPro(h){var p=h.split('/')[0];return CAN.indexOf(p)>=0}
function trang(){
  var l=lic(),het=l&&!co();
  var app=document.getElementById('app');
  app.innerHTML=(window.BB?BB.dau():'')+'<button class="lui" onclick="location.hash=\'quat\'">← Quạt Thần</button>'+
  '<div class="the chao"><h2>🔒 Gói Betibuti Pro</h2><p>Mở toàn bộ Quạt Thần với mọi mẹ, <b>Ca của tôi</b> và <b>Gỡ ngộ nhận</b> trong 1 năm. Màn đầu tiên của Quạt Thần, Sách sữa, bản đồ NCSM và Khoe huy chương luôn miễn phí.</p></div>'+
  (het?'<div class="giai no">Gói Pro của bạn đã hết hạn ngày '+esc(l.han)+'. Nhập mã mới để gia hạn.</div>':'')+
  '<div class="the"><b>Nhập mã kích hoạt</b><p class="ghichu" style="margin:4px 0 8px">Mã gồm 8 ký tự do Vietwise gửi bạn, ví dụ 7K3P-Q9X2. Cần có mạng khi nhập mã.</p>'+
  '<input id="ma" class="o" placeholder="7K3P-Q9X2" maxlength="9" autocomplete="one-time-code" autocapitalize="characters" spellcheck="false" style="font:600 24px/1.2 ui-monospace,Menlo,monospace;letter-spacing:.12em;text-align:center;text-transform:uppercase">'+
  '<div id="bao" class="ghichu" role="status" style="min-height:1.4em;text-align:center;color:var(--hongd);margin:6px 0"></div>'+
  '<button class="nut" id="mo">Mở khoá Pro</button></div>'+
  '<div class="the"><b>Chưa có mã?</b><p class="ghichu" style="margin:4px 0 10px">Gói Pro 499.000đ/năm. Nhắn Zalo Vietwise để nhận mã.</p><a class="nut phu" href="'+ZALO+'" target="_blank" rel="noopener" style="text-decoration:none">Nhắn Zalo mua gói Pro</a></div>';
  var i=document.getElementById('ma'),b=document.getElementById('bao'),n=document.getElementById('mo');
  i.oninput=function(){var v=i.value.toUpperCase().replace(/[^0-9A-Z]/g,'').slice(0,8);i.value=v.length>4?v.slice(0,4)+'-'+v.slice(4):v};
  n.onclick=function(){
    var ma=i.value.replace(/[^0-9A-Z]/g,'');
    if(ma.length!==8){b.textContent='Mã gồm 8 ký tự, bạn kiểm tra lại giúp.';return}
    n.disabled=true;b.textContent='Đang kiểm tra mã…';
    fetch(GATEWAY+'?ma='+encodeURIComponent(ma)+'&may='+encodeURIComponent(may),{cache:'no-store'}).then(function(r){return r.json()}).then(function(j){
      if(!j.ok){n.disabled=false;b.textContent=j.loi==='qua_so_may'?'Mã này đã dùng trên 3 máy. Bạn nhắn Vietwise để được hỗ trợ.':j.loi==='khong_co'?'Mã chưa đúng. Bạn kiểm tra lại từng ký tự (không có chữ O, I, L, số 0 và 1).':'Mã chưa đúng định dạng.';return}
      var at=new Date(),h=new Date(at);h.setFullYear(h.getFullYear()+1);
      var cu=lic(),hanMoi=h.toISOString().slice(0,10);
      if(cu&&cu.code===ma.slice(0,4)+'-'+ma.slice(4)&&cu.han)hanMoi=cu.han; // nhập lại mã cũ không cộng thêm năm
      ghi(K,{code:ma.slice(0,4)+'-'+ma.slice(4),goi:j.goi||'',tvv:j.tvv||'',at:at.toISOString(),han:hanMoi});
      b.textContent='';location.hash='quat';
    }).catch(function(){n.disabled=false;b.textContent='Không kết nối được. Bạn kiểm tra mạng rồi thử lại.'});
  };
}
function banner(){
  if(co()){var l=lic();return '<p class="ghichu" style="text-align:center;margin:4px 0 0">💎 Betibuti Pro đến '+esc(l.han)+' · mã '+esc(l.code)+'</p>'}
  return '<button class="nut ca" style="background:#8E5BD1;box-shadow:inset 0 -4px 0 #6b3fae" onclick="location.hash=\'pro\'">🔓 Mở gói Pro: mọi mẹ, Ca của tôi, Gỡ ngộ nhận</button>';
}
window.Pro={
  co:co,banner:banner,
  khoa:function(){return co()?'':' 🔒'},
  dinhTuyen:function(h){
    if(h==='pro'){trang();return true}
    if(!co()&&canPro(h)){location.replace('#pro');return true}
    return false;
  }
};
})();
