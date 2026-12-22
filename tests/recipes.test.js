// Run with: node --test
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

// The app is made of plain browser scripts, so give them a stand-in window
const window = {};
const saved = new Map();
const localStorage = { getItem: k => saved.get(k) ?? null, setItem: (k, v) => saved.set(k, v) };
const context = vm.createContext({ window, localStorage, console, setTimeout, clearTimeout, AbortController });
for (const file of ['bangladeshi-recipes.js', 'recipes.js', 'i18n.js', 'kitchen.js']) {
  vm.runInContext(fs.readFileSync(path.join(__dirname, '..', file), 'utf8'), context, { filename: file });
}
const { RecipeAPI, BangladeshiRecipes, ingredientMatch, findSubstitutes, isHalalRecipe, scoreRecipe, I18n, STRINGS, Kitchen } = window;

const recipe = (names, extra = {}) => ({
  id: 'x', name: 'Test dish', category: '', cuisine: 'World', mealType: 'full',
  equipment: ['gas_stove'], instructions: '',
  ingredients: names.map(name => ({ name, measure: '' })), ...extra,
});

const realFetchWithCache = RecipeAPI.fetchWithCache;

// Answers API calls from a list of raw meals instead of the network
function stubAPI(meals) {
  const calls = [];
  RecipeAPI.fetchWithCache = async url => {
    calls.push(url);
    const params = new URL(url).searchParams;
    const uses = (m, name) => Object.entries(m).some(([k, v]) => k.startsWith('strIngredient') && v.toLowerCase() === name);
    let found = [];
    if (url.includes('lookup.php')) found = meals.filter(m => m.idMeal === params.get('i'));
    else if (params.has('s')) found = meals.filter(m => m.strMeal.toLowerCase().includes(params.get('s')));
    else if (params.has('a')) found = meals.filter(m => m.strCountry === params.get('a'));
    else if (params.has('i')) found = meals.filter(m => uses(m, params.get('i').replace(/_/g, ' ')));
    return { meals: found.length ? found : null };
  };
  return calls;
}
const rawMeal = (idMeal, strCountry, ings, strInstructions = 'Boil in a pot.') => ({
  idMeal, strMeal: `Meal ${idMeal}`, strCountry, strArea: null, strCategory: 'Chicken', strInstructions,
  ...Object.fromEntries(ings.map((n, i) => [`strIngredient${i + 1}`, n])),
});
const anyFilters = { mealType: 'all', cuisine: 'Any', equipment: ['gas_stove', 'induction', 'oven', 'microwave'] };

test('ingredients that are the same thing match', () => {
  for (const [have, need] of [
    ['chicken', 'chicken breast'], ['egg', 'eggs'], ['tomato', 'chopped tomatoes'],
    ['potatoes', 'potato'], ['garlic', 'garlic cloves'], ['garlic', 'garlic paste'],
    ['pepper', 'black pepper'], ['oil', 'olive oil'], ['rice', 'basmati rice'],
    ['aubergine', 'eggplant'], ['prawns', 'shrimp'], ['coriander', 'cilantro'],
    ['green chilli', 'green chili'], ['spring onions', 'scallions'], ['noodles', 'egg noodles'],
    ['capsicum', 'red pepper'], ['bay leaf', 'bay leaves'], ['egg plants', 'eggplant'], ['water', 'boiling water'], ['salt', 'sea salt'],
  ]) assert.ok(ingredientMatch(have, need), `${have} should match ${need}`);
});

