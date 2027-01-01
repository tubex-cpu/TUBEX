#!/bin/bash
# v6 の通し制作（全チャンネル共通の動画の演出ルール、社長指示 2026-11-30）。企画ごとの make_v6.sh が環境変数を決めてから呼ぶ。
#   bash v6.sh clean   … 3D を文字なしで描く（clean/<カット>.mp4）。できたカットは飛ばす。全部そろうと「CLEANDONE」
#   bash v6.sh ovl     … 音（mix.wav がなければ作る）→ 重ね合わせ（ovl/<カット>.mp4、できたものは飛ばす）→ つなぐ → エンドカードの読み上げ
#                        → $DST_FULL と $DST_PREV（720p）。REDO=1 なら重ね合わせを全部やり直す（テロップやイラストを直したとき）
#                        重ね合わせの前に、自作イラストと強調テロップを Remotion で描く（video/scripts/render_v6_assets.mjs、$NEKO_OUT/v6assets/）
# 必要な環境変数：NEKO_OUT NEKO_PROJECT_DIR NEKO_SHOTS NEKO_TELOPS NEKO_OVL DST_FULL DST_PREV ENDCARD（endcard_voice.py のパス）
export NEKO_VER=v5 NEKO_STYLE=v6
V=/home/user/TUBEX/pilots/moshimo-neko-meow/video
PY=/home/user/work_neko/venv/bin/python
cd $V
mkdir -p $NEKO_OUT/logs $NEKO_OUT/clean $NEKO_OUT/ovl
$PY -c "
import render_shot as R
for r in sorted(R.shot_table(), key=lambda r: -r['n']): print(r['shot'], r['n'])" > $NEKO_OUT/shotlist.txt || { echo "SHOTLIST FAIL"; exit 1; }
NS=$(wc -l < $NEKO_OUT/shotlist.txt)
export PY

case "$1" in
clean)
  one() {
    name=$1; n=$2
    if [ -s "$NEKO_OUT/clean/$name.mp4" ]; then return; fi
    have=$(ls "$NEKO_OUT/frames/$name" 2>/dev/null | wc -l)
    if [ "$have" -lt "$n" ]; then
      $PY render_shot.py "$name" > "$NEKO_OUT/logs/$name.log" 2>&1 || { echo "RENDER FAIL $name $(date -u +%T)"; return; }
    fi
    $PY overlay.py clean "$name" >> "$NEKO_OUT/logs/$name.log" 2>&1 || { echo "CLEAN FAIL $name $(date -u +%T)"; rm -f "$NEKO_OUT/clean/$name.mp4"; return; }
    rm -rf "$NEKO_OUT/frames/$name" "$NEKO_OUT/frames/${name}_ghost"
    echo "ok $name $n $(date -u +%T)"
  }
  export -f one
  echo "CLEAN START $(date -u +%T) 済み $(ls $NEKO_OUT/clean/*.mp4 2>/dev/null | grep -v tmp | wc -l) / $NS"
  cat $NEKO_OUT/shotlist.txt | xargs -P ${JOBS:-3} -n 2 bash -c 'one "$0" "$1"'
  NG=$(ls $NEKO_OUT/clean/*.mp4 2>/dev/null | grep -v tmp | wc -l)
  echo "CLEAN $NG / $NS $(date -u +%T)"
  if [ "$NG" -lt "$NS" ]; then echo "INCOMPLETE（もう一度実行すると、残りだけ描く）"; exit 1; fi
  echo "CLEANDONE $(date -u +%T)"
  ;;
ovl)
  NG=$(ls $NEKO_OUT/clean/*.mp4 2>/dev/null | grep -v tmp | wc -l)
  if [ "$NG" -lt "$NS" ]; then echo "3D がまだそろっていない（$NG / $NS）"; exit 1; fi
  if [ ! -s $NEKO_OUT/mix.wav ] || [ -n "$AUDIO" ]; then
    $PY audio.py $NEKO_OUT > $NEKO_OUT/logs/audio.log 2>&1 || { echo "AUDIO FAIL"; exit 1; }
  fi
  [ -n "$REDO" ] && rm -f $NEKO_OUT/ovl/*.mp4
  # 自作イラスト（AI 画像の差し替え）と強調テロップの型を Remotion で描く（社長指示 2026-11-30）。できたものは飛ばす
  $PY overlay.py assets > $NEKO_OUT/logs/assets_plan.log 2>&1 || { echo "ASSETS PLAN FAIL"; exit 1; }
  VD=/home/user/TUBEX/video
  [ -d $VD/node_modules/@remotion ] || (cd $VD && npm ci --no-audit --no-fund) > $NEKO_OUT/logs/npm.log 2>&1
  echo "ASSETS START $(date -u +%T)"
  (cd $VD && V6_CONC=${V6_CONC:-3} node scripts/render_v6_assets.mjs $NEKO_OUT/v6_assets.json) > $NEKO_OUT/logs/assets.log 2>&1 || { echo "ASSETS FAIL（$NEKO_OUT/logs/assets.log）"; exit 1; }
  $PY overlay.py pack >> $NEKO_OUT/logs/assets.log 2>&1 || { echo "PACK FAIL"; exit 1; }
  echo "ASSETS DONE $(date -u +%T)"
  $PY overlay.py plan > /dev/null 2>&1; grep -A40 "^# 記録" $NEKO_OUT/overlay_plan.txt
  echo "OVL START $(date -u +%T)"
  cut -d' ' -f1 $NEKO_OUT/shotlist.txt | xargs -P ${OJOBS:-3} -I{} bash -c '[ -s "$NEKO_OUT/ovl/{}.mp4" ] || $PY overlay.py ovl {} > "$NEKO_OUT/logs/ovl_{}.log" 2>&1 || echo "OVL FAIL {}"'
  NO=$(ls $NEKO_OUT/ovl/*.mp4 2>/dev/null | grep -v tmp | wc -l)
  echo "OVL $NO / $NS $(date -u +%T)"
  if [ "$NO" -lt "$NS" ]; then echo "OVL INCOMPLETE"; exit 1; fi
  $PY overlay.py final > $NEKO_OUT/logs/final.log 2>&1 || { echo "FINAL FAIL"; exit 1; }
  mkdir -p $(dirname $DST_FULL)
  $PY $ENDCARD $NEKO_OUT/neko_full.mp4 $DST_FULL > $NEKO_OUT/logs/endcard.log 2>&1 || { echo "endcard_voice 失敗：素のまま書き出す"; cp $NEKO_OUT/neko_full.mp4 $DST_FULL; }
  ffmpeg -v error -y -i $DST_FULL -vf scale=1280:720 -c:v libx264 -crf 28 -preset medium -c:a aac -b:a 128k -movflags +faststart $DST_PREV
  echo "duration $(ffprobe -v error -show_entries format=duration -of csv=p=0 $DST_FULL)"
  ffmpeg -nostats -i $DST_FULL -af ebur128 -f null - 2>&1 | grep -A3 "Integrated loudness" | grep " I:"
  ls -la $DST_FULL $DST_PREV
  echo "OVLDONE $(date -u +%T)"
  ;;
*) echo "usage: v6.sh clean|ovl"; exit 2;;
esac
