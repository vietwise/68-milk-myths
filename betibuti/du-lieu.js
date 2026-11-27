// Betibuti App — dữ liệu game Quạt Thần sữa mẹ (24/11/2026)
// Mỗi màn = một mẹ. Mỗi nan: canh (tình huống), hoi (câu hỏi), lua: [lời, đúng?, giải thích]
// Nhân vật, câu chuyện và sản phẩm trong game là MẪU để tập luyện, không phải khách thật.

var NAN9 = [
  { n: 1, ten: 'Mục tiêu cam kết', y: 'Trước khi gặp, biết mình mong mẹ cam kết một điều nhỏ, cụ thể, có lợi cho mẹ và bé.' },
  { n: 2, ten: 'Kết nối', y: 'Kể chuyện mình, nghe chuyện mẹ, tìm điểm chung thật. Mẹ cởi mở là cửa nan 3 đã mở.' },
  { n: 3, ten: 'Câu hỏi sâu chuỗi từ khoá', y: 'Bắt từ khoá mẹ vừa nói (sợ, ít, mệt, khóc…), hỏi tiếp đúng từ khoá đó. Hỏi trước, giảng sau.' },
  { n: 4, ten: 'Thống nhất nhu cầu, nâng cảm xúc', y: '4a tóm nhu cầu bằng chữ của mẹ, chờ mẹ nói “đúng”. 4b hỏi viễn cảnh tránh xa trước, hướng tới sau, rồi im lặng chờ.', do: true },
  { n: 5, ten: 'Thương hiệu Betibuti', y: 'Ít thông tin, nhiều bằng chứng thật, gắn đúng nhu cầu vừa thống nhất.' },
  { n: 6, ten: 'Giải pháp (TFBR)', y: 'Nhắc nhu cầu (T), một tính năng (F), lợi ích cho mẹ bé (B), hỏi cảm nhận (R).' },
  { n: 7, ten: 'Xin cam kết, xử lý trì hoãn', y: 'Xin, không ép. Mẹ lưỡng lự thì không hỏi “tại sao”, quay về nhu cầu ở nan 4.', do: true },
  { n: 8, ten: 'Sau mua', y: 'Hỏi thăm nhịp 5 – 10 – 15 ngày, giữ lời hứa. Dấu hiệu bất thường thì khuyên mẹ đi khám.' },
  { n: 9, ten: 'Review, mài giũa', y: 'Ghi một điều phát huy, một điều khắc phục, diễn lại đoạn chưa tốt.', do: true }
];

