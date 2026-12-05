export const INGREDIENTS = [
  { id: 'black_tea', type: 'base', color: '#8a4a2e', tags: { warm: 2, energizing: 2 }, price: 0 },
  { id: 'green_tea', type: 'base', color: '#a9b45c', tags: { warm: 1, fresh: 1, calm: 1 }, price: 0 },
  { id: 'mint', type: 'aroma', color: '#7fb67a', tint: 0.18, tags: { fresh: 3, energizing: 1 }, garnish: 'mint', price: 0 },
  { id: 'lemon', type: 'aroma', color: '#e6cf6a', tint: 0.3, tags: { fresh: 2, energizing: 1, fruity: 1 }, garnish: 'lemon', price: 0 },
  { id: 'cinnamon', type: 'aroma', color: '#9a5230', tint: 0.25, tags: { warm: 2, spicy: 3 }, garnish: 'cinnamon', price: 0 },
  { id: 'chamomile', type: 'aroma', color: '#d9b455', tint: 0.25, tags: { calm: 3, floral: 2 }, garnish: 'chamomile', price: 0 },
  { id: 'honey', type: 'extra', color: '#d99a35', tint: 0.3, tags: { sweet: 3, creamy: 1 }, garnish: 'honey', price: 0 },
  { id: 'milk', type: 'extra', color: '#eadfca', tint: 0.55, tags: { creamy: 3, sweet: 1 }, garnish: 'milk', price: 0 },
];

export const SYNERGIES = [
  { pair: ['cinnamon', 'honey'], tags: { warm: 1 } },
  { pair: ['mint', 'lemon'], tags: { fresh: 1 } },
  { pair: ['chamomile', 'honey'], tags: { calm: 1 } },
];

export const TAGS = ['warm', 'fresh', 'sweet', 'calm', 'energizing', 'creamy', 'fruity', 'spicy', 'floral'];

export const getIngredient = (id) => INGREDIENTS.find((ingredient) => ingredient.id === id);
