// ============================================================================
// Just Cook — Recipe Data Layer
// TheMealDB API, matching, substitutes and halal check.
// The built-in recipes are in bangladeshi-recipes.js, which must load first.
// ============================================================================

const API_BASE = 'https://www.themealdb.com/api/json/v1/1';

// ── Substitute Ingredient Database ──────────────────────────────────────────
const SubstituteDB = {
  // Dairy
  'butter': ['margarine', 'coconut oil', 'ghee', 'olive oil'],
  'milk': ['almond milk', 'oat milk', 'coconut milk', 'soy milk'],
  'cream': ['coconut cream', 'cashew cream', 'evaporated milk'],
  'yogurt': ['sour cream', 'coconut yogurt', 'buttermilk'],
  'cheese': ['nutritional yeast', 'tofu', 'cashew cheese'],
  'sour cream': ['yogurt', 'coconut cream', 'cashew cream'],
  'buttermilk': ['milk with lemon juice', 'yogurt with water'],
  'ghee': ['clarified butter', 'coconut oil', 'butter'],
  'parmesan': ['pecorino', 'nutritional yeast', 'aged cheddar'],
  'mozzarella': ['provolone', 'monterey jack', 'cheddar'],

  // Proteins
  'chicken': ['turkey', 'tofu', 'paneer'],
  'chicken breast': ['chicken thigh', 'turkey breast', 'tofu'],
  'chicken thigh': ['chicken breast', 'turkey', 'tofu'],
  'beef': ['lamb', 'mushrooms', 'jackfruit'],
  'lamb': ['beef', 'goat', 'mushrooms'],
  'pork': ['chicken', 'turkey', 'tofu'],
  'fish': ['tofu', 'tempeh', 'chicken'],
  'salmon': ['trout', 'tuna', 'cod'],
  'tuna': ['salmon', 'chicken', 'mackerel'],
  'shrimp': ['tofu', 'chicken', 'mushrooms'],
  'prawns': ['shrimp', 'langoustine', 'chicken'],
  'eggs': ['flax egg', 'chia egg', 'applesauce', 'banana'],
  'paneer': ['tofu', 'halloumi', 'ricotta'],
  'tofu': ['paneer', 'tempeh', 'chicken'],
  'bacon': ['turkey bacon', 'mushrooms', 'tempeh'],
  'sausage': ['turkey sausage', 'tempeh', 'mushrooms'],
  'hilsa': ['mackerel', 'sardine', 'herring'],

  // Grains & Flour
  'all-purpose flour': ['wheat flour', 'almond flour', 'rice flour'],
  'plain flour': ['all-purpose flour', 'self-raising flour without baking powder'],
  'bread crumbs': ['crushed crackers', 'oats', 'cornmeal'],
  'pasta': ['zucchini noodles', 'rice noodles', 'spaghetti squash'],
  'rice': ['quinoa', 'couscous', 'cauliflower rice', 'bulgur'],
  'basmati rice': ['jasmine rice', 'long grain rice'],
  'noodles': ['pasta', 'rice noodles', 'zucchini noodles'],
  'bread': ['tortilla', 'pita', 'naan'],
  'rice flour': ['all-purpose flour', 'cornstarch', 'tapioca flour'],

  // Oils & Fats
  'olive oil': ['avocado oil', 'coconut oil', 'vegetable oil'],
  'vegetable oil': ['canola oil', 'sunflower oil', 'coconut oil'],
  'sesame oil': ['peanut oil', 'olive oil'],
  'coconut oil': ['butter', 'vegetable oil', 'ghee'],
  'mustard oil': ['olive oil', 'sesame oil'],
  'sunflower oil': ['vegetable oil', 'canola oil'],

  // Vegetables
  'onion': ['shallots', 'leeks', 'scallions'],
  'garlic': ['garlic powder', 'shallots', 'garlic paste'],
  'tomato': ['canned tomatoes', 'tomato paste', 'sun-dried tomatoes'],
  'tomatoes': ['canned tomatoes', 'tomato paste', 'passata'],
  'bell pepper': ['poblano pepper', 'banana pepper'],
  'spinach': ['kale', 'swiss chard', 'arugula'],
  'potato': ['sweet potato', 'turnip', 'cauliflower'],
  'potatoes': ['sweet potatoes', 'turnips', 'parsnips'],
  'eggplant': ['zucchini', 'mushrooms'],
  'aubergine': ['zucchini', 'mushrooms', 'courgette'],
  'mushrooms': ['eggplant', 'zucchini', 'tofu'],
  'broccoli': ['cauliflower', 'broccolini', 'green beans'],
  'carrot': ['parsnip', 'sweet potato', 'butternut squash'],
  'celery': ['fennel', 'bok choy'],
  'zucchini': ['yellow squash', 'eggplant', 'cucumber'],
  'courgette': ['zucchini', 'yellow squash'],
  'corn': ['peas', 'edamame'],
  'green beans': ['asparagus', 'snap peas'],
  'lettuce': ['spinach', 'arugula', 'cabbage'],
  'cabbage': ['lettuce', 'kale', 'bok choy'],
  'cucumber': ['zucchini', 'celery'],
  'pumpkin': ['butternut squash', 'sweet potato'],
  'sweet potato': ['potato', 'butternut squash', 'pumpkin'],

  // Spices & Herbs
  'cilantro': ['parsley', 'basil', 'mint'],
  'coriander': ['parsley', 'cilantro', 'basil'],
  'basil': ['oregano', 'cilantro', 'parsley'],
  'parsley': ['cilantro', 'chervil', 'basil'],
  'cumin': ['caraway seeds', 'coriander'],
  'turmeric': ['saffron', 'curry powder', 'annatto'],
  'paprika': ['cayenne pepper', 'chili powder'],
  'oregano': ['basil', 'thyme', 'marjoram'],
  'thyme': ['oregano', 'rosemary', 'marjoram'],
  'rosemary': ['thyme', 'oregano', 'sage'],
  'cinnamon': ['allspice', 'nutmeg'],
  'ginger': ['ginger powder', 'galangal', 'allspice'],
  'chili flakes': ['cayenne pepper', 'hot sauce', 'paprika'],
  'chili powder': ['cayenne pepper', 'paprika', 'hot sauce'],
  'mustard seeds': ['mustard powder', 'wasabi'],
  'bay leaves': ['thyme', 'oregano'],
  'saffron': ['turmeric', 'annatto'],
  'cardamom': ['cinnamon', 'nutmeg'],
  'cloves': ['allspice', 'cinnamon'],
  'nutmeg': ['mace', 'cinnamon', 'allspice'],
  'curry powder': ['garam masala', 'cumin with turmeric'],
  'garam masala': ['curry powder', 'allspice'],
  'mint': ['basil', 'cilantro'],

  // Sauces & Condiments
  'soy sauce': ['tamari', 'coconut aminos', 'worcestershire sauce'],
  'tomato paste': ['tomato sauce', 'ketchup', 'sun-dried tomatoes'],
  'tomato sauce': ['passata', 'crushed tomatoes', 'tomato paste with water'],
  'vinegar': ['lemon juice', 'lime juice'],
  'lemon juice': ['lime juice', 'vinegar', 'orange juice'],
  'lemon': ['lime', 'vinegar'],
  'lime juice': ['lemon juice', 'vinegar'],
  'lime': ['lemon', 'vinegar'],
  'honey': ['maple syrup', 'agave nectar', 'brown sugar'],
  'sugar': ['honey', 'maple syrup', 'stevia', 'jaggery'],
  'brown sugar': ['white sugar with molasses', 'coconut sugar', 'jaggery'],
  'jaggery': ['brown sugar', 'palm sugar', 'dark muscovado'],
  'tamarind': ['lime juice with brown sugar', 'pomegranate molasses'],
  'fish sauce': ['soy sauce', 'worcestershire sauce'],
  'worcestershire sauce': ['soy sauce', 'balsamic vinegar'],
  'oyster sauce': ['soy sauce', 'hoisin sauce'],
  'hot sauce': ['chili flakes', 'cayenne pepper', 'sriracha'],
  'ketchup': ['tomato paste with sugar and vinegar'],
  'mustard': ['mustard powder with vinegar', 'horseradish'],

  // Nuts & Seeds
  'peanuts': ['almonds', 'cashews', 'sunflower seeds'],
  'almonds': ['cashews', 'walnuts', 'pecans'],
  'cashews': ['almonds', 'macadamia nuts', 'pine nuts'],
  'walnuts': ['pecans', 'almonds'],
  'pine nuts': ['cashews', 'almonds', 'sunflower seeds'],
  'sesame seeds': ['flax seeds', 'hemp seeds'],

  // Legumes
  'chickpeas': ['white beans', 'lentils'],
  'lentils': ['split peas', 'chickpeas', 'beans'],
  'red lentils': ['yellow lentils', 'split peas'],
  'black beans': ['kidney beans', 'pinto beans'],
  'kidney beans': ['black beans', 'pinto beans', 'cannellini beans'],
  'cannellini beans': ['white beans', 'navy beans', 'kidney beans'],

  // Other
  'coconut milk': ['almond milk', 'cream', 'cashew milk'],
  'stock': ['bouillon cube with water', 'broth', 'water with soy sauce'],
  'chicken stock': ['vegetable stock', 'bouillon cube', 'water with soy sauce'],
  'beef stock': ['vegetable stock', 'mushroom broth'],
  'wine': ['grape juice', 'broth', 'vinegar with water'],
  'red wine': ['grape juice', 'beef broth', 'balsamic vinegar'],
  'white wine': ['chicken broth', 'white grape juice'],
  'cornstarch': ['arrowroot', 'flour', 'potato starch'],
  'baking powder': ['baking soda with cream of tartar'],
  'baking soda': ['baking powder (use 3x amount)'],
  'heavy cream': ['coconut cream', 'cashew cream', 'evaporated milk'],
  'breadcrumbs': ['crushed crackers', 'panko', 'oats'],
  'water': [],
  'salt': [],
  'pepper': ['white pepper', 'black pepper'],
  'black pepper': ['white pepper'],
  'oil': ['butter', 'ghee', 'cooking spray'],
};

