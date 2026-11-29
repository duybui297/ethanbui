/* Từ Hán — BÀI 1 (raw anh Duy gửi 29/11/2026, Claude bổ sung)
 * the     : số thẻ trong bộ thẻ của anh Duy
 * chuThem : chữ chưa có trong HAN_CHARS -> âm + nghĩa để hiện ở ô "Từng chữ"
 */
window.HAN_WORDS = window.HAN_WORDS || [];

window.HAN_WORDS.push(

{
  the: 1, w: "先生", hv: "Tiên sinh", yomi: "せんせい", bai: 1, lv: "N5",
  vi: "Thầy ơi / Cô ơi — thầy cô giáo; cũng dùng gọi bác sĩ, luật sư, nhà văn…",
  hamY: "先 (trước) + 生 (sinh ra) — người sinh ra trước, hiểu đời trước mình nên dạy được mình. Đây là cách GỌI người khác với sự kính trọng, nên không tự xưng mình là 先生; nói về nghề của mình thì dùng 教師.",
  cau: [
    { jp: "先生、質問があります。", yomi: "せんせい、しつもんがあります。", vi: "Thầy ơi, em có câu hỏi ạ." },
    { jp: "田中先生は日本語の先生です。", yomi: "たなかせんせいはにほんごのせんせいです。", vi: "Thầy Tanaka là giáo viên tiếng Nhật." }
  ]
},

{
  the: 2, w: "教師", hv: "Giáo sư", yomi: "きょうし", bai: 1, lv: "N4",
  vi: "Nghề nhà giáo / Giáo viên",
  chuThem: { "教": { hv: "GIÁO", vi: "dạy bảo" }, "師": { hv: "SƯ", vi: "thầy, người thầy" } },
  hamY: "教 (dạy) + 師 (thầy) — người thầy làm nghề dạy học. Là TÊN NGHỀ: dùng khi giới thiệu nghề nghiệp, còn gọi trực tiếp thì dùng 先生. Bẫy cho người Việt: âm Hán-Việt là 'giáo sư' nhưng nghĩa chỉ là giáo viên; giáo sư đại học tiếng Nhật là 教授.",
  cau: [
    { jp: "母は高校の教師です。", yomi: "はははこうこうのきょうしです。", vi: "Mẹ tôi là giáo viên cấp 3." },
    { jp: "将来、教師になりたいです。", yomi: "しょうらい、きょうしになりたいです。", vi: "Sau này tôi muốn làm giáo viên." }
  ]
},

{
  the: 3, w: "皆", hv: "Giai", yomi: "みな", bai: 1, lv: "N5",
  vi: "Mọi người, tất cả",
  chuThem: { "皆": { hv: "GIAI", vi: "tất cả, mọi" } },
  hamY: "Một chữ đứng riêng làm một từ. 比 (nhiều người đứng cạnh nhau) + 白 (nói ra) — ai nấy cùng cất tiếng: tất cả, mọi người. Thêm さん thành 皆さん (みなさん) lịch sự hơn, hay dùng khi chào cả lớp, cả phòng.",
  cau: [
    { jp: "皆、元気ですか。", yomi: "みな、げんきですか。", vi: "Mọi người khoẻ không?" },
    { jp: "皆で写真を撮りましょう。", yomi: "みなでしゃしんをとりましょう。", vi: "Mọi người cùng chụp ảnh nào." }
  ]
},

{
  the: 4, w: "学生", hv: "Học sinh", yomi: "がくせい", bai: 1, lv: "N5",
  vi: "Sinh viên (đại học, cao đẳng)",
  hamY: "学 (học) + 生 (người) — người đang đi học. Âm Hán-Việt là 'học sinh' nhưng ở Nhật 学生 chủ yếu chỉ SINH VIÊN đại học, cao đẳng. Học sinh cấp 2, cấp 3 là 生徒, tiểu học là 児童.",
  cau: [
    { jp: "私は大学の学生です。", yomi: "わたしはだいがくのがくせいです。", vi: "Tôi là sinh viên đại học." },
    { jp: "学生割引はありますか。", yomi: "がくせいわりびきはありますか。", vi: "Có giảm giá cho sinh viên không?" }
  ]
},

{
  the: 5, w: "生徒", hv: "Sinh đồ", yomi: "せいと", bai: 1, lv: "N4",
  vi: "Học sinh (cấp 2, cấp 3)",
  hamY: "生 (người học) + 徒 (người đi theo thầy) — trò nhỏ theo học thầy. Ở Nhật dùng cho học sinh trung học cơ sở và phổ thông (中学・高校); học sinh tiểu học gọi là 児童, sinh viên là 学生. Cũng dùng cho học viên lớp học thêm, lớp đàn.",
  cau: [
    { jp: "この学校には生徒が五百人います。", yomi: "このがっこうにはせいとがごひゃくにんいます。", vi: "Trường này có 500 học sinh." },
    { jp: "先生と生徒が教室で話しています。", yomi: "せんせいとせいとがきょうしつではなしています。", vi: "Thầy và trò đang nói chuyện trong lớp." }
  ]
},

{
  the: 6, w: "会社員", hv: "Hội xã viên", yomi: "かいしゃいん", bai: 1, lv: "N5",
  vi: "Nhân viên công ty",
  hamY: "会社 (công ty) + 員 (người thuộc nhóm) — người làm cho một công ty. Nói về NGHỀ chung chung, không cần nêu công ty nào: hay điền vào ô nghề nghiệp, hay trả lời 'bạn làm nghề gì?'.",
  cau: [
    { jp: "父は会社員です。", yomi: "ちちはかいしゃいんです。", vi: "Bố tôi là nhân viên công ty." },
    { jp: "会社員になって三年です。", yomi: "かいしゃいんになってさんねんです。", vi: "Tôi đi làm công ty được ba năm rồi." }
  ]
},

{
  the: 7, w: "社員", hv: "Xã viên", yomi: "しゃいん", bai: 1, lv: "N4",
  vi: "Nhân viên (của một công ty cụ thể)",
  hamY: "社 (công ty) + 員 (thành viên) — thành viên của công ty. Khác 会社員 ở chỗ thường gắn với một công ty cụ thể: トヨタの社員 (nhân viên Toyota), 新入社員 (nhân viên mới).",
  cau: [
    { jp: "山田さんはこの会社の社員です。", yomi: "やまださんはこのかいしゃのしゃいんです。", vi: "Anh Yamada là nhân viên của công ty này." },
    { jp: "新しい社員が三人入りました。", yomi: "あたらしいしゃいんがさんにんはいりました。", vi: "Có ba nhân viên mới vào làm." }
  ]
},

{
  the: 8, w: "医者", hv: "Y giả", yomi: "いしゃ", bai: 1, lv: "N5",
  vi: "Bác sĩ",
  hamY: "医 (chữa bệnh) + 者 (người) — người chữa bệnh. Cách nói thường ngày; giấy tờ trang trọng dùng 医師. Khi gọi trực tiếp bác sĩ thì gọi 先生.",
  cau: [
    { jp: "熱があるので、医者に行きます。", yomi: "ねつがあるので、いしゃにいきます。", vi: "Tôi bị sốt nên đi khám bác sĩ." },
    { jp: "兄は医者になりたいと言っています。", yomi: "あにはいしゃになりたいといっています。", vi: "Anh trai tôi nói muốn trở thành bác sĩ." }
  ]
},

{
  the: 9, w: "銀行員", hv: "Ngân hàng viên", yomi: "ぎんこういん", bai: 1, lv: "N5",
  vi: "Nhân viên ngân hàng",
  hamY: "銀行 (ngân hàng: 銀 tiền bạc + 行 hiệu buôn) + 員 (người làm) — người làm ở ngân hàng. Chú ý 行 đọc 'hàng' (hiệu buôn), không phải 'hành' (đi).",
  cau: [
    { jp: "兄は銀行員として働いています。", yomi: "あにはぎんこういんとしてはたらいています。", vi: "Anh trai tôi đang làm nhân viên ngân hàng." },
    { jp: "銀行員に口座の作り方を聞きました。", yomi: "ぎんこういんにこうざのつくりかたをききました。", vi: "Tôi hỏi nhân viên ngân hàng cách mở tài khoản." }
  ]
},

{
  the: 10, w: "研究者", hv: "Nghiên cứu giả", yomi: "けんきゅうしゃ", bai: 1, lv: "N4",
  vi: "Nhà nghiên cứu",
  hamY: "研 (mài giũa) + 究 (đi tới tận cùng) + 者 (người) — người mài một vấn đề tới tận đáy. 研究 là việc nghiên cứu, thêm 者 thành người làm việc đó — cùng cách ghép với 学者, 医者.",
  cau: [
    { jp: "彼女は大学で働く研究者です。", yomi: "かのじょはだいがくではたらくけんきゅうしゃです。", vi: "Cô ấy là nhà nghiên cứu làm việc ở trường đại học." }
  ]
},

{
  the: 11, w: "大学", hv: "Đại học", yomi: "だいがく", bai: 1, lv: "N5",
  vi: "Trường đại học",
  chuThem: { "大": { hv: "ĐẠI", vi: "lớn" } },
  hamY: "大 (lớn) + 学 (học) — bậc học lớn nhất. Người học ở đây là 学生; học tiếp lên cao học là 大学院.",
  cau: [
    { jp: "東京の大学で経済を勉強しています。", yomi: "とうきょうのだいがくでけいざいをべんきょうしています。", vi: "Tôi đang học kinh tế ở một trường đại học tại Tokyo." },
    { jp: "大学を卒業したら、日本で働きたいです。", yomi: "だいがくをそつぎょうしたら、にほんではたらきたいです。", vi: "Tốt nghiệp đại học xong tôi muốn làm việc ở Nhật." }
  ]
},

{
  the: 12, w: "病院", hv: "Bệnh viện", yomi: "びょういん", bai: 1, lv: "N5",
  vi: "Bệnh viện",
  hamY: "病 (bệnh) + 院 (khu nhà có tường bao) — khu nhà chữa bệnh. Phát âm びょういん (có ょ, kéo dài); đừng nhầm với 美容院 びよういん (tiệm làm tóc).",
  cau: [
    { jp: "病院は駅の近くにあります。", yomi: "びょういんはえきのちかくにあります。", vi: "Bệnh viện ở gần ga." },
    { jp: "明日、病院に行かなければなりません。", yomi: "あした、びょういんにいかなければなりません。", vi: "Ngày mai tôi phải đi bệnh viện." }
  ]
},

{
  the: 13, w: "電気", hv: "Điện khí", yomi: "でんき", bai: 1, lv: "N5",
  vi: "Điện; đèn điện",
  hamY: "電 (tia chớp, điện) + 気 (khí, năng lượng vô hình) — năng lượng điện. Đời thường hay dùng để chỉ cái đèn: 電気をつける / 消す = bật / tắt đèn.",
  cau: [
    { jp: "部屋の電気を消してください。", yomi: "へやのでんきをけしてください。", vi: "Hãy tắt đèn trong phòng." },
    { jp: "今月は電気代が高かったです。", yomi: "こんげつはでんきだいがたかかったです。", vi: "Tháng này tiền điện cao." }
  ]
},

{
  the: 14, w: "誰", hv: "Thùy", yomi: "だれ", bai: 1, lv: "N5",
  vi: "Ai",
  chuThem: { "誰": { hv: "THÙY", vi: "ai (để hỏi)" } },
  hamY: "Một chữ đứng riêng làm một từ. 言 (lời nói) + 隹 (con chim) — tiếng hỏi 'ai đó?'. Lịch sự hơn dùng どなた. Thêm か thành 誰か (ai đó), thêm も + phủ định thành 誰も…ない (không ai cả).",
  cau: [
    { jp: "あの人は誰ですか。", yomi: "あのひとはだれですか。", vi: "Người kia là ai vậy?" },
    { jp: "誰か来ましたか。", yomi: "だれかきましたか。", vi: "Có ai đến không?" }
  ]
},

{
  the: 15, w: "何歳", hv: "Hà tuế", yomi: "なんさい", bai: 1, lv: "N5",
  vi: "Bao nhiêu tuổi, mấy tuổi",
  chuThem: { "何": { hv: "HÀ", vi: "cái gì, bao nhiêu" } },
  hamY: "何 (bao nhiêu) + 歳 (tuổi) — hỏi tuổi. Hỏi người lớn, người không thân thì lịch sự hơn là おいくつですか. Trả lời: 二十歳 (はたち) là cách đọc đặc biệt cho 20 tuổi.",
  cau: [
    { jp: "お子さんは何歳ですか。", yomi: "おこさんはなんさいですか。", vi: "Con anh/chị mấy tuổi rồi?" },
    { jp: "何歳から日本語を勉強していますか。", yomi: "なんさいからにほんごをべんきょうしていますか。", vi: "Bạn học tiếng Nhật từ năm mấy tuổi?" }
  ]
}

);