var MAN = [
  {
    id: 'thao', ten: 'Chị Thảo', ic: '🤱', mau: '#f6b7c6',
    ve: 'Sinh mổ bé đầu được 4 ngày. Sữa non ít, bé khóc nhiều, mẹ chồng giục pha sữa ngoài.',
    buoc: [
      { canh: 'Em gái chị Thảo nhờ bạn gọi hỏi thăm chị. Trước khi bấm gọi, bạn ghi mục tiêu cho cuộc gọi này.', hoi: 'Mục tiêu nào hợp nhất?',
        lua: [
          ['Sau cuộc gọi, chị Thảo đồng ý thử cho bé bú theo nhu cầu, da kề da trong 2 ngày tới, và hẹn em gọi lại.', 1, 'Nhỏ, cụ thể, có lợi cho cả mẹ và bé. Mẹ mới sinh 4 ngày cần một bước nhỏ làm được ngay.'],
          ['Chốt được một bộ sản phẩm ngay trong cuộc gọi đầu tiên.', 0, 'Mục tiêu chỉ có doanh số, không có lợi ích của mẹ. Mẹ đang mệt, chưa ai hiểu chị cần gì.'],
          ['Cứ gọi hỏi thăm, tới đâu hay tới đó.', 0, 'Không có mục tiêu thì cuộc trò chuyện trôi tuột, gọi xong không biết bước tiếp theo.']
        ] },
      { canh: 'Chị Thảo nghe máy, giọng mệt: “Ai vậy em?”', hoi: 'Bạn mở lời thế nào?',
        lua: [
          ['Em là Mai, bạn của Trang em gái chị. Em cũng sinh mổ bé đầu, nhớ mấy ngày đầu mệt lắm. Chị dạo này sao rồi, vết mổ còn đau không chị?', 1, 'Kể ngắn chuyện mình, có điểm chung thật (cùng sinh mổ), rồi hỏi chuyện của chị. Mẹ thấy được quan tâm nên sẽ kể.'],
          ['Dạ em bên Betibuti, bên em đang có ưu đãi đồ dùng cho mẹ cho con bú ạ.', 0, 'Vào thẳng sản phẩm khi mẹ chưa biết mình là ai. Cửa kết nối đóng lại ngay.'],
          ['Chị ơi sữa về chưa chị? Bé bú được bao nhiêu ml rồi?', 0, 'Hỏi dồn khi chưa kết nối, dễ làm mẹ mới sinh thấy bị kiểm tra, áp lực.']
        ] },
      { canh: 'Chị Thảo: “Mệt lắm em. Sữa non thì ÍT XÍU, bé khóc suốt, mẹ chồng chị bảo pha sữa ngoài cho bé no.”', hoi: 'Câu hỏi tiếp theo của bạn?',
        lua: [
          ['Chị nói sữa non “ít xíu”, chị thấy ít là cỡ nào ạ? Lúc thấy vậy chị lo nhất điều gì?', 1, 'Bắt đúng từ khoá “ít xíu” và hỏi nỗi lo phía sau. Mẹ sẽ nói ra điều thật sự trong lòng.'],
          ['Sữa non ít là bình thường chị ơi, bao tử bé mới bằng hạt anh đào thôi.', 0, 'Kiến thức đúng nhưng giảng ngay khi chưa hỏi. Mẹ chưa được nghe, khó đón nhận. Hỏi trước, giảng sau.'],
          ['Chị đang ăn uống thế nào, có uống đủ nước không chị?', 0, 'Nhảy sang chủ đề khác, bỏ qua từ khoá mẹ vừa nhấn mạnh.']
        ],
        biet: 'Ngày đầu, dạ dày bé chỉ khoảng 5–7 ml. Sữa non ít nhưng đậm đặc. Cho bú sớm và thường xuyên giúp sữa về. Nếu bé ít tã ướt, sụt cân nhiều hoặc vàng da tăng, mẹ cần hỏi bác sĩ.' },
      { canh: 'Chị Thảo: “Chị sợ bé ĐÓI. Mà chị muốn con bú mẹ HOÀN TOÀN lắm, chị đọc nhiều rồi.”', hoi: 'Bạn làm nan 4 thế nào?',
        lua: [
          ['“Em tóm lại xem em hiểu đúng chưa: chị sợ bé đói, và chị rất muốn con bú mẹ hoàn toàn, đúng không chị?” (chờ chị nói đúng) “Nếu cứ lo vậy mà bỏ dở, vài tháng nữa chị nghĩ mình thấy sao?” (im lặng chờ) “Còn nếu bé bú mẹ ngon lành, chị hình dung mỗi cữ bú thế nào?”', 1, 'Đủ 4a và 4b: tóm bằng chữ của mẹ, chờ xác nhận, hỏi tránh xa trước, hướng tới sau, và im lặng sau mỗi câu.'],
          ['“Chị hình dung bé bú mẹ ngon lành thì vui thế nào? Còn nếu không được thì chắc buồn lắm chị nhỉ?”', 0, 'Ngược thứ tự: hỏi hướng tới trước, tránh xa sau, nên buổi trò chuyện kết bằng nỗi lo thay vì hy vọng. Lại chưa tóm nhu cầu.'],
          ['“Vậy chị cần thêm đồ hỗ trợ kích sữa, để em gửi chị giá nha.”', 0, 'Bỏ qua thống nhất nhu cầu, nhảy thẳng sang sản phẩm và giá.']
        ] },
      { canh: 'Chị Thảo: “Ừ đúng rồi em… mà Betibuti là gì vậy em?”', hoi: 'Bạn giới thiệu thương hiệu thế nào?',
        lua: [
          ['Betibuti chỉ chuyên về nuôi con bằng sữa mẹ chị ạ. Có chị Hằng cũng sinh mổ, tuần đầu lo y như chị, giờ bé 4 tháng vẫn bú mẹ hoàn toàn. Chị muốn em xin chị Hằng cho hai chị nói chuyện không?', 1, 'Ngắn, gắn đúng nhu cầu, có bằng chứng là chuyện thật của một mẹ tương tự. (Ngoài đời, chuyện phải có thật, không dựng.)'],
          ['Dạ Betibuti thành lập từ năm…, có nhiều chi nhánh, được nhiều giải thưởng, bên em có…', 0, 'Nhồi lịch sử công ty, không dính gì tới nỗi lo bé đói của chị Thảo.'],
          ['Bên em số 1, mẹ nào dùng cũng có sữa nhiều hết chị ơi.', 0, 'Hứa hẹn không kiểm chứng được. Lương tâm phải kêu chuông ở câu này.']
        ] },
      { canh: 'Chị Thảo hỏi bên em giúp được gì. Giải pháp mẫu: “Gói đồng hành 7 ngày đầu” có bảng theo dõi cữ bú, tã ướt và buổi xem khớp ngậm qua video.', hoi: 'Bạn giới thiệu theo TFBR thế nào?',
        lua: [
          ['Chị muốn bé bú mẹ hoàn toàn mà không lo đói (T). Gói này có bảng theo dõi tã ướt và cữ bú mỗi ngày, kèm buổi xem khớp ngậm qua video (F), nên chị nhìn số tã là biết bé đủ sữa, không phải đoán (B). Chị hình dung có bảng này thì thấy sao ạ? (R)', 1, 'Một nhu cầu, một tính năng, nói ra lợi ích cho chính mẹ, rồi hỏi cảm nhận.'],
          ['Gói có bảng theo dõi, có video, có tài liệu, có nhóm Zalo, có quà tặng, có…', 0, 'Đọc danh sách tính năng, không nối với nhu cầu của mẹ.'],
          ['Chị dùng gói này là chắc chắn sữa về nhiều luôn.', 0, 'Hứa kết quả. Chỉ nói đúng điều giải pháp làm được, giữ chữ “hỗ trợ”, “góp phần”.']
        ] },
      { canh: 'Bạn báo giá gói. Chị Thảo: “Để chị hỏi lại mẹ chồng đã em.”', hoi: 'Bạn đáp thế nào?',
        lua: [
          ['Dạ chị bàn với bà là phải rồi. Chị còn băn khoăn điều gì để em nói rõ thêm không? Hay hôm nào em nói chuyện 10 phút với cả chị và bà?', 1, 'Tôn trọng quyền chọn của mẹ, không hỏi “tại sao”, mở cửa cho người cùng quyết định.'],
          ['Sao chị phải hỏi bà ạ? Con chị mà.', 0, 'Hỏi “tại sao” làm mẹ phải tự bào chữa, và chạm vào chuyện gia đình nhạy cảm.'],
          ['Ưu đãi chỉ còn hôm nay thôi chị, mai là hết.', 0, 'Cấp bách giả. Chỉ nói hạn khi có đợt thật.']
        ] },
      { canh: 'Chị Thảo đã dùng gói. Hôm nay là ngày thứ 5.', hoi: 'Bạn chăm sau mua thế nào?',
        lua: [
          ['Nhắn hỏi thăm số tã ướt và khớp ngậm, mừng chị đã kiên trì. Nhắc chị nếu bé ít tã, vàng da tăng hay chị sốt thì đi khám ngay. Hẹn ngày 10 hỏi tiếp.', 1, 'Giúp mẹ thấy mình chọn đúng, giữ lời hứa, và an toàn của mẹ bé đặt lên trước.'],
          ['Chờ khi có sản phẩm mới mới nhắn chị.', 0, 'Chỉ nhắn khi muốn bán tiếp. Mẹ sẽ thấy mình chỉ là một đơn hàng.'],
          ['Chị kể bé hơi sốt: “Chị cứ cho bú nhiều là tự hết chị ơi.”', 0, 'Không phải việc của tư vấn viên. Bé sơ sinh sốt cần đi khám ngay.']
        ] },
      { canh: 'Tối đó bạn ngồi soát lại cuộc gọi với chị Thảo.', hoi: 'Bạn review thế nào?',
        lua: [
          ['Phát huy: bắt được từ khoá “ít xíu”. Khắc phục: suýt giảng kiến thức trước khi hỏi. Mang đoạn này đi diễn lại buổi trưa thứ Sáu.', 1, 'Một phát huy, một khắc phục, và diễn lại. Đó là vòng lặp phản hồi.'],
          ['Chốt được rồi, không cần soát lại.', 0, 'Chỉ soát khi thất bại thì không biết mình đúng ở đâu để lặp lại.'],
          ['Chị Thảo khó, không phải lỗi mình.', 0, 'Đổ cho khách thì lần sau vẫn vậy.']
        ] }
    ]
  },
  {
    id: 'vy', ten: 'Chị Vy', ic: '👩‍💼', mau: '#bfe3d8',
    ve: 'Bé 5 tháng bú mẹ hoàn toàn. Ba tuần nữa chị đi làm lại, lo không đủ sữa trữ.',
    buoc: [
      { canh: 'Chị Vy nhắn fanpage hỏi về trữ sữa. Bạn hẹn gọi tối nay.', hoi: 'Mục tiêu cuộc gọi?',
        lua: [
          ['Sau cuộc gọi, chị Vy có lịch vắt trữ thử 1 tuần phù hợp giờ làm, và đồng ý gửi em kết quả ngày thứ 3.', 1, 'Cụ thể, đo được, phục vụ đúng mong muốn của chị.'],
          ['Bán được combo đồ trữ sữa lớn nhất.', 0, 'Mục tiêu của mình, chưa phải của chị Vy.'],
          ['Giải thích hết mọi kiến thức về trữ sữa.', 0, 'Nói hết không phải là mục tiêu cam kết. Chị cần một bước làm được.']
        ] },
      { canh: 'Chị Vy bắt máy: “Chào em, chị đang dỗ bé ngủ, em nói nhanh nha.”', hoi: 'Bạn mở lời thế nào?',
        lua: [
          ['Dạ em là Lan, em cũng từng đi làm lại khi bé 6 tháng, vừa làm vừa vắt sữa. Chị tiện nói 10 phút không, hay em gọi lại sau giờ bé ngủ ạ?', 1, 'Điểm chung thật, tôn trọng thời gian của chị, cho chị quyền chọn.'],
          ['Dạ em nói nhanh: bên em có máy hút, túi trữ, bình, chị lấy loại nào?', 0, '“Nói nhanh” không có nghĩa là bỏ kết nối và vào thẳng sản phẩm.'],
          ['Chị ơi bé bú mấy cữ, mỗi cữ bao lâu, chị vắt được bao nhiêu?', 0, 'Hỏi dồn như phiếu khảo sát, chưa có chút kết nối nào.']
        ] },
      { canh: 'Chị Vy: “Chị CĂNG THẲNG lắm. Đi làm 9 tiếng, chị sợ về sữa tụt, bé lại không chịu bú bình.”', hoi: 'Câu hỏi tiếp theo?',
        lua: [
          ['Chị nói “căng thẳng”, điều gì làm chị căng thẳng nhất lúc này ạ?', 1, 'Bắt từ khoá cảm xúc mạnh nhất. Mẹ sẽ nói ra nỗi lo cốt lõi.'],
          ['Chị nên tập cho bé bú bình từ bây giờ nha chị.', 0, 'Khuyên ngay khi chưa hiểu hết. Hỏi trước, giảng sau.'],
          ['Công ty chị có phòng vắt sữa không chị?', 0, 'Câu hỏi hữu ích nhưng bỏ qua từ khoá “căng thẳng” mẹ vừa nhấn.']
        ],
        biet: 'Sữa mẹ vắt ra để ngăn mát tủ lạnh dùng tốt nhất trong khoảng 4 ngày, ở nhiệt độ phòng khoảng 4 giờ (theo CDC Hoa Kỳ). Vắt đều theo nhịp cữ bú giúp giữ lượng sữa.' },
      { canh: 'Chị Vy: “Chị muốn đi làm mà vẫn cho con bú mẹ tới 1 tuổi, mà không kiệt sức.”', hoi: 'Bạn làm nan 4 thế nào?',
        lua: [
          ['“Em hiểu đúng chưa: chị muốn đi làm mà vẫn cho bé bú mẹ tới 1 tuổi, và không kiệt sức, đúng không chị?” (chờ) “Nếu cứ căng thẳng thế này rồi sữa tụt, chị nghĩ mình sẽ thấy sao?” (im lặng) “Còn nếu mỗi tối về vẫn ôm bé bú, chị hình dung thế nào?”', 1, 'Tóm bằng chữ của chị, chờ xác nhận, tránh xa trước, hướng tới sau, im lặng sau mỗi câu.'],
          ['“Chị yên tâm, bên em có máy hút xịn lắm.”', 0, 'Bỏ qua nan 4, trấn an bằng sản phẩm.'],
          ['“Chị muốn đi làm mà bú mẹ tới 1 tuổi nhé, vậy em gửi chị combo này.”', 0, 'Tóm có nhưng không chờ chị xác nhận, không nâng cảm xúc, nhảy thẳng sang bán.']
        ] },
      { canh: 'Chị Vy: “Bên em có ai đi làm mà vẫn duy trì được không?”', hoi: 'Bạn trả lời thế nào?',
        lua: [
          ['Dạ có chị Ngân làm kế toán, đi làm lại lúc bé 6 tháng, vắt 3 cữ ở công ty, bé bú mẹ tới 14 tháng. Chị Ngân bảo cái giúp nhất là có lịch vắt cố định.', 1, 'Một bằng chứng thật, đúng hoàn cảnh, đúng điểm chị đang lo.'],
          ['Nhiều lắm chị, ai cũng được hết.', 0, 'Chung chung, không có bằng chứng.'],
          ['Betibuti có hàng nghìn khách, được báo chí đưa tin…', 0, 'Khoe thương hiệu, không nói tới nỗi lo của chị.']
        ] },
      { canh: 'Giải pháp mẫu: bộ trữ sữa có túi vạch đo, ghi ngày giờ, kèm lịch vắt theo giờ làm.', hoi: 'TFBR nào đúng?',
        lua: [
          ['Chị muốn đi làm mà không kiệt sức (T). Bộ này đi kèm lịch vắt xếp theo giờ làm của chị, túi có ô ghi ngày giờ (F), nên chị không phải nhớ cữ nào trước, cữ nào sau, bé luôn được bú sữa cũ trước (B). Chị thấy lịch này hợp giờ làm của chị chưa ạ? (R)', 1, 'Nối tính năng với đúng nhu cầu “không kiệt sức”, rồi hỏi cảm nhận.'],
          ['Túi này dày 2 lớp, khoá zip đôi, 250 ml, tiệt trùng, chịu nhiệt…', 0, 'Toàn tính năng, chưa có lợi ích cho chị Vy.'],
          ['Dùng bộ này là sữa không bao giờ tụt.', 0, 'Hứa điều không ai đảm bảo được.']
        ] },
      { canh: 'Báo giá xong, chị Vy: “Hơi nhiều tiền nhỉ, để chị tính đã.”', hoi: 'Bạn đáp thế nào?',
        lua: [
          ['Dạ chị tính kỹ là đúng. Mình bắt đầu với phần chị cần nhất cho tuần đầu đi làm thôi cũng được. Chị thấy phần nào cần trước ạ?', 1, 'Không ép, quay về nhu cầu, chia nhỏ để chị tự chọn.'],
          ['Tại sao chị thấy đắt ạ? Rẻ hơn bên khác mà.', 0, 'Hỏi “tại sao” và so bì làm chị phải bảo vệ ý mình.'],
          ['Chỉ còn 2 suất thôi chị, chị không lấy là hết.', 0, 'Khan hiếm giả là vi phạm Ý chí tự do của người mua.']
        ] },
      { canh: 'Chị Vy đi làm được 5 ngày.', hoi: 'Bạn làm gì?',
        lua: [
          ['Nhắn hỏi lịch vắt có hợp không, bé có chịu bú bình không, có chỗ nào cần chỉnh. Hẹn ngày 10 hỏi tiếp.', 1, 'Hỏi thăm thật lòng, đúng nhịp 5 – 10 – 15.'],
          ['Gửi luôn khuyến mãi mới cho chị.', 0, 'Bán tiếp khi chưa hỏi chị đang ra sao.'],
          ['Không nhắn, sợ làm phiền chị đi làm.', 0, 'Im lặng sau bán, chị không có ai đồng hành đúng lúc khó nhất.']
        ] },
      { canh: 'Bạn soát lại cuộc gọi với chị Vy.', hoi: 'Bạn ghi gì?',
        lua: [
          ['Phát huy: hỏi đúng từ khoá “căng thẳng”. Khắc phục: báo giá cả bộ, lần sau chia theo tuần. Tập lại câu chia nhỏ.', 1, 'Rõ ràng, có hành động cụ thể cho lần sau.'],
          ['Cuộc gọi ổn, không có gì.', 0, 'Không ghi thì giỏi lên chỉ nhờ may rủi.'],
          ['Chị Vy kỹ tính quá.', 0, 'Nhìn ra ngoài thay vì soi mình.']
        ] }
    ]
  },
  {
    id: 'ha', ten: 'Chị Hà', ic: '🌙', mau: '#ffe2a8',
    ve: 'Bé 7 tuần, đòi bú liên tục buổi tối. Chị nghĩ sữa mình loãng, định cho thêm sữa ngoài.',
    buoc: [
      { canh: 'Chị Hà hỏi trong nhóm mẹ bỉm: “Sữa loãng có nên cai không?”. Bạn xin nhắn riêng.', hoi: 'Mục tiêu?',
        lua: [
          ['Sau buổi chat, chị Hà đồng ý theo dõi tã ướt và cân bé trong 3 ngày trước khi quyết định cho thêm gì, và gửi em kết quả.', 1, 'Giúp chị có dữ liệu thật trước khi quyết, bước nhỏ, đo được.'],
          ['Thuyết phục chị Hà không bao giờ dùng sữa ngoài.', 0, 'Ép niềm tin của mình. Quyết định cuối là của mẹ, cùng bác sĩ.'],
          ['Giới thiệu sản phẩm lợi sữa.', 0, 'Chưa biết sữa có thật sự thiếu không đã muốn bán.']
        ] },
      { canh: 'Chị Hà nhắn: “Em là ai vậy?”', hoi: 'Bạn mở lời?',
        lua: [
          ['Em là Thu, mẹ hai bé. Bé đầu nhà em cũng có đợt tối nào cũng đòi bú liên tục, em cũng tưởng mình hết sữa. Bé nhà chị mấy tuần rồi chị?', 1, 'Điểm chung thật, đúng chuyện chị đang gặp, rồi hỏi về bé.'],
          ['Em tư vấn viên Betibuti, chị cần mua gì không ạ?', 0, 'Vào thẳng bán, mẹ sẽ khép lại.'],
          ['Chị ơi sữa loãng không phải sữa kém đâu, chị đọc kỹ chưa?', 0, 'Giảng và hơi phán xét khi chưa kết nối.']
        ] },
      { canh: 'Chị Hà: “Tối nào bé cũng bú LIÊN TỤC 3 tiếng, sữa chị nhìn TRONG veo à, chắc không đủ chất.”', hoi: 'Câu hỏi tiếp?',
        lua: [
          ['Chị nói bé bú “liên tục” buổi tối, lúc đó chị cảm thấy thế nào ạ?', 1, 'Bắt từ khoá và mời cảm xúc. Chị sẽ nói ra nỗi mệt, nỗi nghi ngờ bản thân.'],
          ['Sữa trong là sữa đầu cữ, sữa cuối cữ mới béo chị ạ.', 0, 'Kiến thức đúng, nhưng giảng trước khi chị cảm thấy được nghe.'],
          ['Chị ăn gì mà sữa loãng vậy?', 0, 'Câu hỏi đổ lỗi, làm mẹ thấy có lỗi.']
        ],
        biet: 'Sữa đầu cữ thường trong, nhiều nước; sữa cuối cữ béo hơn. Cho bé bú hết một bên rồi mới đổi bên. Bé hay đòi bú dồn buổi tối (cụm bú) thường gặp ở các đợt tăng trưởng. Theo dõi tã ướt và cân nặng, nếu lo thì hỏi bác sĩ.' },
      { canh: 'Chị Hà: “Chị MỆT, chị nghi mình không đủ sữa, mà chị vẫn muốn con bú mẹ.”', hoi: 'Nan 4?',
        lua: [
          ['“Em tóm lại: chị đang rất mệt, chị lo không đủ sữa, mà chị vẫn muốn con bú mẹ, đúng không chị?” (chờ) “Nếu cứ nghi ngờ vậy rồi cai sớm, sau này chị nghĩ lại thấy sao?” (im lặng) “Còn nếu biết chắc bé đủ sữa, tối nay chị thấy nhẹ đầu thế nào?”', 1, 'Đủ 4a, 4b, đúng thứ tự, im lặng chờ.'],
          ['“Chị không cần lo, chắc chắn chị đủ sữa.”', 0, 'Trấn an suông, chưa có dữ liệu, chưa thống nhất nhu cầu.'],
          ['“Nếu không cai thì chị kiệt sức mất, chị có sợ không?”', 0, 'Khoét vào nỗi sợ, đó là thao túng. Chạm, chứ không khoét.']
        ] },
      { canh: 'Chị Hà: “Em nói vậy chứ có ai giống chị chưa?”', hoi: 'Bạn đáp?',
        lua: [
          ['Dạ có chị Phương, bé 6 tuần cũng bú dồn buổi tối. Chị theo dõi tã 3 ngày thấy bé vẫn đủ 6 tã ướt mỗi ngày, cân lên đều, chị yên tâm hẳn.', 1, 'Bằng chứng thật, đúng tình huống, dựa trên dữ liệu chứ không phải lời khen chung chung.'],
          ['Chị cứ tin em, em làm nghề lâu rồi.', 0, 'Đòi khách tin mà không có bằng chứng.'],
          ['Betibuti là chuyên gia số 1 về sữa mẹ.', 0, 'Khẳng định không kiểm chứng.']
        ] },
      { canh: 'Giải pháp mẫu: phiếu theo dõi tã ướt và cân nặng 3 ngày, kèm buổi gọi video với chuyên viên sữa mẹ.', hoi: 'TFBR?',
        lua: [
          ['Chị muốn biết chắc bé đủ sữa (T). Phiếu này ghi tã ướt, cữ bú trong 3 ngày, cuối đợt có chuyên viên xem cùng chị qua video (F), nên chị quyết định dựa trên con số thật, không phải đoán qua màu sữa (B). Chị thấy cách này thế nào ạ? (R)', 1, 'Nối đúng nỗi lo “không đủ sữa” với một tính năng, nói lợi ích, hỏi cảm nhận.'],
          ['Chị uống thêm món lợi sữa này là sữa đặc lại liền.', 0, 'Hứa công dụng. Không ai được nói vậy.'],
          ['Phiếu có 3 trang, in màu, có hướng dẫn, có…', 0, 'Kể tính năng, không có lợi ích.']
        ] },
      { canh: 'Chị Hà: “Để chị xem đã, chị cũng muốn cho thêm sữa ngoài cho nhàn.”', hoi: 'Bạn đáp?',
        lua: [
          ['Dạ quyết định là của chị và bác sĩ của bé. Lúc nãy chị nói chị vẫn muốn con bú mẹ, chị muốn thử 3 ngày theo dõi trước rồi mình cùng xem không ạ?', 1, 'Tôn trọng quyền chọn, quay về nhu cầu chị đã xác nhận ở nan 4.'],
          ['Sữa ngoài độc lắm chị đừng dùng.', 0, 'Phán xét, gây sợ, sai sự thật và không phải vai của mình.'],
          ['Sao chị lại muốn cho sữa ngoài ạ?', 0, 'Hỏi “tại sao” làm mẹ phải bào chữa.']
        ] },
      { canh: 'Ngày thứ 5 sau khi chị Hà nhận phiếu.', hoi: 'Sau mua?',
        lua: [
          ['Hỏi chị số tã, cân bé, chị ngủ được chưa. Khen chị đã kiên trì ghi chép. Nếu bé ít tã hoặc không lên cân, khuyên chị đưa bé đi khám.', 1, 'Quan tâm thật, an toàn của bé đặt trước.'],
          ['Gửi tiếp món lợi sữa để bán thêm.', 0, 'Bán tiếp khi chưa hỏi chị ổn không.'],
          ['Đợi chị tự nhắn.', 0, 'Chị đang mệt, ít khi tự nhắn. Mình phải chủ động đồng hành.']
        ] },
      { canh: 'Bạn soát lại cuộc chat với chị Hà.', hoi: 'Review?',
        lua: [
          ['Phát huy: không giảng, để chị tự kể cảm xúc. Khắc phục: suýt nói “chắc chắn đủ sữa”. Tập lại câu trấn an dựa trên dữ liệu.', 1, 'Thấy rõ chỗ tốt, chỗ cần mài, có bài tập cụ thể.'],
          ['Chị Hà chưa mua, coi như thất bại, bỏ qua.', 0, 'Thương vụ chưa thành càng phải soát.'],
          ['Không cần, lần sau tự khắc giỏi.', 0, 'Bỏ nan 9 thì mười năm vẫn như năm đầu.']
        ] }
    ]
  },
  {
    id: 'ngoc', ten: 'Chị Ngọc', ic: '🤰', mau: '#d9c8f2',
    ve: 'Mẹ bầu 32 tuần, con đầu lòng. Muốn chuẩn bị nuôi con sữa mẹ mà không biết bắt đầu từ đâu.',
    buoc: [
      { canh: 'Chị Ngọc đăng ký buổi chia sẻ “Chuẩn bị sữa mẹ trước sinh”. Bạn gọi xác nhận.', hoi: 'Mục tiêu?',
        lua: [
          ['Sau cuộc gọi, chị Ngọc đồng ý cùng chồng dự buổi chia sẻ và ghi 3 câu hỏi chị muốn được giải đáp.', 1, 'Mời cả người cùng quyết định, có việc nhỏ cụ thể để chuẩn bị.'],
          ['Bán trước trọn bộ đồ sơ sinh.', 0, 'Mục tiêu của mình, chưa biết chị cần gì.'],
          ['Gọi cho đủ danh sách.', 0, 'Không có mục tiêu, cuộc gọi thành thủ tục.']
        ] },
      { canh: 'Chị Ngọc: “Chị lần đầu nên cái gì cũng mù mờ em ạ.”', hoi: 'Mở lời?',
        lua: [
          ['Dạ em hiểu lắm, bé đầu nhà em cũng vậy, em mua cả đống đồ rồi bỏ xó. Chị đang thấy mù mờ nhất ở chuyện gì ạ?', 1, 'Chuyện thật của mình, điểm chung “lần đầu”, rồi mời chị kể.'],
          ['Không sao đâu chị, bên em có combo đầy đủ cho mẹ lần đầu.', 0, 'Biến nỗi bối rối của mẹ thành cơ hội bán ngay.'],
          ['Chị đọc sách chưa chị? Phải đọc trước chứ.', 0, 'Phán xét, mẹ sẽ khép lòng.']
        ] },
      { canh: 'Chị Ngọc: “Chị SỢ sinh xong không có sữa. Mẹ chị ngày xưa cũng ÍT sữa.”', hoi: 'Hỏi tiếp?',
        lua: [
          ['Chị nói “sợ”, chị sợ nhất điều gì khi nghĩ tới lúc đó ạ?', 1, 'Bắt đúng từ khoá cảm xúc, chưa vội giảng.'],
          ['Ít sữa không di truyền đâu chị.', 0, 'Giảng ngay, lại khẳng định chắc chắn điều mình không biết hết.'],
          ['Chị dự sinh ở bệnh viện nào ạ?', 0, 'Bỏ qua cả hai từ khoá “sợ” và “mẹ chị ít sữa”.']
        ],
        biet: 'Lượng sữa phụ thuộc nhiều vào việc cho bé bú sớm và thường xuyên. Da kề da và cho bú trong giờ đầu sau sinh là khuyến nghị của WHO và UNICEF. Mẹ có bệnh lý cần trao đổi với bác sĩ sản khoa.' },
      { canh: 'Chị Ngọc: “Chị muốn con bú mẹ ngay từ đầu, và chồng chị cũng hiểu để đỡ chị.”', hoi: 'Nan 4?',
        lua: [
          ['“Em tóm lại: chị muốn con bú mẹ ngay từ đầu, và muốn anh nhà hiểu để đỡ chị, đúng không chị?” (chờ) “Nếu sinh xong mà cả nhà chưa chuẩn bị gì, chị nghĩ tuần đầu sẽ ra sao?” (im lặng) “Còn nếu anh nhà biết cách đỡ chị từng cữ bú, chị hình dung thế nào?”', 1, 'Đủ 4a, 4b, đúng thứ tự, im lặng chờ.'],
          ['“Vậy chị mua sẵn máy hút sữa cho chắc nha.”', 0, 'Nhảy qua nan 4 sang sản phẩm.'],
          ['“Không chuẩn bị là mất sữa đó chị.”', 0, 'Doạ, khoét nỗi sợ của mẹ bầu.']
        ] },
      { canh: 'Chị Ngọc: “Buổi chia sẻ của bên em có gì khác?”', hoi: 'Thương hiệu?',
        lua: [
          ['Betibuti chỉ chuyên về nuôi con sữa mẹ. Buổi trước có anh chị Tâm cùng dự, sinh xong anh Tâm là người giúp chị đỡ bé đúng khớp ngậm, chị Tâm kể đỡ hẳn.', 1, 'Ngắn, bằng chứng thật, đúng nhu cầu “chồng cùng hiểu”.'],
          ['Bên em có diễn giả nổi tiếng, học vị cao, từng lên tivi…', 0, 'Nói về mình, không nói về nhu cầu của chị.'],
          ['Ai dự cũng có sữa hết chị.', 0, 'Hứa hẹn không có thật.']
        ] },
      { canh: 'Giải pháp mẫu: buổi chia sẻ 90 phút cho cả bố và mẹ, có phần tập bế bé và khớp ngậm bằng búp bê.', hoi: 'TFBR?',
        lua: [
          ['Chị muốn anh nhà hiểu để đỡ chị (T). Buổi này có phần bố tự tay tập bế và đỡ khớp ngậm bằng búp bê (F), nên sinh xong anh biết việc cụ thể để đỡ chị từng cữ (B). Chị nghĩ anh nhà sẽ thích phần nào ạ? (R)', 1, 'Nối đúng nhu cầu, một tính năng, lợi ích rõ, hỏi cảm nhận.'],
          ['Buổi có 6 phần, 90 phút, tài liệu, quà, giấy chứng nhận…', 0, 'Danh sách, không lợi ích.'],
          ['Dự buổi này là chắc chắn thành công.', 0, 'Hứa kết quả.']
        ] },
      { canh: 'Chị Ngọc: “Để chị hỏi anh nhà có rảnh không đã.”', hoi: 'Bạn đáp?',
        lua: [
          ['Dạ chị hỏi anh là đúng ạ, buổi này cần cả hai mà. Em gửi chị lịch 2 buổi gần nhất để anh chị chọn nha, chị còn băn khoăn gì nữa không ạ?', 1, 'Thuận theo, cho lựa chọn, mở cửa nghe băn khoăn.'],
          ['Anh nhà bận thì chị đi một mình cũng được mà.', 0, 'Gạt đi nhu cầu “chồng cùng hiểu” chị vừa xác nhận.'],
          ['Hôm nay chốt thì mới có chỗ chị ơi.', 0, 'Cấp bách giả.']
        ] },
      { canh: 'Năm ngày sau buổi chia sẻ.', hoi: 'Sau mua?',
        lua: [
          ['Nhắn hỏi anh chị thấy phần nào hữu ích nhất, còn câu hỏi nào chưa rõ. Hẹn gọi lại khi chị sinh để hỏi thăm.', 1, 'Đồng hành thật, đúng nhịp, không kèm chào hàng.'],
          ['Gửi danh sách đồ cần mua trước sinh kèm giá.', 0, 'Chăm sau mua bằng một lời chào hàng khác.'],
          ['Xong buổi là xong việc.', 0, 'Bỏ khách giữa chừng hành trình.']
        ] },
      { canh: 'Bạn soát lại.', hoi: 'Review?',
        lua: [
          ['Phát huy: mời được cả chồng. Khắc phục: suýt nói “ít sữa không di truyền” quá chắc chắn. Tập câu hỏi lại thay cho câu khẳng định.', 1, 'Trung thực, có bài tập cho lần sau.'],
          ['Mọi thứ hoàn hảo.', 0, 'Không thấy chỗ mài thì không lớn lên.'],
          ['Không có thời gian review.', 0, 'Năm phút soát lại tiết kiệm năm tháng loay hoay.']
        ] }
    ]
  }
];

