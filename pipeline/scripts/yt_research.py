"""Competitor research via YouTube Data API v3 (free quota only, no billing).

Usage:
  YOUTUBE_API_KEY=... python3 pipeline/scripts/yt_research.py "クラゲ 眠る" "動物 睡眠 雑学" [--max 10] [--days 730] [--thumbs-dir DIR]

--thumbs-dir saves each competitor thumbnail as DIR/<views>_<videoId>.jpg so the auditor can look at the real
images. DIR must be OUTSIDE the repository (competitor images are never committed). Needs www.googleapis.com (API)
and i.ytimg.com (thumbnails) allowed
in the environment's network settings.

Prints a Markdown table (views / title / channel / subscribers / channel created / views per subscriber /
published / thumbnail URL / video URL) sorted by views, with the retrieval date, for 02_competitors.md,
06b_thumbnail_benchmark.md and channels/<name>/00_genre_research.md. Hidden subscriber counts print as 非公開.

Quota: search.list = 100 units per keyword, videos.list / channels.list = 1 unit per call of up to 50 IDs
(daily free quota: 10,000 units).
The script refuses to run more than 20 keywords at once. If the daily quota is used up the API returns 403
and the script stops; it never retries or switches to a paid option.
"""
import argparse
import datetime as dt
import json
import os
import sys
import urllib.error
import urllib.parse
import urllib.request

API = "https://www.googleapis.com/youtube/v3/"


def call(endpoint: str, **params) -> dict:
    params["key"] = os.environ["YOUTUBE_API_KEY"]
    url = API + endpoint + "?" + urllib.parse.urlencode(params)
    try:
        with urllib.request.urlopen(url, timeout=20) as r:
            return json.load(r)
    except urllib.error.HTTPError as e:
        body = e.read().decode("utf-8", "replace")[:300]
        sys.exit(f"YouTube API error {e.code}（上限超過やキー設定を確認。課金はしない）: {body}")


def fmt_dur(iso: str) -> str:
    """PT1H2M3S -> 1:02:03 / PT58S -> 0:58"""
    import re
    m = re.fullmatch(r"P(?:(\d+)D)?T?(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?", iso or "")
    if not m:
        return "不明"
    d, h, mi, se = (int(x or 0) for x in m.groups())
    h += d * 24
    return f"{h}:{mi:02d}:{se:02d}" if h else f"{mi}:{se:02d}"


def main() -> None:
    ap = argparse.ArgumentParser()
    ap.add_argument("keywords", nargs="+")
    ap.add_argument("--max", type=int, default=10, help="videos per keyword (<=50)")
    ap.add_argument("--days", type=int, default=730, help="only videos published within N days")
    ap.add_argument("--thumbs-dir", help="download thumbnails here (must be outside the repo)")
    ap.add_argument("--region", default="JP", help="regionCode for search (e.g. JP, US)")
    ap.add_argument("--lang", default="ja", help="relevanceLanguage for search (e.g. ja, en)")
    args = ap.parse_args()
    if "YOUTUBE_API_KEY" not in os.environ:
        sys.exit("YOUTUBE_API_KEY が未設定です（環境設定に登録してください。キーをチャットやリポジトリに書かないこと）")
    if len(args.keywords) > 20:
        sys.exit("キーワードは20個まで（無料枠を守るため）")

    after = (dt.datetime.now(dt.timezone.utc) - dt.timedelta(days=args.days)).strftime("%Y-%m-%dT%H:%M:%SZ")
    ids: list[str] = []
    for kw in args.keywords:
        res = call("search", part="id", q=kw, type="video", order="viewCount", regionCode=args.region,
                   relevanceLanguage=args.lang, publishedAfter=after, maxResults=min(args.max, 50))
        ids += [it["id"]["videoId"] for it in res.get("items", []) if it["id"].get("videoId")]
    ids = list(dict.fromkeys(ids))

    rows = []
    for i in range(0, len(ids), 50):
        res = call("videos", part="snippet,statistics,contentDetails", id=",".join(ids[i:i + 50]))
        for v in res.get("items", []):
            sn, st = v["snippet"], v.get("statistics", {})
            thumbs = sn.get("thumbnails", {})
            thumb = (thumbs.get("maxres") or thumbs.get("high") or thumbs.get("default") or {}).get("url", "")
            rows.append((int(st.get("viewCount", 0)), sn["title"], sn["channelTitle"], sn["publishedAt"][:10], thumb, v["id"],
                         sn["channelId"], v.get("contentDetails", {}).get("duration", "")))

    channels: dict[str, tuple[int | None, str]] = {}
    ch_ids = list(dict.fromkeys(r[6] for r in rows))
    for i in range(0, len(ch_ids), 50):
        res = call("channels", part="snippet,statistics", id=",".join(ch_ids[i:i + 50]))
        for c in res.get("items", []):
            st = c.get("statistics", {})
            subs = None if st.get("hiddenSubscriberCount") else int(st.get("subscriberCount", 0))
            channels[c["id"]] = (subs, c["snippet"]["publishedAt"][:10])

    rows.sort(reverse=True)
    if args.thumbs_dir:
        repo = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
        out = os.path.abspath(args.thumbs_dir)
        if out == repo or out.startswith(repo + os.sep):
            sys.exit("--thumbs-dir はリポジトリの外を指定してください（競合画像はコミットしない）")
        os.makedirs(out, exist_ok=True)
        for views, _t, _c, _p, thumb, vid, _ch, _d in rows:
            if not thumb:
                continue
            try:
                urllib.request.urlretrieve(thumb, os.path.join(out, f"{views:012d}_{vid}.jpg"))
            except Exception as e:  # noqa: BLE001 - report and continue; never fabricate images
                print(f"<!-- サムネ取得失敗 {vid}: {e} -->", file=sys.stderr)
    today = dt.date.today().isoformat()
    print(f"取得日：{today}（YouTube Data API v3）／検索語：{' / '.join(args.keywords)}\n")
    print("| 再生数 | タイトル | チャンネル | 登録者数 | チャンネル開設日 | 再生数/登録者 | 公開日 | サムネURL | 動画URL | 尺 |")
    print("|---|---|---|---|---|---|---|---|---|---|")
    for views, title, ch, pub, thumb, vid, ch_id, dur in rows:
        title = title.replace("|", "｜")
        subs, created = channels.get(ch_id, (None, "不明"))
        subs_s = "非公開" if subs is None else f"{subs:,}"
        ratio = f"{views / subs:.1f}" if subs else "–"
        print(f"| {views:,} | {title} | {ch} | {subs_s} | {created} | {ratio} | {pub} | {thumb} | https://www.youtube.com/watch?v={vid} | {fmt_dur(dur)} |")


if __name__ == "__main__":
    main()
