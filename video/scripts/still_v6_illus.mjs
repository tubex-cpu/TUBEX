import {bundle} from '@remotion/bundler';
import {renderStill, selectComposition} from '@remotion/renderer';
import fs from 'node:fs'; import path from 'node:path';
const root = '/home/user/TUBEX/video';
const out = process.argv[2];
const jobs = JSON.parse(process.argv[3]); // [[id, frames, frame], ...]
const base = '/opt/pw-browsers';
const be = fs.readdirSync(base).filter(d=>d.startsWith('chromium_headless_shell-')).flatMap(d=>['chrome-headless-shell-linux64/chrome-headless-shell','chrome-linux/headless_shell'].map(f=>path.join(base,d,f))).find(p=>fs.existsSync(p));
const serveUrl = await bundle({entryPoint: path.join(root,'src/index.ts'), publicDir: '/home/user/work_neko/fonts'});
for (const [id, frames, fr] of jobs) {
  const props = {id, frames};
  const comp = await selectComposition({serveUrl, id: 'V6Illus', inputProps: props, browserExecutable: be});
  await renderStill({serveUrl, composition: comp, inputProps: props, frame: fr, output: `${out}/${id}_${fr}.png`, browserExecutable: be});
  console.log(id, fr);
}