// ── Cuisine Mapping (TheMealDB country -> cuisine) ──────────────────────────
// Keyed by country because the API's other field, strArea, is unreliable: it can
// hold "Mexican", "India" or nothing at all. filter.php?a= accepts countries too.
const COUNTRY_TO_CUISINE = {
  'Bangladesh': 'Bangladeshi', 'India': 'Indian', 'Italy': 'Italian',
  'Mexico': 'Mexican', 'China': 'Chinese', 'Japan': 'Japanese',
  'France': 'French', 'Vietnam': 'Vietnamese',
  'Thailand': 'Thai', 'Philippines': 'Thai', 'Malaysia': 'Thai',
  'United States': 'American', 'Canada': 'American', 'Jamaica': 'American',
  'United Kingdom': 'British', 'Ireland': 'British',
  'Greece': 'Mediterranean', 'Spain': 'Mediterranean', 'Portugal': 'Mediterranean',
  'Croatia': 'Mediterranean', 'Albania': 'Mediterranean', 'Netherlands': 'Mediterranean',
  'Poland': 'Mediterranean', 'Russia': 'Mediterranean',
  'Turkey': 'Middle Eastern', 'Egypt': 'Middle Eastern', 'Morocco': 'Middle Eastern',
  'Tunisia': 'Middle Eastern', 'Algeria': 'Middle Eastern', 'Syria': 'Middle Eastern',
  'Saudi Arabia': 'Middle Eastern', 'Kenya': 'Middle Eastern',
};