test('ingredients that only share letters or a word do not match', () => {
  for (const [have, need] of [
    ['egg', 'eggplant'], ['water', 'watermelon'], ['water', 'rose water'], ['water', 'water chestnuts'],
    ['pepper', 'bell pepper'], ['corn', 'cornstarch'], ['rice', 'rice flour'], ['butter', 'butternut squash'],
    ['chicken', 'chicken stock'], ['milk', 'coconut milk'], ['coconut', 'coconut milk'], ['egg', 'egg noodles'],
    ['potato', 'sweet potato'], ['tomato', 'tomato paste'], ['sugar', 'sugar snap peas'], ['cloves', 'garlic cloves'],
    ['pepper', 'padron peppers'], ['salt', 'salt cod'], ['egg', 'egg rolls'], ['flour', 'flour tortilla'],
  ]) {
    assert.ok(!ingredientMatch(have, need), `${have} should not match ${need}`);
    assert.ok(!ingredientMatch(need, have), `${need} should not match ${have}`);
  }
});

test('halal check looks at whole words', () => {
  for (const name of [
    'chicken drumsticks', 'breadcrumbs', 'graham crackers', 'hamburger buns', 'ginger beer', 'red wine vinegar',
    'turkey bacon', 'beef', 'ginger', 'non-alcoholic wine',
  ]) assert.ok(isHalalRecipe(recipe([name])), `${name} should be halal`);
  for (const name of [
    'pork', 'ham', 'parma ham', 'lard', 'lardons', 'chorizo', 'gelatine', 'white wine', 'dark rum',
    'whisky', 'marsala', 'turkey bacon and ham',
  ]) assert.ok(!isHalalRecipe(recipe([name])), `${name} should not be halal`);
});

test('halal check reads the instructions', () => {
  assert.ok(!isHalalRecipe(recipe(['beef'], { instructions: 'Deglaze with red wine.' })));
  assert.ok(isHalalRecipe(recipe(['beef'], { instructions: 'Add white wine vinegar.' })));
  assert.ok(isHalalRecipe(recipe(['chicken'], { instructions: 'Brown the drumsticks.' })));
});

test('built-in recipes are halal and no substitute contains alcohol', () => {
  for (const r of BangladeshiRecipes) assert.ok(isHalalRecipe(r), r.name);
  for (const [name, subs] of Object.entries(window.SubstituteDB)) {
    for (const s of subs) assert.ok(isHalalRecipe(recipe([s])), `${name} -> ${s}`);
  }
});

test('substitutes are not borrowed from look-alike ingredients', () => {
  assert.equal(findSubstitutes('butternut squash').length, 0);
  assert.ok(findSubstitutes('chicken breast fillet').includes('chicken thigh'));
});

test('scoring counts a substitute as half and separates it from missing', () => {
  const result = scoreRecipe(recipe(['chicken', 'butter', 'saffron', 'salt']), ['chicken', 'ghee', 'salt']);
  assert.deepEqual([...result.matchedIngredients], ['chicken', 'salt']);
  assert.equal(result.substitutableIngredients[0].name, 'butter');
  assert.ok(result.substitutableIngredients[0].usable.includes('ghee'));
  assert.deepEqual([...result.missingIngredients], ['saffron']);
  assert.equal(result.matchPercent, 62.5);
});

test('water alone is not a substitute for buttermilk', () => {
  assert.equal(scoreRecipe(recipe(['buttermilk']), ['water']).substitutableIngredients.length, 0);
  assert.equal(scoreRecipe(recipe(['buttermilk']), ['water', 'yogurt']).substitutableIngredients.length, 1);
});

test('no equipment selected leaves only no-cook recipes', async () => {
  stubAPI([rawMeal('1', 'Greece', ['Lettuce'], 'Toss.'), rawMeal('2', 'Greece', ['Lettuce'])]);
  const found = await RecipeAPI.findRecipes(['lettuce'], ['salt'], { ...anyFilters, equipment: [] });
  assert.deepEqual(found.map(r => r.id).join(), '1');
});

test('an induction hob can cook stove-top recipes', async () => {
  stubAPI([]);
  const found = await RecipeAPI.findRecipes(['eggplant'], ['salt'], { ...anyFilters, equipment: ['induction'] });
  assert.ok(found.some(r => r.name === 'Begun Bharta'));
});

