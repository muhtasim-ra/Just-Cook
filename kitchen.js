// ============================================================================
// Just Cook — Saved data (pantry, favourites, meal plan, shopping list)
// and serving sizes. No page elements are touched here.
// ============================================================================

// ── Browser Storage ─────────────────────────────────────────────────────────
const Store = {
  load(key, fallback) {
    try {
      const value = JSON.parse(localStorage.getItem(`justcook.${key}`));
      const sameShape = value !== null && typeof value === typeof fallback
        && Array.isArray(value) === Array.isArray(fallback);
      return sameShape ? value : fallback;
    } catch {
      return fallback; // Storage is blocked, or the saved text is damaged
    }
  },

  // Returns false when the browser refuses to save (private mode, storage full)
  save(key, value) {
    try {
      localStorage.setItem(`justcook.${key}`, JSON.stringify(value));
      return true;
    } catch {
      return false;
    }
  },
};

// Drops the match results, which depend on what was in the pantry at the time
function plainRecipe(recipe) {
  const { matchedIngredients, missingIngredients, substitutableIngredients, matchPercent, ...rest } = recipe;
  return rest;
}

// ── Meal Plan ───────────────────────────────────────────────────────────────
// { sat: { dinner: { recipe, factor } }, ... }
const PLAN_DAYS = ['sat', 'sun', 'mon', 'tue', 'wed', 'thu', 'fri']; // Week starts on Saturday in Bangladesh
const PLAN_MEALS = ['breakfast', 'lunch', 'dinner'];

function plannedMeals(plan) {
  return PLAN_DAYS.flatMap(day => PLAN_MEALS
    .filter(meal => plan[day] && plan[day][meal])
    .map(meal => ({ day, meal, ...plan[day][meal] })));
}

// ── Shopping List ───────────────────────────────────────────────────────────
// [{ key, name, bought, sources: [{ id, recipe, measure }] }]
// One item can be needed by several recipes; each source is one of them.

function addToShoppingList(list, name, source) {
  const key = canonicalIngredient(name).text.trim();
  if (!key) return list;
  const existing = list.find(item => item.key === key);
  if (!existing) return [...list, { key, name, bought: false, sources: [source] }];

  // Asking again for the same recipe updates the amount instead of adding twice
  const sources = [...existing.sources.filter(s => s.id !== source.id), source];
  return list.map(item => (item === existing ? { ...item, bought: false, sources } : item));
}

function addMissingToList(list, recipe, available, factor, sourceId) {
  const scored = scoreRecipe(recipe, available);
  return recipe.ingredients
    .filter(ing => scored.missingIngredients.includes(ing.name))
    .reduce((result, ing) => addToShoppingList(result, ing.name, {
      id: sourceId, recipe: recipe.name, recipeBn: recipe.nameBn, measure: scaleMeasure(ing.measure, factor),
    }), list);
}

// Replaces whatever an earlier version of the plan put on the list
function addPlanToList(list, plan, available) {
  const withoutPlan = list
    .map(item => ({ ...item, sources: item.sources.filter(s => !s.id.startsWith('plan:')) }))
    .filter(item => item.sources.length > 0);
  return plannedMeals(plan).reduce(
    (result, { day, meal, recipe, factor }) => addMissingToList(result, recipe, available, factor, `plan:${day}:${meal}`),
    withoutPlan
  );
}

// ── Serving Sizes ───────────────────────────────────────────────────────────
const FRACTION_CHARS = { '¼': 0.25, '½': 0.5, '¾': 0.75, '⅓': 1 / 3, '⅔': 2 / 3, '⅛': 0.125 };
const NICE_FRACTIONS = [[0, ''], [0.125, '1/8'], [0.25, '1/4'], [1 / 3, '1/3'], [0.5, '1/2'], [2 / 3, '2/3'], [0.75, '3/4'], [1, '']];

function parseQuantity(text) {
  return text.trim().split(/\s+|(?=[¼½¾⅓⅔⅛])/).filter(Boolean).reduce((sum, part) => {
    if (part in FRACTION_CHARS) return sum + FRACTION_CHARS[part];
    const [top, bottom] = part.split('/').map(Number);
    return sum + (bottom ? top / bottom : top);
  }, 0);
}

function formatQuantity(value, isMetric) {
  if (isMetric) return String(value >= 20 ? Math.round(value) : Math.round(value * 100) / 100);
  const whole = Math.floor(value);
  const [fraction, label] = NICE_FRACTIONS.find(([f]) => Math.abs(value - whole - f) < 0.03) || [];
  if (fraction === undefined) return String(Math.round(value * 10) / 10 || Math.round(value * 100) / 100);
  if (fraction === 1) return String(whole + 1);
  return [whole || '', label].filter(Boolean).join(' ') || '0';
}

// Multiplies the amounts in text such as "1 1/2 cups" or "500g/1lb, cubed".
// Text in brackets and pack sizes ("2 x 400g tins") describe the item, so they stay.
function scaleMeasure(measure, factor) {
  if (!measure || factor === 1) return measure;
  const number = String.raw`(?:\d+\s+\d+\/\d+|\d+\/\d+|\d+(?:\.\d+)?\s*[¼½¾⅓⅔⅛]|\d+(?:\.\d+)?|[¼½¾⅓⅔⅛])`;
  const pattern = new RegExp(String.raw`(\([^)]*\))|(${number})(\s*(?:kg|g|ml|litres?|l)\b)?(\s*(?:x\s*)?${number}\s*-?\s*(?:kg|g|ml|oz|ounces?|cl)\b)?`, 'gi');
  return measure.replace(pattern, (all, brackets, amount, metric = '', packSize = '') => {
    if (brackets) return brackets;
    return formatQuantity(parseQuantity(amount) * factor, Boolean(metric)) + metric + packSize;
  });
}

window.Kitchen = {
  Store, plainRecipe, PLAN_DAYS, PLAN_MEALS, plannedMeals,
  addToShoppingList, addMissingToList, addPlanToList, scaleMeasure,
};