// ── TheMealDB API Integration ───────────────────────────────────────────────
const RecipeAPI = {
  cache: new Map(),
  stats: { ok: 0, failed: 0 }, // Lets the page say when online recipes are missing

  // Fetch with custom 3-second timeout to prevent hanging page loads
  async fetchWithCache(url) {
    if (this.cache.has(url)) {
      this.stats.ok++;
      return this.cache.get(url);
    }
    
    const controller = new AbortController();
    const id = setTimeout(() => controller.abort(), 3000); // 3 seconds timeout

    try {
      const response = await fetch(url, { signal: controller.signal });
      clearTimeout(id);
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      const data = await response.json();
      this.cache.set(url, data);
      this.stats.ok++;
      return data;
    } catch (error) {
      clearTimeout(id);
      this.stats.failed++;
      console.warn(`API fetch failed or timed out for ${url}:`, error.name === 'AbortError' ? 'Timeout' : error);
      return null;
    }
  },

  searchRecipesByName(query, filters) {
    if (!query) return Promise.resolve([]);
    
    // Custom Dice's Coefficient bigram similarity
    function getBigrams(str) {
      const s = str.toLowerCase().replace(/[^a-z0-9]/g, '');
      const bigrams = new Set();
      for (let i = 0; i < s.length - 1; i++) {
        bigrams.add(s.substring(i, i + 2));
      }
      return bigrams;
    }

    function getStringSimilarity(str1, str2) {
      const s1 = str1.toLowerCase().replace(/[^a-z0-9]/g, '');
      const s2 = str2.toLowerCase().replace(/[^a-z0-9]/g, '');
      if (s1 === s2) return 1.0;
      if (s1.length < 2 || s2.length < 2) {
        return s1.includes(s2) || s2.includes(s1) ? 0.5 : 0.0;
      }
      const bigrams1 = getBigrams(str1);
      const bigrams2 = getBigrams(str2);
      let intersection = 0;
      for (const b of bigrams1) {
        if (bigrams2.has(b)) intersection++;
      }
      return (2 * intersection) / (bigrams1.size + bigrams2.size);
    }

    // Standardize common phonetic spelling mistakes or South Asian food term variations for the strict API
    function normalizeQueryForAPI(qStr) {
      let q = qStr.toLowerCase().trim();
      const mappings = {
        'biriyani': 'biryani',
        'beryani': 'biryani',
        'briyani': 'biryani',
        'chiken': 'chicken',
        'chikn': 'chicken',
        'chotpoti': 'chickpea',
        'singara': 'samosa',
        'shingara': 'samosa',
        'payesh': 'pudding',
        'dal': 'lentils',
        'daal': 'lentils',
        'aloo': 'potato',
        'kachi': 'biryani',
        'kacchi': 'biryani',
        'kichuri': 'khichuri',
        'khichri': 'khichuri',
      };
      // Replace whole words only, so "dal" does not rewrite part of "vindaloo",
      // and drop repeats, so "kacchi biriyani" becomes "biryani".
      q = q.split(/\s+/)
        .map(word => mappings[word] || word)
        .filter((word, i, words) => word !== words[i - 1])
        .join(' ');
      return q;
    }

    // The API only knows English, so translate Bangla words it can use
    const banglaQuery = query.trim().normalize('NFC'); // Bangla letters can be stored in two ways
    const localByName = BangladeshiRecipes.find(r => r.nameBn.normalize('NFC') === banglaQuery);
    const normalizedQuery = normalizeQueryForAPI(localByName ? localByName.name : banglaQueryToEnglish(query));
    const queryLower = query.toLowerCase().trim();
    const normalizedQueryLower = normalizedQuery.toLowerCase().trim();

    // 1. Fetch matching recipes from local Bangladeshi recipes using fuzzy & substring checks
    const localMatches = BangladeshiRecipes.filter(r => {
      const name = r.name.toLowerCase();
      const category = r.category.toLowerCase();
      
      const scoreQuery = getStringSimilarity(name, queryLower);
      const scoreNorm = getStringSimilarity(name, normalizedQueryLower);
      
      return name.includes(queryLower) || 
             r.nameBn.normalize('NFC').includes(banglaQuery) ||
             category.includes(queryLower) ||
             name.includes(normalizedQueryLower) || 
             category.includes(normalizedQueryLower) ||
             scoreQuery > 0.35 ||
             scoreNorm > 0.35;
    });

    // 2. Fetch from TheMealDB API using normalized query
    return this.fetchWithCache(`${API_BASE}/search.php?s=${encodeURIComponent(normalizedQuery)}`)
      .then(async data => {
        let apiRecipes = [];
        if (data && data.meals) {
          apiRecipes = data.meals.map(m => this.normalizeMeal(m));
        }

        // If normalized query didn't yield matches, retry with the raw user query
        if (apiRecipes.length === 0 && normalizedQuery !== query) {
          const fallbackData = await this.fetchWithCache(`${API_BASE}/search.php?s=${encodeURIComponent(query)}`);
          if (fallbackData && fallbackData.meals) {
            apiRecipes = fallbackData.meals.map(m => this.normalizeMeal(m));
          }
        }

        // Merge results
        let allRecipes = [...localMatches, ...apiRecipes];

        // Remove duplicates by ID
        const seen = new Set();
        allRecipes = allRecipes.filter(r => {
          if (seen.has(r.id)) return false;
          seen.add(r.id);
          return true;
        });

        if (filters) allRecipes = applyFilters(allRecipes, filters);

        // Sort by fuzzy match relevance score descending
        allRecipes.sort((a, b) => {
          const scoreA = Math.max(
            getStringSimilarity(a.name, queryLower),
            getStringSimilarity(a.name, normalizedQueryLower)
          );
          const scoreB = Math.max(
            getStringSimilarity(b.name, queryLower),
            getStringSimilarity(b.name, normalizedQueryLower)
          );
          return scoreB - scoreA;
        });

        return allRecipes;
      })
      .catch(err => {
        console.error('searchRecipesByName error:', err);
        return localMatches;
      });
  },

  // fetchWithCache returns null on failure, so callers must merge in their own
  // offline list rather than wait for an exception.
  async getAllIngredients() {
    const data = await this.fetchWithCache(`${API_BASE}/list.php?i=list`);
    const names = new Set();
    ((data && data.meals) || []).forEach(m => {
      const name = (m.strIngredient || '').toLowerCase().trim();
      if (name) names.add(name);
    });
    BangladeshiRecipes.forEach(r => {
      r.ingredients.forEach(i => names.add(i.name.toLowerCase().trim()));
    });
    return [...names].sort();
  },

  async searchByIngredient(ingredient) {
    const encoded = encodeURIComponent(ingredient.trim().replace(/\s+/g, '_'));
    const data = await this.fetchWithCache(`${API_BASE}/filter.php?i=${encoded}`);
    if (!data || !data.meals) return [];
    return data.meals.map(m => ({
      idMeal: m.idMeal,
      strMeal: m.strMeal,
      strMealThumb: m.strMealThumb,
    }));
  },

  async getMealById(id) {
    const data = await this.fetchWithCache(`${API_BASE}/lookup.php?i=${id}`);
    if (!data || !data.meals || data.meals.length === 0) return null;
    return this.normalizeMeal(data.meals[0]);
  },

  async filterByArea(area) {
    const data = await this.fetchWithCache(`${API_BASE}/filter.php?a=${encodeURIComponent(area)}`);
    if (!data || !data.meals) return [];
    return data.meals;
  },

  async filterByCategory(category) {
    const data = await this.fetchWithCache(`${API_BASE}/filter.php?c=${encodeURIComponent(category)}`);
    if (!data || !data.meals) return [];
    return data.meals;
  },

  normalizeMeal(raw) {
    // Extract ingredients and measures
    const ingredients = [];
    for (let i = 1; i <= 20; i++) {
      const name = (raw[`strIngredient${i}`] || '').trim();
      const measure = (raw[`strMeasure${i}`] || '').trim();
      if (name) {
        ingredients.push({ name: name.toLowerCase(), measure });
      }
    }

    // Detect equipment from instructions
    const instructions = (raw.strInstructions || '').toLowerCase();
    const equipment = [];
    if (/\boven\b|\bpreheat|\bbak(e|ed|ing)\b|\broast(ed|ing)?\b/.test(instructions)) equipment.push('oven');
    if (/\bmicrowav/.test(instructions)) equipment.push('microwave');
    if (/\bstove|\b(sauce|frying )?pans?\b|\bskillet|\bsaut[eé]|\bfr(y|ied|ying)\b|\bsimmer|\bboil|\bpot\b|\bwok\b|\bcook (on|over)\b|\b(low|medium|high)[- ]heat\b/.test(instructions)) {
      equipment.push('gas_stove');
      equipment.push('induction');
    }
    if (/\bgrill|\bbbq\b|\bbarbecue/.test(instructions)) equipment.push('gas_stove');
    if (equipment.length === 0) equipment.push('no_cook');

    // Determine meal type from category
    const snackCategories = ['starter', 'side', 'dessert', 'breakfast', 'miscellaneous'];
    const category = (raw.strCategory || '').toLowerCase();
    const mealType = snackCategories.includes(category) ? 'snack' : 'full';

    // The API gives no cooking time, so estimate it from instruction length
    const wordCount = (raw.strInstructions || '').split(/\s+/).length;
    const minutes = wordCount < 100 ? 20 : wordCount < 200 ? 30 : wordCount < 350 ? 45 : 60;

    const cuisine = COUNTRY_TO_CUISINE[raw.strCountry] || raw.strArea || raw.strCountry || 'World';

    return {
      id: raw.idMeal,
      name: raw.strMeal,
      cuisine,
      mealType,
      category: raw.strCategory || '',
      equipment: [...new Set(equipment)],
      ingredients,
      instructions: raw.strInstructions || '',
      minutes,
      minutesEstimated: true,
      image: raw.strMealThumb || '',
      youtubeUrl: raw.strYoutube || '',
      source: raw.strSource || '',
    };
  },

  // userIngredients: what the user typed. basics: the ticked pantry staples.
  async findRecipes(userIngredients, basics, filters) {
    const typed = userIngredients.map(i => i.toLowerCase().trim()).filter(Boolean);
    const staples = basics.map(i => i.toLowerCase().trim()).filter(Boolean);
    if (typed.length === 0) return [];

    const candidateIds = await this.findCandidateIds(typed, staples, filters.cuisine);
    const details = await Promise.all(candidateIds.map(id => this.getMealById(id)));

    const available = [...typed, ...staples];
    const scored = applyFilters([...details.filter(Boolean), ...BangladeshiRecipes], filters)
      .map(recipe => scoreRecipe(recipe, available))
      .filter(r => r.matchPercent > 10) // Only show recipes with some match
      .sort((a, b) => b.matchPercent - a.matchPercent);

    // Someone who types "chicken" does not want rice cakes that only match on
    // salt and water. Fall back to those only when nothing uses the ingredient.
    const usesTyped = scored.filter(r => r.ingredients.some(
      ({ name }) => typed.some(have => ingredientMatch(have, name))
    ));
    return usesTyped.length > 0 ? usesTyped : scored;
  },

  // Picks the 25 API meals worth loading in full. Meals that use the typed
  // ingredients come first; staples such as salt only break ties. Otherwise
  // seven staples would push out every recipe with the ingredient searched for.
  async findCandidateIds(typed, staples, cuisine) {
    const allowedIds = await this.getMealIdsForCuisine(cuisine);
    const counts = new Map(); // mealId -> { typed, staples }
    const searches = [
      ...typed.map(name => ({ name, kind: 'typed' })),
      ...staples.map(name => ({ name, kind: 'staples' })),
    ];
    const batchSize = 5;

    for (let i = 0; i < searches.length; i += batchSize) {
      const batch = searches.slice(i, i + batchSize);
      const results = await Promise.all(batch.map(s => this.searchByIngredient(s.name)));
      results.forEach((meals, n) => {
        meals.forEach(({ idMeal }) => {
          if (allowedIds && !allowedIds.has(idMeal)) return;
          const count = counts.get(idMeal) || { typed: 0, staples: 0 };
          count[batch[n].kind]++;
          counts.set(idMeal, count);
        });
      });
      // Small delay between batches
      if (i + batchSize < searches.length) {
        await new Promise(resolve => setTimeout(resolve, 100));
      }
    }

    return [...counts.entries()]
      .sort(([, a], [, b]) => b.typed - a.typed || b.staples - a.staples)
      .slice(0, 25)
      .map(([id]) => id);
  },

  // Returns the ids of every meal in a cuisine, or null for "no restriction".
  // Without this, the filter only saw the top 25 meals of all cuisines.
  async getMealIdsForCuisine(cuisine) {
    if (!cuisine || cuisine === 'Any') return null;
    const countries = Object.keys(COUNTRY_TO_CUISINE).filter(c => COUNTRY_TO_CUISINE[c] === cuisine);
    const lists = await Promise.all(countries.map(c => this.filterByArea(c)));
    const ids = new Set(lists.flat().map(m => m.idMeal));
    return ids.size > 0 ? ids : null; // Lookup failed: applyFilters still checks
  },
};

