import { INGREDIENTS } from '../data/ingredients.js';
import { CUSTOMERS } from '../data/customers.js';
import { REQUESTS, getRequest } from '../data/requests.js';
import { DEFAULT_CUP } from '../data/cups.js';
import { createCup, isEmpty, pickIngredient, liquidColor, recipeKey } from '../systems/brew.js';
import { evaluate, tipFor } from '../systems/scoring.js';
import { chooseVisit, nextPhase } from '../systems/customerFlow.js';

export default class GameState {
  constructor() {
    this.cup = createCup();
    this.cupStyle = DEFAULT_CUP;
    this.unlocked = INGREDIENTS.filter((ingredient) => ingredient.price === 0).map((ingredient) => ingredient.id);
    this.coins = 0;
    this.tried = new Set();
    this.visit = null;
    this.previousVisit = null;
    this.autoInvite = true;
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

  setAutoInvite(enabled) {
    if (this.autoInvite === enabled) return;
    this.autoInvite = enabled;
    this.emit('autoInvite', enabled);
  }

  callCustomer(random = Math.random) {
    if (this.visit) return false;
    const choice = chooseVisit({
      customers: CUSTOMERS,
      requests: REQUESTS,
      unlocked: this.unlocked,
      previous: this.previousVisit,
      random,
    });
    this.visit = { ...choice, phase: 'arriving', hinted: false, result: null };
    this.emit('visit', this.visit);
    return true;
  }

  advance(from) {
    if (this.visit?.phase !== from) return false;
    const phase = nextPhase(from);
    if (from === 'drinking') {
      this.coins += this.visit.result.tip;
      this.emit('coins', this.coins);
    }
    if (phase) {
      this.visit.phase = phase;
    } else {
      this.previousVisit = this.visit;
      this.visit = null;
    }
    this.emit('visit', this.visit);
    return true;
  }

  askHint() {
    if (this.visit?.phase !== 'waiting' || this.visit.hinted) return;
    this.visit.hinted = true;
    this.emit('hint', this.visit);
  }

  canServe() {
    return this.visit?.phase === 'waiting' && Boolean(this.cup.base);
  }

  serve() {
    if (!this.canServe()) return null;
    const served = this.cup;
    const key = recipeKey(served);
    const isNew = !this.tried.has(key);
    const tier = evaluate(served, getRequest(this.visit.requestId));
    this.tried.add(key);
    this.visit.result = { tier, isNew, key, tip: tipFor(tier, isNew), color: liquidColor(served) };
    this.cup = createCup();
    this.emit('cup', { action: 'served', previous: served });
    this.advance('waiting');
    return this.visit.result;
  }
}
