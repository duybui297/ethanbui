/* Chữ Hán & Từ Hán — BÀI MẪU (bai: 0)
 * Dữ liệu mẫu để xem giao diện. Khi anh Duy gửi bài thật, mỗi bài là một file
 * data-han-baiNN.js cùng shape này, khai báo trong index.html + test.js.
 *
 * HAN_CHARS — chữ Hán
 *   k     : chữ (shinjitai)
 *   hv    : âm Hán-Việt (đáp án chuẩn, VIẾT HOA)     alt: các âm khác cũng chấp nhận
 *   vi    : nghĩa — câu raw anh gửi (hiện làm gợi ý ở Dạng 2)
 *   bai   : số bài anh gửi (0 = bài mẫu)
 *   s     : số nét        lv: cấp N ước lượng
 *   on/kun: cách đọc
 *   cauTao: [{ k, ten, vai }] — thành phần; k trùng bộ thủ thì tự gắn link sang bài bộ thủ
 *   cachNho, yNghia
 *   viDu  : [{ w, hv, yomi, vi, ham }] — từ ghép chứa chữ này (3–10)
 *
 * HAN_WORDS — từ Hán
 *   w, hv, yomi, vi (câu raw anh gửi), bai, lv
 *   hamY  : vì sao ghép các chữ lại ra nghĩa này
 *   cau   : [{ jp, yomi, vi }] — câu ví dụ (1–3)
 *   (nghĩa từng chữ lấy tự động từ HAN_CHARS; chữ chưa có trong HAN_CHARS thì ghi ở chuThem)
 */
window.HAN_CHARS = window.HAN_CHARS || [];
window.HAN_WORDS = window.HAN_WORDS || [];

window.HAN_CHARS.push(

{
  k: "現", hv: "HIỆN", bai: 0, s: 11, lv: "N3",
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
  k: "在", hv: "TẠI", bai: 0, s: 6, lv: "N3",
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
      ham: "不 (không) + 在 (có mặt) — không có ở đó." },
    { w: "滞在", hv: "TRỆ TẠI", yomi: "たいざい", vi: "lưu trú, ở lại (một thời gian)",
      ham: "滞 (đọng lại, trì trệ) + 在 (ở) — dừng lại ở một nơi một thời gian, như khi đi du lịch." },
    { w: "在庫", hv: "TẠI KHỐ", yomi: "ざいこ", vi: "hàng tồn kho",
      ham: "在 (đang có) + 庫 (kho) — hàng còn đang nằm trong kho." },
    { w: "所在", hv: "SỞ TẠI", yomi: "しょざい", vi: "nơi ở, vị trí",
      ham: "所 (chỗ) + 在 (ở) — chỗ mà một thứ đang nằm. Tiếng Việt cũng có 'sở tại'." },
    { w: "在学", hv: "TẠI HỌC", yomi: "ざいがく", vi: "đang theo học",
      ham: "在 (đang ở trong) + 学 (trường học) — vẫn đang là học sinh, sinh viên của trường." },
    { w: "在日", hv: "TẠI NHẬT", yomi: "ざいにち", vi: "(người) đang sống ở Nhật",
      ham: "在 (đang ở) + 日 (Nhật Bản) — như 在日ベトナム人: người Việt đang sống ở Nhật." }
  ]
}

);

window.HAN_WORDS.push(

{
  w: "現在", hv: "Hiện tại", yomi: "げんざい", bai: 0, lv: "N4",
  vi: "Là khoảnh khắc ngay bây giờ, những gì đang tồn tại và diễn ra trực tiếp ngay trước mắt chúng ta.",
  hamY: "現 là thứ đang hiện ra trước mắt, 在 là thứ đang có mặt ở đó. Ghép lại: cái đang hiện diện ngay lúc này — chính là 'bây giờ'. Trang trọng hơn 今 (いま), hay gặp trong văn viết, tin tức, thông báo.",
  cau: [
    { jp: "現在、東京に住んでいます。", yomi: "げんざい、とうきょうにすんでいます。",
      vi: "Hiện tại tôi đang sống ở Tokyo." },
    { jp: "現在の時刻は午後三時です。", yomi: "げんざいのじこくはごごさんじです。",
      vi: "Thời gian hiện tại là 3 giờ chiều." }
  ]
}

);