const DISH_WORDS_BN = {
  'বিরিয়ানি': 'biryani', 'কারি': 'curry', 'কাবাব': 'kebab', 'স্যুপ': 'soup', 'সালাদ': 'salad', 'পাস্তা': 'pasta',
  'কেক': 'cake', 'খিচুড়ি': 'khichuri', 'পিৎজা': 'pizza', 'বার্গার': 'burger', 'নুডলস': 'noodles', 'রোস্ট': 'roast', 'ভাজা': 'fried',
};

function banglaQueryToEnglish(query) {
  if (!/[\u0980-\u09FF]/.test(query)) return query;
  const dishes = new Map(Object.entries(DISH_WORDS_BN).map(([bn, en]) => [bn.normalize('NFC'), en]));
  return query.trim().normalize('NFC').split(/\s+/)
    .map(word => dishes.get(word) || window.I18n.toEnglish(word))
    .join(' ');
}

// ── Filtering & Scoring (shared by both search modes) ───────────────────────

function applyFilters(recipes, { mealType, equipment, cuisine }) {
  return recipes.filter(r => {
    if (mealType && mealType !== 'all' && r.mealType !== mealType) return false;
    if (cuisine && cuisine !== 'Any' && r.cuisine !== cuisine) return false;
    if (equipment && !canCookWith(r, equipment)) return false;
    return true;
  });
}

