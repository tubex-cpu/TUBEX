# chikyu-001-ocean ｜ 海底に亀裂があるのに、なぜ海は空にならないのか

「地球の事情」向け。制作指示書 `ClaudeCode_Ocean.md`（社長指示 2027-01-02）に基づく独自作品。**公開はしていない。**

## 置き場所（指示書の名前 → このリポジトリ）

| 指示書 | 実際の場所 |
|---|---|
| 台本の元データ（唯一の正） | `episodes/chikyu-001-ocean/script.json` |
| script/narration.md | `episodes/chikyu-001-ocean/script/narration.md`（自動生成） |
| data/shots.json・assets.csv・claims.csv | `episodes/chikyu-001-ocean/data/` |
| public/assets | `video/public/episodes/chikyu-001-ocean/` |
| src/scenes | `video/src/ocean/`（`views/*.tsx` が各場面、`sections.tsx` が海嶺・沈み込み・総括の断面図、`kit.tsx` が共通部品） |
| out | `episodes/chikyu-001-ocean/out/`（mp4 は git 管理外。`ocean-ja.srt`・`credits.md` は管理） |
| qc | `episodes/chikyu-001-ocean/qc/` |
| 軽量版（git に入れる確認用） | `episodes/chikyu-001-ocean/preview.mp4` |

## 再レンダー手順

```bash
# 0. 初回だけ：音声エンジン（無料）と依存
apt-get install -y open-jtalk open-jtalk-mecab-naist-jdic hts-voice-nitech-jp-atr503-m001 ffmpeg
cd video && npm ci && cd ..

# 1. 文言・読み・間を変える → script.json を直す（[[名前]] は図の合図。読み上げない）
# 2. 音声・字幕・タイムラインを作り直す（--no-audio なら合図と字幕だけ更新）
python3 video/scripts/build_timeline.py chikyu-001-ocean

# 3. 機械検査
python3 video/scripts/qc_ocean.py

# 4. 確認用の静止画（ショット単位）／区間レンダー
cd video
node scripts/render_ocean.mjs --shot s05,s14 --every 90 --scale 0.5
node scripts/render_ocean.mjs --video --from 0 --to 960 --scale 0.5 --name opening31.mp4

# 5. 本番
node scripts/render_ocean.mjs --video            # out/ocean-ja.mp4（字幕入り）
node scripts/render_ocean.mjs --video --clean    # out/ocean-clean.mp4（下段字幕なし）
cd .. && python3 video/scripts/qc_ocean.py --video --sheets   # 出力の検査と一覧画像

# 6. 軽量版
ffmpeg -y -i episodes/chikyu-001-ocean/out/ocean-ja.mp4 -vf scale=960:-2 -c:v libx264 -crf 30 -preset slow \
  -c:a aac -b:a 64k -ac 1 episodes/chikyu-001-ocean/preview.mp4
```

地図・地球・質感の画像を作り直すとき：Natural Earth の `HYP_LR_SR_OB_DR.tif`（パブリックドメイン）を取得して
`python3 video/scripts/make_ocean_assets.py <tif のパス>`。

## 仕組みのメモ
- 時間はすべて確定音声から決まる。`build_timeline.py` が文単位で合成 → 絶対フレーム（`round(秒×30)`、開始含む・終了含まない）→ `data/shots.json`。
- 図の動きは `useCurrentFrame` と固定シードだけで決まる（乱数・CSS アニメなし）。音声マスターはルートに1本。
- 色と記号の約束：冷たい水＝水色の丸／熱水＝橙の矢印／鉱物に入った水＝緑のひし形（全場面共通）。