// Gỡ ngộ nhận: [câu, đúng?, giải thích]
var NGO_NHAN = [
  ['Sữa non ít quá, phải cho bé uống thêm sữa ngoài mới đủ.', 0, 'Dạ dày bé ngày đầu chỉ khoảng 5–7 ml. Sữa non ít nhưng đậm đặc. Bú sớm, bú thường xuyên giúp sữa về. Bé ít tã ướt, sụt cân nhiều thì hỏi bác sĩ.'],
  ['Sữa trong, loãng là sữa không đủ chất.', 0, 'Sữa đầu cữ trong, nhiều nước; sữa cuối cữ béo hơn. Cho bé bú hết một bên rồi mới đổi bên.'],
  ['Ngực nhỏ thì ít sữa.', 0, 'Lượng sữa phụ thuộc vào việc bé bú và được kích thích đều, không phụ thuộc kích cỡ ngực.'],
  ['Bé bú càng thường xuyên, sữa càng về nhiều.', 1, 'Đúng. Sữa mẹ theo nguyên tắc cung – cầu: bú nhiều, cơ thể tạo nhiều.'],
  ['Trong 6 tháng đầu, bé bú mẹ hoàn toàn không cần uống thêm nước.', 1, 'Đúng. WHO khuyến nghị bú mẹ hoàn toàn 6 tháng đầu, sữa mẹ đã đủ nước cho bé.'],
  ['Mẹ bị cảm cúm thì phải ngưng cho con bú.', 0, 'Phần lớn trường hợp mẹ vẫn cho bú được, sữa còn mang kháng thể cho bé. Hỏi bác sĩ khi cần dùng thuốc.'],
  ['Bị tắc tia sữa thì phải ngưng cho bé bú bên đó.', 0, 'Thường nên tiếp tục cho bú hoặc vắt để sữa thông. Nếu sốt, đau nhiều, sưng đỏ, mẹ cần đi khám.'],
  ['Sữa mẹ vắt ra để ngăn mát tủ lạnh dùng được khoảng 4 ngày.', 1, 'Đúng theo hướng dẫn của CDC Hoa Kỳ. Ở nhiệt độ phòng khoảng 4 giờ, ngăn đá dùng tốt nhất trong khoảng 6 tháng.'],
  ['Đi làm lại là phải cai sữa cho bé.', 0, 'Mẹ có thể vắt trữ khi đi làm và cho bé bú trực tiếp khi ở nhà.'],
  ['Mẹ phải kiêng thật nhiều món mới có sữa tốt.', 0, 'Mẹ nên ăn đa dạng, đủ chất. Tránh rượu bia; món nào bé có phản ứng rõ thì hỏi bác sĩ.'],
  ['Bé đòi bú liên tục nghĩa là mẹ thiếu sữa.', 0, 'Không hẳn. Bé hay bú dồn vào buổi tối hoặc các đợt tăng trưởng. Xem tã ướt và cân nặng mới biết.'],
  ['WHO khuyến nghị tiếp tục cho bú mẹ tới 2 tuổi hoặc lâu hơn, kèm ăn dặm từ 6 tháng.', 1, 'Đúng. Đây là khuyến nghị của WHO và UNICEF.'],
  ['Cho con bú góp phần giảm nguy cơ ung thư vú ở mẹ.', 1, 'Đúng. Nhiều nghiên cứu cho thấy cho con bú góp phần giảm nguy cơ ung thư vú và buồng trứng ở mẹ.']
];