// An empty equipment list means "I have nothing", so only no-cook recipes pass.
function canCookWith(recipe, equipment) {
  return recipe.equipment.some(eq => eq === 'no_cook' || hasEquipment(eq, equipment));
}

// Gas and induction are both stove-tops, so either one covers the other.
function hasEquipment(needed, equipment) {
  const stoves = ['gas_stove', 'induction'];
  if (stoves.includes(needed)) return stoves.some(s => equipment.includes(s));
  return equipment.includes(needed);
}

// Sorts each ingredient into matched, substitutable or missing.
// A substitute counts for half.
function scoreRecipe(recipe, available) {
  const matched = [];
  const missing = [];
  const substitutable = [];

  recipe.ingredients.forEach(({ name }) => {
    if (available.some(a => ingredientMatch(a, name))) {
      matched.push(name);
      return;
    }
    const options = findSubstitutes(name);
    const usable = options.filter(sub => hasSubstitute(sub, available));
    if (usable.length > 0) substitutable.push({ name, usable });
    else missing.push(name);
  });

  const total = recipe.ingredients.length;
  return {
    ...recipe,
    matchedIngredients: matched,
    missingIngredients: missing,
    substitutableIngredients: substitutable,
    matchPercent: total > 0 ? ((matched.length + substitutable.length * 0.5) / total) * 100 : 0,
  };
}

