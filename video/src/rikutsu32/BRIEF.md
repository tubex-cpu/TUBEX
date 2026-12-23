# 032「クリスマスの夜、女性が会いたくなる男」場面づくりの共通ルール

作るのは担当の `scenes/*.tsx` だけ（`export const SCENES: Scene[]`）。今あるのは仮の中身なので全部書き換える。core.tsx・set.tsx・Chapter32.tsx・Fixed.tsx・Root.tsx・台本・音声・時間割は変えない（直すべき点は報告する）。git の commit／push はしない（親がまとめて行う）。

## 読むもの
- `episodes/rikutsu-032-christmas-night/03_script_source.txt`（台本の全体）と `video/partK_timeline.json`（K＝章。行の id・開始・終了・字幕）
- `video/src/rikutsu32/core.tsx`（clock・Label・Telop32・Dim32・Cam）、`set.tsx`（Town・Room・Cafe・Tree・Cake・Chicken・Mug・Phone・Snow・Person・Talk・Bubble・HeadView・Foot）、`../rikutsu28/cast.tsx`（Person・Talk・Bubble28・HeadView の引数）
- 書き方の見本：`../rikutsu28/scenes/Part5.tsx`（先頭170行ほど）、章の扉の見本も同じ

## 映像
- 1920×1080・30fps。動きは `useT(o)` の秒だけから計算する（CSSアニメーション・乱数・Date 禁止）。時刻は `clock(K)` の L／E／K で台本の言葉から引き、秒の直書きはしない
- 場面は6〜14秒ごとに切り替える。同じ構図・同じ背景の使い回しは続けない。4秒以上なにも動かない時間を作らない
- 絵は台本の「誰が・どこで・何をして・何が起きるか」をそのまま見せる。抽象的な記号だけで済ませない。音を消しても内容が分かること
- 人物は棒人間（Person）だけ。顔・口・髪型などを足さない。男＝MAN28、女＝WOMAN28。選ばれる男だけ金色（#ffe2a8）にしてよい
- LINE の画面は Talk か Phone で、台本の文をそのまま読める大きさで出す（自分＝男が送る側なら me: true。誰のスマホかを name で正しく）
- 字幕（下から y 960〜1040）と左上の章ラベル（y 40〜80）に、絵の要素や文字を重ねない。文字どうし・人物の顔と文字も重ねない。文字は画面からはみ出させない
- 明るい絵が字幕の後ろに来るときは Foot を最後に置く。色は theme の C（紺・深紅・金・クリーム・橙）の範囲
- 強調テロップ Telop32 は1分に2〜3回、1回3秒前後、2行まで。同じ章で同じ fx を2度使わない。後ろは Dim32。字幕と一字一句同じ長文にせず、短い要点にする。点滅は禁止
- 台本にない数字・研究名・事実を画面に足さない。「概念図」などのラベルは付けない。研究の場面だけ Scene の source に指定の出典を入れる
- 言葉の例：断定を避ける言い方（〜かもしれません）は書かない
- 章の扉（id 'chap'、4.6秒）は、章の内容を1枚の動く絵で見せ、PART 番号と短い章題を出す

## 確認（必ず自分の目で）
1. `cd /home/user/TUBEX/video && npx tsc --noEmit 2>&1 | grep 担当ファイル名`
2. `CONC=2 PUB=/tmp/claude-0/-home-user-TUBEX/ade57ae0-ca35-51c0-a610-94c1973a512e/scratchpad/pub32 node scripts/stills32.mjs K <scratchpad内の自分の出力フォルダ> step:4` で一覧画像（sheetN.jpeg）を作り、全部 Read で見る。2分以内に終わるよう、範囲（step:4:開始:終了）で分けてよい
3. 重なり・はみ出し・切れ・浮いた手足・読めない文字・台本と違う絵・動かない絵を直し、直した所をもう一度見る。最後に step:2.5 で通して確認する
- 動画の書き出しはしない（親が行う）。機械は4コアを4人で分け合うので、同時に走らせる書き出しは1つまで。自分が始めた物以外のプロセスは止めない
- 終わったら：場面数、各場面の一言、使った fx、直した点、残る気になる点を短く報告
