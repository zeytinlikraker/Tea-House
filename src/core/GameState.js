import { INGREDIENTS } from '../data/ingredients.js';
import { DEFAULT_CUP } from '../data/cups.js';
import { createCup, isEmpty, pickIngredient } from '../systems/brew.js';

export default class GameState {
  constructor() {
    this.cup = createCup();
    this.cupStyle = DEFAULT_CUP;
    this.unlocked = INGREDIENTS.filter((ingredient) => ingredient.price === 0).map((ingredient) => ingredient.id);
    this.listeners = {};
  }

  on(event, listener) {
    (this.listeners[event] ??= []).push(listener);
  }

  emit(event, payload) {
    this.listeners[event]?.forEach((listener) => listener(payload));
  }

  pick(id) {
    if (!this.unlocked.includes(id)) return 'locked';
    const { cup, action } = pickIngredient(this.cup, id);
    this.cup = cup;
    this.emit('cup', { action, id });
    return action;
  }

  emptyCup() {
    if (isEmpty(this.cup)) return;
    const previous = this.cup;
    this.cup = createCup();
    this.emit('cup', { action: 'emptied', previous });
  }
}
