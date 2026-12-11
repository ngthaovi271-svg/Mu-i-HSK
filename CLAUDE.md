# CLAUDE.md — hướng dẫn cho Claude Code khi làm việc với repo Muội HSK

Chủ repo: Joyce (người Việt, mới học tiếng Trung, học tốt nhất qua **hình ảnh và âm thanh**).
Trả lời và viết giao diện bằng **tiếng Việt**. Ưu tiên giải thích ngắn, làm sẵn, không bắt cô ấy tự chạy lệnh phức tạp.

## Dự án là gì
Trang web tĩnh (không framework, không bước build) dạy tiếng Trung HSK 1–6 cho người Việt.
Triển khai bằng **GitHub Pages** từ nhánh `main`, thư mục gốc. Định tuyến bằng hash (`#bai-1-3`), nên không cần cấu hình server.

## Cấu trúc
| Đường dẫn | Nội dung |
|---|---|
| `index.html` | Khung trang, menu, modal. Ít logic. |
| `css/app.css` | Toàn bộ giao diện. Màu qua biến CSS `light-dark()`; `html[data-theme]` chọn sáng/tối. Màu thanh điệu `--t1`…`--t5`. |
| `js/app.js` | Toàn bộ logic (một khối `{…}`; hàm không lộ ra `window`). |
| `data/course.js` | Nội dung khoá học `window.C` (JSON đã format, sửa trực tiếp được). |
| `data/words-N.json` | Kho từ HSK 3.0 theo cấp `[chữ, pinyin, nghĩa, bộ]` (N=7 là HSK 7–9). |
| `data/s-*.json` | Dữ liệu nét chữ cho Hanzi Writer, tải theo nhu cầu; `C.meta.idx` cho biết chữ nằm ở file nào. |
| `audio/*.mp3` + `audio/index.json` | Bản ghi giọng đọc: `"câu": [pack, giây bắt đầu, độ dài]`. |
| `vendor/hanzi-writer.min.js` | Thư viện vẽ nét (MIT). |
| `sw.js`, `manifest.webmanifest`, `icons/` | PWA: học offline, cài lên màn hình điện thoại. |
| `tools/audio/` | Tạo lại âm thanh khi sửa nội dung (xem README trong đó). |
| `tests/smoke.mjs` | Mở mọi trang chính ở 2 cỡ màn hình, bắt lỗi JS và tràn ngang. |

### Dữ liệu một bài (`C.lv[n].L[i]`)
`t` tiêu đề Việt · `zh`/`zp` tên bài + pinyin · `goal` · `v` từ vựng (mỗi dòng `chữ|pinyin|loại|nghĩa|câu VD|pinyin VD|nghĩa VD`)
· `g[]` ngữ pháp `{t,f,d,u[],m[[sai,đúng,giải thích]],e[[zh,py,vi]],q[[câu có ___, [đáp án đúng trước,…], gợi ý]]}`
· `r` hội thoại `{k,t,s[[người nói,zh,py,vi]],q[[hỏi,[đúng trước,…]]]}` · `o` bài sắp xếp câu · `w` chữ luyện viết
· `f` (HSK 1–3) mục "Tiểu Ngữ giảng đường" `{k,t,d,n,x[[nhãn,"từ cách nhau dấu cách"]]}`.
Đáp án đúng luôn đứng **đầu mảng** (giao diện tự xáo trộn).

## Âm thanh — phần quan trọng nhất
- `say(text)`: thử bản ghi (WebAudio cắt đoạn trong pack) → HTML `<audio>` → giọng máy (speechSynthesis) → thông báo.
- Chế độ **đọc chậm** dùng `<audio>` với `playbackRate .7` + `preservesPitch` để không méo thanh điệu. Đừng dùng `AudioBufferSourceNode.playbackRate` (làm méo cao độ).
- **Phòng phát âm** (`pronModal`): đo cao độ bằng YIN (`f0`), vẽ trên thang Chao 1–5, ghi âm bằng MediaRecorder (cần HTTPS + quyền micro).
- Sửa/thêm câu tiếng Trung ⇒ câu đó chưa có bản ghi (vẫn phát bằng giọng máy). Chạy `npm run audio:check` để xem pack nào cần tạo lại; quy trình trong `tools/audio/README.md`.
- Pinyin được tô màu tự động cho phần tử có class `py` (và `.line .p`) qua MutationObserver — chỉ cần thêm class `py`.

## Quy tắc khi sửa
- Giữ **không có bước build**: không thêm bundler/framework. Thư viện ngoài thì copy vào `vendor/` kèm giấy phép.
- Giữ màu pastel vàng–hồng, font Baloo 2 / Nunito / Noto Serif SC, cả chế độ sáng và tối phải đọc rõ.
- Mỗi lần deploy thay đổi `index.html`, `css/`, `js/`, `data/`: **tăng `VERSION` trong `sw.js`**. Đổi âm thanh: tăng `ASSETS`.
- Trước khi commit: `npm test` phải in "Tất cả trang OK".
- Nội dung bài học do Claude biên soạn theo **trình tự** giáo trình 《新HSK教程》; **không chép** chữ, bài khoá, audio từ sách. Không nhúng file audio sách vào repo.
- Không lưu tiến độ lên server: tiến độ nằm trong `localStorage` (khóa `hh-*`).

## Lệnh
```
npm run serve        # xem thử ở http://localhost:8000
npm i -D playwright && npx playwright install chromium   # một lần
npm test             # kiểm tra nhanh
npm run audio:check  # câu nào chưa có bản ghi
```
