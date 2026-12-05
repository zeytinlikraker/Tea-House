import { PALETTE as C } from '../art/palette.js';
import { WIDTH, PX } from '../art/pixel.js';
import { t } from '../i18n/index.js';
import WindowView from '../objects/WindowView.js';
import Cat from '../objects/Cat.js';
import Cup from '../objects/Cup.js';
import Shelf from '../objects/Shelf.js';
import Button from '../objects/Button.js';
import InfoLine from '../objects/InfoLine.js';
import GameState from '../core/GameState.js';
import { isEmpty } from '../systems/brew.js';

export default class TeaShopScene extends Phaser.Scene {
  constructor() {
    super('TeaShopScene');
  }

  create() {
    this.windowView = new WindowView(this);
    this.add.image(0, 0, 'room').setOrigin(0).setDepth(10);
    this.add.text(WIDTH / 2, 10 * PX, t('game.title'), {
      fontFamily: 'ui-monospace, Consolas, monospace',
      fontSize: '16px',
      color: C.cream,
    }).setOrigin(0.5).setDepth(11);

    this.createTeapot();
    new Cat(this);
    this.createWorkbench();
  }

  createWorkbench() {
    const state = new GameState();
    new Cup(this, state);
    const info = new InfoLine(this, state);
    this.shelf = new Shelf(this, state, {
      onPick: (id) => {
        if (state.pick(id) === 'full') info.flash('info.full');
        else info.showCup();
      },
      onHover: (id) => info.showIngredient(id),
      onLeave: () => info.showCup(),
    });
    const empty = new Button(this, {
      x: 30, y: 174, width: 38, height: 13, label: t('ui.empty'),
      onClick: () => {
        state.emptyCup();
        info.showCup();
      },
    });
    empty.setEnabled(false);
    state.on('cup', () => empty.setEnabled(!isEmpty(state.cup)));
  }

  createTeapot() {
    this.sillTeapot = this.add.image(134 * PX, 126 * PX, 'teapot').setOrigin(0, 1).setDepth(20);
    this.time.addEvent({
      delay: 900,
      loop: true,
      callback: () => {
        const steam = this.add.image(136 * PX, 115 * PX, 'dot').setDepth(21).setAlpha(0.5);
        this.tweens.add({
          targets: steam,
          x: steam.x + Phaser.Math.Between(-10, 4),
          y: steam.y - 30,
          alpha: 0,
          duration: 2800,
          onComplete: () => steam.destroy(),
        });
      },
    });
  }

  update(time, delta) {
    this.windowView.update(time, delta);
  }
}
