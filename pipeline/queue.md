# 制作キュー

現在の定期Routineは `routine_assignments.json` の明示割当だけを扱い、キューから案件を自分で選ばない。キューの直列処理順は設定担当が割当を決める際の判断基準である。指示の優先順位は保存済みRoutine指示 → 採用ref → 起動時main。STOPでは着手せず報告。ASSIGNMENTS_REQUIRE_GATE_CHECKは制作許可ではなく、割当と承認根拠の照合を要する。実行権取得スクリプトは採用refのhead・差分なしの独立worktree内で実行する。

チャンネルごとに上から順に処理する。複数のチャンネルが進められるときは、表の上のチャンネルを先に進める（利用上限で途中終了しても最優先が進むように）。Routine は各チャンネルとnoteの着手可能な案件を直列で処理する。1起動1工程の制限は廃止し、工程完了ごとに監査・承認・依存条件を再確認して、進められる次工程または独立案件を続ける。利用上限・重複実行・全件待ち・前進不能で保存して終了し、待ちの無限再確認はしない。承認・監査待ちの案件を飛ばし、独立した他案件へ進む。ゲート0／N0前の後続制作には進まない。
作業前に必ずそのチャンネルの `channels/<name>/CHANNEL.md` を読む。エピソード ID は `<チャンネル>-<連番>-<英語スラッグ>`（例：`habi-002-proto-elamite`）。note は `notes/note-<連番>-<英語スラッグ>/`。

