# Muội HSK — Học tiếng Trung HSK 1–6

🌐 https://ngthaovi271-svg.github.io/Mu-i-HSK/

Trang web tự học tiếng Trung từ con số 0: pinyin, nét chữ, bộ thủ và các bài học HSK 1–6
(HSK 1–3 theo trình tự giáo trình HSK 3.0 mới), kèm luyện viết theo thứ tự nét, bài tập và đề luyện thi.

## Chạy thử
Mở bằng một web server tĩnh bất kỳ (trang tải dữ liệu bằng `fetch`, nên không mở trực tiếp file):

```
python3 -m http.server 8000
```
rồi vào http://localhost:8000

Hoặc bật **GitHub Pages** (Settings → Pages → Deploy from branch → `main` / root).

## Cấu trúc
- `index.html` — khung trang · `css/app.css` — giao diện · `js/app.js` — logic
- `sw.js`, `manifest.webmanifest`, `icons/` — cài như ứng dụng, học offline
- `audio/` — bản ghi giọng đọc; `tools/audio/` — cách tạo lại
- `tests/smoke.mjs` — kiểm tra nhanh (`npm test`)
- Hướng dẫn cho Claude Code: `CLAUDE.md` · Kế hoạch triển khai: `PLAN.md`
- `data/course.js` — nội dung bài học, bộ thủ, pinyin
- `data/words-*.json` — danh sách từ HSK 3.0 theo cấp (7 = HSK 7–9)
- `data/s-*.json` — dữ liệu nét chữ cho hoạt ảnh thứ tự nét
- `vendor/hanzi-writer.min.js` — thư viện vẽ nét chữ

## Nguồn và giấy phép
- Bài học, giải thích, hội thoại, bài tập: tự biên soạn. HSK 1–3 sắp theo trình tự bài của 《新HSK教程》学练手册 1–3 (FLTRP); không chứa nội dung sao chép từ sách.
- Danh sách từ: [complete-hsk-vocabulary](https://github.com/drkameleon/complete-hsk-vocabulary) (MIT).
- Thư viện [Hanzi Writer](https://github.com/chanind/hanzi-writer) (MIT) — xem `vendor/HANZI-WRITER-LICENSE`.
- Dữ liệu nét chữ từ Make Me a Hanzi qua hanzi-writer-data (Arphic Public License) — xem `data/ARPHICPL.TXT`.
- Âm thanh bài học (`audio/`) là giọng đọc tổng hợp từ mô hình mã nguồn mở Matcha zh-baker (sherpa-onnx), dùng cho học tập phi thương mại.
- Nút audio sách trỏ tới thư mục Google Drive của chủ repo; audio không nằm trong repo.
