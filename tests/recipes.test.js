// Run with: node --test
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

// recipes.js is a plain browser script, so give it a stand-in window
const window = {};
const source = fs.readFileSync(path.join(__dirname, '..', 'recipes.js'), 'utf8');
vm.runInNewContext(source, { window, console, setTimeout, clearTimeout, AbortController });
const { RecipeAPI, BangladeshiRecipes, ingredientMatch, findSubstitutes, isHalalRecipe, scoreRecipe } = window;

const recipe = (names, extra = {}) => ({
  id: 'x', name: 'Test dish', category: '', cuisine: 'World', mealType: 'full',
  equipment: ['gas_stove'], instructions: '',
  ingredients: names.map(name => ({ name, measure: '' })), ...extra,
});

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
