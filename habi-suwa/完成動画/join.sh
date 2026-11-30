#!/bin/sh
# 分割ファイルをつないで habi-suwa-1080p.mp4 に戻し、元のファイルと同じか確かめる
set -e
cd "$(dirname "$0")"
cat habi-suwa-1080p.mp4.part1 habi-suwa-1080p.mp4.part2 habi-suwa-1080p.mp4.part3 habi-suwa-1080p.mp4.part4 habi-suwa-1080p.mp4.part5 habi-suwa-1080p.mp4.part6 habi-suwa-1080p.mp4.part7 > habi-suwa-1080p.mp4
sha256sum -c habi-suwa-1080p.mp4.sha256
