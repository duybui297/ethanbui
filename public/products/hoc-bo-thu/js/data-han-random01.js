/* Chữ Hán — "Random 1" (bài anh Duy tự học thêm, ngoài giáo trình) — 29/11/2026
 * bai là CHUỖI cho các bài tự học ("Random 1", "Random 2"…), là SỐ cho bài theo giáo trình.
 */
window.HAN_CHARS = window.HAN_CHARS || [];

window.HAN_CHARS.push(

{
  k: "部", hv: "BỘ", bai: "Random 1", s: 11, lv: "N4",
  vi: "bộ phận, phần; phòng ban; khu vực",
  on: "ブ", kun: "— (部屋 đọc へや là cách đọc đặc biệt)",
  cauTao: [
    { k: "咅", ten: "Phẫu", vai: "phần bên trái (anh ghi Bầu/Phầu) — chủ yếu gợi âm" },
    { k: "⻏", ten: "Ấp", vai: "bộ chính — 阝 bên phải là 邑: làng, vùng đất" }
  ],
  cachNho: "Vùng đất ⻏ được chia ra từng phần 咅 — mỗi phần là một 'bộ': bộ phận, phòng ban, khu vực.",
  yNghia: "Một phần được chia ra từ cái tổng thể: bộ phận, phần (部分, 一部); phòng ban trong tổ chức (部長, 学部); câu lạc bộ (部活).",
  viDu: [
    { w: "部分", hv: "BỘ PHÂN", yomi: "ぶぶん", vi: "bộ phận, phần",
      ham: "部 (phần) + 分 (chia) — phần được chia ra từ cái lớn." },
    { w: "全部", hv: "TOÀN BỘ", yomi: "ぜんぶ", vi: "toàn bộ, tất cả",
      ham: "全 (đủ cả) + 部 (các phần) — gom hết mọi phần." },
    { w: "一部", hv: "NHẤT BỘ", yomi: "いちぶ", vi: "một phần",
      ham: "一 (một) + 部 (phần) — chỉ một phần, không phải tất cả." },
    { w: "部長", hv: "BỘ TRƯỞNG", yomi: "ぶちょう", vi: "trưởng phòng",
      ham: "部 (phòng ban) + 長 (người đứng đầu) — trưởng một phòng trong công ty. Bẫy: không phải 'bộ trưởng' của chính phủ (大臣)." },
    { w: "学部", hv: "HỌC BỘ", yomi: "がくぶ", vi: "khoa (trong đại học)",
      ham: "学 (học) + 部 (bộ phận) — một bộ phận của trường đại học: 経済学部 = khoa kinh tế." },
    { w: "部活", hv: "BỘ HOẠT", yomi: "ぶかつ", vi: "hoạt động câu lạc bộ",
      ham: "部 (câu lạc bộ) + 活 (hoạt động) — gọn của 部活動, sinh hoạt CLB sau giờ học ở trường Nhật." },
    { w: "部屋", hv: "BỘ ỐC", yomi: "へや", vi: "căn phòng",
      ham: "部 (phần) + 屋 (nhà) — một phần của ngôi nhà. Đọc đặc biệt へや, không theo âm từng chữ." },
    { w: "部門", hv: "BỘ MÔN", yomi: "ぶもん", vi: "bộ phận, mảng, hạng mục",
      ham: "部 (phần) + 門 (cửa, ngành) — một nhánh trong tổ chức hay trong cuộc thi." }
  ]
},

{
  k: "門", hv: "MÔN", bai: "Random 1", s: 8, lv: "N3",
  vi: "cổng, cửa; ngành, môn phái",
  on: "モン", kun: "かど",
  cauTao: [
    { k: "門", ten: "Môn", vai: "tự thân là bộ thủ — hình cánh cổng hai cánh" }
  ],
  cachNho: "Hai cánh cổng gỗ khép lại, mỗi bên một cánh — nhìn là thấy cái cổng.",
  yNghia: "Cổng lớn (校門, 正門). Qua cổng nhà thầy là vào một môn phái, một ngành → ngành học, chuyên môn (専門, 入門).",
  viDu: [
    { w: "専門", hv: "CHUYÊN MÔN", yomi: "せんもん", vi: "chuyên môn, chuyên ngành",
      ham: "専 (chuyên một việc) + 門 (ngành) — chỉ theo một ngành. 専門学校 = trường dạy nghề." },
    { w: "入門", hv: "NHẬP MÔN", yomi: "にゅうもん", vi: "nhập môn, sách vỡ lòng",
      ham: "入 (vào) + 門 (cổng) — bước qua cổng để bắt đầu học một ngành." },
    { w: "正門", hv: "CHÍNH MÔN", yomi: "せいもん", vi: "cổng chính",
      ham: "正 (chính) + 門 (cổng) — cổng chính của trường, công ty." },
    { w: "校門", hv: "HIỆU MÔN", yomi: "こうもん", vi: "cổng trường",
      ham: "校 (trường) + 門 (cổng) — cổng trường học." },
    { w: "部門", hv: "BỘ MÔN", yomi: "ぶもん", vi: "bộ phận, mảng",
      ham: "部 (phần) + 門 (ngành) — một nhánh trong tổ chức." },
    { w: "門限", hv: "MÔN HẠN", yomi: "もんげん", vi: "giờ giới nghiêm (phải về nhà)",
      ham: "門 (cổng) + 限 (giới hạn) — giờ đóng cổng; ký túc xá ở Nhật hay có 門限." },
    { w: "名門", hv: "DANH MÔN", yomi: "めいもん", vi: "danh gia, trường danh tiếng",
      ham: "名 (nổi tiếng) + 門 (nhà, cổng) — gia đình hoặc trường có tiếng." }
  ]
},

{
  k: "長", hv: "TRƯỜNG", alt: ["TRƯỞNG"], bai: "Random 1", s: 8, lv: "N5",
  vi: "dài, lâu (trường); người đứng đầu, lớn (trưởng)",
  on: "チョウ", kun: "なが-い",
  cauTao: [
    { k: "長", ten: "Trường", vai: "tự thân là bộ thủ — hình ông già tóc dài chống gậy" }
  ],
  cachNho: "Ông cụ tóc dài chấm vai chống gậy — tóc DÀI (trường) và tuổi LỚN nhất nhà nên làm TRƯỞNG.",
  yNghia: "Hai nghĩa, hai âm: 'trường' = dài, lâu (長い, 身長); 'trưởng' = lớn, người đứng đầu (社長, 部長, 長男).",
  viDu: [
    { w: "社長", hv: "XÃ TRƯỞNG", yomi: "しゃちょう", vi: "giám đốc công ty",
      ham: "社 (công ty) + 長 (người đứng đầu) — đọc 'trưởng'." },
    { w: "校長", hv: "HIỆU TRƯỞNG", yomi: "こうちょう", vi: "hiệu trưởng",
      ham: "校 (trường) + 長 (người đứng đầu)." },
    { w: "部長", hv: "BỘ TRƯỞNG", yomi: "ぶちょう", vi: "trưởng phòng",
      ham: "部 (phòng ban) + 長 — trưởng một phòng." },
    { w: "長男", hv: "TRƯỞNG NAM", yomi: "ちょうなん", vi: "con trai cả",
      ham: "長 (lớn nhất) + 男 (con trai) — người con trai lớn nhất." },
    { w: "成長", hv: "THÀNH TRƯỞNG", yomi: "せいちょう", vi: "lớn lên, tăng trưởng",
      ham: "成 (trở thành) + 長 (lớn) — lớn dần lên: người lớn lên, kinh tế tăng trưởng." },
    { w: "身長", hv: "THÂN TRƯỜNG", yomi: "しんちょう", vi: "chiều cao (cơ thể)",
      ham: "身 (thân) + 長 (dài) — độ dài của thân người. Đọc 'trường'." },
    { w: "長所", hv: "TRƯỜNG SỞ", yomi: "ちょうしょ", vi: "ưu điểm, sở trường",
      ham: "長 (dài, hơn người) + 所 (chỗ) — chỗ mình hơn người. Ngược nghĩa là 短所 (đoản sở: nhược điểm)." },
    { w: "延長", hv: "DIÊN TRƯỜNG", yomi: "えんちょう", vi: "kéo dài, gia hạn",
      ham: "延 (kéo ra) + 長 (dài) — kéo dài thêm: 延長戦 = hiệp phụ." }
  ]
},

{
  k: "申", hv: "THÂN", bai: "Random 1", s: 5, lv: "N3",
  vi: "thưa, gửi, trình bày (khiêm nhường); xin, đăng ký",
  on: "シン", kun: "もう-す",
  cauTao: [
    { k: "田", ten: "Điền", vai: "bộ chính (xếp theo hình) — thật ra không liên quan ruộng" },
    { k: "丨", ten: "Cổn", vai: "nét sổ xuyên suốt — gốc là hình tia chớp duỗi ra" }
  ],
  cachNho: "Nét sổ đâm xuyên qua ô 田 như tia chớp — lời mình nói ra phải đi thẳng một mạch từ dưới lên trên: thưa trình với bề trên.",
  yNghia: "Gốc là hình tia chớp (về sau thành 電, 神). Mượn nghĩa 'trình bày, thưa gửi': 申す là khiêm nhường ngữ của 言う (田中と申します). Từ đó: xin, đăng ký với cấp trên, cơ quan (申請, 申込).",
  viDu: [
    { w: "申請", hv: "THÂN THỈNH", yomi: "しんせい", vi: "xin, nộp đơn (với cơ quan)",
      ham: "申 (trình lên) + 請 (xin) — trình lên để xin: ビザを申請する = xin visa." },
    { w: "申告", hv: "THÂN CÁO", yomi: "しんこく", vi: "khai báo",
      ham: "申 (trình) + 告 (báo) — khai báo với cơ quan: 確定申告 = quyết toán thuế, 申告書 = tờ khai." },
    { w: "申込書", hv: "THÂN NHẬP THƯ", yomi: "もうしこみしょ", vi: "đơn đăng ký",
      ham: "申込 (đăng ký, từ 申し込む) + 書 (giấy) — tờ đơn để đăng ký. Viết gọn bỏ chữ し nhưng vẫn đọc もうしこみ." },
    { w: "答申", hv: "ĐÁP THÂN", yomi: "とうしん", vi: "báo cáo trả lời (lên cấp trên)",
      ham: "答 (trả lời) + 申 (trình) — hội đồng trình ý kiến trả lời lên cơ quan đã hỏi." },
    { w: "内申", hv: "NỘI THÂN", yomi: "ないしん", vi: "học bạ, đánh giá nội bộ",
      ham: "内 (bên trong) + 申 (trình) — báo cáo nội bộ trường gửi lên khi thi chuyển cấp (内申書)." }
  ]
},

{
  k: "泉", hv: "TUYỀN", bai: "Random 1", s: 9, lv: "N2",
  vi: "suối, nguồn nước",
  on: "セン", kun: "いずみ",
  cauTao: [
    { k: "白", ten: "Bạch", vai: "trắng — dòng nước trong trắng sủi lên" },
    { k: "水", ten: "Thuỷ", vai: "bộ chính — nước" }
  ],
  cachNho: "Dòng nước 水 trong trắng 白 trào ra từ lòng đất — con suối.",
  yNghia: "Mạch nước phun lên từ đất, dòng suối. Hay gặp nhất trong 温泉 (suối nước nóng).",
  viDu: [
    { w: "温泉", hv: "ÔN TUYỀN", yomi: "おんせん", vi: "suối nước nóng, onsen",
      ham: "温 (ấm) + 泉 (suối) — suối nước ấm." },
    { w: "源泉", hv: "NGUYÊN TUYỀN", yomi: "げんせん", vi: "nguồn suối; nguồn gốc",
      ham: "源 (nguồn) + 泉 (suối) — chỗ nước phun ra đầu tiên. 源泉徴収 = khấu trừ thuế tại nguồn (trên phiếu lương)." },
    { w: "鉱泉", hv: "KHOÁNG TUYỀN", yomi: "こうせん", vi: "suối khoáng",
      ham: "鉱 (khoáng chất) + 泉 — suối có nhiều khoáng chất." },
    { w: "冷泉", hv: "LÃNH TUYỀN", yomi: "れいせん", vi: "suối nước lạnh",
      ham: "冷 (lạnh) + 泉 — mạch khoáng nước lạnh, ngược với 温泉." },
    { w: "泉水", hv: "TUYỀN THỦY", yomi: "せんすい", vi: "nước suối; hồ nước trong vườn",
      ham: "泉 (suối) + 水 (nước) — nước suối, hoặc hồ nhỏ trong vườn Nhật." },
    { w: "黄泉", hv: "HOÀNG TUYỀN", yomi: "よみ", vi: "suối vàng, cõi chết",
      ham: "黄 (vàng) + 泉 (suối) — 'suối vàng' như tiếng Việt. Đọc đặc biệt よみ." }
  ]
},

{
  k: "原", hv: "NGUYÊN", bai: "Random 1", s: 10, lv: "N3",
  vi: "nguyên tắc, nguyên nhân, cội nguồn (nghĩa bóng); cánh đồng, cao nguyên",
  on: "ゲン", kun: "はら",
  cauTao: [
    { k: "厂", ten: "Hán", vai: "bộ chính — vách núi" },
    { k: "泉", ten: "Tuyền", vai: "dạng gọn (白 + 小) — dòng suối" }
  ],
  cachNho: "Suối 泉 chảy ra từ vách núi 厂 — chỗ nước bắt đầu chảy là cội nguồn. Nước chảy xuống tạo thành đồng bằng: はら (cánh đồng).",
  yNghia: "Gốc là nguồn nước dưới vách núi. Nghĩa bóng: gốc rễ, lúc ban đầu (原因, 原則, 原文). Nghĩa thực: vùng đất rộng phẳng (高原, 草原, はら). So với 源: 原 nghiêng về NGHĨA BÓNG, 源 có 氵 nên nghiêng về NGUỒN NƯỚC thật.",
  viDu: [
    { w: "原因", hv: "NGUYÊN NHÂN", yomi: "げんいん", vi: "nguyên nhân",
      ham: "原 (gốc) + 因 (lý do) — cái gốc sinh ra sự việc." },
    { w: "原則", hv: "NGUYÊN TẮC", yomi: "げんそく", vi: "nguyên tắc",
      ham: "原 (gốc) + 則 (phép tắc) — quy tắc gốc, áp dụng chung." },
    { w: "原料", hv: "NGUYÊN LIỆU", yomi: "げんりょう", vi: "nguyên liệu",
      ham: "原 (ban đầu) + 料 (vật liệu) — vật liệu ở dạng ban đầu." },
    { w: "原文", hv: "NGUYÊN VĂN", yomi: "げんぶん", vi: "nguyên văn, bản gốc",
      ham: "原 (gốc) + 文 (văn bản) — văn bản gốc, chưa dịch." },
    { w: "原始", hv: "NGUYÊN THỦY", yomi: "げんし", vi: "nguyên thủy",
      ham: "原 (gốc) + 始 (bắt đầu) — thuở ban đầu." },
    { w: "原子", hv: "NGUYÊN TỬ", yomi: "げんし", vi: "nguyên tử",
      ham: "原 (gốc) + 子 (hạt nhỏ) — hạt gốc tạo nên vật chất. Đọc giống 原始." },
    { w: "高原", hv: "CAO NGUYÊN", yomi: "こうげん", vi: "cao nguyên",
      ham: "高 (cao) + 原 (vùng đất rộng) — vùng đất bằng ở trên cao." },
    { w: "草原", hv: "THẢO NGUYÊN", yomi: "そうげん", vi: "thảo nguyên, đồng cỏ",
      ham: "草 (cỏ) + 原 (cánh đồng) — cánh đồng cỏ." }
  ]
},

{
  k: "源", hv: "NGUYÊN", bai: "Random 1", s: 13, lv: "N2",
  vi: "nguồn nước, dòng chảy; nguồn gốc",
  on: "ゲン", kun: "みなもと",
  cauTao: [
    { k: "氵", ten: "Thuỷ", vai: "bộ chính — nước" },
    { k: "原", ten: "Nguyên", vai: "cội nguồn — vừa gợi nghĩa vừa gợi âm" }
  ],
  cachNho: "原 đã là nguồn, thêm nước 氵 vào cho rõ: nguồn của dòng nước. Có 氵 = có nước chảy thật.",
  yNghia: "Nguồn nước, nơi dòng chảy bắt đầu; rộng ra là nguồn cung cấp (電源, 資源) và gốc gác (起源, 語源).",
  viDu: [
    { w: "資源", hv: "TƯ NGUYÊN", yomi: "しげん", vi: "tài nguyên",
      ham: "資 (của cải) + 源 (nguồn) — nguồn của cải. Bẫy: tiếng Việt nói 'tài nguyên' nhưng chữ Nhật là 資源 (tư nguyên)." },
    { w: "財源", hv: "TÀI NGUYÊN", yomi: "ざいげん", vi: "nguồn tài chính, nguồn thu",
      ham: "財 (tiền của) + 源 (nguồn) — nguồn tiền để chi tiêu. Âm 'tài nguyên' nhưng nghĩa là nguồn ngân sách." },
    { w: "電源", hv: "ĐIỆN NGUYÊN", yomi: "でんげん", vi: "nguồn điện; nút nguồn",
      ham: "電 (điện) + 源 (nguồn) — chỗ điện đi ra. 電源を切る = tắt nguồn." },
    { w: "水源", hv: "THỦY NGUYÊN", yomi: "すいげん", vi: "nguồn nước",
      ham: "水 (nước) + 源 — nơi con sông bắt đầu." },
    { w: "起源", hv: "KHỞI NGUYÊN", yomi: "きげん", vi: "khởi nguyên, nguồn gốc",
      ham: "起 (khởi đầu) + 源 (nguồn) — lúc mọi thứ bắt đầu." },
    { w: "語源", hv: "NGỮ NGUYÊN", yomi: "ごげん", vi: "nguồn gốc của từ",
      ham: "語 (từ ngữ) + 源 (nguồn) — từ này sinh ra từ đâu." },
    { w: "源泉", hv: "NGUYÊN TUYỀN", yomi: "げんせん", vi: "nguồn suối; nguồn",
      ham: "源 (nguồn) + 泉 (suối) — chỗ nước phun ra đầu tiên." }
  ]
},

{
  k: "元", hv: "NGUYÊN", bai: "Random 1", s: 4, lv: "N3",
  vi: "khởi đầu, thứ nhất, nguyên bản; gốc, trước đây",
  on: "ゲン / ガン", kun: "もと",
  cauTao: [
    { k: "二", ten: "Nhị", vai: "phần trên — cái đầu (hai nét ngang)" },
    { k: "儿", ten: "Nhân", vai: "bộ chính — đôi chân người" }
  ],
  cachNho: "Hình người 儿 với cái đầu 二 to ở trên cùng — đầu là phần đứng đầu, là gốc: khởi đầu, thứ nhất.",
  yNghia: "Cái đầu → đứng đầu, bắt đầu (元日, 元年); gốc, nguyên bản, trước kia (元の場所, 地元). Ba chữ NGUYÊN: 元 = khởi đầu, 原 = cội gốc (nghĩa bóng), 源 = nguồn nước.",
  viDu: [
    { w: "元気", hv: "NGUYÊN KHÍ", yomi: "げんき", vi: "khoẻ mạnh, hăng hái",
      ham: "元 (gốc) + 気 (khí lực) — khí lực gốc của cơ thể còn đầy." },
    { w: "元日", hv: "NGUYÊN NHẬT", yomi: "がんじつ", vi: "ngày mùng 1 Tết (1/1)",
      ham: "元 (đầu tiên) + 日 (ngày) — ngày đầu tiên của năm. 元 đọc ガン." },
    { w: "元旦", hv: "NGUYÊN ĐÁN", yomi: "がんたん", vi: "sáng mùng 1 Tết",
      ham: "元 (đầu) + 旦 (buổi sáng) — buổi sáng đầu năm. Tiếng Việt cũng có 'Tết Nguyên Đán'." },
    { w: "地元", hv: "ĐỊA NGUYÊN", yomi: "じもと", vi: "quê nhà, địa phương mình",
      ham: "地 (đất) + 元 (gốc) — mảnh đất gốc của mình." },
    { w: "元年", hv: "NGUYÊN NIÊN", yomi: "がんねん", vi: "năm đầu tiên (của một niên hiệu)",
      ham: "元 (đầu) + 年 (năm) — như 令和元年 = năm Reiwa thứ nhất." },
    { w: "次元", hv: "THỨ NGUYÊN", yomi: "じげん", vi: "chiều (không gian); tầm, cấp độ",
      ham: "次 (bậc) + 元 (gốc) — bậc của không gian: 三次元 = 3 chiều." },
    { w: "元素", hv: "NGUYÊN TỐ", yomi: "げんそ", vi: "nguyên tố (hoá học)",
      ham: "元 (gốc) + 素 (chất cơ bản) — chất gốc không chia nhỏ được." },
    { w: "単元", hv: "ĐƠN NGUYÊN", yomi: "たんげん", vi: "đơn vị bài học, chương",
      ham: "単 (một, riêng) + 元 (khối gốc) — một khối kiến thức trong giáo trình." }
  ]
},

{
  k: "喜", hv: "HỶ", alt: ["HỈ"], bai: "Random 1", s: 12, lv: "N3",
  vi: "vui mừng; điều tốt đẹp",
  on: "キ", kun: "よろこ-ぶ",
  cauTao: [
    { k: "壴", ten: "Cái trống", vai: "cái trống đặt trên giá" },
    { k: "口", ten: "Khẩu", vai: "bộ chính — miệng cười, miệng hát" }
  ],
  cachNho: "Đánh trống 壴 và miệng 口 cười hát — chuyện vui, điều tốt lành.",
  yNghia: "Vui mừng (喜ぶ), điều đáng mừng. Câu thường gặp: 喜んで! = rất sẵn lòng!",
  viDu: [
    { w: "喜劇", hv: "HỶ KỊCH", yomi: "きげき", vi: "hài kịch",
      ham: "喜 (vui) + 劇 (kịch) — vở kịch mang niềm vui, ngược với 悲劇 (bi kịch)." },
    { w: "歓喜", hv: "HOAN HỶ", yomi: "かんき", vi: "hân hoan, vui sướng",
      ham: "歓 (hoan, vui) + 喜 (mừng) — vui mừng tột độ." },
    { w: "悲喜", hv: "BI HỶ", yomi: "ひき", vi: "buồn vui",
      ham: "悲 (buồn) + 喜 (vui) — 悲喜こもごも = buồn vui lẫn lộn." },
    { w: "狂喜", hv: "CUỒNG HỶ", yomi: "きょうき", vi: "mừng phát điên",
      ham: "狂 (điên) + 喜 (mừng) — vui tới mức như phát cuồng." },
    { w: "喜寿", hv: "HỶ THỌ", yomi: "きじゅ", vi: "mừng thọ 77 tuổi",
      ham: "喜 (mừng) + 寿 (thọ) — chữ 喜 viết thảo trông như 七十七, nên dùng để mừng thọ 77." },
    { w: "喜怒哀楽", hv: "HỶ NỘ AI LẠC", yomi: "きどあいらく", vi: "hỷ nộ ái lạc, mọi cung bậc cảm xúc",
      ham: "喜 (vui) + 怒 (giận) + 哀 (buồn) + 楽 (sướng) — bốn cảm xúc chính của con người." }
  ]
},

{
  k: "現", hv: "HIỆN", bai: "Random 1", s: 11, lv: "N3",
  vi: "xuất hiện, biểu hiện, rõ ràng, ngay trước mắt",
  on: "ゲン", kun: "あらわ-れる / あらわ-す",
  cauTao: [
    { k: "王", ten: "Ngọc", vai: "bộ chính — viên ngọc (dạng 王 của bộ 玉)" },
    { k: "見", ten: "Kiến", vai: "nhìn thấy — vừa gợi nghĩa vừa gợi âm ケン → ゲン" }
  ],
  cachNho: "Viên ngọc 王 được mài sáng, ai nhìn 見 cũng thấy rõ ngay trước mắt — cái ẩn bên trong hiện ra ngoài.",
  yNghia: "Hiện ra, lộ ra cho thấy được; từ đó mở rộng thành 'cái đang có ngay lúc này, ở đây' — thực tế, hiện tại.",
  viDu: [
    { w: "現在", hv: "HIỆN TẠI", yomi: "げんざい", vi: "hiện tại, bây giờ",
      ham: "現 (đang hiện ra trước mắt) + 在 (đang ở đó) — cái đang có mặt ngay lúc này." },
    { w: "表現", hv: "BIỂU HIỆN", yomi: "ひょうげん", vi: "biểu hiện, diễn đạt",
      ham: "表 (bề mặt, bày ra ngoài) + 現 (hiện ra) — đưa cảm xúc, ý nghĩ ra bề mặt cho người khác thấy." },
    { w: "出現", hv: "XUẤT HIỆN", yomi: "しゅつげん", vi: "xuất hiện",
      ham: "出 (đi ra) + 現 (hiện ra) — từ chỗ không thấy, bước ra chỗ nhìn thấy được." },
    { w: "現実", hv: "HIỆN THỰC", yomi: "げんじつ", vi: "hiện thực, thực tế",
      ham: "現 (ngay trước mắt) + 実 (có thật) — cái thật đang bày ra trước mắt, không phải tưởng tượng." },
    { w: "現代", hv: "HIỆN ĐẠI", yomi: "げんだい", vi: "thời hiện đại, ngày nay",
      ham: "現 (bây giờ) + 代 (thời đại) — thời đại mình đang sống." },
    { w: "現金", hv: "HIỆN KIM", yomi: "げんきん", vi: "tiền mặt",
      ham: "現 (cầm ngay trước mắt) + 金 (tiền) — tiền có thật trong tay, khác với tiền trong tài khoản hay thẻ." },
    { w: "実現", hv: "THỰC HIỆN", yomi: "じつげん", vi: "thực hiện, biến thành hiện thực",
      ham: "実 (thật) + 現 (hiện ra) — làm cho điều mong ước hiện ra thành thật. Ngược thứ tự với 現実." },
    { w: "現場", hv: "HIỆN TRƯỜNG", yomi: "げんば", vi: "hiện trường, công trường",
      ham: "現 (ngay tại đó) + 場 (nơi chốn) — nơi sự việc đang thực sự diễn ra." }
  ]
},

{
  k: "在", hv: "TẠI", bai: "Random 1", s: 6, lv: "N3",
  vi: "ở, tồn tại, đang ở vị trí nào đó",
  on: "ザイ", kun: "あ-る",
  cauTao: [
    { k: "才", ten: "Tài", vai: "phần trên (viết biến dạng) — chủ yếu gợi âm ザイ" },
    { k: "土", ten: "Thổ", vai: "bộ chính — mặt đất" }
  ],
  cachNho: "Cái mầm 才 nhú lên khỏi mặt đất 土 — mọc ở đâu thì nằm ở đó: hiện diện, tồn tại tại chỗ ấy.",
  yNghia: "Có mặt, đang ở một nơi nào đó; tồn tại. Hay đứng sau một chữ khác để chỉ 'đang ở trong / thuộc về' (在学, 在日).",
  viDu: [
    { w: "現在", hv: "HIỆN TẠI", yomi: "げんざい", vi: "hiện tại, bây giờ",
      ham: "現 (hiện ra trước mắt) + 在 (đang có mặt) — thời điểm đang diễn ra." },
    { w: "存在", hv: "TỒN TẠI", yomi: "そんざい", vi: "sự tồn tại",
      ham: "存 (còn giữ lại) + 在 (có mặt) — vẫn còn đó, vẫn đang có." },
    { w: "不在", hv: "BẤT TẠI", yomi: "ふざい", vi: "vắng mặt, không có nhà",
      ham: "不 (không) + 在 (có mặt) — không có ở đó. 不在票 = giấy báo vắng nhà của bưu điện." },
    { w: "滞在", hv: "TRỆ TẠI", yomi: "たいざい", vi: "lưu trú, ở lại (một thời gian)",
      ham: "滞 (đọng lại) + 在 (ở) — dừng lại ở một nơi một thời gian. 滞在期間 = thời hạn lưu trú." },
    { w: "在庫", hv: "TẠI KHỐ", yomi: "ざいこ", vi: "hàng tồn kho",
      ham: "在 (đang có) + 庫 (kho) — hàng còn đang nằm trong kho." },
    { w: "所在", hv: "SỞ TẠI", yomi: "しょざい", vi: "nơi ở, vị trí",
      ham: "所 (chỗ) + 在 (ở) — chỗ mà một thứ đang nằm. Tiếng Việt cũng có 'sở tại'." },
    { w: "在学", hv: "TẠI HỌC", yomi: "ざいがく", vi: "đang theo học",
      ham: "在 (đang ở trong) + 学 (trường học) — vẫn đang là học sinh, sinh viên của trường." },
    { w: "在日", hv: "TẠI NHẬT", yomi: "ざいにち", vi: "(người) đang sống ở Nhật",
      ham: "在 (đang ở) + 日 (Nhật Bản) — như 在日ベトナム人: người Việt đang sống ở Nhật." }
  ]
},

{
  k: "女", hv: "NỮ", bai: "Random 1", s: 3, lv: "N5",
  vi: "phụ nữ, con gái, giống cái",
  on: "ジョ / ニョ", kun: "おんな / め",
  cauTao: [
    { k: "女", ten: "Nữ", vai: "tự thân là bộ thủ — hình người phụ nữ quỳ, hai tay đan trước ngực" }
  ],
  cachNho: "Người phụ nữ quỳ gối, hai tay khoanh dịu dàng trước ngực — nét chéo là đôi tay.",
  yNghia: "Phụ nữ, con gái. Làm bộ thủ thì thường liên quan đến phụ nữ, gia đình, tính cách (好, 姉, 妹, 婚).",
  viDu: [
    { w: "女性", hv: "NỮ TÍNH", yomi: "じょせい", vi: "phụ nữ, nữ giới",
      ham: "女 (nữ) + 性 (giới tính) — người thuộc nữ giới. Bẫy: không có nghĩa 'nữ tính' (dịu dàng) như tiếng Việt; cái đó là 女らしい." },
    { w: "女子", hv: "NỮ TỬ", yomi: "じょし", vi: "con gái, nữ (học sinh, vận động viên)",
      ham: "女 (nữ) + 子 (người, con) — như 女子学生, 女子トイレ." },
    { w: "彼女", hv: "BỈ NỮ", yomi: "かのじょ", vi: "cô ấy; bạn gái",
      ham: "彼 (người kia) + 女 (nữ) — người nữ kia: cô ấy, cũng có nghĩa là bạn gái." },
    { w: "少女", hv: "THIẾU NỮ", yomi: "しょうじょ", vi: "thiếu nữ, cô bé",
      ham: "少 (ít tuổi) + 女 (con gái) — cô gái nhỏ tuổi." },
    { w: "長女", hv: "TRƯỞNG NỮ", yomi: "ちょうじょ", vi: "con gái cả",
      ham: "長 (lớn nhất) + 女 — người con gái lớn nhất." },
    { w: "女王", hv: "NỮ VƯƠNG", yomi: "じょおう", vi: "nữ hoàng",
      ham: "女 (nữ) + 王 (vua) — vua là phụ nữ." },
    { w: "女優", hv: "NỮ ƯU", yomi: "じょゆう", vi: "nữ diễn viên",
      ham: "女 + 優 (diễn viên) — diễn viên nữ." },
    { w: "男女", hv: "NAM NỮ", yomi: "だんじょ", vi: "nam nữ",
      ham: "男 (nam) + 女 (nữ) — cả nam và nữ." }
  ]
},

{
  k: "開", hv: "KHAI", bai: "Random 1", s: 12, lv: "N4",
  vi: "mở, mở ra; bắt đầu",
  on: "カイ", kun: "ひら-く / あ-く / あ-ける",
  cauTao: [
    { k: "門", ten: "Môn", vai: "bộ chính — cánh cổng" },
    { k: "一", ten: "Nhất", vai: "thanh gài cửa nằm ngang" },
    { k: "廾", ten: "Củng", vai: "hai bàn tay" }
  ],
  cachNho: "Hai tay 廾 nhấc thanh gài 一 ra khỏi cánh cổng 門 — cửa mở.",
  yNghia: "Mở (cửa, sách, tiệm: 開く, 開ける); mở đầu, bắt đầu (開始, 開会); mở mang, khai phá (開発).",
  viDu: [
    { w: "開始", hv: "KHAI THỦY", yomi: "かいし", vi: "bắt đầu",
      ham: "開 (mở) + 始 (bắt đầu) — mở màn cho một việc." },
    { w: "開発", hv: "KHAI PHÁT", yomi: "かいはつ", vi: "phát triển, khai thác",
      ham: "開 (mở mang) + 発 (phát ra) — mở ra cái mới: phát triển sản phẩm, khai thác vùng đất." },
    { w: "公開", hv: "CÔNG KHAI", yomi: "こうかい", vi: "công khai, công chiếu",
      ham: "公 (chung, mọi người) + 開 (mở) — mở ra cho mọi người xem." },
    { w: "開店", hv: "KHAI ĐIẾM", yomi: "かいてん", vi: "mở cửa hàng, khai trương",
      ham: "開 + 店 (tiệm) — tiệm mở cửa." },
    { w: "開会", hv: "KHAI HỘI", yomi: "かいかい", vi: "khai mạc",
      ham: "開 + 会 (buổi họp) — mở đầu buổi họp, sự kiện." },
    { w: "展開", hv: "TRIỂN KHAI", yomi: "てんかい", vi: "triển khai, diễn biến",
      ham: "展 (bày rộng ra) + 開 (mở) — mở rộng ra; cũng là diễn biến câu chuyện." },
    { w: "満開", hv: "MÃN KHAI", yomi: "まんかい", vi: "(hoa) nở rộ",
      ham: "満 (đầy) + 開 (mở, nở) — hoa nở hết cỡ. 桜が満開 = hoa anh đào nở rộ." },
    { w: "再開", hv: "TÁI KHAI", yomi: "さいかい", vi: "mở lại, tiếp tục lại",
      ham: "再 (lại) + 開 (mở) — mở lại sau khi dừng." }
  ]
},

{
  k: "発", hv: "PHÁT", bai: "Random 1", s: 9, lv: "N4",
  vi: "khởi phát, phát ra, xuất phát",
  on: "ハツ / ホツ", kun: "—",
  cauTao: [
    { k: "癶", ten: "Bát", vai: "bộ chính — hai chân bước ra, bắt đầu đi" },
    { k: "二", ten: "Nhị", vai: "phần giữa" },
    { k: "儿", ten: "Nhân", vai: "đôi chân người" }
  ],
  cachNho: "Hai bàn chân 癶 dang ra, đôi chân 儿 bật lên — lấy đà rồi xuất phát.",
  yNghia: "Bắt đầu đi, phát ra, nảy ra: xuất phát (出発), phát ra tiếng (発音), nảy ra cái mới (発明, 発見). Dạng gọn của 發.",
  viDu: [
    { w: "出発", hv: "XUẤT PHÁT", yomi: "しゅっぱつ", vi: "xuất phát, khởi hành",
      ham: "出 (ra) + 発 (bắt đầu đi) — rời đi. 発 đọc ぱつ sau っ." },
    { w: "発表", hv: "PHÁT BIỂU", yomi: "はっぴょう", vi: "công bố, thuyết trình",
      ham: "発 (phát ra) + 表 (bày ra) — đưa ra trước mọi người. Ở Nhật hay dùng cho thuyết trình, công bố kết quả." },
    { w: "発音", hv: "PHÁT ÂM", yomi: "はつおん", vi: "phát âm",
      ham: "発 (phát ra) + 音 (âm thanh) — cách phát ra tiếng." },
    { w: "開発", hv: "KHAI PHÁT", yomi: "かいはつ", vi: "phát triển, khai thác",
      ham: "開 (mở) + 発 (phát ra) — mở ra cái mới." },
    { w: "発見", hv: "PHÁT KIẾN", yomi: "はっけん", vi: "phát hiện",
      ham: "発 (phát ra) + 見 (thấy) — thấy được cái chưa ai thấy. Tiếng Việt nói 'phát hiện'." },
    { w: "発明", hv: "PHÁT MINH", yomi: "はつめい", vi: "phát minh",
      ham: "発 (nảy ra) + 明 (sáng tỏ) — nảy ra cái mới chưa từng có." },
    { w: "発展", hv: "PHÁT TRIỂN", yomi: "はってん", vi: "phát triển",
      ham: "発 (phát ra) + 展 (mở rộng) — lớn mạnh dần lên." },
    { w: "始発", hv: "THỦY PHÁT", yomi: "しはつ", vi: "chuyến tàu đầu tiên trong ngày",
      ham: "始 (bắt đầu) + 発 (xuất phát) — chuyến đầu tiên. Ngược lại: 終電 (chuyến cuối)." }
  ]
},

{
  k: "礼", hv: "LỄ", bai: "Random 1", s: 5, lv: "N3",
  vi: "lễ, lễ phép; cảm ơn; cúi chào",
  on: "レイ / ライ", kun: "—",
  cauTao: [
    { k: "礻", ten: "Thị", vai: "bộ chính — bàn thờ, thần linh" },
    { k: "乚", ten: "Ất", vai: "hình người quỳ gập mình" }
  ],
  cachNho: "Người 乚 quỳ gập mình trước bàn thờ 礻 — cúi lạy, giữ lễ.",
  yNghia: "Nghi lễ, phép lịch sự (礼儀, 失礼); cúi chào (一礼); lời / quà cảm ơn (お礼, 謝礼). Dạng gọn của 禮.",
  viDu: [
    { w: "失礼", hv: "THẤT LỄ", yomi: "しつれい", vi: "thất lễ, bất lịch sự",
      ham: "失 (mất) + 礼 (lễ) — mất phép lịch sự. 失礼します = xin phép (khi vào / rời phòng)." },
    { w: "礼儀", hv: "LỄ NGHI", yomi: "れいぎ", vi: "lễ nghi, phép lịch sự",
      ham: "礼 (lễ) + 儀 (nghi thức) — cách cư xử đúng phép." },
    { w: "無礼", hv: "VÔ LỄ", yomi: "ぶれい", vi: "vô lễ",
      ham: "無 (không có) + 礼 — không có lễ độ. 無 đọc ぶ." },
    { w: "朝礼", hv: "TRIỀU LỄ", yomi: "ちょうれい", vi: "buổi họp / chào cờ đầu giờ sáng",
      ham: "朝 (sáng) + 礼 (nghi lễ) — buổi tập trung đầu ngày ở trường, công ty Nhật." },
    { w: "婚礼", hv: "HÔN LỄ", yomi: "こんれい", vi: "hôn lễ",
      ham: "婚 (hôn nhân) + 礼 (lễ) — lễ cưới." },
    { w: "謝礼", hv: "TẠ LỄ", yomi: "しゃれい", vi: "tiền / quà cảm ơn, thù lao",
      ham: "謝 (cảm tạ) + 礼 — món tiền trả để cảm ơn." },
    { w: "礼拝", hv: "LỄ BÁI", yomi: "れいはい", vi: "lễ bái, đi lễ (nhà thờ)",
      ham: "礼 (lễ) + 拝 (lạy) — cầu nguyện, thờ phụng." }
  ]
},

{
  k: "初", hv: "SƠ", bai: "Random 1", s: 7, lv: "N4",
  vi: "ban đầu, đầu tiên, mới bắt đầu",
  on: "ショ", kun: "はじ-め / はじ-めて / はつ / うい",
  cauTao: [
    { k: "衤", ten: "Y", vai: "áo (dạng của 衣 khi nằm bên trái)" },
    { k: "刀", ten: "Đao", vai: "bộ chính — con dao" }
  ],
  cachNho: "Muốn may áo 衤 thì việc đầu tiên là cầm dao 刀 cắt vải — bước đầu tiên.",
  yNghia: "Lần đầu, ban đầu (初めて, 最初); mới học, sơ cấp (初級, 初心者). はつ đứng đầu từ = 'đầu tiên trong năm / trong đời' (初雪, 初恋). Câu đầu tiên học tiếng Nhật: 初めまして.",
  viDu: [
    { w: "最初", hv: "TỐI SƠ", yomi: "さいしょ", vi: "đầu tiên, lúc đầu",
      ham: "最 (nhất) + 初 (đầu) — cái đầu tiên nhất. Ngược lại: 最後 (cuối cùng)." },
    { w: "初級", hv: "SƠ CẤP", yomi: "しょきゅう", vi: "sơ cấp",
      ham: "初 (ban đầu) + 級 (cấp) — cấp độ mới bắt đầu." },
    { w: "初心者", hv: "SƠ TÂM GIẢ", yomi: "しょしんしゃ", vi: "người mới bắt đầu",
      ham: "初心 (lòng lúc mới bắt đầu) + 者 (người) — người mới học. Xe tập lái dán 初心者マーク." },
    { w: "当初", hv: "ĐƯƠNG SƠ", yomi: "とうしょ", vi: "ban đầu, lúc đầu",
      ham: "当 (lúc đó) + 初 (đầu) — vào lúc ban đầu: 当初の予定 = kế hoạch ban đầu." },
    { w: "初日", hv: "SƠ NHẬT", yomi: "しょにち", vi: "ngày đầu tiên",
      ham: "初 (đầu) + 日 (ngày) — ngày đầu của sự kiện, công việc." },
    { w: "初恋", hv: "SƠ LUYẾN", yomi: "はつこい", vi: "mối tình đầu",
      ham: "初 (lần đầu) + 恋 (yêu) — lần đầu biết yêu. 初 đọc はつ." },
    { w: "初雪", hv: "SƠ TUYẾT", yomi: "はつゆき", vi: "tuyết đầu mùa",
      ham: "初 (đầu tiên) + 雪 (tuyết) — trận tuyết đầu tiên của mùa đông." }
  ]
},

{
  k: "早", hv: "TẢO", bai: "Random 1", s: 6, lv: "N5",
  vi: "sớm, nhanh",
  on: "ソウ / サッ", kun: "はや-い",
  cauTao: [
    { k: "日", ten: "Nhật", vai: "bộ chính — mặt trời" },
    { k: "十", ten: "Thập", vai: "phần dưới — như ngọn cây, đường chân trời" }
  ],
  cachNho: "Mặt trời 日 vừa nhô lên khỏi ngọn cây 十 — trời còn sớm.",
  yNghia: "Sớm (về thời gian: 早い, 早朝) và nhanh, gấp (早速, 早口). Chú ý: 'nhanh về tốc độ' thường viết 速い; 早い là sớm.",
  viDu: [
    { w: "早朝", hv: "TẢO TRIỀU", yomi: "そうちょう", vi: "sáng sớm",
      ham: "早 (sớm) + 朝 (buổi sáng) — lúc trời vừa sáng." },
    { w: "早速", hv: "TẢO TỐC", yomi: "さっそく", vi: "ngay lập tức, liền",
      ham: "早 (sớm) + 速 (nhanh) — làm ngay không chờ. Hay mở đầu: 早速ですが… = xin vào việc luôn." },
    { w: "早退", hv: "TẢO THOÁI", yomi: "そうたい", vi: "về sớm (rời trường, công ty trước giờ)",
      ham: "早 (sớm) + 退 (lui ra) — rời đi sớm hơn giờ quy định." },
    { w: "早口", hv: "TẢO KHẨU", yomi: "はやくち", vi: "nói nhanh",
      ham: "早 (nhanh) + 口 (miệng) — miệng nói nhanh. 早口言葉 = câu nói lẹo lưỡi." },
    { w: "早期", hv: "TẢO KỲ", yomi: "そうき", vi: "giai đoạn sớm",
      ham: "早 (sớm) + 期 (thời kỳ) — 早期発見 = phát hiện sớm (bệnh)." },
    { w: "早急", hv: "TẢO CẤP", yomi: "さっきゅう", vi: "gấp, khẩn cấp",
      ham: "早 (sớm) + 急 (gấp) — cần làm sớm và gấp. Cũng đọc そうきゅう." }
  ]
}

);
