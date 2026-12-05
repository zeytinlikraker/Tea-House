import { buildRoomTextures } from '../art/room.js';
import { buildCatTextures } from '../art/cat.js';

export default class BootScene extends Phaser.Scene {
  constructor() {
    super('BootScene');
  }

  create() {
    buildRoomTextures(this);
    buildCatTextures(this);
    this.scene.start('TeaShopScene');
  }
}
