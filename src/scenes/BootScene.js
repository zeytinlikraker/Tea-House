import { buildRoomTextures } from '../art/room.js';
import { buildCatTextures } from '../art/cat.js';
import { buildIngredientTextures } from '../art/ingredients.js';

export default class BootScene extends Phaser.Scene {
  constructor() {
    super('BootScene');
  }

  create() {
    buildRoomTextures(this);
    buildCatTextures(this);
    buildIngredientTextures(this);
    this.scene.start('TeaShopScene');
  }
}
