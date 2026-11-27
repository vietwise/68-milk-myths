// Betibuti App — "Ca của tôi": người chơi tự nhập ca thật (đã đổi tên) và tập đủ 9 nan.
// App chấm trên máy theo tiêu chí từng nan (không AI). Có nút chép bài để nhờ AI chấm sâu.
(function(){
var B=window.BB;
function S(){return B.S}
function ds(){if(!S().ca)S().ca=[];return S().ca}
function tim(id){return ds().filter(function(c){return c.id===id})[0]}
function thuong(t){return String(t||'').toLowerCase().normalize('NFC')}
function co(t,arr){t=thuong(t);return arr.some(function(w){return t.indexOf(w)>=0})}
function vt(t,arr){t=thuong(t);var m=-1;arr.forEach(function(w){var i=t.indexOf(w);if(i>=0&&(m<0||i<m))m=i});return m}

var CAM=['chắc chắn có sữa','chắc chắn sữa','100%','số 1','chữa khỏi','điều trị','trị dứt','ai cũng có sữa','mẹ nào cũng','không bao giờ tụt'];
var EP=['chỉ hôm nay','chỉ còn','hết suất','hết hàng','mai là hết','tại sao','sao chị lại','sao chị không'];
var BAN=['giá','ưu đãi','khuyến mãi','mua ngay','chốt đơn','combo'];

// Gợi ý theo ca cho từng nan (hiện trong khung tình huống)
function goiY(c,i){
  var me=c.ten||'mẹ';
  return [
    'Trước khi gặp '+me+', bạn mong sau buổi này '+me+' cam kết một điều nhỏ, cụ thể gì? Viết bắt đầu bằng “Sau buổi này, …”.',
    'Bạn mở lời với '+me+' thế nào? Kể ngắn chuyện thật của mình, tìm một điểm chung, rồi hỏi chuyện của '+me+'.',
    me+' nói: “'+(c.loi||'…')+'”. Bắt một từ khoá trong câu này và đặt câu hỏi tiếp đúng từ khoá đó.',
    'Viết nan 4 của bạn: 4a tóm nhu cầu bằng chữ của '+me+' và hỏi “đúng không chị?”; 4b một câu viễn cảnh tránh xa (trước), một câu hướng tới (sau). Ghi “(im lặng)” chỗ bạn dừng chờ.',
    me+' hỏi về Betibuti. Bạn giới thiệu ngắn, kèm một bằng chứng thật gắn với nhu cầu của '+me+'.',
    'Giới thiệu '+(c.giaiPhap||'giải pháp')+' theo TFBR: nhắc nhu cầu (T), một tính năng (F), lợi ích cho '+me+' (B), rồi hỏi cảm nhận (R).',
    'Báo giá xong, '+me+' nói: “Để chị suy nghĩ thêm.” Bạn đáp thế nào?',
    'Ngày thứ 5 sau khi '+me+' bắt đầu dùng. Bạn nhắn gì?',
    'Soát lại cả buổi với '+me+': một điều phát huy, một điều khắc phục, và bạn sẽ tập lại đoạn nào?'
  ][i];
}

// Tiêu chí chấm: mỗi nan trả về [[đạt?, lời], ...]
function cham(c,i,bai){
  var t=bai.noi||'',L=[];
  var dai=t.trim().length;
  L.push([dai>=25,'Viết đủ ý (ít nhất một câu trọn vẹn)']);
  if(i===0){
    L.push([co(t,['sau buổi','đồng ý','hẹn','thử','gửi','cam kết','nhận']),'Có một cam kết cụ thể (đồng ý, hẹn, thử, gửi…)']);
    L.push([!co(t,['chốt','bán được','doanh số']),'Mục tiêu có lợi cho mẹ, không chỉ là doanh số']);
  }else if(i===1){
    L.push([co(t,['em cũng','mình cũng','em từng','mình từng','nhà em','con em','bé nhà em']),'Kể chuyện thật của mình, có điểm chung']);
    L.push([t.indexOf('?')>=0,'Hỏi chuyện của mẹ']);
    L.push([!co(t,BAN.concat(['sản phẩm'])),'Chưa nói tới sản phẩm, giá']);
  }else if(i===2){
    var tk=thuong(bai.tuKhoa).trim();
    L.push([tk.length>0,'Ghi ra từ khoá bạn bắt được']);
    L.push([tk.length>0&&thuong(c.loi).indexOf(tk)>=0,'Từ khoá có trong đúng lời mẹ nói']);
    L.push([tk.length>0&&thuong(t).indexOf(tk)>=0,'Câu hỏi nhắc lại đúng từ khoá đó']);
    L.push([t.trim().slice(-1)==='?'||t.indexOf('?')>=0,'Là câu hỏi (hỏi trước, giảng sau)']);
    L.push([!co(t,['tại sao']),'Không hỏi “tại sao”']);
  }else if(i===3){
    L.push([co(t,['đúng không','đúng chưa','phải không','đúng vậy không','em hiểu đúng']),'4a: tóm nhu cầu rồi hỏi mẹ xác nhận “đúng không”']);
    var n=(thuong(t).match(/nếu/g)||[]).length;
    L.push([n>=2||co(t,['hình dung']),'4b: có đủ hai câu viễn cảnh']);
    var a=vt(t,['nếu cứ','nếu không','nếu vẫn','nếu bỏ','nếu để']),b=vt(t,['còn nếu','hình dung','nếu được']);
    L.push([a>=0&&b>a,'Hỏi viễn cảnh tránh xa TRƯỚC, hướng tới SAU']);
    L.push([co(t,['im lặng','(chờ','chờ mẹ','chờ chị','dừng']),'Có ghi chỗ dừng, im lặng chờ mẹ trả lời']);
    L.push([!co(t,BAN),'Chưa nhảy sang sản phẩm, giá']);
  }else if(i===4){
    L.push([dai<=450,'Ngắn gọn, ít thông tin']);
    L.push([co(t,['chị ','mẹ ','bé ','khách']),'Có bằng chứng là chuyện của một mẹ tương tự']);
  }else if(i===5){
    L.push([co(t,['chị muốn','chị cần','chị mong','chị lo','mẹ muốn']),'T: nhắc lại nhu cầu mẹ đã đồng ý']);
    L.push([co(t,['nên','giúp','để chị','nhờ vậy','vì vậy']),'B: nói ra lợi ích cho mẹ, không chỉ tính năng']);
    L.push([t.trim().slice(-1)==='?'||co(t,['thấy sao','thấy thế nào','nghĩ sao','hình dung']),'R: hỏi cảm nhận của mẹ']);
  }else if(i===6){
    L.push([!co(t,EP),'Không hỏi “tại sao”, không tạo cấp bách giả']);
    L.push([t.indexOf('?')>=0,'Mở cửa để mẹ nói băn khoăn']);
    L.push([co(t,['đúng','phải rồi','hợp lý','cân nhắc','tìm hiểu kỹ','dạ']),'Tôn trọng quyền chọn của mẹ']);
  }else if(i===7){
    L.push([t.indexOf('?')>=0&&co(t,['thấy','sao rồi','thế nào','ổn không','có khó']),'Hỏi thăm mẹ, bé đang thế nào']);
    L.push([!co(t,BAN),'Không kèm lời chào hàng']);
    L.push([co(t,['khám','bác sĩ','ngày 10','hẹn','lần sau','hỏi tiếp']),'Có bước đồng hành tiếp (hẹn hỏi tiếp, hoặc nhắc đi khám khi có dấu hiệu bất thường)']);
  }else if(i===8){
    L.push([co(t,['phát huy','làm tốt','tốt là']),'Có một điều phát huy']);
    L.push([co(t,['khắc phục','lần sau','chưa tốt','sửa']),'Có một điều khắc phục']);
    L.push([co(t,['tập lại','diễn lại','luyện','thứ sáu']),'Có kế hoạch tập lại']);
  }
  L.push([!co(t,CAM),'Không hứa hẹn quá mức (“chắc chắn có sữa”, “số 1”, “100%”, “chữa”…)']);
  return L;
}
function giot(L){var d=L.filter(function(x){return x[0]}).length,n=L.length;return d===n?3:d>=Math.ceil(n/2)?2:1}

function nhanCa(){return 'ca'+Date.now().toString(36)}

// ---------- Danh sách ca ----------
function danhSach(){
  var html=B.dau()+'<button class="lui" data-ve="">← Quạt Thần</button>'+
   '<div class="the chao"><h2>✍️ Ca của tôi</h2><p>Nhập một ca thật bạn đã gặp (đổi tên mẹ cho riêng tư), rồi tự viết lời của mình ở từng nan. App chấm theo tiêu chí Quạt Thần, mỗi nan tối đa 3 💎.</p></div>'+
   '<button class="nut" data-di="ca/moi">+ Thêm ca mới</button>';
  if(ds().length){
    html+='<h3 style="margin-top:18px">Ca đã lưu</h3>'+ds().map(function(c){
      return '<div class="the" style="padding:12px"><b>'+B.esc(c.ten||'Ca chưa đặt tên')+'</b><div class="ghichu">'+B.esc(c.hoanCanh||'')+'</div>'+
      '<div class="sao" style="margin:6px 0">'+B.chuoiSao(c.diem?B.soSao(c.diem):0)+(c.diem?' <span class="ghichu">'+c.diem+'/27 💎</span>':'')+'</div>'+
      '<div class="dn"><button class="nut phu" data-di="ca/sua/'+c.id+'">Sửa ca</button><button class="nut" data-di="ca/choi/'+c.id+'">'+(c.bai&&c.bai.length?'Tập tiếp':'Bắt đầu')+'</button></div></div>'}).join('');
  }else html+='<p class="ghichu" style="margin-top:14px">Chưa có ca nào. Ca bạn nhập chỉ lưu trên máy này.</p>';
  B.app.innerHTML=html;noi();
}

// ---------- Nhập / sửa ca ----------
function nhap(id){
  var c=id?tim(id):{};if(id&&!c){location.hash='ca';return}
  function o(k,nhan,goi,dong){return '<label style="display:block;margin:12px 0 4px;font-weight:600">'+nhan+'</label>'+(dong?'<textarea id="f_'+k+'" rows="'+dong+'" placeholder="'+B.esc(goi)+'" class="o">'+B.esc(c[k]||'')+'</textarea>':'<input id="f_'+k+'" placeholder="'+B.esc(goi)+'" class="o" value="'+B.esc(c[k]||'')+'">')}
  B.app.innerHTML=B.dau()+'<button class="lui" data-di="ca">← Ca của tôi</button>'+
   '<div class="the"><h2>'+(id?'Sửa ca':'Thêm ca mới')+'</h2>'+
   o('ten','Tên mẹ (đổi tên cho riêng tư)','Vd: Chị Mai')+
   o('hoanCanh','Hoàn cảnh','Vd: Bé 3 tháng, mẹ hay tắc tia sữa, sắp đi làm lại',3)+
   o('loi','Mẹ đã nói gì? (chép đúng lời mẹ, càng nguyên văn càng tốt)','Vd: Chị mệt lắm, đêm nào cũng dậy 4-5 lần, chị sợ đi làm rồi sữa tụt',4)+
   o('giaiPhap','Giải pháp bạn định giới thiệu (không bắt buộc)','Vd: Gói đồng hành đi làm lại')+
   '<p class="ghichu">Đừng ghi số điện thoại, địa chỉ hay thông tin sức khoẻ chi tiết của mẹ. Ca chỉ lưu trên máy này.</p>'+
   '<button class="nut" id="luu" style="margin-top:8px">Lưu và bắt đầu tập</button>'+
   (id?'<button class="nut phu" id="xoa" style="margin-top:10px">Xoá ca này</button>':'')+'</div>';
  noi();
  document.getElementById('luu').onclick=function(){
    var g=function(k){return document.getElementById('f_'+k).value.trim()};
    if(!g('ten')||!g('loi')){alertNhe('Cần có tên mẹ và lời mẹ đã nói để bắt đầu.');return}
    if(!id){c={id:nhanCa(),bai:[],diem:0};ds().unshift(c)}
    c.ten=g('ten');c.hoanCanh=g('hoanCanh');c.loi=g('loi');c.giaiPhap=g('giaiPhap');B.luuS();
    location.hash='ca/choi/'+c.id;
  };
  var x=document.getElementById('xoa');
  if(x)x.onclick=function(){if(x.dataset.chac){S().ca=ds().filter(function(k){return k.id!==id});B.luuS();location.hash='ca'}else{x.dataset.chac=1;x.textContent='Bấm lần nữa để xoá hẳn'}};
}
function alertNhe(t){var d=document.getElementById('bao');if(!d){d=document.createElement('div');d.id='bao';d.className='giai no';document.getElementById('luu').before(d)}d.textContent=t}

// ---------- Tập 9 nan ----------
function choi(id,i){
  var c=tim(id);if(!c){location.hash='ca';return}
  if(!c.bai)c.bai=[];
  if(i==null){i=0;while(i<8&&c.bai[i]&&c.bai[i].chamXong)i++}
  var bai=c.bai[i]||{},nan=window.NAN9[i];
  var xong=[0,1,2,3,4,5,6,7,8].map(function(k){var b=c.bai[k];return b&&b.chamXong?(b.giot===3?1:2):0});
  B.app.innerHTML=B.dau()+'<button class="lui" data-di="ca">← Ca của tôi</button>'+B.quat(xong,i)+
   '<div class="tien"><span>✍️ '+B.esc(c.ten)+'</span><span>Nan '+(i+1)+'/9 · 💎 '+tong(c)+'</span></div>'+
   '<div class="the"><span class="nhan'+(nan.do?' do':'')+'">Nan '+nan.n+' · '+B.esc(nan.ten)+'</span>'+
   '<div class="canh">'+B.esc(goiY(c,i))+'</div>'+
   '<p class="ghichu" style="margin:0 0 8px">💡 '+B.esc(nan.y)+'</p>'+
   (i===2?'<label style="font-weight:600">Từ khoá bạn bắt được</label><input id="tk" class="o" placeholder="Vd: sợ, mệt, tụt" value="'+B.esc(bai.tuKhoa||'')+'">':'')+
   '<label style="font-weight:600;display:block;margin-top:8px">Lời của bạn</label><textarea id="noi" class="o" rows="5" placeholder="Viết đúng như bạn sẽ nói với mẹ">'+B.esc(bai.noi||'')+'</textarea>'+
   '<button class="nut" id="cham" style="margin-top:10px">Chấm nan này</button><div id="kq"></div>'+
   '<div class="dn" style="margin-top:12px">'+(i>0?'<button class="nut phu" id="truoc">← Nan '+i+'</button>':'')+(i<8?'<button class="nut phu" id="sau">Nan '+(i+2)+' →</button>':'')+'</div></div>';
  noi();
  function luuNhap(){bai.noi=document.getElementById('noi').value;var tk=document.getElementById('tk');if(tk)bai.tuKhoa=tk.value;c.bai[i]=bai;B.luuS()}
  function hienKq(){
    var L=cham(c,i,bai),g=giot(L);bai.giot=g;bai.chamXong=true;c.bai[i]=bai;
    c.diem=Math.max(c.diem||0,tong(c));B.luuS();
    var cuoi=i===8;
    document.getElementById('kq').innerHTML='<div class="giai '+(g===3?'ok':'no')+'" style="'+(g===3?'':'border-left-color:var(--vang);background:#FFFBD6')+'"><b>'+(g===3?'Đạt trọn tiêu chí! +3 💎':'Được '+g+' 💎. Sửa lại rồi chấm lần nữa để lấy đủ 3 💎.')+'</b>'+
      '<ul style="margin:8px 0 0;padding-left:0;list-style:none">'+L.map(function(x){return '<li>'+(x[0]?'✅':'⬜')+' '+B.esc(x[1])+'</li>'}).join('')+'</ul></div>'+
      '<p class="ghichu">App chấm theo từ ngữ, không hiểu hết ý bạn. Cần nhận xét sâu, bấm “Chép bài nhờ AI chấm” ở trang kết quả.</p>'+
      '<button class="nut" id="tiep" style="margin-top:8px">'+(cuoi?'Xem kết quả ca':'Mở nan '+(i+2)+' →')+'</button>';
    document.getElementById('tiep').onclick=function(){location.hash=cuoi?'ca/ket/'+c.id:'ca/choi/'+c.id+'/'+(i+1)};
    document.getElementById('tiep').scrollIntoView({behavior:'smooth',block:'center'});
  }
  document.getElementById('cham').onclick=function(){luuNhap();if(!bai.noi.trim()){document.getElementById('kq').innerHTML='<div class="giai no">Viết lời của bạn trước rồi chấm nha.</div>';return}hienKq()};
  var tr=document.getElementById('truoc'),sa=document.getElementById('sau');
  if(tr)tr.onclick=function(){luuNhap();location.hash='ca/choi/'+c.id+'/'+(i-1)};
  if(sa)sa.onclick=function(){luuNhap();location.hash='ca/choi/'+c.id+'/'+(i+1)};
  if(bai.chamXong)hienKq();
}
function tong(c){return (c.bai||[]).reduce(function(s,b){return s+((b&&b.chamXong&&b.giot)||0)},0)}

// ---------- Kết quả ----------
function vanBanAI(c){
  var s='Bạn là huấn luyện viên Quạt Thần (Action Selling 9 bước) của Betibuti - Vietwise, chuyên tư vấn nuôi con bằng sữa mẹ. Hãy chấm bài tập dưới đây theo từng nan: chỉ ra điểm tốt, điểm cần sửa, và viết lại một câu mẫu tốt hơn dùng đúng chữ của mẹ. Giữ nguyên tắc: không hứa chắc chắn có sữa, không khuyên thay bác sĩ, không doạ, không tạo cấp bách giả.\n\n';
  s+='CA: '+c.ten+'\nHoàn cảnh: '+(c.hoanCanh||'')+'\nMẹ nói: "'+(c.loi||'')+'"\nGiải pháp: '+(c.giaiPhap||'(chưa ghi)')+'\n\n';
  window.NAN9.forEach(function(n,k){var b=(c.bai||[])[k]||{};s+='Nan '+n.n+' · '+n.ten+(k===2&&b.tuKhoa?' (từ khoá: '+b.tuKhoa+')':'')+':\n'+(b.noi||'(chưa viết)')+'\n\n'});
  return s;
}
function ket(id){
  var c=tim(id);if(!c){location.hash='ca';return}
  var d=tong(c),n=B.soSao(d);
  var xong=[0,1,2,3,4,5,6,7,8].map(function(k){var b=c.bai[k];return b&&b.chamXong?(b.giot===3?1:2):0});
  var can=[];xong.forEach(function(x,k){if(x!==1)can.push(k)});
  B.app.innerHTML=B.dau()+B.quat(xong,-1)+
   '<div class="the" style="text-align:center"><div class="to">'+B.chuoiSao(n)+'</div><h2>'+B.esc(c.ten)+': '+d+'/27 💎</h2><p class="ghichu">Ca tự nhập của bạn</p></div>'+
   '<div class="the"><h3>🪞 Nan cần mài thêm</h3>'+(can.length?'<ul>'+can.map(function(k){return '<li><a href="#ca/choi/'+c.id+'/'+k+'" style="color:var(--hongd);font-weight:600">Nan '+(k+1)+' · '+B.esc(window.NAN9[k].ten)+'</a></li>'}).join('')+'</ul>':'<p>Bạn đạt trọn tiêu chí cả 9 nan!</p>')+
   '<button class="nut mint" id="chep">📋 Chép bài nhờ AI chấm</button><p class="ghichu" id="chepkq">Chép xong, dán vào Claude hoặc trợ lý AI bạn dùng để được nhận xét sâu từng nan.</p></div>'+
   '<div class="dn"><button class="nut phu" data-di="ca/choi/'+c.id+'/0">Tập lại từ nan 1</button><button class="nut" data-di="ca">Ca của tôi</button></div>'+B.vgh();
  noi();
  document.getElementById('chep').onclick=function(){
    var t=vanBanAI(c),kq=document.getElementById('chepkq');
    function lui(){var a=document.createElement('textarea');a.value=t;a.className='o';a.rows=8;kq.replaceWith(a);a.select()}
    try{navigator.clipboard.writeText(t).then(function(){kq.textContent='Đã chép! Dán vào Claude hoặc trợ lý AI bạn dùng.'},lui)}catch(e){lui()}
  };
}

function noi(){B.app.querySelectorAll('[data-di]').forEach(function(b){b.onclick=function(){location.hash=b.dataset.di}});B.app.querySelectorAll('[data-ve]').forEach(function(b){b.onclick=function(){location.hash='quat'}})}

window.CaCuaToi={
  tongGiot:function(){return ds().reduce(function(s,c){return s+(c.diem||0)},0)},
  dinhTuyen:function(h){
    var p=h.split('/');
    if(p[0]!=='ca')return false;
    if(!p[1])danhSach();
    else if(p[1]==='moi')nhap(null);
    else if(p[1]==='sua')nhap(p[2]);
    else if(p[1]==='choi')choi(p[2],p[3]!=null?Math.max(0,Math.min(8,+p[3])):null);
    else if(p[1]==='ket')ket(p[2]);
    else danhSach();
    return true;
  }
};
})();
