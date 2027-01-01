// v6 の書体（OFL）。render_v6_assets.mjs が publicDir に書体のフォルダを渡す（リポジトリには入れない）
import {continueRender, delayRender, staticFile} from 'remotion';

const FILES: [string, string][] = [
  ['V6Sans', 'NotoSansCJKjp-Black.otf'],
  ['V6Serif', 'NotoSerifCJKjp-Black.otf'],
];
let started = false;

export const loadV6Fonts = () => {
  if (started || typeof document === 'undefined') return;
  started = true;
  const h = delayRender('v6 fonts');
  Promise.all(
    FILES.map(([fam, file]) =>
      new FontFace(fam, `url(${staticFile(file)})`).load().then((f) => {
        document.fonts.add(f);
      }),
    ),
  )
    .then(() => continueRender(h))
    .catch((e) => {
      console.error('font load failed', e);
      continueRender(h);
    });
};
