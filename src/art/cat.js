import { PALETTE as C } from './palette.js';
import { makeTexture, ellipsePixels } from './pixel.js';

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

function drawCat({ rect, shape }, { breath = 0, tail = 0, ear = 0, eyes = 'closed' }) {
  const body = ellipsePixels(25, 19 - breath / 2, 13, 8 + breath / 2, 25);
  shape(body, C.catFur, C.catLine);
  for (const [x, h] of [[23, 4], [28, 5], [33, 4]]) rect(x, 12 - breath + (x === 33 ? 2 : 0), 2, h, C.catShade);
  rect(36, 21, 2, 3, C.catShade);

  shape(triangle(6 - ear, 6 + ear, 6, 1), C.catFur, C.catLine);
  shape(triangle(18, 6, 6, 0), C.catFur, C.catLine);
  const head = ellipsePixels(12, 17, 9, 7, 24);
  shape(head, C.catFur, C.catLine);
  rect(6 - ear, 9 + ear, 1, 2, C.catPink);
  rect(17, 9, 1, 2, C.catPink);
  rect(9, 11, 1, 3, C.catShade);
  rect(12, 11, 1, 4, C.catShade);
  rect(15, 11, 1, 3, C.catShade);
  shape(ellipsePixels(12, 21, 4, 2), C.catLight);

  if (eyes === 'closed') {
    for (const x of [6, 15]) {
      rect(x, 18, 1, 1, C.catLine);
      rect(x + 1, 19, 2, 1, C.catLine);
      rect(x + 3, 18, 1, 1, C.catLine);
    }
  } else if (eyes === 'happy') {
    for (const x of [6, 15]) {
      rect(x, 19, 1, 1, C.catLine);
      rect(x + 1, 18, 2, 1, C.catLine);
      rect(x + 3, 19, 1, 1, C.catLine);
    }
  } else {
    for (const x of [7, 15]) {
      rect(x, 17, 3, 3, C.catEye);
      rect(x + 1, 17, 1, 3, C.catLine);
    }
  }
  rect(11, 20, 3, 1, C.catPink);
  rect(12, 21, 1, 1, C.catLine);
  rect(10, 22, 2, 1, C.catLine);
  rect(13, 22, 2, 1, C.catLine);
  for (const x of [1, 20]) {
    rect(x, 20, 3, 1, C.catLight);
    rect(x, 22, 3, 1, C.catLight);
  }

  const curve = [[39, 20], [38, 22], [36, 23.5], [33, 24], [30, 24], [27, 24], [24, 24]];
  const tailPixels = new Map();
  curve.forEach(([x, y], i) => {
    const lift = tail * Math.max(0, i - 3) * 1.4;
    ellipsePixels(x, y - lift, 1.6, 1.4, 25, tailPixels);
  });
  shape(tailPixels, C.catFur, C.catLine);
  const tipLift = Math.round(tail * 3 * 1.4);
  rect(23, 23 - tipLift, 3, 3, C.catLight);
  rect(32, 23 - Math.round(tail * 0.2), 2, 3, C.catShade);
}

export function buildCatTextures(scene) {
  for (const [name, pose] of Object.entries(CAT_FRAMES)) {
    makeTexture(scene, `cat_${name}`, 43, 28, (painter) => drawCat(painter, pose));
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
