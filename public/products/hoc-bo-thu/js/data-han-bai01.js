/* Chữ Hán — BÀI 1 (raw anh Duy gửi 29/11/2026, Claude bổ sung)
 * Shape: xem đầu file data-han-mau.js (đã dời vào _to_delete/) hoặc HANDOFF §12.
 */
window.HAN_CHARS = window.HAN_CHARS || [];
window.HAN_WORDS = window.HAN_WORDS || [];

window.HAN_CHARS.push(

{
  k: "先", hv: "TIÊN", bai: 1, s: 6, lv: "N5",
  vi: "trước, phía trước, đoán trước",
  on: "セン", kun: "さき",
  cauTao: [
    { k: "⺧", ten: "Chân", vai: "phần trên — biến thể của 止 (bàn chân), bước chân đi trước" },
    { k: "儿", ten: "Nhân", vai: "bộ chính — đôi chân người" }
  ],
  cachNho: "Bàn chân ⺧ đặt trên đôi chân người 儿 — người bước lên trước tiên, đi trước mọi người.",
  yNghia: "Đi trước, ở phía trước về không gian lẫn thời gian: trước đây, sắp tới, người đi trước (thầy, đàn anh), và cả 'thấy trước' điều chưa tới.",
  viDu: [
    { w: "先生", hv: "TIÊN SINH", yomi: "せんせい", vi: "thầy cô, bác sĩ",
      ham: "先 (trước) + 生 (sinh ra) — người sinh ra trước, đi trước mình nên dạy được mình. Tiếng Việt cổ cũng gọi 'tiên sinh'." },
    { w: "先週", hv: "TIÊN CHU", yomi: "せんしゅう", vi: "tuần trước",
      ham: "先 (trước) + 週 (tuần) — tuần đã đi qua ngay trước tuần này." },
    { w: "先月", hv: "TIÊN NGUYỆT", yomi: "せんげつ", vi: "tháng trước",
      ham: "先 (trước) + 月 (tháng) — cùng cách ghép với 先週." },
    { w: "先日", hv: "TIÊN NHẬT", yomi: "せんじつ", vi: "hôm trước, mấy hôm trước",
      ham: "先 (trước) + 日 (ngày) — một ngày nào đó gần đây đã qua. Hay dùng mở đầu thư: 先日はありがとうございました." },
    { w: "先輩", hv: "TIÊN BỐI", yomi: "せんぱい", vi: "đàn anh, đàn chị (khoá trên)",
      ham: "先 (trước) + 輩 (lớp người cùng lứa) — lứa vào trước mình ở trường, công ty." },
    { w: "優先", hv: "ƯU TIÊN", yomi: "ゆうせん", vi: "ưu tiên",
      ham: "優 (hơn, ưu việt) + 先 (trước) — được xếp lên trước vì quan trọng hơn. 優先席 = ghế ưu tiên trên tàu." },
    { w: "祖先", hv: "TỔ TIÊN", yomi: "そせん", vi: "tổ tiên",
      ham: "祖 (ông tổ) + 先 (người đi trước) — những thế hệ đã sống trước mình." },
    { w: "先見", hv: "TIÊN KIẾN", yomi: "せんけん", vi: "sự nhìn xa, biết trước",
      ham: "先 (trước) + 見 (thấy) — thấy được điều chưa xảy ra: nghĩa 'đoán trước' của chữ 先. 先見の明 = tầm nhìn xa trông rộng." }
  ]
},

{
  k: "生", hv: "SINH", bai: 1, s: 5, lv: "N5",
  vi: "sinh ra, sống, sự sống; còn sống, còn tươi",
  on: "セイ / ショウ", kun: "い-きる / う-まれる / は-える / なま",
  cauTao: [
    { k: "生", ten: "Sinh", vai: "tự thân là bộ thủ — hình mầm cây nhú lên khỏi mặt đất" }
  ],
  cachNho: "Nét dưới cùng là mặt đất, phía trên là cái mầm vươn lên có lá — sự sống mọc ra từ đất.",
  yNghia: "Sinh ra, mọc lên, sống; từ đó thành 'đang sống, còn tươi, còn sống' (生 = なま: đồ sống, chưa nấu) và 'người đang học' (学生, 生徒).",
  viDu: [
    { w: "学生", hv: "HỌC SINH", yomi: "がくせい", vi: "sinh viên, học sinh",
      ham: "学 (học) + 生 (người) — người đang sống quãng đời đi học. Ở Nhật thường chỉ sinh viên đại học." },
    { w: "先生", hv: "TIÊN SINH", yomi: "せんせい", vi: "thầy cô",
      ham: "先 (trước) + 生 (sinh) — người sinh ra, hiểu đời trước mình." },
    { w: "生徒", hv: "SINH ĐỒ", yomi: "せいと", vi: "học sinh (cấp 2, cấp 3)",
      ham: "生 (người học) + 徒 (người theo học) — trò nhỏ theo thầy. Khác 学生 là sinh viên." },
    { w: "生活", hv: "SINH HOẠT", yomi: "せいかつ", vi: "cuộc sống, sinh hoạt",
      ham: "生 (sống) + 活 (hoạt động) — chuyện ăn ở, làm lụng hằng ngày để sống." },
    { w: "人生", hv: "NHÂN SINH", yomi: "じんせい", vi: "cuộc đời con người",
      ham: "人 (người) + 生 (sống) — quãng sống của một con người." },
    { w: "一生", hv: "NHẤT SINH", yomi: "いっしょう", vi: "cả đời, suốt đời",
      ham: "一 (một) + 生 (đời) — trọn một đời người. Chú ý 生 đọc ショウ ở đây." },
    { w: "誕生日", hv: "ĐẢN SINH NHẬT", yomi: "たんじょうび", vi: "sinh nhật",
      ham: "誕生 (ra đời) + 日 (ngày) — ngày mình được sinh ra." },
    { w: "生物", hv: "SINH VẬT", yomi: "せいぶつ", vi: "sinh vật",
      ham: "生 (sống) + 物 (vật) — vật có sự sống." }
  ]
},

{
  k: "学", hv: "HỌC", bai: 1, s: 8, lv: "N5",
  vi: "học, học tập; môn học, ngành học",
  on: "ガク", kun: "まな-ぶ",
  cauTao: [
    { k: "⺍", ten: "Mái nhọn", vai: "phần trên — gọn lại từ hai bàn tay nâng đỡ của chữ cũ 學" },
    { k: "冖", ten: "Mịch", vai: "mái che — ngôi nhà, trường học" },
    { k: "子", ten: "Tử", vai: "bộ chính — đứa trẻ" }
  ],
  cachNho: "Đứa trẻ 子 ngồi dưới mái nhà 冖, phía trên có bàn tay người lớn ⺍ dìu dắt — đó là cảnh đi học.",
  yNghia: "Học, tiếp nhận kiến thức; sau đó thành 'môn học, ngành học' (数学, 医学) và 'nơi học' (学校, 大学).",
  viDu: [
    { w: "学生", hv: "HỌC SINH", yomi: "がくせい", vi: "sinh viên",
      ham: "学 (học) + 生 (người) — người đang đi học." },
    { w: "大学", hv: "ĐẠI HỌC", yomi: "だいがく", vi: "trường đại học",
      ham: "大 (lớn) + 学 (học) — bậc học lớn nhất." },
    { w: "学校", hv: "HỌC HIỆU", yomi: "がっこう", vi: "trường học",
      ham: "学 (học) + 校 (trường) — nơi để học. 学 đọc がっ vì âm sau là こ." },
    { w: "留学", hv: "LƯU HỌC", yomi: "りゅうがく", vi: "du học",
      ham: "留 (lưu lại) + 学 (học) — ở lại nước ngoài để học. 留学生 = du học sinh." },
    { w: "科学", hv: "KHOA HỌC", yomi: "かがく", vi: "khoa học",
      ham: "科 (phân loại, khoa) + 学 (môn học) — chia kiến thức thành từng khoa để học." },
    { w: "数学", hv: "SỐ HỌC", yomi: "すうがく", vi: "môn toán",
      ham: "数 (con số) + 学 (môn học) — môn học về con số. Tiếng Việt gọi 'toán', tiếng Nhật giữ chữ 'số học'." },
    { w: "医学", hv: "Y HỌC", yomi: "いがく", vi: "y học",
      ham: "医 (chữa bệnh) + 学 (ngành học) — ngành học về chữa bệnh." },
    { w: "学者", hv: "HỌC GIẢ", yomi: "がくしゃ", vi: "học giả, nhà nghiên cứu",
      ham: "学 (học vấn) + 者 (người) — người có học vấn sâu." }
  ]
},

{
  k: "徒", hv: "ĐỒ", bai: 1, s: 10, lv: "N3",
  vi: "đi bộ; người theo học, tín đồ, bè đảng; uổng công",
  on: "ト", kun: "— (không có âm kun thông dụng)",
  cauTao: [
    { k: "彳", ten: "Xích", vai: "bộ chính — bước chân đi trên đường" },
    { k: "走", ten: "Tẩu", vai: "chạy, đi (phần 土 + 龰 bên phải)" }
  ],
  cachNho: "彳 (bước đi) + 走 (đi) — chỉ có đi và đi, không xe không ngựa: đi bộ. Người đi bộ theo sau thầy là học trò.",
  yNghia: "Nghĩa gốc là đi bộ (không có xe). Từ đó: người đi theo sau — học trò, tín đồ, bè phái; và 'tay không, uổng công' (徒労).",
  viDu: [
    { w: "生徒", hv: "SINH ĐỒ", yomi: "せいと", vi: "học sinh (cấp 2, cấp 3)",
      ham: "生 (người học) + 徒 (người theo học) — trò nhỏ đi theo thầy." },
    { w: "徒歩", hv: "ĐỒ BỘ", yomi: "とほ", vi: "đi bộ",
      ham: "徒 (đi bằng chân) + 歩 (bước) — đi bộ. Hay gặp trên quảng cáo nhà: 駅から徒歩5分 (đi bộ 5 phút từ ga)." },
    { w: "信徒", hv: "TÍN ĐỒ", yomi: "しんと", vi: "tín đồ",
      ham: "信 (tin) + 徒 (người theo) — người đi theo một niềm tin, một tôn giáo." },
    { w: "教徒", hv: "GIÁO ĐỒ", yomi: "きょうと", vi: "người theo đạo",
      ham: "教 (giáo, tôn giáo) + 徒 (người theo) — như 仏教徒 (Phật tử)." },
    { w: "学徒", hv: "HỌC ĐỒ", yomi: "がくと", vi: "người học, học trò",
      ham: "学 (học) + 徒 (người theo học) — người theo con đường học vấn." },
    { w: "徒労", hv: "ĐỒ LAO", yomi: "とろう", vi: "công cốc, uổng công",
      ham: "徒 (tay không, vô ích) + 労 (công sức) — bỏ công sức mà chẳng được gì." }
  ]
},

{
  k: "員", hv: "VIÊN", bai: 1, s: 10, lv: "N4",
  vi: "người thuộc một nhóm, thành viên",
  on: "イン", kun: "—",
  cauTao: [
    { k: "口", ten: "Khẩu", vai: "bộ chính — cái miệng, cũng dùng để đếm người (人口)" },
    { k: "貝", ten: "Bối", vai: "vỏ sò — tiền thời xưa" }
  ],
  cachNho: "Mỗi cái miệng 口 được trả một đồng tiền 貝 — người được tính vào danh sách nhận lương của nhóm: thành viên, nhân viên.",
  yNghia: "Một người được đếm trong một tổ chức, một tập thể. Thường đứng cuối từ để chỉ người làm vai trò gì đó: 会社員, 店員, 会員.",
  viDu: [
    { w: "会社員", hv: "HỘI XÃ VIÊN", yomi: "かいしゃいん", vi: "nhân viên công ty",
      ham: "会社 (công ty) + 員 (người thuộc về) — người làm cho công ty." },
    { w: "社員", hv: "XÃ VIÊN", yomi: "しゃいん", vi: "nhân viên (của công ty)",
      ham: "社 (công ty) + 員 — cách nói gọn của 会社員, hay dùng khi nói về công ty cụ thể." },
    { w: "店員", hv: "ĐIẾM VIÊN", yomi: "てんいん", vi: "nhân viên cửa hàng",
      ham: "店 (cửa hàng) + 員 — người làm trong tiệm." },
    { w: "銀行員", hv: "NGÂN HÀNG VIÊN", yomi: "ぎんこういん", vi: "nhân viên ngân hàng",
      ham: "銀行 (ngân hàng) + 員 — người làm ở ngân hàng." },
    { w: "会員", hv: "HỘI VIÊN", yomi: "かいいん", vi: "hội viên, thành viên",
      ham: "会 (hội) + 員 — người có tên trong hội. 会員カード = thẻ thành viên." },
    { w: "全員", hv: "TOÀN VIÊN", yomi: "ぜんいん", vi: "tất cả mọi người",
      ham: "全 (toàn bộ) + 員 (người trong nhóm) — mọi thành viên, không sót ai." },
    { w: "委員", hv: "ỦY VIÊN", yomi: "いいん", vi: "ủy viên, thành viên ban",
      ham: "委 (giao phó) + 員 — người được giao nhiệm vụ trong một ban, một hội đồng." },
    { w: "定員", hv: "ĐỊNH VIÊN", yomi: "ていいん", vi: "số người tối đa, sức chứa",
      ham: "定 (quy định) + 員 (số người) — số người đã định sẵn. Thang máy hay ghi 定員10名." }
  ]
},

{
  k: "銀", hv: "NGÂN", bai: 1, s: 14, lv: "N4",
  vi: "bạc (kim loại), màu bạc",
  on: "ギン", kun: "—",
  cauTao: [
    { k: "金", ten: "Kim", vai: "bộ chính — kim loại" },
    { k: "艮", ten: "Cấn", vai: "phần gợi âm (ギン ← コン)" }
  ],
  cachNho: "Kim loại 金 đứng thứ hai, chỉ sau vàng — đó là bạc. 艮 bên phải chỉ để gợi âm.",
  yNghia: "Bạc, kim loại quý sáng trắng; màu bạc. Vì bạc từng là tiền nên 銀 còn gắn với tiền bạc: 銀行 (ngân hàng).",
  viDu: [
    { w: "銀行", hv: "NGÂN HÀNG", yomi: "ぎんこう", vi: "ngân hàng",
      ham: "銀 (bạc, tiền) + 行 (cửa hàng, hiệu buôn) — hiệu buôn tiền. 行 ở đây đọc 'hàng' như 'hàng quán'." },
    { w: "銀色", hv: "NGÂN SẮC", yomi: "ぎんいろ", vi: "màu bạc",
      ham: "銀 (bạc) + 色 (màu) — màu ánh bạc." },
    { w: "水銀", hv: "THỦY NGÂN", yomi: "すいぎん", vi: "thủy ngân",
      ham: "水 (nước) + 銀 (bạc) — kim loại sáng như bạc nhưng chảy như nước." },
    { w: "銀河", hv: "NGÂN HÀ", yomi: "ぎんが", vi: "dải Ngân Hà",
      ham: "銀 (bạc) + 河 (sông) — dòng sông bạc trên trời." },
    { w: "金銀", hv: "KIM NGÂN", yomi: "きんぎん", vi: "vàng bạc",
      ham: "金 (vàng) + 銀 (bạc) — hai kim loại quý nhất." },
    { w: "銀座", hv: "NGÂN TỌA", yomi: "ぎんざ", vi: "Ginza (khu phố ở Tokyo)",
      ham: "銀 (bạc) + 座 (nơi tụ họp, xưởng) — thời Edo đây là xưởng đúc tiền bạc, nay là khu mua sắm sang nhất Tokyo." }
  ]
},

{
  k: "行", hv: "HÀNH", alt: ["HÀNG"], bai: 1, s: 6, lv: "N5",
  vi: "đi; làm, thực hiện; hàng, dãy; cửa hàng, hiệu buôn",
  on: "コウ / ギョウ / アン", kun: "い-く / ゆ-く / おこな-う",
  cauTao: [
    { k: "行", ten: "Hành", vai: "tự thân là bộ thủ — hình ngã tư đường" }
  ],
  cachNho: "Nhìn từ trên xuống thấy ngã tư: 彳 là nửa trái, 亍 là nửa phải của con đường — có đường thì đi.",
  yNghia: "Gốc là con đường → đi (行く) → làm, tiến hành (行う). Đọc 'hàng' khi là dãy, hàng lối (行列) hoặc hiệu buôn (銀行).",
  viDu: [
    { w: "銀行", hv: "NGÂN HÀNG", yomi: "ぎんこう", vi: "ngân hàng",
      ham: "銀 (tiền bạc) + 行 (hiệu buôn) — đọc 'hàng', không phải 'hành'." },
    { w: "旅行", hv: "LỮ HÀNH", yomi: "りょこう", vi: "du lịch",
      ham: "旅 (chuyến đi xa) + 行 (đi) — đi xa để chơi, ngắm cảnh." },
    { w: "行動", hv: "HÀNH ĐỘNG", yomi: "こうどう", vi: "hành động",
      ham: "行 (làm) + 動 (động, chuyển động) — việc mình bắt tay làm." },
    { w: "実行", hv: "THỰC HÀNH", yomi: "じっこう", vi: "thực hiện, tiến hành",
      ham: "実 (thật) + 行 (làm) — làm thật, không chỉ nói." },
    { w: "飛行機", hv: "PHI HÀNH CƠ", yomi: "ひこうき", vi: "máy bay",
      ham: "飛 (bay) + 行 (đi) + 機 (máy) — cái máy đi bằng cách bay." },
    { w: "急行", hv: "CẤP HÀNH", yomi: "きゅうこう", vi: "tàu nhanh",
      ham: "急 (gấp) + 行 (đi) — tàu đi gấp, bỏ qua nhiều ga nhỏ." },
    { w: "行事", hv: "HÀNH SỰ", yomi: "ぎょうじ", vi: "sự kiện, lễ hội định kỳ",
      ham: "行 (tiến hành) + 事 (việc) — việc được tổ chức theo lệ. 行 đọc ギョウ." },
    { w: "行列", hv: "HÀNG LIỆT", yomi: "ぎょうれつ", vi: "hàng người xếp hàng",
      ham: "行 (hàng) + 列 (dãy) — người đứng nối thành hàng, thành dãy." }
  ]
},

{
  k: "者", hv: "GIẢ", bai: 1, s: 8, lv: "N4",
  vi: "người (làm việc gì đó), kẻ",
  on: "シャ", kun: "もの",
  cauTao: [
    { k: "耂", ten: "Lão", vai: "bộ chính — dạng gọn của 老 (người già)" },
    { k: "日", ten: "Nhật", vai: "phần dưới (trong chữ cổ là cái lò, nồi)" }
  ],
  cachNho: "Ông già 耂 ngồi phơi nắng 日, ai đi qua ông cũng gọi 'kẻ kia, người kia' — 者 là 'người'.",
  yNghia: "Người, kẻ — gần như luôn đứng sau một chữ khác để chỉ người làm việc đó: 学者 (người học), 医者 (người chữa bệnh), 記者 (người ghi chép).",
  viDu: [
    { w: "医者", hv: "Y GIẢ", yomi: "いしゃ", vi: "bác sĩ",
      ham: "医 (chữa bệnh) + 者 (người) — người chữa bệnh." },
    { w: "学者", hv: "HỌC GIẢ", yomi: "がくしゃ", vi: "học giả",
      ham: "学 (học vấn) + 者 (người) — người làm học thuật." },
    { w: "研究者", hv: "NGHIÊN CỨU GIẢ", yomi: "けんきゅうしゃ", vi: "nhà nghiên cứu",
      ham: "研究 (nghiên cứu) + 者 (người) — người làm nghiên cứu." },
    { w: "記者", hv: "KÝ GIẢ", yomi: "きしゃ", vi: "nhà báo, phóng viên",
      ham: "記 (ghi chép) + 者 — người ghi lại tin tức." },
    { w: "作者", hv: "TÁC GIẢ", yomi: "さくしゃ", vi: "tác giả",
      ham: "作 (làm ra) + 者 — người viết ra tác phẩm." },
    { w: "読者", hv: "ĐỘC GIẢ", yomi: "どくしゃ", vi: "độc giả, người đọc",
      ham: "読 (đọc) + 者 — người đọc." },
    { w: "患者", hv: "HOẠN GIẢ", yomi: "かんじゃ", vi: "bệnh nhân",
      ham: "患 (mắc bệnh, lo âu) + 者 — người đang mắc bệnh. 者 đọc じゃ." },
    { w: "若者", hv: "NHƯỢC GIẢ", yomi: "わかもの", vi: "người trẻ, giới trẻ",
      ham: "若 (trẻ) + 者 (người) — đọc kiểu kun もの." }
  ]
},

{
  k: "医", hv: "Y", bai: 1, s: 7, lv: "N4",
  vi: "chữa bệnh, y học, thầy thuốc",
  on: "イ", kun: "—",
  cauTao: [
    { k: "匚", ten: "Phương", vai: "bộ chính — cái hộp, cái tủ đựng" },
    { k: "矢", ten: "Thỉ", vai: "mũi tên" }
  ],
  cachNho: "Mũi tên 矢 được rút ra cất vào hộp 匚 — người rút tên ra khỏi vết thương chính là thầy thuốc.",
  yNghia: "Chữa bệnh, y khoa. Chữ Nhật 医 là dạng gọn của 醫 (thêm 殳 và 酉 = rượu thuốc).",
  viDu: [
    { w: "医者", hv: "Y GIẢ", yomi: "いしゃ", vi: "bác sĩ",
      ham: "医 (chữa bệnh) + 者 (người) — người chữa bệnh, cách gọi thường ngày." },
    { w: "医師", hv: "Y SƯ", yomi: "いし", vi: "bác sĩ (trang trọng)",
      ham: "医 (y) + 師 (thầy) — thầy thuốc, dùng trong giấy tờ, chức danh." },
    { w: "医学", hv: "Y HỌC", yomi: "いがく", vi: "y học",
      ham: "医 + 学 (ngành học) — ngành học về chữa bệnh." },
    { w: "医院", hv: "Y VIỆN", yomi: "いいん", vi: "phòng khám tư",
      ham: "医 + 院 (cơ sở) — nơi khám bệnh nhỏ, nhỏ hơn 病院." },
    { w: "歯医者", hv: "XỈ Y GIẢ", yomi: "はいしゃ", vi: "nha sĩ",
      ham: "歯 (răng) + 医者 (bác sĩ) — bác sĩ chữa răng. 歯 đọc kun は." },
    { w: "医療", hv: "Y LIỆU", yomi: "いりょう", vi: "y tế, chăm sóc y tế",
      ham: "医 (chữa) + 療 (điều trị) — mọi việc chữa trị. 医療保険 = bảo hiểm y tế." },
    { w: "名医", hv: "DANH Y", yomi: "めいい", vi: "danh y, bác sĩ giỏi",
      ham: "名 (nổi tiếng) + 医 — thầy thuốc có tiếng." }
  ]
},

{
  k: "研", hv: "NGHIÊN", bai: 1, s: 9, lv: "N4",
  vi: "mài, trau dồi, nghiên cứu",
  on: "ケン", kun: "と-ぐ",
  cauTao: [
    { k: "石", ten: "Thạch", vai: "bộ chính — hòn đá" },
    { k: "开", ten: "Khai", vai: "phần gợi âm, hình hai thứ được mài cho phẳng đều" }
  ],
  cachNho: "Lấy đá 石 mài đi mài lại cho phẳng — mài dao cũng như mài kiến thức: trau dồi, nghiên cứu.",
  yNghia: "Nghĩa gốc là mài (研ぐ: mài dao, vo gạo). Mài giũa mãi thì tinh thông → trau dồi, nghiên cứu.",
  viDu: [
    { w: "研究", hv: "NGHIÊN CỨU", yomi: "けんきゅう", vi: "nghiên cứu",
      ham: "研 (mài giũa) + 究 (đi đến tận cùng) — mài một vấn đề cho tới tận đáy." },
    { w: "研修", hv: "NGHIÊN TU", yomi: "けんしゅう", vi: "tập huấn, đào tạo",
      ham: "研 (trau dồi) + 修 (sửa, rèn) — rèn tay nghề, thường là đào tạo khi mới vào công ty." },
    { w: "研修生", hv: "NGHIÊN TU SINH", yomi: "けんしゅうせい", vi: "thực tập sinh",
      ham: "研修 (tập huấn) + 生 (người học) — người sang để học nghề. Từ quen với người Việt ở Nhật." },
    { w: "研究所", hv: "NGHIÊN CỨU SỞ", yomi: "けんきゅうじょ", vi: "viện nghiên cứu",
      ham: "研究 + 所 (nơi) — nơi làm nghiên cứu." },
    { w: "研究室", hv: "NGHIÊN CỨU THẤT", yomi: "けんきゅうしつ", vi: "phòng nghiên cứu, phòng lab",
      ham: "研究 + 室 (phòng) — phòng của nhóm nghiên cứu ở đại học (ゼミ)." },
    { w: "研磨", hv: "NGHIÊN MA", yomi: "けんま", vi: "mài, đánh bóng",
      ham: "研 (mài) + 磨 (mài) — giữ đúng nghĩa gốc của 研: mài cho bóng." }
  ]
},

{
  k: "究", hv: "CỨU", bai: 1, s: 7, lv: "N4",
  vi: "đi đến tận cùng, tra xét kỹ",
  on: "キュウ", kun: "きわ-める",
  cauTao: [
    { k: "穴", ten: "Huyệt", vai: "bộ chính — cái hang, cái lỗ" },
    { k: "九", ten: "Cửu", vai: "số chín — con số lớn nhất, tận cùng; cũng gợi âm キュウ" }
  ],
  cachNho: "Chui vào hang 穴 đi tới tận cùng — cửu 九 là số cuối cùng. Truy tới đáy mới thôi.",
  yNghia: "Đi đến tận cùng, tra xét cho thấu (究める). Đừng nhầm với 救 (cứu giúp) cùng âm CỨU.",
  viDu: [
    { w: "研究", hv: "NGHIÊN CỨU", yomi: "けんきゅう", vi: "nghiên cứu",
      ham: "研 (mài giũa) + 究 (tận cùng) — nghiên cứu đến nơi đến chốn." },
    { w: "研究者", hv: "NGHIÊN CỨU GIẢ", yomi: "けんきゅうしゃ", vi: "nhà nghiên cứu",
      ham: "研究 + 者 (người) — người làm nghiên cứu." },
    { w: "究極", hv: "CỨU CỰC", yomi: "きゅうきょく", vi: "tối thượng, rốt cuộc",
      ham: "究 (tận cùng) + 極 (cực điểm) — điểm cuối cùng, không thể hơn nữa." },
    { w: "追究", hv: "TRUY CỨU", yomi: "ついきゅう", vi: "truy cứu đến cùng",
      ham: "追 (đuổi theo) + 究 (tận cùng) — đuổi theo một câu hỏi cho tới khi có lời đáp." },
    { w: "探究", hv: "THÁM CỨU", yomi: "たんきゅう", vi: "tìm tòi, khám phá",
      ham: "探 (dò tìm) + 究 — dò tìm cho tới tận cùng bản chất." },
    { w: "学究", hv: "HỌC CỨU", yomi: "がっきゅう", vi: "người chuyên tâm học thuật",
      ham: "学 (học) + 究 (tra cứu tận cùng) — người dành đời cho việc học." }
  ]
},

{
  k: "病", hv: "BỆNH", bai: 1, s: 10, lv: "N4",
  vi: "bệnh, ốm",
  on: "ビョウ / ヘイ", kun: "や-む / やまい",
  cauTao: [
    { k: "疒", ten: "Nạch", vai: "bộ chính — giường bệnh, bệnh tật" },
    { k: "丙", ten: "Bính", vai: "phần gợi âm ヘイ" }
  ],
  cachNho: "Người nằm trên giường bệnh 疒 — chữ nào có 疒 bao ngoài đều liên quan đến bệnh (痛, 疲…).",
  yNghia: "Bệnh tật, đau ốm. Cũng nói tật xấu khó bỏ (〜病 như 臆病: nhút nhát).",
  viDu: [
    { w: "病院", hv: "BỆNH VIỆN", yomi: "びょういん", vi: "bệnh viện",
      ham: "病 (bệnh) + 院 (cơ sở lớn) — nơi chữa bệnh. Đừng nhầm với 美容院 (tiệm làm tóc) cũng đọc びよういん." },
    { w: "病気", hv: "BỆNH KHÍ", yomi: "びょうき", vi: "bệnh, ốm",
      ham: "病 (bệnh) + 気 (khí, trạng thái) — trạng thái cơ thể bị bệnh." },
    { w: "病人", hv: "BỆNH NHÂN", yomi: "びょうにん", vi: "người ốm",
      ham: "病 + 人 (người) — người đang ốm. Ở bệnh viện thường dùng 患者." },
    { w: "看病", hv: "KHÁN BỆNH", yomi: "かんびょう", vi: "chăm người ốm",
      ham: "看 (trông nom) + 病 — ngồi trông người bệnh." },
    { w: "病室", hv: "BỆNH THẤT", yomi: "びょうしつ", vi: "phòng bệnh",
      ham: "病 + 室 (phòng) — phòng bệnh nhân nằm." },
    { w: "急病", hv: "CẤP BỆNH", yomi: "きゅうびょう", vi: "bệnh đột ngột",
      ham: "急 (gấp) + 病 — bệnh phát bất ngờ, cần cấp cứu." },
    { w: "仮病", hv: "GIẢ BỆNH", yomi: "けびょう", vi: "giả ốm",
      ham: "仮 (giả) + 病 — giả vờ ốm để nghỉ. 仮 đọc け ở đây." }
  ]
},

{
  k: "完", hv: "HOÀN", bai: 1, s: 7, lv: "N3",
  vi: "hoàn thành, hoàn chỉnh, trọn vẹn",
  on: "カン", kun: "—",
  cauTao: [
    { k: "宀", ten: "Miên", vai: "bộ chính — mái nhà" },
    { k: "元", ten: "Nguyên", vai: "gốc, đầu — vừa gợi nghĩa trọn vẹn vừa gợi âm" }
  ],
  cachNho: "Ngôi nhà 宀 xây đủ từ gốc 元 tới mái — nhà đã xong, trọn vẹn.",
  yNghia: "Xong xuôi, đầy đủ không thiếu gì. Hay đứng đầu từ để nhấn mạnh 'hoàn toàn' (完全, 完璧).",
  viDu: [
    { w: "完成", hv: "HOÀN THÀNH", yomi: "かんせい", vi: "hoàn thành (một sản phẩm)",
      ham: "完 (trọn vẹn) + 成 (làm nên) — làm xong thành hình." },
    { w: "完全", hv: "HOÀN TOÀN", yomi: "かんぜん", vi: "hoàn toàn",
      ham: "完 (trọn) + 全 (đủ) — đầy đủ, không sót chỗ nào." },
    { w: "完了", hv: "HOÀN LIỄU", yomi: "かんりょう", vi: "hoàn tất, xong",
      ham: "完 + 了 (kết thúc) — việc đã xong. Màn hình hay báo 送信完了 (gửi xong)." },
    { w: "完璧", hv: "HOÀN BÍCH", yomi: "かんぺき", vi: "hoàn hảo",
      ham: "完 (trọn vẹn) + 璧 (viên ngọc) — viên ngọc không tì vết. Tiếng Việt cũng có 'hoàn bích'." },
    { w: "未完成", hv: "VỊ HOÀN THÀNH", yomi: "みかんせい", vi: "chưa hoàn thành",
      ham: "未 (chưa) + 完成 — chưa xong." },
    { w: "完売", hv: "HOÀN MẠI", yomi: "かんばい", vi: "bán hết sạch",
      ham: "完 (hết, trọn) + 売 (bán) — bán hết không còn món nào." }
  ]
},

{
  k: "会", hv: "HỘI", bai: 1, s: 6, lv: "N5",
  vi: "gặp gỡ, hội họp; buổi họp, hội",
  on: "カイ / エ", kun: "あ-う",
  cauTao: [
    { k: "人", ten: "Nhân", vai: "bộ chính — mái che, nhiều người tụ lại" },
    { k: "云", ten: "Vân", vai: "phần dưới — dạng gọn của chữ cũ 會" }
  ],
  cachNho: "Mọi người 人 tụ dưới một mái rồi nói chuyện 云 (nói) — đó là gặp gỡ, hội họp.",
  yNghia: "Gặp nhau (会う); tụ họp thành buổi, thành tổ chức (会議, 会社, 協会).",
  viDu: [
    { w: "会社", hv: "HỘI XÃ", yomi: "かいしゃ", vi: "công ty",
      ham: "会 (tụ họp) + 社 (tổ chức) — một nhóm người tụ lại thành tổ chức để làm ăn." },
    { w: "社会", hv: "XÃ HỘI", yomi: "しゃかい", vi: "xã hội",
      ham: "社 (cộng đồng) + 会 (tụ họp) — đảo chữ của 会社, nghĩa rộng ra là cả cộng đồng người." },
    { w: "会議", hv: "HỘI NGHỊ", yomi: "かいぎ", vi: "cuộc họp",
      ham: "会 (họp) + 議 (bàn bạc) — họp lại để bàn." },
    { w: "会話", hv: "HỘI THOẠI", yomi: "かいわ", vi: "hội thoại",
      ham: "会 (gặp nhau) + 話 (nói chuyện) — gặp nhau và nói chuyện." },
    { w: "会員", hv: "HỘI VIÊN", yomi: "かいいん", vi: "hội viên",
      ham: "会 (hội) + 員 (thành viên) — người có tên trong hội." },
    { w: "機会", hv: "CƠ HỘI", yomi: "きかい", vi: "cơ hội",
      ham: "機 (thời cơ) + 会 (gặp) — gặp đúng thời cơ." },
    { w: "教会", hv: "GIÁO HỘI", yomi: "きょうかい", vi: "nhà thờ",
      ham: "教 (tôn giáo) + 会 (nơi tụ họp) — nơi tín đồ tụ về." },
    { w: "会場", hv: "HỘI TRƯỜNG", yomi: "かいじょう", vi: "hội trường, địa điểm tổ chức",
      ham: "会 (buổi họp) + 場 (nơi) — chỗ tổ chức sự kiện." }
  ]
},

{
  k: "社", hv: "XÃ", bai: 1, s: 7, lv: "N5",
  vi: "tổ chức, cộng đồng; công ty; đền thờ thần",
  on: "シャ", kun: "やしろ",
  cauTao: [
    { k: "礻", ten: "Thị", vai: "bộ chính — bàn thờ, thần linh (dạng của 示)" },
    { k: "土", ten: "Thổ", vai: "đất" }
  ],
  cachNho: "Bàn thờ 礻 thờ thần đất 土 — cả làng tụ về một nơi thờ chung, từ đó thành cộng đồng, tổ chức.",
  yNghia: "Gốc là đền thờ thần đất (やしろ). Người cùng thờ một thần thành một cộng đồng → tổ chức → công ty (会社).",
  viDu: [
    { w: "会社", hv: "HỘI XÃ", yomi: "かいしゃ", vi: "công ty",
      ham: "会 (tụ họp) + 社 (tổ chức) — tổ chức người cùng làm ăn." },
    { w: "社会", hv: "XÃ HỘI", yomi: "しゃかい", vi: "xã hội",
      ham: "社 (cộng đồng) + 会 (tụ họp) — cộng đồng con người nói chung." },
    { w: "社長", hv: "XÃ TRƯỞNG", yomi: "しゃちょう", vi: "giám đốc, chủ tịch công ty",
      ham: "社 (công ty) + 長 (người đứng đầu) — người đứng đầu công ty." },
    { w: "社員", hv: "XÃ VIÊN", yomi: "しゃいん", vi: "nhân viên công ty",
      ham: "社 + 員 (thành viên) — người thuộc công ty." },
    { w: "入社", hv: "NHẬP XÃ", yomi: "にゅうしゃ", vi: "vào làm ở công ty",
      ham: "入 (vào) + 社 — bước vào công ty. 入社式 = lễ chào đón nhân viên mới." },
    { w: "本社", hv: "BẢN XÃ", yomi: "ほんしゃ", vi: "trụ sở chính",
      ham: "本 (gốc) + 社 — công ty gốc, đối lập với 支社 (chi nhánh)." },
    { w: "神社", hv: "THẦN XÃ", yomi: "じんじゃ", vi: "đền Thần đạo",
      ham: "神 (thần) + 社 (đền) — giữ đúng nghĩa gốc của 社: nơi thờ thần. 社 đọc じゃ." }
  ]
},

{
  k: "院", hv: "VIỆN", bai: 1, s: 10, lv: "N4",
  vi: "cơ sở, toà nhà lớn có tường bao (viện, trường, chùa)",
  on: "イン", kun: "—",
  cauTao: [
    { k: "⻖", ten: "Phụ", vai: "bộ chính — gò đất, tường thành (阝 bên trái = 阜)" },
    { k: "完", ten: "Hoàn", vai: "trọn vẹn — vừa gợi nghĩa khép kín vừa gợi âm" }
  ],
  cachNho: "Bức tường đất 阝 bao trọn 完 quanh một khu nhà — một khuôn viên có tường bao là 'viện'.",
  yNghia: "Khu nhà lớn có tường bao dành cho một việc: bệnh viện, học viện, tu viện, cả viện của nghị viện.",
  viDu: [
    { w: "病院", hv: "BỆNH VIỆN", yomi: "びょういん", vi: "bệnh viện",
      ham: "病 (bệnh) + 院 (cơ sở) — khu nhà chữa bệnh." },
    { w: "入院", hv: "NHẬP VIỆN", yomi: "にゅういん", vi: "nhập viện",
      ham: "入 (vào) + 院 — vào nằm bệnh viện." },
    { w: "退院", hv: "THOÁI VIỆN", yomi: "たいいん", vi: "xuất viện",
      ham: "退 (lui ra) + 院 — rời bệnh viện. Tiếng Việt nói 'xuất', tiếng Nhật dùng 'thoái'." },
    { w: "医院", hv: "Y VIỆN", yomi: "いいん", vi: "phòng khám tư",
      ham: "医 (y) + 院 — cơ sở khám bệnh nhỏ." },
    { w: "大学院", hv: "ĐẠI HỌC VIỆN", yomi: "だいがくいん", vi: "cao học, sau đại học",
      ham: "大学 (đại học) + 院 (viện) — bậc học trên đại học." },
    { w: "寺院", hv: "TỰ VIỆN", yomi: "じいん", vi: "chùa chiền",
      ham: "寺 (chùa) + 院 — khuôn viên chùa." },
    { w: "美容院", hv: "MỸ DUNG VIỆN", yomi: "びよういん", vi: "tiệm làm tóc",
      ham: "美容 (làm đẹp) + 院 — nơi làm đẹp. Đọc gần giống 病院, nói nhanh dễ nhầm." }
  ]
},

{
  k: "電", hv: "ĐIỆN", bai: 1, s: 13, lv: "N5",
  vi: "điện; tia chớp",
  on: "デン", kun: "—",
  cauTao: [
    { k: "雨", ten: "Vũ", vai: "bộ chính — mưa, hiện tượng trên trời" },
    { k: "电", ten: "Điện", vai: "phần dưới — hình tia chớp loé ngoằn ngoèo" }
  ],
  cachNho: "Trời mưa 雨, tia chớp 电 rạch ngang trời — tia chớp chính là điện.",
  yNghia: "Nghĩa gốc là tia chớp; người xưa thấy điện giống tia chớp nên dùng luôn chữ này cho điện.",
  viDu: [
    { w: "電気", hv: "ĐIỆN KHÍ", yomi: "でんき", vi: "điện; đèn điện",
      ham: "電 (điện) + 気 (khí) — dòng năng lượng vô hình. Nói 電気をつける = bật đèn." },
    { w: "電話", hv: "ĐIỆN THOẠI", yomi: "でんわ", vi: "điện thoại",
      ham: "電 (điện) + 話 (lời nói) — lời nói truyền đi bằng điện." },
    { w: "電車", hv: "ĐIỆN XA", yomi: "でんしゃ", vi: "tàu điện",
      ham: "電 (điện) + 車 (xe) — xe chạy bằng điện." },
    { w: "電池", hv: "ĐIỆN TRÌ", yomi: "でんち", vi: "pin",
      ham: "電 (điện) + 池 (cái ao) — cái ao chứa điện." },
    { w: "停電", hv: "ĐÌNH ĐIỆN", yomi: "ていでん", vi: "mất điện, cúp điện",
      ham: "停 (dừng) + 電 — điện ngừng chạy." },
    { w: "充電", hv: "SUNG ĐIỆN", yomi: "じゅうでん", vi: "sạc pin",
      ham: "充 (làm đầy) + 電 — nạp điện cho đầy." },
    { w: "電子", hv: "ĐIỆN TỬ", yomi: "でんし", vi: "điện tử",
      ham: "電 (điện) + 子 (hạt nhỏ) — hạt mang điện. 電子レンジ = lò vi sóng." }
  ]
},

{
  k: "気", hv: "KHÍ", bai: 1, s: 6, lv: "N5",
  vi: "hơi, khí; tinh thần, tâm trạng (chữ Nhật, dạng gọn của 氣)",
  on: "キ / ケ", kun: "—",
  cauTao: [
    { k: "气", ten: "Khí", vai: "bộ chính — làn hơi bốc lên" },
    { k: "㐅", ten: "Dấu chéo", vai: "phần bên trong — chữ Nhật thay 米 (gạo) của chữ cũ 氣 bằng dấu 㐅 cho gọn" }
  ],
  cachNho: "Nồi cơm 米 bốc hơi 气 — chữ cũ 氣. Người Nhật rút 米 thành dấu 㐅 nên chữ Nhật là 気.",
  yNghia: "Hơi, khí trong trời đất (空気, 天気) → khí lực trong người (元気) → tâm trạng, cảm giác (気分, 気持ち). Đây là chữ Nhật (shinjitai); tiếng Trung giản thể viết 气.",
  viDu: [
    { w: "天気", hv: "THIÊN KHÍ", yomi: "てんき", vi: "thời tiết",
      ham: "天 (trời) + 気 (khí) — khí trời hôm nay ra sao." },
    { w: "元気", hv: "NGUYÊN KHÍ", yomi: "げんき", vi: "khoẻ mạnh, hăng hái",
      ham: "元 (gốc) + 気 (khí lực) — khí lực gốc của cơ thể còn đầy đủ." },
    { w: "病気", hv: "BỆNH KHÍ", yomi: "びょうき", vi: "bệnh",
      ham: "病 (bệnh) + 気 (trạng thái) — trạng thái đang bệnh." },
    { w: "電気", hv: "ĐIỆN KHÍ", yomi: "でんき", vi: "điện, đèn",
      ham: "電 (điện) + 気 (khí) — năng lượng điện." },
    { w: "空気", hv: "KHÔNG KHÍ", yomi: "くうき", vi: "không khí; bầu không khí",
      ham: "空 (khoảng không) + 気 — khí trong khoảng không. 空気を読む = đọc bầu không khí, tinh ý." },
    { w: "人気", hv: "NHÂN KHÍ", yomi: "にんき", vi: "được yêu thích, nổi tiếng",
      ham: "人 (người) + 気 (cảm tình) — cảm tình của nhiều người hướng về. 人気店 = quán đông khách." },
    { w: "気分", hv: "KHÍ PHÂN", yomi: "きぶん", vi: "tâm trạng, cảm giác",
      ham: "気 (tinh thần) + 分 (phần) — phần tinh thần lúc này đang ra sao." }
  ]
},

{
  k: "可", hv: "KHẢ", bai: 1, s: 5, lv: "N3",
  vi: "có khả năng, có thể; được phép",
  on: "カ", kun: "—",
  cauTao: [
    { k: "口", ten: "Khẩu", vai: "bộ chính — cái miệng" },
    { k: "丁", ten: "Đinh", vai: "phần gợi âm, như cây đinh đóng chắc" }
  ],
  cachNho: "Miệng 口 nói chắc như đóng đinh 丁 — 'được, có thể làm'.",
  yNghia: "Có thể, được, được phép. Thường đứng đầu từ: 可能 (có thể), 可燃 (cháy được); thêm 不 thành 'không được'.",
  viDu: [
    { w: "可能", hv: "KHẢ NĂNG", yomi: "かのう", vi: "có thể, khả năng",
      ham: "可 (có thể) + 能 (năng lực) — có năng lực làm được." },
    { w: "不可能", hv: "BẤT KHẢ NĂNG", yomi: "ふかのう", vi: "không thể",
      ham: "不 (không) + 可能 — không thể làm được." },
    { w: "許可", hv: "HỨA KHẢ", yomi: "きょか", vi: "sự cho phép, giấy phép",
      ham: "許 (cho phép) + 可 (được) — cho là được. 許可証 = giấy phép." },
    { w: "不可", hv: "BẤT KHẢ", yomi: "ふか", vi: "không được, không đạt",
      ham: "不 (không) + 可 — không được phép, hoặc điểm trượt ở đại học." },
    { w: "可決", hv: "KHẢ QUYẾT", yomi: "かけつ", vi: "thông qua (biểu quyết)",
      ham: "可 (đồng ý) + 決 (quyết) — biểu quyết đồng ý." },
    { w: "可燃", hv: "KHẢ NHIÊN", yomi: "かねん", vi: "cháy được",
      ham: "可 (có thể) + 燃 (cháy) — đốt được. Ở Nhật hay gặp 可燃ごみ = rác cháy được." }
  ]
},

{
  k: "歳", hv: "TUẾ", bai: 1, s: 13, lv: "N3",
  vi: "tuổi; năm",
  on: "サイ / セイ", kun: "とし",
  cauTao: [
    { k: "止", ten: "Chỉ", vai: "bộ chính — bàn chân, bước đi" },
    { k: "戌", ten: "Tuất", vai: "cái rìu (hình gốc) — gợi âm" },
    { k: "小", ten: "Tiểu", vai: "nhỏ — phần nằm trong 戌" }
  ],
  cachNho: "Bước chân 止 của thời gian đi qua mỗi mùa gặt bằng lưỡi rìu 戌 — mỗi lần gặt là thêm một năm, thêm một tuổi.",
  yNghia: "Năm, tuổi. Đếm tuổi: 二十歳, 何歳. Viết tắt thường gặp: 才 (5才).",
  viDu: [
    { w: "何歳", hv: "HÀ TUẾ", yomi: "なんさい", vi: "mấy tuổi",
      ham: "何 (bao nhiêu) + 歳 (tuổi) — hỏi tuổi. Lịch sự hơn: おいくつですか." },
    { w: "二十歳", hv: "NHỊ THẬP TUẾ", yomi: "はたち", vi: "hai mươi tuổi",
      ham: "二十 (hai mươi) + 歳 (tuổi) — cách đọc đặc biệt はたち, không đọc にじゅっさい. Tuổi trưởng thành ở Nhật." },
    { w: "歳月", hv: "TUẾ NGUYỆT", yomi: "さいげつ", vi: "năm tháng",
      ham: "歳 (năm) + 月 (tháng) — thời gian trôi qua. Tiếng Việt cũng có 'tuế nguyệt'." },
    { w: "万歳", hv: "VẠN TUẾ", yomi: "ばんざい", vi: "vạn tuế, hoan hô",
      ham: "万 (vạn) + 歳 (năm) — sống vạn năm; người Nhật giơ hai tay hô ばんざい khi mừng." },
    { w: "歳末", hv: "TUẾ MẠT", yomi: "さいまつ", vi: "cuối năm",
      ham: "歳 (năm) + 末 (cuối) — những ngày cuối năm. 歳末セール = đợt giảm giá cuối năm." },
    { w: "歳入", hv: "TUẾ NHẬP", yomi: "さいにゅう", vi: "thu ngân sách năm",
      ham: "歳 (năm) + 入 (vào) — tiền thu vào trong một năm tài khoá." }
  ]
}

);