| ID | チャンネル | テーマ | 状態 |
|---|---|---|---|
| new-channels | ②③ 新規2チャンネル（`channels/new-channels/`） | 第1枠＝恋愛・不倫 YouTube（2026-11-13 食のからくり帳から入れ替え。ゲート0扱い・名前未決、`channels/furin_atode/CHANNEL.md`）、第2枠＝ヒト図鑑（ジャンル：脳科学・心理学。2026-10-29 ジャンル決定、2026-11-02 チャンネル名決定、`channels/iq-chinou/CHANNEL.md`）。**最優先**（社長の目標の対象） | 第2枠は工程0の残り：差別化の調査とコンセプト案 v1 を作成（`channels/iq-chinou/00_concept.md`、2026-10-29）→ Codex 監査待ち（本編照合を依頼）→ 社長確認。既存の調査（ブランチ `claude/new-channels-genre`・`claude/eloquent-wozniak-81iras` の `00_genre_research.md`）を引き継ぎ、重複調査しない。YouTube API の新規取得はキーを扱えるセッションで行い、取得不能はブロッカーとして記録。コンセプトの社長承認前は工程1以降禁止 |
| （2026-12-01）第1枠の変更 | ②③ 新規2チャンネル | 第1枠＝**男性向けの恋愛 YouTube**（`channels/new-romance/`） | 社長 2026-12-01「女性向けの第1枠YouTubeもやめて男性向けにまとめる」。女性向けの恋愛 YouTube はやめる。ゲート0 通過（2026-12-01、案A：40〜50代の独身男性・既婚で不倫願望がある男性）。名前＝理屈でする恋（2026-12-01）→ **恋と欲の化学**（2026-12-02 変更）。企画2「幸せな結婚をしている男が、なぜ不倫に惹かれるのか」ゲートA 承認、企画1・3保留。note も男性向けに路線変更（同日） |
| rikutsu-001-happy-marriage-affair | 恋と欲の化学（旧名：理屈でする恋。`channels/new-romance/`） | 幸せな結婚をしている男が、なぜ不倫に惹かれるのか | ゲートA 承認（2026-12-01）。台本 v1 作成（2026-12-02、003 の確定台本を参考に）。社長の確認待ち |
| rikutsu-002-nine-enders | 恋と欲の化学（旧名：理屈でする恋。`channels/new-romance/`） | 39歳・49歳の男は、なぜ不倫サイトに多いのか | ゲートA 承認（2026-12-01）。競合調査・リサーチから。事実は⚠ |
| rikutsu-003-jealousy-body-heart | 恋と欲の化学（旧名：理屈でする恋。`channels/new-romance/`） | なぜ男は、浮気をしたくなるのか（2026-12-02 主題変更） | ゲートA 承認（2026-12-01）。台本 v6・タイトル3組 v4、社長の確認と Codex 監査待ち。⚠の事実は公開前に照合 |
| rikutsu-004-paying-to-be-fulfilled | 恋と欲の化学（`channels/new-romance/`） | なぜ男は、高いお金を払ってまで満たされたいのか（キャバクラ・ラウンジ・レンタル彼女・立ちんぼ・性風俗） | 企画書・タイトル3組・競合調査・リサーチ作成（2026-12-02）。**ゲートA 待ち** |
| rikutsu-005-nice-guy-chemistry | 恋と欲の化学（`channels/new-romance/`） | なぜ「いい人」は恋愛対象にならないのか（参考動画を一般化・研究で上回る） | 企画書を作成（2026-12-03）。ゲートA：社長の確認待ち |
| rikutsu-006-misread-signals | 恋と欲の化学（`channels/new-romance/`） | その脈ありサイン、男だけが読み違えている | ゲートA 承認（2026-12-04、社長「全部の企画実行します。台本制作して」）。台本 v4（社長の修正）確定。動画 全編 v1 完成（2026-12-06）、ゲートB待ち |
| rikutsu-007-stop-chasing | 恋と欲の化学（`channels/new-romance/`） | 追うのをやめた男は、女性に追われるのか、忘れられるのか | 没（2026-12-06 社長「07~010は全て没、全てテーマ選定からやり直し」）。フォルダ・Google ドキュメント・企画リストのタブは削除（履歴は commit a45f779） |
| rikutsu-008-taken-men | 恋と欲の化学（`channels/new-romance/`） | なぜ女性は「彼女のいる男」に惹かれるのか | 没（2026-12-06 社長「07~010は全て没、全てテーマ選定からやり直し」）。フォルダ・Google ドキュメント・企画リストのタブは削除（履歴は commit a45f779） |
| rikutsu-009-wife-cooled | 恋と欲の化学（`channels/new-romance/`） | 妻が冷めたのは「事件」ではなく、毎日の小さな無視だった | 没（2026-12-06 社長「07~010は全て没、全てテーマ選定からやり直し」）。フォルダ・Google ドキュメント・企画リストのタブは削除（履歴は commit a45f779） |
| rikutsu-010-age-gap | 恋と欲の化学（`channels/new-romance/`） | 50代の男が知らない「年の差」の残酷なデータ | 没（2026-12-06 社長「07~010は全て没、全てテーマ選定からやり直し」）。フォルダ・Google ドキュメント・企画リストのタブは削除（履歴は commit a45f779） |
| rikutsu-007-vague-interest | 恋と欲の化学（`channels/new-romance/`） | 好意をストレートに伝える男より、「少し曖昧な男」が女性の頭から離れなくなる理由 | ゲートA 決定（2026-12-06、社長・Gemini 判定）。最優先。社長「Aで進めて」（2026-12-06）：005 第3章を前提に、曖昧さが効く相手・逆効果の相手の見分け方を本題にする。企画書作成中 |
| rikutsu-008-favor-asking | 恋と欲の化学（`channels/new-romance/`） | 気になる女性に「尽くす男」ほど、恋愛対象から外れる理由（小さな頼みごとをしない罠） | ゲートA 決定（2026-12-06、社長・Gemini 判定）。最優先。企画書（論文確認・競合・5段階の骨子・3組）作成中 |
| rikutsu-009-line-before-date2 | 恋と欲の化学（`channels/new-romance/`） | 初デートのあと、LINEで仲良くなろうとする男が2回目に進めない理由（候補5） | ゲートA 決定（2026-12-06）。07・08 の後 |
| rikutsu-010-app-long-message | 恋と欲の化学（`channels/new-romance/`） | 40代が勝てるアプリは2つだけ（旧：マッチングアプリで長文を送る男に、返信が来ない理由） | ゲートA 決定（2026-12-06）。2026-12-09 企画書 v3.2（`episodes/rikutsu-010-app-long-message/03_plan.md`）。②③のサムネ・タイトルは社長の確認待ち |
| rikutsu-011-sex-appeal | 恋と欲の化学（`channels/new-romance/`） | 色気の正体（顔ではなく、体の開き方と声） | 企画書作成（2026-12-09）。ゲートA 待ち |
| rikutsu-012-conversation | 恋と欲の化学（`channels/new-romance/`） | 女が沼る男の会話 | 企画書作成（2026-12-09）。005 と研究・答えが重なるため社長の判断待ち |
| rikutsu-013-younger-women | 恋と欲の化学（`channels/new-romance/`） | 年下女性が年上の男に惹かれる理由 | 企画書作成（2026-12-09）。010 と研究が重なる点と経験則の回答待ち |
| rikutsu-014-composure | 恋と欲の化学（`channels/new-romance/`） | 余裕のある男 | 企画書作成（2026-12-09）。ゲートA・経験則（余裕の源）の回答待ち |
| shoku-karakuri-week1 | 新規チャンネル「食のからくり帳」（`channels/shoku-karakuri/`） | 初週の企画。案は `channels/shoku-karakuri/week1_plan.md` | **制作中止**（2026-11-13 社長）。新規着手しない。既存の成果物・PR は記録として残す |
| habi-001-sumer | ① ハビ判事（`channels/habi-judge/`） | 日本人とシュメール判決（社長作の台本あり） | **納品済み・重複制作しない**（2026-10-25 指示）。公開実績は別途URLで確認し、未確認でも再制作しない |
| habi-002-mu | ① ハビ判事 | ムー大陸（社長選択 2026-10-26）。約60分 | ゲートA 承認済み（2026-10-26）。台本初稿 `episodes/habi-002-mu/05_script.md`（約53分で確定）。一次資料の確認・Codex 監査・タイトル（工程4）が残る |
| （2026-12-01）地球の事情の全案件 | 地球の事情 | — | **停止・保管**（社長 2026-12-01「このチャンネルを閉鎖して…恋愛系のチャンネルを作りたい」。下の chizu-001〜010 は再開指示まで進めない） |
| chizu-001-australia-coast | 地図×雑学チャンネル「地球の事情」（2026-11-08 正式名称・`channels/chizu/CHANNEL.md`） | なぜオーストラリアの大都市は、海の近くに集まるのか？（Codex の試作を 2026-11-03 に社長の指示で Claude が引き継ぎ） | 台本 v2 `episodes/chizu-001-australia-coast/05_script_v2.md`・全編絵コンテ v1 `storyboard_v1.md`・出典表 `01_research.md` を作成 → Codex 監査待ち。競合調査 `02_competitors.md`（2026-11-04、既出テーマだが差別化して続行・タイトル変更を提案）。ネタ10案は競合の確認つきの `channels/chizu/ideas_v2.md` で社長の選択待ち。素材の確保・ナレーション・書き出しは未着手 2026-11-15 社長「制作を再開」：映像を作り直した v3geo2（語りは v2.3 のまま、地図は利用条件を確認した標高データ、`preview_v3geo2.mp4`）完成・ゲートB待ち。v3geo は陰影図の条件未確認のため公開候補外 |
| chizu-002-new-capitals | 地球の事情（`channels/chizu/`） | 首都をゼロから造った国々（ワシントン・ブラジリア・キャンベラ・アブジャ・ヌサンタラ）。ネタ10案 v2 のおすすめ1位 | 企画書 `episodes/chizu-002-new-capitals/03_plan.md`・出典表・競合調査を作成（2026-11-09）→ ゲートA 承認（2026-11-09）→ 台本・ナレーション・写真8点・**動画 v1 書き出し済み**（`preview.mp4`）。社長の確認（ゲートB）とサムネ（Codex）待ち |
| chizu-003-canada-housing | 地球の事情（`channels/chizu/`） | カナダ：『こんなに広いのに 家が足りない？』 | ゲートA 承認（2026-11-13 社長「カナダ動画を制作して」、尺20〜30分）。動画完成（2026-11-13、21分39秒、`episodes/chizu-003-canada-housing/preview.mp4`）。ゲートB 承認・タイトル決定（2026-11-14 社長）。3D版（`pilots/chizu-3d/preview_ca_3d.mp4`）もゲートB 承認（2026-11-14 社長）。公開は未実施（社長の指示待ち）。サムネ・画像素材の最終版は Codex、台本・動画は Claude |
| chizu-004-china-density | 地球の事情（`channels/chizu/`） | 中国：『なぜ右側にばかり住む？』 | 2026-11-11 社長指示で企画に着手（カナダ・バミューダの後）。リサーチ・競合・企画書（ゲートA 用）を作成中。サムネ・画像素材は Codex、台本・動画は Claude |
| chizu-005-bermuda-roof-water | 地球の事情（`channels/chizu/`） | バミューダ：『屋根から飲み水？』 | ゲートA 承認（2026-11-11 社長「飲み水は屋根から？の動画制作を進めて」）。動画は3分版 v2（preview.mp4）と社長指示の長尺版 v3（20分03秒、preview_v3_long.mp4）、社長指示で明るくした v4（preview_v4_bright.mp4）を書き出し済み・ゲートB 待ち。写真・生成画像は Codex 待ち（届くまで図解で代替）。サムネ・画像素材は Codex、台本・動画は Claude。**v4 ゲートB 承認（2026-11-14 社長）**。3D版（`pilots/chizu-3d/preview_bm_3d.mp4`）もゲートB 承認（2026-11-15 社長）。タイトル確定待ち。公開は未実施 |
| chizu-006-mongolia-detour | 地球の事情（`channels/chizu/`） | モンゴル：『（仮）すぐそこなのに、なぜ遠回り？』 | 2026-11-11 社長指示で企画に着手（カナダ・バミューダの後）。リサーチ・競合・企画書（ゲートA 用）を作成中。サムネ・画像素材は Codex、台本・動画は Claude |
| chizu-007-flight-routes | 地球の事情（`channels/chizu/`） | なぜ飛行機は地図の「まっすぐ」を飛ばないのか（仮） | 2026-11-24 社長「サーモンと飛行機の企画書を進めて」。企画書（ゲートA用）作成済み：`episodes/chizu-007-flight-routes/03_plan.md`・`04_titles.md`。ゲートA 待ち。核の事実（ロシア迂回・冷戦期の北回り）は一次資料での確認が残る |
| chizu-008-salmon-ends | 地球の事情（`channels/chizu/`） | 回転寿司のサーモンは、なぜ地球の両端から来るのか（仮） | 2026-11-24 同上。企画書：`episodes/chizu-008-salmon-ends/03_plan.md`・`04_titles.md`。**ゲートA 承認（2026-11-24 社長）**。一次資料の確認済み（`01_research.md` G01〜G28）。**台本 v2 作成済み・約17分**（`05_script.md`、Google ドキュメント https://docs.google.com/document/d/1y3gadRL6BZEGPnMDNTei2wO36C7qTovA-bsGjOBBcKg/edit）→ Codex 監査待ち |
| chizu-009-banana-philippines | 地球の事情（`channels/chizu/`） | なぜ日本のバナナはフィリピン産ばかりなのか（仮） | 2026-11-24 事実確認のみ（`01_research.md`）。関心の裏付けが弱く保留 |
| chizu-010-us-pivot-circles | 地球の事情（`channels/chizu/`） | アメリカの真ん中は、なぜ丸い畑だらけなのか？ | 2026-11-26 社長「このまま動画制作まで貫通して」。企画書・台本 v1 済み、動画書き出し済み（15:52、`preview_3d.mp4`）。ゲートB・サムネ・Codex 監査待ち。事実は⚠（一次資料と未照合） |
| if-okane-launch | 新規チャンネル「if×社会のルール・お金」（仮名、`channels/if-okane/`） | 立ち上げ提案 `channels/if-okane/00_launch_proposal.md`。1本目候補「全員同じ給料／誰が働く？」 | 2026-11-12 社長発言「いいですね。すぐに始めたいです。Claude Codeにチャンネル立ち上げの相談を始めて」（方向性の了承と立ち上げ相談の開始まで。仮名・初期3本・個別企画・制作・公開は未承認）。提案の社長承認待ち。承認まで企画書（ゲートA）以降に進まない |
| kaihen-001-equal-pay | ルール改変ニッポン（`channels/if-okane/`） | 全員同じ給料／誰が働く？（`episodes/kaihen-001-equal-pay/`） | 2026-11-13 社長「Claude Codeに台本制作も進めて」「尺は２５〜４０分尺で進めて」を受け、確認用の長尺 v0.2（推定約26分）まで作成。企画 `03_plan.md` はゲートA の社長確認待ち。出典は一次資料の本文が未確認 |
| note | note（有料 note・ジャンル：不倫・`pipeline/README.md`「note」） | 不倫ジャンルの切り口・価格帯の方針（ゲートN0）。主案は `channels/furin_atode/CHANNEL.md`（2026-10-25 社長方針）。運用は note＋YouTube（無料＋メンバーシップ、2026-11-13 社長方針。形・価格・名前は未決）。YouTube とは独立して進める | 工程N0。方針案 `notes/00_strategy.md`（2026-10-25、CHANNEL.md の読者・4テーマで作り直し。PR #14 の草案は書き換えていない）。競合原ページの確認が残件・Codex 監査前。N0承認前のN1以降は禁止。2026-11-13：note＋YouTube 第1枠の競合調査と導線・企画の方向性の案 `channels/furin_atode/00_market_research.md`。2026-11-13 社長回答：案A・期限は年内・LINE なし・恋愛に寄せる。2026-11-14：チャンネル名・コンセプト案 `channels/furin_atode/01_youtube_concept.md` を作成、ゲート0（社長の選択）待ち。2026-11-14：note の表示名に「不倫」を使わない（旧名取り下げ）、候補 `channels/furin_atode/02_note_name.md`（社長の選択待ち）。2026-11-14：販売導線の決定版 `channels/furin_atode/03_marketing_funnel.md`（設計決定。N0 全体・公開は未承認） |
| note-001-ambiguous-promise | note（1週目「曖昧な約束を待つ」） | 無料「「落ち着いたら会おう」を待つ前に。…」／有料 ¥500「既婚の彼の曖昧な約束を待つ前に｜…記入セット」 | **本文監査に合格**（Codex、対象 commit d645c79、2026-11-14）。2026-11-14：見出し画像の作成と下書き入稿を許可（Codex 担当、Claude が画像を監査）。認証・公開は未実施、公開しない。`notes/note-001-ambiguous-promise/README.md` |
| moshimo-neko-meow | 3D「もしも」動画（`pilots/moshimo-neko-meow/`） | もしも世界中の猫が一斉に鳴き始めたら？ | 動画 第4版（改稿21場面・19分39秒、`outputs/neko_v4_preview_720p.mp4`）完成。2026-11-22 読み（言って）と寝室の重なりを修正。サムネのラフ3パターン（`06_thumbnail.md`）は社長の方向選択待ち |
| moshimo-ame-30days | 3D「もしも」動画（`pilots/moshimo-ame-30days/`） | もしも雨が30日間、激しく降り続いたら？ | 台本 第1稿（約15分半）。社長の台本確認待ち |
| moshimo-nemurenai | 3D「もしも」動画（`pilots/moshimo-nemurenai/`） | もしも人類が、眠れなくなったら？ | 台本 第1稿（約15分半）。社長の台本確認待ち |
| moshimo-strike | 3D「もしも」動画（`pilots/moshimo-strike/`） | もし日本でパリやスペインのようなストライキが起こったら？ | 台本 第2稿（約16分）。社長の台本確認待ち |
| moshimo-denpa | 3D「もしも」／世界をズラす（`pilots/moshimo-denpa/`） | 電波が遮断された世界どうなる？ | 2026-11-24 台本 第1稿（20場面・約18分）・企画書・調査・競合 完成。社長の確認待ち |
| moshimo-24h-awake | 3D「もしも」／世界をズラす（`pilots/moshimo-24h-awake/`） | 睡眠が不要になって24時間全人類が起き続けるなら世界はどうなる？ | 2026-11-24 台本 第1稿（22場面・約18分）・企画書・調査・競合 完成（「眠れなくなったら」とは別企画）。社長の確認待ち |
| moshimo-two-hearts | 3D「もしも」／世界をズラす（`pilots/moshimo-two-hearts/`） | 人、全生物心臓が２つあったらどうなる？ | 2026-11-24 台本（23場面）・動画 第1版（20分09秒、`outputs/hearts_v1_preview_720p.mp4`）完成。社長の確認待ち |
| 001-sleep-without-brain | （試運転） | 脳がない生き物も眠る | **試運転として終了**（2026-10-10 社長判断）。パイプラインの動作確認用サンプル。公開しない |