test('basics do not crowd out the typed ingredient', async () => {
  const filler = Array.from({ length: 30 }, (_, i) => rawMeal(`f${i}`, 'United Kingdom', ['Salt', 'Sugar', 'Garlic']));
  stubAPI([...filler, rawMeal('target', 'United Kingdom', ['Duck', 'Honey'])]);
  const found = await RecipeAPI.findRecipes(['duck'], ['salt', 'sugar', 'garlic'], anyFilters);
  assert.ok(found.some(r => r.id === 'target'));
});

test('cuisine filter searches the whole cuisine, not the top 25 of every cuisine', async () => {
  const filler = Array.from({ length: 30 }, (_, i) => rawMeal(`f${i}`, 'United Kingdom', ['Chicken', 'Salt']));
  stubAPI([...filler, rawMeal('mx', 'Mexico', ['Chicken'])]);
  const found = await RecipeAPI.findRecipes(['chicken'], ['salt'], { ...anyFilters, cuisine: 'Mexican' });
  assert.deepEqual(found.map(r => r.id).join(), 'mx');
});

test('spelling fixes apply to whole words only', async () => {
  const calls = stubAPI([]);
  await RecipeAPI.searchRecipesByName('Vindaloo', anyFilters);
  assert.ok(calls[0].endsWith('s=vindaloo'), calls[0]);
  calls.length = 0;
  await RecipeAPI.searchRecipesByName('Kacchi Biriyani', anyFilters);
  assert.ok(calls[0].endsWith('s=biryani'), calls[0]);
});

test('cuisine comes from the country, because strArea is inconsistent', () => {
  const cuisine = (strArea, strCountry) => RecipeAPI.normalizeMeal({ strArea, strCountry }).cuisine;
  assert.equal(cuisine('India', 'India'), 'Indian');
  assert.equal(cuisine(null, 'Bangladesh'), 'Bangladeshi');
  assert.equal(cuisine('United States', 'United States'), 'American');
  assert.equal(cuisine(null, 'Brazil'), 'Brazil');
});

test('results use the typed ingredient, not only basics', async () => {
  stubAPI([]);
  const found = await RecipeAPI.findRecipes(['chicken'], ['salt', 'water', 'onion'], anyFilters);
  assert.ok(found.length > 0);
  for (const r of found) assert.ok(r.ingredients.some(i => ingredientMatch('chicken', i.name)), r.name);
});

test('failed online requests are counted, so the page can say so', async () => {
  const before = { ...RecipeAPI.stats };
  await realFetchWithCache.call(RecipeAPI, 'https://example.invalid/'); // fetch does not exist here
  assert.equal(RecipeAPI.stats.failed, before.failed + 1);
});

test('every built-in recipe is complete in both languages', () => {
  const ids = new Set();
  for (const r of BangladeshiRecipes) {
    assert.ok(!ids.has(r.id), r.id);
    ids.add(r.id);
    assert.ok(r.nameBn && r.minutes > 0 && r.servings > 0, r.name);
    assert.equal(r.instructions.split('\n').length, r.instructionsBn.split('\n').length, `${r.name}: steps`);
    if (r.image) {
      assert.ok(fs.existsSync(path.join(__dirname, '..', r.image)), r.image);
      assert.ok(r.imageCredit.by && r.imageCredit.license && r.imageCredit.url, `${r.name}: photo credit`);
    }
  }
});

test('Bangla covers every message, ingredient and measure', () => {
  assert.deepEqual(Object.keys(STRINGS.bn).sort(), Object.keys(STRINGS.en).sort());
  for (const key of Object.keys(STRINGS.en)) {
    const slots = text => (text.match(/\{\w+\}/g) || []).sort().join();
    assert.equal(slots(STRINGS.bn[key]), slots(STRINGS.en[key]), key);
  }
  I18n.lang = 'bn';
  try {
    for (const r of BangladeshiRecipes) {
      for (const { name, measure } of r.ingredients) {
        assert.doesNotMatch(I18n.ingredient(name), /[a-z]/i, name);
        assert.doesNotMatch(I18n.measure(measure), /[a-z]/i, `${r.name}: ${measure}`);
      }
    }
    assert.equal(I18n.t('foundMany', { n: 25 }), '২৫টি রেসিপি পাওয়া গেছে');
  } finally {
    I18n.lang = 'en';
  }
});

