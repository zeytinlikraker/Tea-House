import { PALETTE as C, toNumber } from '../art/palette.js';
import { PX, ART_WIDTH } from '../art/pixel.js';
import { SHELVES } from '../art/room.js';
import { INGREDIENTS } from '../data/ingredients.js';
import { contents } from '../systems/brew.js';

const SLOT = 18;
const GROUP_GAP = 10;
const ROWS = [['base', 'extra'], ['aroma']];

export default class Shelf {
  constructor(scene, state, { onPick, onHover, onLeave }) {
    this.state = state;
    this.jars = new Map();

    ROWS.forEach((types, row) => {
      const groups = types
        .map((type) => INGREDIENTS.filter((item) => item.type === type && state.unlocked.includes(item.id)))
        .filter((group) => group.length);
      const count = groups.reduce((sum, group) => sum + group.length, 0);
      let x = Math.floor((ART_WIDTH - count * SLOT - (groups.length - 1) * GROUP_GAP) / 2);

      for (const group of groups) {
        for (const { id } of group) {
          const bottom = SHELVES[row];
          const image = scene.add.image((x + 1) * PX, bottom * PX, `jar_${id}`).setOrigin(0, 1).setDepth(30);
          const marker = scene.add.rectangle((x + 8.5) * PX, (bottom + 2) * PX, 11 * PX, PX, toNumber(C.cream))
            .setDepth(31).setVisible(false);
          scene.add.zone(x * PX, (bottom - 19) * PX, SLOT * PX, 21 * PX)
            .setOrigin(0)
            .setInteractive({ useHandCursor: true })
            .on('pointerdown', () => onPick(id))
            .on('pointerover', () => {
              this.hovered = id;
              this.refresh();
              onHover(id);
            })
            .on('pointerout', () => {
              this.hovered = null;
              this.refresh();
              onLeave();
            });
          this.jars.set(id, { image, marker, bottom });
          x += SLOT;
        }
        x += GROUP_GAP;
      }
    });

    state.on('cup', () => this.refresh());
  }

  refresh() {
    const chosen = contents(this.state.cup);
    for (const [id, { image, marker, bottom }] of this.jars) {
      const selected = chosen.includes(id);
      marker.setVisible(selected);
      image.setY((bottom - (selected || this.hovered === id ? 1 : 0)) * PX);
    }
  }

  positionOf(id) {
    const { image } = this.jars.get(id);
    return { x: image.x + image.width / 2, y: image.y - image.height / 2 };
  }
}
