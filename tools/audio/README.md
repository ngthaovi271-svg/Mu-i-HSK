# Âm thanh Muội HSK

Mọi câu/từ có bản ghi nằm trong `audio/<pack>.mp3` (nhiều câu nối nhau) và `audio/index.json`
ghi `"câu": [pack, giây_bắt_đầu, độ_dài]`. Câu nào chưa có bản ghi thì trang tự dùng giọng đọc của máy.

Giọng đọc: mô hình mã nguồn mở **Matcha zh-baker** + vocoder **Vocos 22 kHz** chạy offline bằng
[sherpa-onnx](https://github.com/k2-fsa/sherpa-onnx). Dữ liệu huấn luyện (Biaobei/Baker) chỉ cho phép
dùng **phi thương mại** → không bán trang hay nội dung âm thanh này.

## Khi sửa nội dung bài học
1. `node tools/audio/collect_texts.cjs` → liệt kê pack có câu mới chưa có bản ghi.
2. Tải mô hình một lần vào `tools/audio/models/` (thư mục này bị .gitignore):
   - https://github.com/k2-fsa/sherpa-onnx/releases/download/tts-models/matcha-icefall-zh-baker.tar.bz2 (giải nén)
   - https://github.com/k2-fsa/sherpa-onnx/releases/download/vocoder-models/vocos-22khz-univ.onnx
3. `pip install sherpa-onnx soundfile numpy` và cài `ffmpeg`.
4. `python3 tools/audio/build_audio.py --stale`
5. Tăng `ASSETS` trong `sw.js` rồi commit `audio/`.
