import { PALETTE as C } from './palette.js';
import { ellipsePixels, drawMap } from './pixel.js';
import { mixColors } from '../systems/brew.js';

export const CUP_SIZE = { w: 44, h: 40 };

const COLORS = {
  k: C.catLine, w: '#f4ecdb', g: '#7fb67a', G: '#527d55', y: '#e6cf6a', Y: '#bf9f43', b: '#a8623a', B: '#744029',
};

const GARNISH = {
  mint: { x: 10, y: 8, rows: ['.gg......', 'gggg..gg.', '.gGgggGgg', '..ggGGgg.', '....G....'] },
  lemon: { x: 27, y: 6, rows: ['..YYYYY..', '.YywywyY.', 'YyywwwyyY', 'YwwwYwwwY', 'YyywwwyyY', '.YywywyY.', '..YYYYY..'] },
  cinnamon: { x: 24, y: 1, rows: ['.......bb', '......bbB', '.....bbB.', '....bbB..', '...bbB...', '..bbB....', '.bbB.....', 'bbB......', 'bB.......'] },
  chamomile: { x: 14, y: 11, rows: ['..w.w..', '.wwYww.', 'wwYyYww', '.wwYww.', '..w.w..'] },
};

function classicBody({ rect, shape }, colors) {
  shape(ellipsePixels(22, 33, 20, 5), colors.body, C.catLine);
  shape(ellipsePixels(22, 32, 13, 2), colors.shade);

  const handle = ellipsePixels(36, 22, 6, 6);
  for (const key of ellipsePixels(36, 22, 2.5, 2.5).keys()) handle.delete(key);
  shape(handle, colors.body, C.catLine);

  const body = ellipsePixels(22, 25, 11, 8);
  for (let y = 14; y <= 25; y++) {
    const half = y < 21 ? 15 : 15 - Math.round((y - 20) * 0.7);
    for (let x = 22 - half; x <= 22 + half; x++) body.set(`${x},${y}`, [x, y]);
  }
  shape(body, colors.body, C.catLine);
  rect(31, 17, 4, 9, colors.shade);
  rect(30, 26, 3, 4, colors.shade);
  rect(10, 18, 2, 8, colors.light);
  rect(9, 22, 27, 2, colors.trim);

  shape(ellipsePixels(22, 14, 15, 4), colors.light, C.catLine);
  shape(ellipsePixels(22, 14, 13, 3), colors.inside);
}

const SHAPES = { classic: { body: classicBody, liquid: { x: 22, y: 14, rx: 13, ry: 3 } } };

export function drawCup(painter, style, { color, level, additions }) {
  const shape = SHAPES[style.shape];
  const { x, y, rx, ry } = shape.liquid;
  shape.body(painter, style.colors);

  const filled = color && level > 0.02;
  if (filled) {
    const surface = ellipsePixels(x, y + (1 - level) * 2, rx - (1 - level) * 6, ry * Math.max(level, 0.3), y + ry);
    painter.shape(surface, color);
    if (level > 0.7) painter.rect(x - 8, y - 1, 5, 1, mixColors(color, '#ffffff', 0.3));
  }

  if (additions.includes('milk')) {
    const swirl = filled ? mixColors(color, '#ffffff', 0.55) : '#f4ecdb';
    for (const [dx, dy, w] of [[-2, -2, 6], [3, -1, 3], [-4, 0, 3], [-2, 1, 7]]) painter.rect(x + dx, y + dy, w, 1, swirl);
  }
  if (additions.includes('honey')) {
    for (const [dx, dy, w] of [[3, -1, 5], [2, 0, 2], [4, 1, 5], [8, 0, 2]]) painter.rect(x + dx, y + dy, w, 1, '#f0b84a');
  }
  for (const id of additions) {
    const garnish = GARNISH[id];
    if (garnish) drawMap(painter, garnish.rows, COLORS, garnish.x, garnish.y);
  }
}
