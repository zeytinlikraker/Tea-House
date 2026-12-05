import { getIngredient } from '../data/ingredients.js';
import { getRequest } from '../data/requests.js';
import { CUPS } from '../data/cups.js';
import { MAX_ADDITIONS, recipeKey } from '../systems/brew.js';
import { NAME_LIMIT } from '../systems/notebook.js';

export const SAVE_KEY = 'cay_evi_save';
export const BACKUP_KEY = 'cay_evi_save_backup';
export const VERSION = 1;

const TIERS = ['different', 'good', 'perfect'];
const count = (value, fallback = 0) => (Number.isFinite(value) && value >= 0 ? Math.floor(value) : fallback);

function readRecipe(saved) {
  const additions = Array.isArray(saved?.additions) ? [...new Set(saved.additions)] : null;
  const valid = additions
    && getIngredient(saved.base)?.type === 'base'
    && additions.length <= MAX_ADDITIONS
    && additions.every((id) => getIngredient(id) && getIngredient(id).type !== 'base');
  if (!valid) return null;
  return {
    key: recipeKey({ base: saved.base, additions }),
    base: saved.base,
    additions: additions.sort(),
    name: typeof saved.name === 'string' ? saved.name.slice(0, NAME_LIMIT) : null,
    favorite: saved.favorite === true,
    discoveredAt: count(saved.discoveredAt),
    count: count(saved.count, 1),
    bestTier: TIERS.includes(saved.bestTier) ? saved.bestTier : 'different',
    requests: Array.isArray(saved.requests) ? saved.requests.filter(getRequest) : [],
  };
}

export function parseSave(data) {
  const recipes = Object.values(data?.recipes ?? {}).map(readRecipe).filter(Boolean);
  return {
    coins: count(data?.coins),
    unlocked: Array.isArray(data?.unlocked) ? data.unlocked.filter(getIngredient) : [],
    recipes: Object.fromEntries(recipes.map((recipe) => [recipe.key, recipe])),
    cupStyle: CUPS.some((cup) => cup.id === data?.cupStyle) ? data.cupStyle : null,
  };
}

export default class SaveManager {
  constructor(storage) {
    this.storage = storage;
  }

  load() {
    let raw = null;
    try {
      raw = this.storage?.getItem(SAVE_KEY) ?? null;
      return raw ? parseSave(JSON.parse(raw)) : null;
    } catch {
      if (raw) this.write(BACKUP_KEY, raw);
      return null;
    }
  }

  save(state) {
    this.write(SAVE_KEY, JSON.stringify({ version: VERSION, ...state.snapshot() }));
  }

  write(key, value) {
    try {
      this.storage?.setItem(key, value);
    } catch {
      this.storage = null;
    }
  }

  attach(state) {
    for (const event of ['coins', 'recipes', 'visit']) state.on(event, () => this.save(state));
  }
}