## 週次確認一覧

投稿目標：ハビ判事3本＋新規2チャンネル各3本＝週9本、note週2投稿。無料・有料の内訳はN0未決定。以下は確認台帳の形式であり、制作枠や公開予定の確定ではない。

| 対象週（JST月〜日） | 案件ID | ゲート | 成果物/PR・commit | 推奨/選択肢・監査結果 | 未決事項/待ち理由 | 承認者・日時・根拠リンク |
|---|---|---|---|---|---|---|
| 2026-10-26〜11-01 | kara-001-sushi-ramen（企画2 回転寿司のラーメン） | A（企画） | `channels/shoku-karakuri/week1_plan.md` の「企画2：回転寿司のラーメン」（PR tubex-cpu/TUBEX#16、commit `c0143ff`） | 推奨：初週1本目として採用。Codex 正式監査：合格（https://github.com/tubex-cpu/TUBEX/pull/16#issuecomment-6438046818 ） | 冒頭・尺の実測は台本工程。サムネ比較監査は Claude 側の接続制限がブロッカー | 未承認 |
| 2026-10-26〜11-01 | kara-002-hotel-breakfast（企画1 ホテル朝食） | A（企画） | `channels/shoku-karakuri/week1_plan.md` の「企画1：ホテル朝食」（PR tubex-cpu/TUBEX#16、commit `c0143ff`） | 推奨：初週2本目として採用。Codex 正式監査：合格（https://github.com/tubex-cpu/TUBEX/pull/16#issuecomment-6438046818 ） | 規模別の割合（2012年掲載）・喫食率（2013年）が古い点は画面で明示。冒頭・尺の実測は台本工程 | 未承認 |
| 2026-10-26〜11-01 | 初週の3本目（未定） | – | 候補：企画3 時間価格（昼夜5件比較が未達）／予備：マック店舗価格（現行公式の照合未了） | 監査合格対象外。ゲートAに出せる候補なし | 3本目を出すには候補の条件を満たす必要がある | – |

提出時に実在する案件だけ行を追加する。承認された対象だけSTATUSにも反映し、未提出の行を承認済みにしない。週次の企画候補・公開候補・サムネ方向選択はこの一覧にまとめる（詳細はREADME）。

## 停止・実行状態
- 旧健康・恋愛・睡眠の試作は停止を維持し、週次本数を埋めるために再開しない。noteの不倫ジャンルとは別案件。
- 就寝宣言：2026-10-25の今回依頼時点では**未受領**。夜間実行は開始していない。
- Claude Routine：API環境版1件のみ明示割当専用で有効化、毎日08:52 JST。他2件は停止。予約除外と実行権の同時取得1勝1拒否を実証。本番割当は `routine_assignments.json` の空配列であり、現在はNO_WORK。既存note/N0・PR11・ハビには着手しない。詳細は `routine_prompt.md`。
- 毎時通知：親ChatGPTで作成済みとの引継ぎ（初回2026-10-25 22:37 JST）。重複作成・夜間通知変更なし。
