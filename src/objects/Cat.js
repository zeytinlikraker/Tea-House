import { PX } from '../art/pixel.js';
import { catTexture } from '../art/cat.js';

const LEFT = 20;
const BOTTOM = 126;
const CUSHION_LIFT = 3;

export default class Cat {
  constructor(scene, state) {
    this.scene = scene;
    this.state = state;
    this.busy = false;
    this.breathing = false;
    this.frame = 'rest';
    this.sprite = scene.add.image(LEFT * PX, BOTTOM * PX, catTexture(state.catCoat, false, 'rest'))
      .setOrigin(0, 1)
      .setDepth(20)
      .setInteractive({ useHandCursor: true });
    this.sprite.on('pointerdown', () => this.pet());
    state.on('shop', () => this.dress());
    this.dress();

    scene.time.addEvent({ delay: 1700, loop: true, callback: () => this.breathe() });
    scene.time.addEvent({ delay: 3200, loop: true, callback: () => this.floatZ() });
    this.scheduleTwitch();
  }

  get bottom() {
    return BOTTOM - (this.state.hasDecor('cushion') ? CUSHION_LIFT : 0);
  }

  dress() {
    this.sprite.setY(this.bottom * PX);
    this.show(this.frame);
  }

  show(frame) {
    this.frame = frame;
    this.sprite.setTexture(catTexture(this.state.catCoat, this.state.hasDecor('collar'), frame));
  }

  breathe() {
    this.breathing = !this.breathing;
    if (!this.busy) this.show(this.breathing ? 'breathe' : 'rest');
  }

  play(steps) {
    this.busy = true;
    let at = 0;
    for (const [frame, duration] of steps) {
      this.scene.time.delayedCall(at, () => this.show(frame));
      at += duration;
    }
    this.scene.time.delayedCall(at, () => {
      this.busy = false;
      this.show('rest');
    });
  }

  scheduleTwitch() {
    this.scene.time.delayedCall(Phaser.Math.Between(6000, 16000), () => {
      if (!this.busy) {
        this.play(Math.random() < 0.6
          ? [['tailUp', 260], ['tailHigh', 500], ['tailUp', 260]]
          : [['ear', 140], ['rest', 120], ['ear', 140]]);
      }
      this.scheduleTwitch();
    });
  }

  pet() {
    if (this.busy) return;
    this.play([['awake', 900], ['happy', 1800]]);
    if (this.state.hasDecor('collar')) this.scene.audio.play('jingle');
    this.scene.audio.play('meow');
    this.scene.time.delayedCall(600, () => this.scene.audio.play('purr', 2.1));
    this.heart();
  }

  watch() {
    if (this.busy) return;
    this.play([['awake', 700], ['tailUp', 200], ['tailHigh', 500], ['awake', 700]]);
  }

  heart() {
    this.float(this.scene.add.image((LEFT + 14) * PX, (this.bottom - 22) * PX, 'heart'), 1600);
  }

  floatZ() {
    if (this.busy) return;
    const z = this.scene.add.text((LEFT + 4) * PX, (this.bottom - 24) * PX, 'z', {
      fontFamily: 'ui-monospace, Consolas, monospace',
      fontSize: '12px',
      color: '#d9c8a9',
    });
    this.float(z.setAlpha(0.7), 2600);
  }

  float(object, duration) {
    object.setDepth(21);
    this.scene.tweens.add({
      targets: object,
      x: object.x - 10,
      y: object.y - 26,
      alpha: 0,
      duration,
      onComplete: () => object.destroy(),
    });
  }
}
