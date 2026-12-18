# STATUS — rikutsu-026 「可愛い」より刺さる言葉（女性は可愛いと言われるより〇〇と言われると刺さる）

| 工程 | 状態 | ファイル |
|---|---|---|
| 競合調査 | 台本10本を全行分析済み（2026-12-17）。伸びた10本・伸びなかった6本、サムネ12枚を実見。台本・コメントは未確認 | `02_competitors.md` |
| 調査 | F01〜F10 を確認（2026-12-17、承認欲求の仕組み） | `01_research.md` |
| 企画 | v1（2026-12-17、承認欲求の行き先を軸に）。**ゲートA通過**（2026-12-17 社長「はい」） | `03_plan.md` |
| タイトル・サムネのコピー | サムネのコピー3組は社長が決定（2026-12-17）。タイトルは案（確認待ち） | `04_titles.md` |
| 経験則の質問 | 済み（2026-12-17、2回に分けて質問。答えは社長の言葉のまま） | `01_research.md`「経験則」 |
| 台本 | **社長の長尺台本で確定**（2026-12-18 社長「この台本で動画制作に進んで」「台本は修正しないでください」）。約2万3,800字・序章〜終章。https://docs.google.com/document/d/1JaQ-JFNlam0LnM-GITEt5KU7nzdz6wPhw9fO1CRopyo/edit 。Claude の v1 は `03_script_narration_v1_claude.txt` に退避 | `03_script_narration.txt` |
| 動画 | 冒頭84秒は社長OK（2026-12-18「編集の方向性素晴らしいです」）。**全編（序章〜終章、56:41）の場面割り・ナレーション・効果音を完了し、レンダー中**（2026-12-18）。テロップと同じ文の字幕は出さない（社長 2026-12-18）。完成後に preview.mp4 を差し替えてゲートB | `video/narration.py`・`video/film/ch{P,1〜6,E}.py`・`video/src/rikutsu26/Film26.tsx`・`Parts26.tsx`・`Open26.tsx` |
| 概要欄 | v1（2026-12-18、目次8項目・研究1本・VOICEVOX:雀松朱司） | `07_description.md` |
- 企画リストの Google ドキュメントにタブを追加（2026-12-17、途中版）：https://docs.google.com/document/d/1MH6YpYNAk4cFn5K3Cx68sEVho5XK35ACIbBzxKR6pgE/edit?tab=t.xdyj6qn43vzy（2026-12-17 タイトルとサムネのコピー3組〈確定〉と企画書 v1 を反映。タブ名「26 可愛いより刺さる言葉（企画書v1）」）
