import { PALETTE as C } from './palette.js';
import { makeTexture, ellipsePixels } from './pixel.js';
import { COATS } from '../data/upgrades.js';

const GINGER = {
  fur: C.catFur, shade: C.catShade, light: C.catLight, line: C.catLine, mark: C.catLine, pink: C.catPink,
};

const LOOKS = {
  coat_ginger: GINGER,
  coat_grey: { ...GINGER, fur: '#98949f', shade: '#716d7b', light: '#dcd8de', line: '#37303c', mark: '#37303c' },
  coat_cream: { ...GINGER, fur: '#e8d9bf', shade: '#cdb799', light: '#f8f1e2' },
  coat_black: { ...GINGER, fur: '#4b4452', shade: '#37313f', light: '#6c6376', line: '#1f1a25', mark: '#cfc4d4' },
  coat_calico: { ...GINGER, fur: '#ece3d4', shade: '#d29363', light: '#f8f2e8', patch: '#5a4b50' },
};

export const catTexture = (coat, collar, frame) => `cat_${coat}${collar ? '_collar' : ''}_${frame}`;

export const CAT_FRAMES = {
  rest: {},
  breathe: { breath: 1 },
  tailUp: { tail: 1 },
  tailHigh: { tail: 2 },
  ear: { ear: 1 },
  awake: { eyes: 'open' },
  happy: { eyes: 'happy' },
};

function triangle(tipX, tipY, height, lean) {
  const pixels = new Map();
  for (let row = 0; row < height; row++) {
    const x = tipX + Math.round((lean * row) / height) - Math.ceil(row / 2);
    for (let i = 0; i <= row; i++) pixels.set(`${x + i},${tipY + row}`, [x + i, tipY + row]);
  }
  return pixels;
}

function drawCat({ rect, shape }, look, collar, { breath = 0, tail = 0, ear = 0, eyes = 'closed' }) {
  const body = ellipsePixels(25, 19 - breath / 2, 13, 8 + breath / 2, 25);
  shape(body, look.fur, look.line);
  if (look.patch) {
    shape(ellipsePixels(33, 17, 4, 3), look.patch);
    shape(ellipsePixels(20, 14, 3, 2), look.shade);
  }
  for (const [x, h] of [[23, 4], [28, 5], [33, 4]]) rect(x, 12 - breath + (x === 33 ? 2 : 0), 2, h, look.shade);
  rect(36, 21, 2, 3, look.shade);

  shape(triangle(6 - ear, 6 + ear, 6, 1), look.fur, look.line);
  shape(triangle(18, 6, 6, 0), look.fur, look.line);
  const head = ellipsePixels(12, 17, 9, 7, 24);
  shape(head, look.fur, look.line);
  if (look.patch) {
    shape(ellipsePixels(17, 13, 3, 3), look.shade);
    shape(ellipsePixels(7, 14, 3, 2), look.patch);
  }
  rect(6 - ear, 9 + ear, 1, 2, look.pink);
  rect(17, 9, 1, 2, look.pink);
  rect(9, 11, 1, 3, look.shade);
  rect(12, 11, 1, 4, look.shade);
  rect(15, 11, 1, 3, look.shade);
  shape(ellipsePixels(12, 21, 4, 2), look.light);

  if (eyes === 'closed') {
    for (const x of [6, 15]) {
      rect(x, 18, 1, 1, look.mark);
      rect(x + 1, 19, 2, 1, look.mark);
      rect(x + 3, 18, 1, 1, look.mark);
    }
  } else if (eyes === 'happy') {
    for (const x of [6, 15]) {
      rect(x, 19, 1, 1, look.mark);
      rect(x + 1, 18, 2, 1, look.mark);
      rect(x + 3, 19, 1, 1, look.mark);
    }
  } else {
    for (const x of [7, 15]) {
      rect(x, 17, 3, 3, C.catEye);
      rect(x + 1, 17, 1, 3, C.catLine);
    }
  }
  rect(11, 20, 3, 1, look.pink);
  rect(12, 21, 1, 1, look.mark);
  rect(10, 22, 2, 1, look.mark);
  rect(13, 22, 2, 1, look.mark);
  for (const x of [1, 20]) {
    rect(x, 20, 3, 1, look.light);
    rect(x, 22, 3, 1, look.light);
  }
  if (collar) {
    rect(7, 23, 11, 2, '#b8484f');
    rect(11, 24, 3, 3, C.catLine);
    rect(10, 25, 5, 1, C.catLine);
    rect(11, 24, 3, 2, '#e6c35a');
    rect(11, 24, 1, 1, '#f6e3a0');
  }

  const curve = [[39, 20], [38, 22], [36, 23.5], [33, 24], [30, 24], [27, 24], [24, 24]];
  const tailPixels = new Map();
  curve.forEach(([x, y], i) => {
    const lift = tail * Math.max(0, i - 4);
    ellipsePixels(x, y - lift, 1.6, 1.4, 25, tailPixels);
  });
  shape(tailPixels, look.fur, look.line);
  const tipLift = tail * 2;
  rect(23, 23 - tipLift, 3, 3, look.light);
  rect(32, 23, 2, 3, look.shade);
}

export function buildCatTextures(scene) {
  for (const { id } of COATS) {
    for (const collar of [false, true]) {
      for (const [name, pose] of Object.entries(CAT_FRAMES)) {
        makeTexture(scene, catTexture(id, collar, name), 43, 28,
          (painter) => drawCat(painter, LOOKS[id], collar, pose));
      }
    }
  }
  makeTexture(scene, 'heart', 7, 6, ({ rect }) => {
    rect(1, 0, 2, 1, C.catPink);
    rect(4, 0, 2, 1, C.catPink);
    rect(0, 1, 7, 2, C.catPink);
    rect(1, 3, 5, 1, C.catPink);
    rect(2, 4, 3, 1, C.catPink);
    rect(3, 5, 1, 1, C.catPink);
  });
}
