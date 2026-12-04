// v6 の自作イラストと強調テロップを、連番の画像に書き出す（overlay.py が重ねる）。追加費用ゼロ・外部素材なし。
//   node scripts/render_v6_assets.mjs <jobs.json>
// jobs.json は `python overlay.py assets` が作る：{"illus": [{id, frames, dir}], "telops": [{tpl, text, keyw, num, icon, frames, dir}]}
// できたもの（dir/.done がある）は飛ばす。イラストは JPEG（1920x1080）、テロップは透明 PNG（1920x700）で dir/0000.* に置く。
// 書体（OFL）は V6_FONTS（既定 /home/user/work_neko/fonts）から読む。リポジトリには入れない。
import {bundle} from '@remotion/bundler';
import {renderFrames, selectComposition} from '@remotion/renderer';
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, '..');
const jobs = JSON.parse(fs.readFileSync(process.argv[2], 'utf8'));
const only = process.argv[3] ?? '';
const fontsDir = process.env.V6_FONTS ?? '/home/user/work_neko/fonts';
const concurrency = Number(process.env.V6_CONC ?? 2);

const findHeadlessShell = () => {
  const base = '/opt/pw-browsers';
  if (!fs.existsSync(base)) return [];
  return fs
    .readdirSync(base)
    .filter((d) => d.startsWith('chromium_headless_shell-'))
    .sort((a, b) => Number(b.split('-')[1]) - Number(a.split('-')[1]))
    .flatMap((d) => ['chrome-headless-shell-linux64/chrome-headless-shell', 'chrome-linux/headless_shell'].map((f) => path.join(base, d, f)));
};
const browserExecutable = [process.env.REMOTION_BROWSER, ...findHeadlessShell()].find((p) => p && fs.existsSync(p)) ?? null;

const todo = [
  ...(jobs.illus ?? []).map((j) => ({comp: 'V6Illus', fmt: 'jpeg', props: {id: j.id, frames: j.frames}, frames: j.frames, dir: j.dir})),
  ...(jobs.telops ?? []).map((j) => ({comp: 'V6Telop', fmt: 'png', props: {tpl: j.tpl, text: j.text, keyw: j.keyw, num: j.num ?? null, icon: j.icon ?? null, frames: j.frames}, frames: j.frames, dir: j.dir})),
].filter((j) => !fs.existsSync(path.join(j.dir, '.done')) && (!only || j.dir.includes(only)));
console.log(`v6 assets: ${todo.length} to render (browser ${browserExecutable ?? 'default'})`);
if (todo.length === 0) process.exit(0);

const serveUrl = await bundle({entryPoint: path.join(root, 'src/index.ts'), publicDir: fontsDir});
let k = 0;
for (const j of todo) {
  k++;
  const t0 = Date.now();
  const comp = await selectComposition({serveUrl, id: j.comp, inputProps: j.props, browserExecutable});
  const tmp = j.dir + '.tmp';
  fs.rmSync(tmp, {recursive: true, force: true});
  fs.mkdirSync(tmp, {recursive: true});
  await renderFrames({
    serveUrl, composition: comp, inputProps: j.props, outputDir: tmp, imageFormat: j.fmt, ...(j.fmt === 'jpeg' ? {jpegQuality: 90} : {}), concurrency, browserExecutable,
    onStart: () => {}, onFrameUpdate: () => {},
  });
  const files = fs.readdirSync(tmp).filter((f) => /\.(png|jpe?g)$/.test(f));
  files.sort((a, b) => Number(a.match(/(\d+)\.\w+$/)[1]) - Number(b.match(/(\d+)\.\w+$/)[1]));
  const ext = j.fmt === 'png' ? 'png' : 'jpg';
  files.forEach((f, i) => fs.renameSync(path.join(tmp, f), path.join(tmp, `${String(i).padStart(4, '0')}.${ext}`)));
  fs.writeFileSync(path.join(tmp, '.done'), `${files.length}\n`);
  fs.rmSync(j.dir, {recursive: true, force: true});
  fs.renameSync(tmp, j.dir);
  console.log(`[${k}/${todo.length}] ${path.basename(j.dir)} ${files.length} frames ${((Date.now() - t0) / 1000).toFixed(1)}s`);
}
console.log('v6 assets done');
