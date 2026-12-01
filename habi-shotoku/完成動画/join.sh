#!/bin/sh
# 分割ファイルをつないで habi-shotoku-1080p.mp4 に戻し、元のファイルと同じか確かめる
set -e
cd "$(dirname "$0")"
cat habi-shotoku-1080p.mp4.part1 habi-shotoku-1080p.mp4.part2 habi-shotoku-1080p.mp4.part3 habi-shotoku-1080p.mp4.part4 habi-shotoku-1080p.mp4.part5 habi-shotoku-1080p.mp4.part6 > habi-shotoku-1080p.mp4
sha256sum -c habi-shotoku-1080p.mp4.sha256