test('Bangla and romanised ingredient names are understood', () => {
  assert.equal(I18n.toEnglish('আলু'), 'potato');
  assert.equal(I18n.toEnglish(' Begun '), 'eggplant');
  assert.equal(I18n.toEnglish('quinoa'), 'quinoa');
});

test('Bangla dish names search the online recipes in English', async () => {
  const calls = stubAPI([]);
  const found = await RecipeAPI.searchRecipesByName('মুরগি বিরিয়ানি', anyFilters);
  assert.ok(calls[0].endsWith('s=chicken%20biryani'), calls[0]);
  assert.ok(found.some(r => r.name === 'Kacchi Biryani'));
});

test('serving sizes scale amounts but not descriptions', () => {
  for (const [measure, factor, expected] of [
    ['500g', 2, '1000g'], ['1 1/2 cups', 2, '3 cups'], ['½ tsp', 2, '1 tsp'], ['1/2 cup', 0.5, '1/4 cup'],
    ['4-5', 2, '8-10'], ['175g/6oz', 2, '350g/12oz'], ['1 (12 oz.) can', 2, '2 (12 oz.) can'],
    ['2 x 400g tins', 2, '4 x 400g tins'], ['1.5 litres, full fat', 0.5, '0.75 litres, full fat'],
    ['to taste', 3, 'to taste'], ['', 2, ''], ['1.5 tbsp', 1, '1.5 tbsp'],
  ]) assert.equal(Kitchen.scaleMeasure(measure, factor), expected);
});

test('shopping list merges recipes and does not double up', () => {
  const stew = recipe(['chicken', 'salt', 'saffron'], { id: 'a', name: 'Stew' });
  stew.ingredients[0].measure = '500g';
  let list = Kitchen.addMissingToList([], stew, ['salt'], 2, 'recipe:a');
  list = Kitchen.addMissingToList(list, stew, ['salt'], 2, 'recipe:a');
  list = Kitchen.addMissingToList(list, { ...stew, id: 'b', name: 'Soup' }, ['salt'], 1, 'recipe:b');
  assert.deepEqual([...list.map(i => i.name)], ['chicken', 'saffron']);
  assert.deepEqual([...list[0].sources.map(s => `${s.recipe} ${s.measure}`)], ['Stew 1000g', 'Soup 500g']);
});

test('making the list from a changed plan removes what is no longer planned', () => {
  const dish = (id, ing) => ({ recipe: recipe([ing], { id, name: id }), factor: 1 });
  let list = Kitchen.addToShoppingList([], 'milk', { id: 'manual' });
  list = Kitchen.addPlanToList(list, { sat: { lunch: dish('a', 'beef') } }, []);
  list = Kitchen.addPlanToList(list, { sun: { dinner: dish('b', 'fish') } }, []);
  assert.deepEqual([...list.map(i => i.name)], ['milk', 'fish']);
});

test('damaged saved data falls back to the default', () => {
  saved.set('justcook.plan', '{broken');
  assert.deepEqual({ ...Kitchen.Store.load('plan', {}) }, {});
  saved.set('justcook.shopping', '{"a":1}');
  assert.equal(Kitchen.Store.load('shopping', []).length, 0);
});

test('the offline app saves every script the page loads', () => {
  const read = f => fs.readFileSync(path.join(__dirname, '..', f), 'utf8');
  for (const [, file] of read('index.html').matchAll(/<script src="([^"]+)"/g)) {
    assert.ok(read('sw.js').includes(`'${file}'`), file);
  }
});
