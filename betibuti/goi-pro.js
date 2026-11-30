// Betibuti - Gói Pro: mã ngắn 8 ký tự, kiểm qua Sheet sổ mã (Apps Script). App không tự gửi gì ngoài việc kiểm mã.
(function(){
var GATEWAY='https://script.google.com/macros/s/AKfycbwiGzc09IY6e15BozkuNw05tPTaORridK_IxffSrIWnNSsB0ufbvrgqlT3eTrJoCTOo/exec';
var ZALO='https://zalo.me/0977206471';
var K='bbt-pro';
function doc(k,d){try{var v=localStorage.getItem(k);return v==null?d:JSON.parse(v)}catch(e){return d}}
function ghi(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}
var may=doc('bbt-may',null);if(!may){may=Array.from(crypto.getRandomValues(new Uint8Array(9)),function(b){return b.toString(36).padStart(2,'0')}).join('');ghi('bbt-may',may)}
function lic(){return doc(K,null)}
function coMa(){var l=lic();return !!(l&&l.han&&l.han>=new Date().toISOString().slice(0,10))}
// Dùng thử 72 giờ: tính từ lúc máy này bắt đầu dùng bản Pro Sữa Mẹ (không có tài khoản nên tính theo máy).
var GIO_THU=72,KT='bbt-thu';
function batDauThu(){if(!doc(KT,null))ghi(KT,Date.now())}
function conThu(){var t=doc(KT,null);if(!t)return 0;return Math.max(0,t+GIO_THU*3600e3-Date.now())}
function daThu(){return !!doc(KT,null)}
function co(){return coMa()||conThu()>0}
var GOI=[{t:6,gia:'660.000đ',ten:'Gói 6 tháng'},{t:12,gia:'990.000đ',ten:'Gói 12 tháng'}];
function bangGoi(){return '<div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;margin:10px 0">'+GOI.map(function(g){return '<div style="border:1.5px solid var(--vien);border-radius:16px;padding:12px;text-align:center;background:var(--the)"><b style="display:block;font-size:15px">'+g.ten+'</b><span style="display:block;font:600 20px/1.3 var(--f-tieude);color:var(--hongd);margin-top:4px">'+g.gia+'</span></div>'}).join('')+'</div>'}
function conGio(){return Math.ceil(conThu()/3600e3)}
function esc(t){return String(t==null?'':t).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
var CAN=['ngonhan','ca','ncsm'];
function canPro(h){var p=h.split('/')[0];return CAN.indexOf(p)>=0}
function trang(){
  var l=lic(),het=l&&!coMa(),thu=conThu()>0;
  var app=document.getElementById('app');
  app.innerHTML=(window.BB?BB.dau():'')+
  '<div class="the chao"><h2>💎 Pro Sữa Mẹ</h2><p>Mở đủ bản Pro Sữa Mẹ: bản đồ NCSM, toàn bộ Quạt Thần với mọi mẹ, <b>Ca của tôi</b>, <b>Gỡ ngộ nhận</b> và cả cuốn <b>Sách sữa 68 Ngộ Nhận</b>. Bài giảng và Khoe huy chương luôn miễn phí.</p></div>'+
  (thu&&!coMa()?'<div class="giai">Bạn đang dùng thử miễn phí, còn khoảng '+conGio()+' giờ.</div>':'')+(!thu&&!coMa()&&daThu()?'<div class="giai no">Đã hết 72 giờ dùng thử. Chọn một gói để dùng tiếp, dữ liệu và Châu Lộc của bạn vẫn giữ nguyên.</div>':'')+
  (het?'<div class="giai no">Gói Pro của bạn đã hết hạn ngày '+esc(l.han)+'. Nhập mã mới để gia hạn.</div>':'')+
  '<div class="the"><b>Nhập mã kích hoạt</b><p class="ghichu" style="margin:4px 0 8px">Mã gồm 8 ký tự do Vietwise gửi bạn, ví dụ 7K3P-Q9X2. Cần có mạng khi nhập mã.</p>'+
  oMa('Mở khoá Pro')+'</div>'+
  '<div class="the"><b>Chưa có mã?</b>'+bangGoi()+'<p class="ghichu" style="margin:4px 0 10px">Nhắn Zalo Vietwise, chuyển khoản theo hướng dẫn và nhận mã.</p><a class="nut phu" href="'+ZALO+'" target="_blank" rel="noopener" style="text-decoration:none">Nhắn Zalo mua gói Pro</a></div>';
  ganMa('pro');

}
// Kiểm mã qua sổ mã. cho='pro' (trang Pro) hoặc 'sach' (trang mua Sách sữa 68).
// Mã sách: cột Gói trong sổ mã có chữ "sach"/"sách". Mã nhập ở trang Sách mà sổ không trả tên gói thì chỉ mở Sách, không mở Pro.
function laMaSach(goi,cho){var g=String(goi||'');if(/s[aá]ch/i.test(g))return true;if(!g&&cho==='sach')return true;return false}
function kichHoat(i,b,n,cho){
    var ma=i.value.replace(/[^0-9A-Z]/g,'');
    if(ma.length!==8){b.textContent='Mã gồm 8 ký tự, bạn kiểm tra lại giúp.';return}
    n.disabled=true;b.textContent='Đang kiểm tra mã…';
    fetch(GATEWAY+'?ma='+encodeURIComponent(ma)+'&may='+encodeURIComponent(may),{cache:'no-store'}).then(function(r){return r.json()}).then(function(j){
      if(!j.ok){n.disabled=false;b.textContent=j.loi==='qua_so_may'?'Mã này đã dùng trên 3 máy. Bạn nhắn Vietwise để được hỗ trợ.':j.loi==='khong_co'?'Mã chưa đúng. Bạn kiểm tra lại từng ký tự (không có chữ O, I, L, số 0 và 1).':'Mã chưa đúng định dạng.';return}
      var code=ma.slice(0,4)+'-'+ma.slice(4),at=new Date();
      if(laMaSach(j.goi,cho)){
        ghi(KS,{code:code,goi:j.goi||'sach 68',tvv:j.tvv||'',at:at.toISOString()});
        b.textContent='';location.hash='68';return;
      }
      var h=new Date(at),thang=/6/.test(String(j.goi||''))?6:12;h.setMonth(h.getMonth()+thang);
      var cu=lic(),hanMoi=h.toISOString().slice(0,10);
      if(cu&&cu.code===code&&cu.han)hanMoi=cu.han; // nhập lại mã cũ không cộng thêm hạn
      else if(cu&&cu.han&&cu.han>at.toISOString().slice(0,10)){var h2=new Date(cu.han);h2.setMonth(h2.getMonth()+thang);hanMoi=h2.toISOString().slice(0,10)} // gia hạn sớm: cộng nối vào hạn cũ
      ghi(K,{code:code,goi:j.goi||'',tvv:j.tvv||'',at:at.toISOString(),han:hanMoi});
      b.textContent='';location.hash=cho==='sach'?'68':'';
    }).catch(function(){n.disabled=false;b.textContent='Không kết nối được. Bạn kiểm tra mạng rồi thử lại.'});
}
function oMa(nut){return '<input id="ma" class="o" placeholder="7K3P-Q9X2" maxlength="9" autocomplete="one-time-code" autocapitalize="characters" spellcheck="false" style="font:600 24px/1.2 ui-monospace,Menlo,monospace;letter-spacing:.12em;text-align:center;text-transform:uppercase">'+
  '<div id="bao" class="ghichu" role="status" style="min-height:1.4em;text-align:center;color:var(--hongd);margin:6px 0"></div>'+
  '<button class="nut" id="mo">'+nut+'</button>'}
function ganMa(cho){var i=document.getElementById('ma'),b=document.getElementById('bao'),n=document.getElementById('mo');
  i.oninput=function(){var v=i.value.toUpperCase().replace(/[^0-9A-Z]/g,'').slice(0,8);i.value=v.length>4?v.slice(0,4)+'-'+v.slice(4):v};
  n.onclick=function(){kichHoat(i,b,n,cho)}}
var KS='bbt-sach';
function coSach(){return window.Sach68?Sach68.mo():true}
// Trang mua Sách sữa 68 bản điện tử (một lần, dùng mãi)
function trangSach(){
  var app=document.getElementById('app'),S6=window.Sach68,C=S6?S6.CAU:{mienPhi:5,giaIn:'386.000đ'},sach=doc(KS,null);
  app.innerHTML='<div class="thanh tren"><button class="lui" type="button" id="veSach">← Sách sữa: 68 Ngộ Nhận</button></div>'+
  '<div class="the chao"><h2>📚 Mở cả cuốn Sách sữa 68 Ngộ Nhận</h2><p>Bản điện tử đủ 68 ngộ nhận: <b>Sách đọc</b>, <b>Sách nghe</b> và <b>Mini game</b>. Mua một lần, dùng mãi trên máy này (một mã dùng tối đa 3 máy).</p></div>'+
  (sach&&sach.code?'<div class="giai">Máy này đã mở cả cuốn bằng mã '+esc(sach.code)+'.</div>':S6&&S6.daMua()?'<div class="giai">Bạn đang dùng Pro Sữa Mẹ nên đã đọc được cả cuốn.</div>':S6&&S6.daThu()&&S6.conThu()?'<div class="giai">Bạn đang đọc thử, còn khoảng '+S6.gioCon()+' giờ.</div>':S6&&S6.daThu()?'<div class="giai no">Đã hết '+C.gioThu+' giờ đọc thử. Nhập mã để đọc tiếp, chỗ bạn đọc dở vẫn giữ nguyên.</div>':'')+
  '<div class="the"><div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;margin:4px 0 10px">'+
    '<div style="border:1.5px solid var(--vien);border-radius:16px;padding:12px;text-align:center;background:var(--the)"><b style="display:block;font-size:15px">Bản điện tử</b><span style="display:block;font:600 20px/1.3 var(--f-tieude);color:var(--hongd);margin-top:4px">'+esc(S6?S6.giaChu():'')+'</span></div>'+
    '<div style="border:1.5px solid var(--vien);border-radius:16px;padding:12px;text-align:center;background:var(--the)"><b style="display:block;font-size:15px">Sách in</b><span style="display:block;font:600 20px/1.3 var(--f-tieude);color:var(--nau2);margin-top:4px">'+esc(C.giaIn)+'</span></div></div>'+
    '<p class="ghichu" style="margin:0">Mỗi máy được đọc thử trọn cuốn '+(C.gioThu||72)+' giờ từ lần đầu mở Sách. Gói Pro Sữa Mẹ đã gồm cả cuốn.</p></div>'+
  '<div class="the"><b>Nhập mã mở sách</b><p class="ghichu" style="margin:4px 0 8px">Mã gồm 8 ký tự do Vietwise gửi bạn. Cần có mạng khi nhập mã.</p>'+oMa('Mở cả cuốn')+'</div>'+
  '<div class="the"><b>Chưa có mã?</b><p class="ghichu" style="margin:4px 0 10px">Nhắn Zalo Vietwise, chuyển khoản theo hướng dẫn và nhận mã mở sách.</p><a class="nut phu" href="'+ZALO+'" target="_blank" rel="noopener" style="text-decoration:none">Nhắn Zalo mua Sách sữa 68</a></div>';
  ganMa('sach');
  document.getElementById('veSach').onclick=function(){location.hash='68'};
}
function banner(){
  if(coMa()){var l=lic();return '<p class="ghichu" style="text-align:center;margin:4px 0 0">💎 Pro Sữa Mẹ đến '+esc(l.han)+' · mã '+esc(l.code)+'</p>'}
  if(conThu()>0)return '<p class="ghichu" style="text-align:center;margin:4px 0 0">💎 Đang dùng thử Pro Sữa Mẹ, còn khoảng '+conGio()+' giờ · <a href="#pro">Xem gói</a></p>';
  return '<button class="nut ca" style="background:#8E5BD1;box-shadow:inset 0 -4px 0 #6b3fae" onclick="location.hash=\'pro\'">🔓 Mở gói Pro: mọi mẹ, Ca của tôi, Gỡ ngộ nhận</button>';
}
window.Pro={
  co:co,coMa:coMa,coSach:coSach,conThu:conThu,daThu:daThu,batDauThu:batDauThu,conGio:conGio,bangGoi:bangGoi,banner:banner,
  khoa:function(){return co()?'':' 🔒'},
  dinhTuyen:function(h){
    if(h==='pro'){trang();return true}
    if(h==='mua-sach'){trangSach();return true}
    if(!co()&&canPro(h)){if(!daThu()){batDauThu();return false}location.replace('#pro');return true}
    return false;
  }
};
})();
