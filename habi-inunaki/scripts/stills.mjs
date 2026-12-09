// 確認用の静止画をまとめて書き出す（1回のバンドルで複数枚）
//   node scripts/stills.mjs 出力先 場面ID:フレーム ...
import {bundle} from '@remotion/bundler';
import {renderStill, selectComposition} from '@remotion/renderer';
import path from 'node:path';
import fs from 'node:fs';
const [out, ...jobs] = process.argv.slice(2);
fs.mkdirSync(out, {recursive: true});
const exe = ['/opt/pw-browsers'].flatMap((d) => fs.readdirSync(d).filter((x) => x.startsWith('chromium_headless_shell')).map((x) => path.join(d, x))).flatMap((d) => ['chrome-linux/headless_shell', 'chrome-headless-shell-linux64/chrome-headless-shell'].map((p) => path.join(d, p))).find((p) => fs.existsSync(p));
const serveUrl = await bundle({entryPoint: path.resolve('src/index.ts')});
for (const j of jobs) {
	const [id, frame] = j.split(':');
	const composition = await selectComposition({serveUrl, id, browserExecutable: exe});
	await renderStill({serveUrl, composition, frame: Number(frame), output: path.join(out, `${id}-${frame}.jpg`), imageFormat: 'jpeg', scale: 0.5, browserExecutable: exe});
	console.log('ok', id, frame);
}
