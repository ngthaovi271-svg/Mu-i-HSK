# Kế hoạch đưa Muội HSK lên mạng bằng Claude Code

Mục tiêu: trang chạy công khai tại **https://ngthaovi271-svg.github.io/Mu-i-HSK/**, mở được trên điện thoại,
cài như một ứng dụng, học được cả khi mất mạng, và ghi âm luyện phát âm được.

Tổng thời gian: khoảng 30–45 phút cho lần đầu.

---

## Bước 0 — Chuẩn bị (1 lần)
- [ ] Có **Claude Code**: dùng tab **Code** trong ứng dụng Claude trên máy tính, hoặc bản dòng lệnh (`npm install -g @anthropic-ai/claude-code`).
- [ ] Máy có **Git**, **Node.js 18+** và **Python 3** (Claude Code sẽ kiểm tra giúp và hướng dẫn cài nếu thiếu).
- [ ] Đăng nhập GitHub tài khoản **ngthaovi271-svg**. Repo `Mu-i-HSK` đã tạo sẵn (đang trống).

## Bước 1 — Mở thư mục dự án trong Claude Code
1. Tải file `muoi-hsk-repo.zip`, giải nén ra một thư mục, ví dụ `Documents/muoi-hsk`.
2. Mở Claude Code **trong đúng thư mục đó**. Claude Code sẽ tự đọc `CLAUDE.md` để hiểu dự án.
3. Dán câu lệnh sau:

> Đọc CLAUDE.md và PLAN.md. Kiểm tra máy đã có git, node, python chưa. Cài playwright rồi chạy `npm test`.
> Nếu mọi trang OK thì khởi tạo git, commit toàn bộ với lời nhắn "Muội HSK bản đầu tiên",
> và đẩy lên https://github.com/ngthaovi271-svg/Mu-i-HSK.git nhánh main. Nếu cần đăng nhập GitHub, hướng dẫn tôi từng bước.

Claude Code sẽ hỏi trước khi chạy lệnh; bạn bấm cho phép. Lần đầu đẩy lên có thể cần `gh auth login` để đăng nhập GitHub.

## Bước 2 — Bật GitHub Pages
Dán tiếp:

> Bật GitHub Pages cho repo này từ nhánh main, thư mục gốc (dùng lệnh gh nếu được, không thì hướng dẫn tôi bấm trên web).
> Đợi trang chạy rồi mở thử đường link và báo lại.

Hoặc tự làm trên web: repo → **Settings → Pages → Source: Deploy from a branch → main / (root) → Save**.
Sau 1–3 phút, trang có ở https://ngthaovi271-svg.github.io/Mu-i-HSK/

## Bước 3 — Kiểm tra sau khi lên mạng
- [ ] Trang chủ, Pinyin, một bài HSK 1 mở được; bấm loa nghe được.
- [ ] Bật 🐢 **Đọc chậm** → giọng chậm nhưng không trầm/méo.
- [ ] Mở **Phòng phát âm** (nút 〰) → bấm **Ghi âm** → trình duyệt hỏi quyền micro → cho phép → thấy đường màu xanh của bạn.
- [ ] Trên điện thoại: Chrome → menu ⋮ → **Thêm vào màn hình chính** (iPhone: Safari → Chia sẻ → Thêm vào MH chính).
- [ ] Học vài bài, tắt mạng, mở lại → các bài đã mở vẫn chạy và vẫn có tiếng.

## Bước 4 — Hai việc cần quyết định trước khi chia sẻ link rộng rãi
1. **Audio sách (Google Drive).** Mỗi bài HSK 1–3 có hộp "Audio sách" trỏ vào thư mục Drive của bạn.
   Audio này thuộc bản quyền nhà xuất bản. Khuyên dùng: để thư mục Drive ở chế độ **Hạn chế** (chỉ bạn mở được) —
   link vẫn chạy cho bạn, người khác thì không. Nếu muốn bỏ hẳn hộp này khỏi trang công khai, nhờ Claude Code:
   > Ẩn hộp Audio sách (audioBox) khỏi trang, chỉ hiện khi URL có ?toi=1.
2. **Giấy phép.** Giọng đọc tổng hợp từ dữ liệu chỉ cho phép dùng **phi thương mại** → trang để học miễn phí thì ổn,
   không bán khoá học kèm âm thanh này.

## Bước 5 — Những lần cập nhật sau
Mỗi khi muốn sửa gì, mở Claude Code trong thư mục dự án và nói yêu cầu. Kết thúc bằng:

> Chạy npm test, tăng VERSION trong sw.js, commit và push.

Trang tự cập nhật sau 1–3 phút. Điện thoại có thể cần mở lại app 2 lần để nhận bản mới.

---

## Đã tối ưu trong gói này
- Tách `index.html` (100 KB) thành `index.html` + `css/app.css` + `js/app.js` → dễ sửa, trình duyệt lưu đệm tốt hơn.
- `data/course.js` được format lại để sửa nội dung bài học trực tiếp.
- **PWA**: biểu tượng app, `manifest.webmanifest`, `sw.js` (lưu đệm bài học + âm thanh đã nghe để học offline).
- Thẻ mô tả SEO và ảnh xem trước khi gửi link qua Zalo/Messenger.
- `tests/smoke.mjs`: mở 12 trang chính ở cỡ máy tính và điện thoại, báo lỗi JS hoặc vỡ bố cục (hiện tại: tất cả OK).
- `tools/audio/`: quy trình tạo lại giọng đọc khi thêm câu mới, chỉ dùng đường dẫn trong repo.
- `CLAUDE.md`: mô tả cấu trúc, dữ liệu, quy tắc âm thanh để Claude Code sửa đúng ngay từ đầu.

## Lộ trình nâng cấp tiếp theo (dán từng câu cho Claude Code khi muốn làm)
1. **Âm Hán Việt + cụm từ hay đi kèm** cho kho từ HSK 1:
   > Thêm cột âm Hán Việt và 3–5 cụm từ hay đi kèm cho từng từ trong data/words-1.json, hiển thị trong Kho từ. Đánh dấu rõ là Claude biên soạn để tôi kiểm tra.
2. **Pinyin dưới mảnh từ** trong bài Sắp xếp câu:
   > Trong bài sắp xếp câu (l.o), hiện pinyin tô màu thanh dưới mỗi mảnh từ, có nút bật/tắt.
3. **Ôn tập ngắt quãng (SRS)**: mỗi ngày tự đưa ra 20 từ đến hạn ôn dựa trên lịch sử thuộc/chưa thuộc.
4. **Âm thanh cho kho từ HSK 4–6** (hiện dùng giọng máy): chạy `tools/audio` cho pack `w4`–`w6` (~5.000 từ, thêm ~25 MB).
5. **Tên miền riêng** (ví dụ muoihsk.vn): mua tên miền, nhờ Claude Code thêm file `CNAME` và hướng dẫn trỏ DNS.
6. Đổi tên repo thành `muoi-hsk` cho link đẹp hơn (GitHub tự chuyển hướng link cũ).
