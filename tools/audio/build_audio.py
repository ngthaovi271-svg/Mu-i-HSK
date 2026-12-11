"""Tạo lại các pack âm thanh (audio/<pack>.mp3) và cập nhật audio/index.json.

Cách dùng (từ thư mục gốc repo, sau khi chạy collect_texts.cjs):
    python3 tools/audio/build_audio.py l1-3 l1-4      # chỉ tạo lại các pack này
    python3 tools/audio/build_audio.py --stale        # tự tìm pack có câu chưa có bản ghi
Cần: pip install sherpa-onnx soundfile numpy ; ffmpeg ; mô hình trong tools/audio/models/ (xem README.md).
"""
import json, os, subprocess, sys, numpy as np, soundfile as sf, sherpa_onnx, tempfile
HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.dirname(os.path.dirname(HERE))
M = os.path.join(HERE, 'models'); D = os.path.join(M, 'matcha-icefall-zh-baker') + '/'
cfg = sherpa_onnx.OfflineTtsConfig(
    model=sherpa_onnx.OfflineTtsModelConfig(matcha=sherpa_onnx.OfflineTtsMatchaModelConfig(
        acoustic_model=D + 'model-steps-3.onnx', vocoder=os.path.join(M, 'vocos-22khz-univ.onnx'),
        lexicon=D + 'lexicon.txt', tokens=D + 'tokens.txt', dict_dir=D + 'dict'), num_threads=4),
    rule_fsts=D + 'phone.fst,' + D + 'date.fst,' + D + 'number.fst')
tts = sherpa_onnx.OfflineTts(cfg); SR = tts.sample_rate
T = json.load(open(os.path.join(HERE, 'texts.json')))
IDXP = os.path.join(ROOT, 'audio', 'index.json'); idx = json.load(open(IDXP))
norm = lambda s: ''.join(s.split())
args = sys.argv[1:]
packs = [p for p in T if any(norm(t) not in idx for t in T[p])] if args == ['--stale'] else args
if not packs: sys.exit('Không có pack nào cần tạo. Truyền tên pack (vd l1-3) hoặc --stale.')
GAP = np.zeros(int(SR * .35), 'float32'); LEAD = np.zeros(int(SR * .2), 'float32')
for p in packs:
    for k in [k for k, v in idx.items() if v[0] == p]: del idx[k]   # xoá mốc cũ của pack
    parts = [LEAD]; pos = len(LEAD)
    for t in T[p]:
        s = norm(t); short = len(s) <= 2
        y = np.asarray(tts.generate(s, sid=0, speed=0.75 if short else 0.9).samples, 'float32')
        if not len(y): continue
        y = y / (np.abs(y).max() or 1) * 0.85
        if short: y = np.concatenate([y, np.zeros(int(SR * .08), 'float32')])
        idx[s] = [p, round(pos / SR, 3), round(len(y) / SR, 3)]
        parts += [y, GAP]; pos += len(y) + len(GAP)
    with tempfile.NamedTemporaryFile(suffix='.wav') as w:
        sf.write(w.name, np.concatenate(parts), SR)
        subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', w.name, '-ac', '1', '-ar', '22050',
                        '-codec:a', 'libmp3lame', '-b:a', '40k', os.path.join(ROOT, 'audio', p + '.mp3')], check=True)
    json.dump(idx, open(IDXP, 'w'), ensure_ascii=False, separators=(',', ':'))
    print('xong', p, len(T[p]), 'câu', flush=True)
print('Nhớ tăng ASSETS trong sw.js để máy người học tải bản âm thanh mới.')
