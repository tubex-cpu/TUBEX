// 038 の札と台詞を、上下の黒帯と画面の端に切られない位置へ自動で寄せる（カメラの位置から計算するので毎コマ同じ結果になる）
import React from 'react';
import * as THREE from 'three';
import {Say as Say0, TK, V3} from '../rikutsu37/kit';
import {Tag as Tag0} from '../rikutsu37/chap';
export const CAM: {p: V3; l: V3; fov: number} = {p: [0, 1, 6], l: [0, 1, 0], fov: 40};
const TOP = 0.7, BOT = -0.7, SIDE = 0.96;
/** p を中心に縦 2*hh・横 2*hw の札が画面に収まるように、ずらす量と縮める倍率を返す */
export const fit = (p: V3, hh: number, hw: number): {d: V3; k: number} => {
  const c = new THREE.PerspectiveCamera(CAM.fov, 16 / 9, 0.1, 100); c.position.set(...CAM.p); c.lookAt(...CAM.l); c.updateMatrixWorld();
  const up = new THREE.Vector3(0, 1, 0).applyQuaternion(c.quaternion), rt = new THREE.Vector3(1, 0, 0).applyQuaternion(c.quaternion), q = new THREE.Vector3(...p), dist = -q.clone().applyMatrix4(c.matrixWorldInverse).z;
  if (dist < 0.2) return {d: [0, 0, 0], k: 1};
  const H = dist * Math.tan((CAM.fov * Math.PI) / 360), W = (H * 16) / 9, n = q.clone().project(c), k = Math.min(1, (0.88 * W) / hw), b = hh * k / H, s = hw * k / W;
  const y = Math.max(BOT + b, Math.min(TOP - b, n.y)), x = Math.max(-SIDE + s, Math.min(SIDE - s, n.x)), m = up.multiplyScalar((y - n.y) * H).add(rt.multiplyScalar((x - n.x) * W));
  return {d: [m.x, m.y, m.z], k};
};
const add = (p: V3, d: V3): V3 => [p[0] + d[0], p[1] + d[1], p[2] + d[2]];
export const Say: React.FC<React.ComponentProps<typeof Say0>> = (a) => { const h = a.h ?? 0.3, L = a.s.split('|'), f = fit(a.p, (h * 1.5 * (127 * L.length + 53)) / 342 + 0.03, (h * 1.5 * (92 * Math.max(...L.map((l) => [...l].length)) + 88)) / 342); return <Say0 {...a} h={h * f.k} p={add(a.p, f.d)} />; };
export const Tag: React.FC<React.ComponentProps<typeof Tag0>> = (a) => { const h = a.h ?? 0.22, w = [...a.s].reduce((x, q) => x + (q.charCodeAt(0) < 256 ? 0.62 : 1.04), 0) * h + 0.42, f = fit(a.p, h * 0.9, w / 2); return <group visible={TK.o > 0.03}><Tag0 {...a} h={h * f.k} p={add(a.p, f.d)} /></group>; };
