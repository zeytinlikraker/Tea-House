import { PALETTE as C } from './palette.js';
import { makeTexture, drawMap } from './pixel.js';
import { INGREDIENTS } from '../data/ingredients.js';

const COLORS = {
  k: C.catLine, w: '#f4ecdb', c: C.cream, g: '#7fb67a', G: '#527d55', y: '#e6cf6a', Y: '#bf9f43',
  b: '#a8623a', B: '#744029', o: '#d99a35', O: '#a96f24', t: '#8a4a2e',
};

const ICONS = {
  black_tea: ['.......', '....tt.', '..tttt.', '.ttkt..', '.tktt..', '.kt....', 'k......'],
  green_tea: ['.......', '....gg.', '..gggg.', '.ggGg..', '.gGgg..', '.Gg....', 'G......'],
  mint: ['...g...', '..ggg..', 'gg.G.gg', 'gggGggg', '.ggGgg.', '...G...', '...G...'],
  lemon: ['..YYY..', '.YyyyY.', 'YywywyY', 'Yyywyyy', 'YywywyY', '.YyyyY.', '..YYY..'],
  cinnamon: ['.....bb', '....bbB', '.bbbbB.', 'bbBbB..', '.bBB...', 'bbB....', 'bB.....'],
  chamomile: ['..w.w..', '.wwwww.', 'wwyyyww', '.wyYyw.', 'wwyyyww', '.wwwww.', '..w.w..'],
  honey: ['...o...', '...o...', '..ooo..', '.ooooo.', '.owooo.', '.oooOo.', '..OOO..'],
  milk: ['..ccc..', '..www..', '.wwwww.', '.wcccw.', '.wcccw.', '.wwwww.', '.wwwww.'],
};

const TINS = {
  black_tea: { body: '#8a5258', shade: '#6e404a' },
  green_tea: { body: '#6f8a66', shade: '#546b50' },
};

function box({ rect }, x, y, w, h, fill) {
  rect(x + 1, y, w - 2, h, C.catLine);
  rect(x, y + 1, w, h - 2, C.catLine);
  rect(x + 1, y + 1, w - 2, h - 2, fill);
}

function drawTin(painter, id) {
  const { rect } = painter;
  const { body, shade } = TINS[id];
  box(painter, 1, 3, 13, 15, body);
  rect(11, 4, 2, 13, shade);
  box(painter, 2, 0, 11, 5, shade);
  rect(3, 1, 9, 1, body);
  rect(3, 7, 9, 9, C.cream);
  drawMap(painter, ICONS[id], COLORS, 4, 8);
}

function drawJar(painter, id) {
  const { rect } = painter;
  box(painter, 1, 3, 13, 15, '#71858c');
  rect(2, 15, 11, 2, '#5d7078');
  drawMap(painter, ICONS[id], COLORS, 4, 8);
  rect(3, 5, 1, 9, '#a9bfc2');
  box(painter, 3, 0, 9, 5, C.woodHi);
  rect(4, 3, 7, 1, C.woodDark);
}

function drawHoneyPot(painter) {
  const { rect } = painter;
  box(painter, 0, 6, 15, 12, '#c98a32');
  rect(11, 8, 3, 8, '#a96f24');
  rect(2, 8, 1, 7, '#ecbc68');
  box(painter, 2, 2, 11, 5, C.curtain);
  rect(3, 5, 9, 1, C.cream);
  rect(4, 9, 7, 7, C.cream);
  drawMap(painter, ICONS.honey, COLORS, 4, 9);
}

function drawBottle(painter) {
  const { rect } = painter;
  box(painter, 4, 2, 7, 6, '#eadfca');
  box(painter, 2, 6, 11, 12, '#eadfca');
  rect(5, 6, 5, 2, '#eadfca');
  box(painter, 4, 0, 7, 3, C.teapot);
  rect(3, 9, 9, 6, C.teapotLight);
  rect(5, 10, 5, 4, '#f4ecdb');
  rect(10, 15, 2, 2, '#c9bda8');
}

export function buildIngredientTextures(scene) {
  for (const { id, type } of INGREDIENTS) {
    makeTexture(scene, `jar_${id}`, 15, 18, (painter) => {
      if (type === 'base') drawTin(painter, id);
      else if (id === 'honey') drawHoneyPot(painter);
      else if (id === 'milk') drawBottle(painter);
      else drawJar(painter, id);
    });
    makeTexture(scene, `icon_${id}`, 7, 7, (painter) => drawMap(painter, ICONS[id], COLORS));
  }
}