// ── Ingredient Matching ─────────────────────────────────────────────────────

// Different names for the same thing. Longer names must come first.
const INGREDIENT_ALIASES = [
  ['clove of garlic', 'garlic'], ['garlic clove', 'garlic'],
  ['spring onion', 'scallion'], ['green onion', 'scallion'],
  ['capsicum', 'bell pepper'], ['red pepper', 'bell pepper'],
  ['green pepper', 'bell pepper'], ['yellow pepper', 'bell pepper'],
  ['aubergine', 'eggplant'], ['courgette', 'zucchini'],
  ['coriander', 'cilantro'], ['prawn', 'shrimp'],
  ['egg plant', 'eggplant'], ['soya', 'soy'],
  ['chilli', 'chili'], ['chile', 'chili'], ['chily', 'chili'],
];

// Words that turn an ingredient into a different product: owning chicken does
// not mean owning chicken stock, and owning rice does not mean owning rice flour.
const PRODUCT_WORDS = [
  'stock', 'broth', 'bouillon', 'sauce', 'vinegar', 'flour', 'oil', 'noodle',
  'wine', 'milk', 'cream', 'butter', 'paste', 'powder', 'flake', 'water', 'ale',
  'beer', 'jam', 'soup', 'syrup', 'wrapper', 'roll', 'paper', 'tortilla',
  'pancake', 'vermicelli', 'krispy',
];

