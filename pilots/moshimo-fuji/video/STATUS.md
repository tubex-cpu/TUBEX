# 動画制作の状況：もしも富士山が噴火したら

## 第1版（2026-11-30 制作中）
- 台本：`../03_script.md`（30場面＝章0〜29、章30＝エンドカード）。ナレーションは生成済み（`/home/user/work_neko/out_fuji/timeline.json`・`narration.wav`、VOICEVOX 玄野武宏、247行、全24分00秒。概要欄に「VOICEVOX:玄野武宏」必須）
- 録音の前の数字の確認（2026-11-30）：原文を開けなかった数字（3時間後・1時間で横浜・2日後5cm・新宿約10cm・ドーム約100杯／約400杯・がれきの約10倍・約515万人）は語りとテロップから外した（`../03_script.md` 制作メモ「2026-11-30 録音前の確認の結果」、`../01_research.md` 末尾）
- 読み：`read_fuji.json`（首都高に＝シュトコー、米の取れ高・米が＝こめ、百石＝ひゃっこく、吸い込み口＝すいこみぐち）。共有の `narration.py` に、環境変数 `NEKO_READ` で企画ごとの読みを足す処理を追加（ほかの企画には影響なし）
- 作り方：猫回の仕組み（`pilots/moshimo-neko-meow/video/`）を環境変数で切り替え。南海トラフの部品とカット（`pilots/moshimo-nankai/video/nk.py`・ns1〜ns4）をそのまま使い、その上に `fj.py` を足す
  - 部品 `fj.py`：降る灰 `ashfall`、積もった灰の色 `ashify`、灰の空 `ash_sky`／`darken`、舞い上がる灰 `ash_gust`、富士山 `fuji`（雪・宝永火口）、噴火 `eruption`（白い雲のような噴煙が湧き上がり柱になる）、関東の地図 `kanto_map`（land.geojson から描く模式図、灰の帯 `map_plume`、酒匂川）、通勤電車・高架・踏切・首都高・救急車・ライトをつけた車、碍子と火花、発電所、灰の袋・青いシートの山、掃除車・ホイールローダ、スマホの画面（架空の表示）、江戸の町・お城・小判・むしろ旗、軽い高層ビル `tw`
  - カット `fs1.py`（章0〜10）・`fs2.py`（章11〜20）・`fs3.py`（章21〜30）、カット表 `shots_fuji.py`（206カット）、テロップ `telops_fuji.py`
  - 試し描画：`bash test_cuts.sh <カット名> ...`（640×360・3コマ、`$NEKO_OUT/test/$SHEET.png`）
- 通し描画：`JOBS=3 nohup setsid bash run_fuji.sh > /home/user/work_neko/out_fuji/run.log 2>&1 < /dev/null &` と `nohup setsid bash finish_fuji.sh > /home/user/work_neko/out_fuji/finish.log 2>&1 < /dev/null &`
  - 止まったら同じ2行をもう一度（できたカット seg/*.mp4 は飛ばして続きから）
  - 完成：`../outputs/fuji_v1_full_1080p.mp4`・`../outputs/fuji_v1_preview_720p.mp4`（git に入れない）
  - エンドカードの読み上げ「見てみたい「もしも」があったら、コメントで教えてください。」は `endcard_voice.py` が音声と字幕で足す（音量はナレーションと同じ倍率）
- 章の見出しが画面に収まるよう、`run_fuji.sh` が4つのラベルを短くする（章20「1週間後　御殿場・小山町」、章24「噴火のあと　ふもとの谷」、章25「三百年前　富士山のふもと」、章26「翌年の夏　足柄平野」）
- 描かないもの（方針）：遺体・けが人・燃える建物。つぶれる家は人のいない家として。死者数・確率・予言・日付のテロップは出さない
- 架空の表示：出発ロビーの「欠航」（便名・行き先は架空、画面に「※ 架空の表示」）、スマホの「発信できません」「送信中…」「圏外」
- 回想（江戸・宝永のふもと・小田原・足柄平野・吉宗と休愚）は和紙のような色（`tint_all('washi')`）、東日本大震災の日は色を落とす

## 台本の映像指定から変えたところ・弱いところ（試し描画 640×360 で確認、2026-11-30）
- 「新宿のコンビニの棚が早回しで空になる」は、棚の品物を順に消す（人の手で取る動きはない）
- 下水の管の断面（fSewerShare・fPipeMud）は板を重ねた模式図で、管らしさが弱い
- トンネルの線路脇を歩く乗客（fTrackWalk）は暗く、人がほとんど見えない
- 酒匂川（fSakawa）・足柄平野（fSummer〜fFloodYears）は低い角度で、川の帯が細く見えにくい。小田原の城・江戸城は箱を重ねた簡略形
- 公園が灰の山で埋まる上空のカット（fParksFill）は、青いシートの山が小さい
- 関東の地図は land.geojson（粗い海岸線）から描いた模式図。灰の帯は半透明の円を並べたもの
- 人は猫回からの共通の簡略な人形。灰をかぶった頭は白い帽子のように見える
- 「15日間」は台本の決めごと（物語の設定）として語る（「噴火から十五日後」）
- 台本の Google ドキュメント（社長の閲覧用）は、この日の数字の削除がまだ反映されていない（このセッションでは編集していない）

## v6：全チャンネル共通の動画の演出ルール（2026-11-30）
社長指示（2026-11-30）`docs/動画の演出ルール.md` に合わせ、第1版から v6 で作る（旧方式の途中の描画 46 カットは捨てた）。ナレーション（timeline.json・narration.wav）は作り直さない。
- 仕組みは南海トラフと同じ（`pilots/moshimo-nankai/video/STATUS.md`「第2版（v6）」）：3D は文字なしで `$NEKO_OUT/clean/` に描き、字幕（1行・白文字＋黒の太いフチ）・強調テロップ・数字の図解（カウントアップ）・自作イラストは `overlay.py` で重ねる
- 企画の設定 `ovl_fuji.py`：強調テロップ 61（1分あたり約2.5）、図解 22、画像の枠 14（自作イラスト。場面は `../08_ai_images.md`）
- 通し制作：`make_v6.sh`
  - 3D：`JOBS=3 nohup setsid bash make_v6.sh clean > /home/user/work_neko/out_fuji/v6_clean.log 2>&1 < /dev/null &`（できたカットは飛ばす）
  - 仕上げ：`nohup setsid bash make_v6.sh finish > /home/user/work_neko/out_fuji/v6_finish.log 2>&1 < /dev/null &` → `../outputs/fuji_v1_full_1080p.mp4`・`fuji_v1_preview_720p.mp4`
  - テロップやイラストを直したら：`REDO=1 bash make_v6.sh ovl > /home/user/work_neko/out_fuji/v6_ovl.log 2>&1`
- 2026-11-30 南海トラフの 3D のあとに続けて描く（206カット・約3.5万コマ）。3D の終わりの見込み 23:30 UTC ごろ、完成版 12/1 00:30 UTC ごろ（09:30 JST ごろ）
- 2026-11-30 社長指示で差し替え（南海トラフと同じ。`pilots/moshimo-nankai/video/STATUS.md`）：AI 画像の 14 枠 → Remotion の自作イラスト・アニメーション（`video/src/v6/illusFuji.tsx` の f01〜f14、江戸の場面は絵巻風、左下の（AI）表示なし）。強調テロップは6つの型で使い分け（21-2「噴火が終わりました」は「噴火から15日後」をカウント）。61 個の内訳：icon 17・stamp 16・warn 9・title 8・map 6・question 5。イラスト・テロップは描き済み（13:20 UTC）
