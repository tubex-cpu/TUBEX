#!/bin/bash
# v6（全チャンネル共通の動画の演出ルール、社長指示 2026-11-30：docs/動画の演出ルール.md）の通し制作。共有の ../../moshimo-neko-meow/video/v6.sh を呼ぶ。
#   bash make_v6.sh clean   … 3D を文字なしで描く（できたカットは飛ばす。止まったらもう一度）
#   bash make_v6.sh ovl     … 重ね合わせ（字幕・強調テロップ・図解・AI 画像）→ ../outputs/nankai_v2_full_1080p.mp4・nankai_v2_preview_720p.mp4
#   REDO=1 bash make_v6.sh ovl   … AI 画像が届いたあと、重ね合わせだけを全部やり直す（3D は描き直さない）
#   bash make_v6.sh all     … clean → ovl
#   bash make_v6.sh finish  … $NEKO_OUT/v6_clean.log に「CLEANDONE」が出るのを待って ovl（通し描画は clean の出力を v6_clean.log に書いておく）
#   bash make_v6.sh finish  … $NEKO_OUT/v6_clean.log に「CLEANDONE」が出るのを待って ovl（通し描画は clean の出力を v6_clean.log に書いておく）
# ナレーションは生成済み（$NEKO_OUT/timeline.json・narration.wav）。作り直さない。
export NEKO_OUT=${NEKO_OUT:-/home/user/work_neko/out_nankai}
export NEKO_PROJECT_DIR=$(cd "$(dirname "$0")" && pwd)
export NEKO_SHOTS=shots_nankai NEKO_TELOPS=telops_nankai NEKO_OVL=ovl_nankai
export NEKO_AI_DIR=${NEKO_AI_DIR:-/home/user/work_neko/ai_images/nankai}
D=$(cd "$NEKO_PROJECT_DIR/.." && pwd)/outputs
export DST_FULL=$D/nankai_v2_full_1080p.mp4 DST_PREV=$D/nankai_v2_preview_720p.mp4 ENDCARD=$NEKO_PROJECT_DIR/endcard_voice.py
S=/home/user/TUBEX/pilots/moshimo-neko-meow/video/v6.sh
case "$1" in
  clean) bash $S clean ;;
  ovl) bash $S ovl ;;
  all) bash $S clean && bash $S ovl ;;
  finish)
    until grep -q CLEANDONE $NEKO_OUT/v6_clean.log 2>/dev/null; do
      if grep -q "INCOMPLETE" $NEKO_OUT/v6_clean.log 2>/dev/null; then echo "3D が途中で止まった：$NEKO_OUT/v6_clean.log を見て make_v6.sh clean をもう一度"; exit 1; fi
      sleep 60
    done
    OJOBS=${OJOBS:-2} bash $S ovl ;;
  *) echo "usage: make_v6.sh clean|ovl|all|finish"; exit 2 ;;
esac