// The same idea for whole phrases: owning milk does not mean owning coconut milk.
const DISTINCT_PRODUCTS = [
  'sweet potato', 'coconut milk', 'almond milk', 'oat milk', 'soy milk',
  'cashew milk', 'condensed milk', 'evaporated milk', 'sour cream', 'ice cream',
  'coconut cream', 'cashew cream', 'cream cheese', 'cream of tartar',
  'peanut butter', 'butter bean', 'green bean', 'cauliflower rice', 'rice cake',
  'flax egg', 'chia egg', 'mustard seed', 'cilantro seed', 'ground cilantro',
  'sugar snap', 'ginger biscuit', 'ginger cordial', 'milk chocolate',
];

// Basics whose name is part of many unrelated foods (bell pepper, rose water,
// salt cod). They only match with these describing words.
const PLAIN_BASICS = {
  pepper: ['black', 'white', 'ground', 'cracked', 'fresh', 'freshly', 'kampot'],
  water: ['cold', 'warm', 'hot', 'boiling', 'boiled', 'lukewarm', 'ice', 'tap'],
  salt: ['sea', 'kosher', 'table', 'coarse', 'fine', 'rock', 'flaky', 'pink', 'himalayan'],
};

// Garlic or ginger paste is just the crushed fresh ingredient.
const PASTE_IS_SAME = ['garlic', 'ginger'];

function singularize(word) {
  if (word === 'leaves') return 'leaf';
  if (word.length <= 3 || /(ss|us)$/.test(word)) return word;
  if (/ies$/.test(word)) return word.slice(0, -3) + 'y';
  if (/(oes|ches|shes|xes)$/.test(word)) return word.slice(0, -2);
  return word.replace(/s$/, '');
}

const canonicalCache = new Map();

function canonicalIngredient(name) {
  if (canonicalCache.has(name)) return canonicalCache.get(name);
  let text = ` ${name.toLowerCase().split(/[^\p{L}\p{N}]+/u).filter(Boolean).map(singularize).join(' ')} `;
  for (const [alias, standard] of INGREDIENT_ALIASES) {
    text = text.replaceAll(` ${alias} `, ` ${standard} `);
  }
  if (PASTE_IS_SAME.some(w => text.includes(` ${w} `))) text = text.replace(' paste ', ' ');
  const result = { text, words: text.trim().split(' ').filter(Boolean) };
  canonicalCache.set(name, result);
  return result;
}

// True when one name is a more specific version of the other, compared by whole
// words: "chicken" matches "chicken breast", but "egg" does not match "eggplant".
function ingredientMatch(userIngredient, recipeIngredient) {
  const u = canonicalIngredient(userIngredient);
  const r = canonicalIngredient(recipeIngredient);
  if (u.words.length === 0 || r.words.length === 0) return false;
  if (u.text === r.text) return true;

  const [short, long] = u.words.length <= r.words.length ? [u, r] : [r, u];
  if (!short.words.every(w => long.words.includes(w))) return false;
  const describing = short.words.length === 1 && PLAIN_BASICS[short.words[0]];
  if (describing) return long.words.every(w => w === short.words[0] || describing.includes(w));
  if (PRODUCT_WORDS.some(w => long.words.includes(w) && !short.words.includes(w))) return false;
  return !DISTINCT_PRODUCTS.some(p => long.text.includes(` ${p} `) && !short.text.includes(` ${p} `));
}

