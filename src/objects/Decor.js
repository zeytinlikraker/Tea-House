import { PX } from '../art/pixel.js';
import { toNumber } from '../art/palette.js';
import { BULBS, WIRE } from '../art/decor.js';

const SILL = 126;
const YARN_X = 62;
const BOWL_X = 81;
const RADIO_X = 146;

export default class Decor {
  constructor(scene, state, cat) {
    this.scene = scene;
    this.cat = cat;

    const sill = (id, x, depth, bottom = SILL) =>
      scene.add.image(x * PX, bottom * PX, `decor_${id}`).setOrigin(0, 1).setDepth(depth);
    const clickable = (image, onClick) =>
      image.setInteractive({ useHandCursor: true }).on('pointerdown', onClick);

    this.parts = {
      cushion: [sill('cushion', 18, 19, SILL + 1)],
      yarn: [sill('yarn', YARN_X, 21)],
      bowl: [clickable(sill('bowl', BOWL_X, 21), () => this.feed())],
      radio: [clickable(sill('radio', RADIO_X, 21), () => this.tune())],
      plant: [scene.add.image(137 * PX, 20 * PX, 'decor_plant').setOrigin(0).setDepth(14)],
      lights: this.createLights(),
    };

    state.on('shop', () => this.apply(state));
    this.apply(state);
  }

  createLights() {
    const wire = this.scene.add.image(WIRE.x * PX, WIRE.y * PX, 'light_wire').setOrigin(0).setDepth(13);
    const bulbs = BULBS.flatMap(({ x, y, color }, i) => {
      const glow = this.scene.add.circle((x + 1.5) * PX, (y + 2) * PX, 9, toNumber(color), 0.16).setDepth(12);
      const bulb = this.scene.add.image(Math.round(x) * PX, y * PX, `bulb_${i}`).setOrigin(0).setDepth(13);
      this.scene.tweens.add({
        targets: glow, alpha: 0.35, duration: 2200 + (i % 5) * 400, delay: i * 230, yoyo: true, repeat: -1, ease: 'Sine.inOut',
      });
      return [glow, bulb];
    });
    return [wire, ...bulbs];
  }

  apply(state) {
    for (const [id, objects] of Object.entries(this.parts)) {
      objects.forEach((object) => object.setVisible(state.hasDecor(id)));
    }
  }

  feed() {
    if (this.cat.busy) return;
    this.scene.audio.play('tick');
    this.cat.pet();
  }

  tune() {
    if (this.playing) return;
    this.playing = true;
    this.scene.audio.play('tune');
    for (let i = 0; i < 5; i++) {
      this.scene.time.delayedCall(i * 520, () => {
        const note = this.scene.add.image((RADIO_X + 4 + (i % 3) * 5) * PX, 108 * PX, 'note').setDepth(51);
        this.scene.tweens.add({
          targets: note,
          x: note.x - 14 + (i % 2) * 20,
          y: note.y - 40,
          alpha: 0,
          duration: 1700,
          onComplete: () => note.destroy(),
        });
      });
    }
    this.scene.time.delayedCall(3600, () => {
      this.playing = false;
    });
  }
}