// Substitutes can need several things, such as "yogurt with water". All of them
// must be available; otherwise plain water would count as a buttermilk substitute.
function hasSubstitute(substitute, available) {
  return substitute
    .replace(/\(.*?\)/g, '')
    .replace(/ without .*/, '')
    .split(/ with | and /)
    .every(part => available.some(a => ingredientMatch(a, part)));
}

function findSubstitutes(ingredient) {
  const ing = ingredient.toLowerCase().trim();
  if (SubstituteDB[ing]) return SubstituteDB[ing];

  // Otherwise use the most specific entry that matches by whole words
  const matches = Object.keys(SubstituteDB).filter(key => ingredientMatch(key, ing));
  if (matches.length === 0) return [];
  const wordCount = key => canonicalIngredient(key).words.length;
  matches.sort((a, b) => wordCount(b) - wordCount(a));
  return SubstituteDB[matches[0]];
}

function getVideoUrl(recipeName, cuisine) {
  const query = `how to make ${recipeName} ${cuisine || ''} recipe`.trim();
  return `https://www.youtube.com/results?search_query=${encodeURIComponent(query)}`;
}

// ── Halal Check ─────────────────────────────────────────────────────────────

const PORK_TERMS = [
  'pork', 'bacon', 'ham', 'gammon', 'lard', 'lardons?', 'prosciutto', 'pancetta',
  'pepperoni', 'salami', 'chorizo', 'gelatine?',
];
const ALCOHOL_TERMS = [
  'wines?', 'beers?', 'rum', 'brandy', 'sherry', 'sake', 'mirin', 'champagne',
  'bourbon', 'whiske?y', 'vodka', 'gin', 'tequila', 'cognac', 'marsala',
  'vermouth', 'cointreau', 'grand marnier', 'stout', 'alcohol', 'liqueur',
];

// \b keeps "drumsticks" (rum) and "graham crackers" (ham) from being flagged
const NON_HALAL_INGREDIENT = new RegExp(`\\b(${[...PORK_TERMS, ...ALCOHOL_TERMS].join('|')})\\b`, 'i');

// Instructions are free text ("for the sake of", "a stout pan"), so words with
// an everyday meaning are only trusted in the ingredient list.
const NON_HALAL_INSTRUCTION = new RegExp(
  `\\b(${[...PORK_TERMS, ...ALCOHOL_TERMS].filter(t => !['sake', 'stout'].includes(t)).join('|')})\\b`, 'i'
);

// Phrases that contain one of the words above but are fine
const HALAL_PHRASES = [
  /\b(?:(?:red|white|rice|sherry|champagne)\s+)*(?:wine|sherry|champagne)\s+vinegar\b/gi,
  /\b(?:ginger|root)\s+beer\b/gi,
  /\b(?:non[- ]alcoholic|alcohol[- ]free)(?:\s+(?:\w+\s+)?(?:wine|beer))?\b/gi,
  /\b(?:turkey|beef|chicken|halal|vegan|vegetarian)\s+(?:bacon|ham|pepperoni|salami|chorizo|gelatine?)\b/gi,
];

function containsNonHalal(text, pattern) {
  return pattern.test(HALAL_PHRASES.reduce((t, phrase) => t.replace(phrase, ' '), text));
}

function isHalalRecipe(recipe) {
  if (!recipe) return true;
  const names = [
    recipe.name,
    recipe.category,
    ...(recipe.ingredients || []).map(i => (typeof i === 'string' ? i : i && i.name)),
  ];
  if (names.some(n => n && containsNonHalal(n, NON_HALAL_INGREDIENT))) return false;
  return !containsNonHalal(recipe.instructions || '', NON_HALAL_INSTRUCTION);
}

// ── Global Exports ──────────────────────────────────────────────────────────
window.RecipeAPI = RecipeAPI;
window.SubstituteDB = SubstituteDB;
window.ingredientMatch = ingredientMatch;
window.findSubstitutes = findSubstitutes;
window.getVideoUrl = getVideoUrl;
window.isHalalRecipe = isHalalRecipe;
window.scoreRecipe = scoreRecipe;
window.hasEquipment = hasEquipment;
