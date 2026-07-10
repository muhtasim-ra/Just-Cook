// ============================================================================
// CookSmart — Recipe Data Layer
// TheMealDB API + Bangladeshi Recipes + Substitute Database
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
  'vinegar': ['lemon juice', 'lime juice', 'white wine'],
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
  'white wine': ['chicken broth', 'white grape juice', 'dry vermouth'],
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

// ── Bangladeshi Recipes ─────────────────────────────────────────────────────
const BangladeshiRecipes = [
  {
    id: 'bd_1',
    name: 'Kacchi Biryani',
    cuisine: 'Bangladeshi',
    mealType: 'full',
    category: 'Lamb',
    equipment: ['gas_stove', 'oven'],
    ingredients: [
      { name: 'basmati rice', measure: '500g' },
      { name: 'lamb', measure: '500g' },
      { name: 'potato', measure: '3 medium' },
      { name: 'yogurt', measure: '200g' },
      { name: 'onion', measure: '3 large, sliced' },
      { name: 'ghee', measure: '4 tbsp' },
      { name: 'ginger', measure: '2 tbsp paste' },
      { name: 'garlic', measure: '1 tbsp paste' },
      { name: 'green chili', measure: '4-5' },
      { name: 'saffron', measure: '1/2 tsp in warm milk' },
      { name: 'cardamom', measure: '4-5 pods' },
      { name: 'cinnamon', measure: '2 sticks' },
      { name: 'bay leaves', measure: '2-3' },
      { name: 'cloves', measure: '4-5' },
      { name: 'nutmeg', measure: '1/4 tsp' },
      { name: 'mace', measure: '1/4 tsp' },
      { name: 'salt', measure: 'to taste' },
      { name: 'lemon juice', measure: '2 tbsp' },
      { name: 'rose water', measure: '1 tbsp' },
    ],
    instructions: 'Marinate lamb with yogurt, ginger-garlic paste, green chili, nutmeg, mace, lemon juice, and salt for at least 4 hours or overnight.\nSoak basmati rice for 30 minutes, then parboil until 70% cooked. Drain and set aside.\nDeep fry sliced onions until golden brown (beresta). Set aside.\nDeep fry potato halves until golden. Set aside.\nIn a heavy-bottomed pot, layer the marinated lamb at the bottom.\nPlace fried potatoes on top of the lamb.\nAdd a layer of parboiled rice.\nSprinkle fried onions, saffron milk, rose water, and ghee on top.\nSeal the pot tightly with dough or aluminum foil.\nCook on high heat for 10 minutes, then reduce to very low heat and cook for 1.5-2 hours (dum).\nLet it rest for 10 minutes before opening. Gently mix while serving.',
    image: '',
    youtubeUrl: '',
    source: 'Traditional Bangladeshi Recipe',
  },
  {
    id: 'bd_2',
    name: 'Shorshe Ilish',
    cuisine: 'Bangladeshi',
    mealType: 'full',
    category: 'Seafood',
    equipment: ['gas_stove'],
    ingredients: [
      { name: 'hilsa', measure: '4 pieces' },
      { name: 'mustard seeds', measure: '3 tbsp' },
      { name: 'mustard oil', measure: '4 tbsp' },
      { name: 'turmeric', measure: '1 tsp' },
      { name: 'green chili', measure: '5-6' },
      { name: 'onion', measure: '1 medium, sliced' },
      { name: 'salt', measure: 'to taste' },
      { name: 'water', measure: '1/2 cup' },
    ],
    instructions: 'Soak mustard seeds in water for 30 minutes, then grind into a smooth paste with green chilies.\nRub hilsa pieces with turmeric and salt. Lightly fry in mustard oil until slightly golden on both sides. Remove and set aside.\nIn the same oil, add sliced onions and fry until soft.\nAdd the mustard paste, remaining turmeric, salt, and water. Cook for 5 minutes.\nPlace the fried hilsa pieces into the mustard gravy.\nAdd slit green chilies on top and drizzle raw mustard oil.\nCover and cook on low heat for 10-12 minutes until fish is cooked through.\nServe hot with steamed rice.',
    image: '',
    youtubeUrl: '',
    source: 'Traditional Bangladeshi Recipe',
  },
  {
    id: 'bd_3',
    name: 'Bhuna Khichuri',
    cuisine: 'Bangladeshi',
    mealType: 'full',
    category: 'Vegetarian',
    equipment: ['gas_stove'],
    ingredients: [
      { name: 'rice', measure: '2 cups' },
      { name: 'lentils', measure: '1 cup (moong dal)' },
      { name: 'onion', measure: '2 large, sliced' },
      { name: 'ginger', measure: '1 tbsp paste' },
      { name: 'garlic', measure: '1 tbsp paste' },
      { name: 'turmeric', measure: '1 tsp' },
      { name: 'cumin', measure: '1 tsp' },
      { name: 'ghee', measure: '3 tbsp' },
      { name: 'bay leaves', measure: '2' },
      { name: 'cinnamon', measure: '1 stick' },
      { name: 'cardamom', measure: '3 pods' },
      { name: 'green chili', measure: '3-4' },
      { name: 'salt', measure: 'to taste' },
      { name: 'water', measure: '4 cups' },
    ],
    instructions: 'Wash rice and lentils separately. Soak for 20 minutes.\nHeat ghee in a heavy pot. Add bay leaves, cinnamon, and cardamom. Fry until fragrant.\nAdd sliced onions and fry until deep golden brown.\nAdd ginger-garlic paste and cook for 2 minutes.\nAdd turmeric, cumin, and salt. Stir well.\nDrain and add the soaked rice and lentils. Stir gently to coat with spices.\nAdd water and green chilies. Bring to a boil.\nReduce heat to low, cover tightly, and cook for 25-30 minutes until rice and lentils are fully cooked and the mixture is thick.\nDrizzle extra ghee on top before serving.',
    image: '',
    youtubeUrl: '',
    source: 'Traditional Bangladeshi Recipe',
  },
  {
    id: 'bd_4',
    name: 'Beef Tehari',
    cuisine: 'Bangladeshi',
    mealType: 'full',
    category: 'Beef',
    equipment: ['gas_stove'],
    ingredients: [
      { name: 'basmati rice', measure: '3 cups' },
      { name: 'beef', measure: '500g, cubed' },
      { name: 'potato', measure: '2, quartered' },
      { name: 'onion', measure: '3 large, sliced' },
      { name: 'yogurt', measure: '100g' },
      { name: 'ginger', measure: '1.5 tbsp paste' },
      { name: 'garlic', measure: '1 tbsp paste' },
      { name: 'turmeric', measure: '1 tsp' },
      { name: 'chili powder', measure: '1.5 tsp' },
      { name: 'cumin', measure: '1 tsp' },
      { name: 'coriander', measure: '1 tsp powder' },
      { name: 'garam masala', measure: '1 tsp' },
      { name: 'cinnamon', measure: '2 sticks' },
      { name: 'cardamom', measure: '4 pods' },
      { name: 'bay leaves', measure: '2' },
      { name: 'mustard oil', measure: '4 tbsp' },
      { name: 'salt', measure: 'to taste' },
      { name: 'water', measure: '5 cups' },
    ],
    instructions: 'Soak rice for 30 minutes. Drain and set aside.\nHeat oil and fry sliced onions until deep golden. Remove half for garnish.\nAdd beef cubes to the pot with remaining onions. Brown the meat on all sides.\nAdd ginger-garlic paste, turmeric, chili powder, cumin, coriander, and salt. Cook for 5 minutes.\nAdd yogurt and cook until oil separates.\nAdd water and bring to a boil. Simmer until beef is almost tender (about 40 minutes).\nAdd potatoes and cook for 10 more minutes.\nAdd the soaked rice, whole spices, and additional water if needed (rice should be just covered).\nCook on high until water is absorbed, then reduce to very low heat.\nCover tightly and cook on dum for 20-25 minutes.\nGarnish with fried onions and serve.',
    image: '',
    youtubeUrl: '',
    source: 'Traditional Bangladeshi Recipe',
  },
  {
    id: 'bd_5',
    name: 'Chicken Rezala',
    cuisine: 'Bangladeshi',
    mealType: 'full',
    category: 'Chicken',
    equipment: ['gas_stove'],
    ingredients: [
      { name: 'chicken', measure: '1kg, pieces' },
      { name: 'yogurt', measure: '200g' },
      { name: 'onion', measure: '3 large, sliced' },
      { name: 'cashews', measure: '10-12, soaked' },
      { name: 'poppy seeds', measure: '2 tbsp, soaked' },
      { name: 'ghee', measure: '3 tbsp' },
      { name: 'ginger', measure: '1.5 tbsp paste' },
      { name: 'garlic', measure: '1 tbsp paste' },
      { name: 'green chili', measure: '5-6' },
      { name: 'cardamom', measure: '5 pods' },
      { name: 'cinnamon', measure: '2 sticks' },
      { name: 'cloves', measure: '5' },
      { name: 'bay leaves', measure: '2' },
      { name: 'sugar', measure: '1 tsp' },
      { name: 'rose water', measure: '1 tbsp' },
      { name: 'salt', measure: 'to taste' },
    ],
    instructions: 'Grind soaked cashews and poppy seeds into a smooth paste.\nMarinate chicken with yogurt, ginger-garlic paste, salt, and sugar for 1 hour.\nHeat ghee in a pan. Add whole spices (cardamom, cinnamon, cloves, bay leaves) and fry until fragrant.\nAdd sliced onions and fry until light golden (do not brown — rezala should be white/light).\nAdd the marinated chicken. Cook on medium heat for 15 minutes.\nAdd the cashew-poppy seed paste. Stir well.\nAdd slit green chilies. Cook on low heat for 20-25 minutes until chicken is tender and the gravy is thick and creamy.\nAdd rose water and gently stir.\nServe hot with naan, paratha, or polao.',
    image: '',
    youtubeUrl: '',
    source: 'Traditional Bangladeshi Recipe',
  },
  {
    id: 'bd_6',
    name: 'Doi Maach',
    cuisine: 'Bangladeshi',
    mealType: 'full',
    category: 'Seafood',
    equipment: ['gas_stove'],
    ingredients: [
      { name: 'fish', measure: '500g (rohu or carp), pieces' },
      { name: 'yogurt', measure: '200g' },
      { name: 'onion', measure: '2, sliced' },
      { name: 'turmeric', measure: '1 tsp' },
      { name: 'cumin', measure: '1 tsp powder' },
      { name: 'ginger', measure: '1 tbsp paste' },
      { name: 'sugar', measure: '1 tsp' },
      { name: 'mustard oil', measure: '3 tbsp' },
      { name: 'bay leaves', measure: '2' },
      { name: 'cardamom', measure: '3 pods' },
      { name: 'green chili', measure: '2-3' },
      { name: 'salt', measure: 'to taste' },
    ],
    instructions: 'Rub fish pieces with turmeric and salt. Lightly fry in mustard oil until golden. Remove and set aside.\nIn the same oil, add bay leaves and cardamom. Fry briefly.\nAdd sliced onions and fry until golden.\nAdd ginger paste, cumin powder, remaining turmeric, and salt. Cook for 3 minutes.\nWhisk yogurt with sugar until smooth. Add to the pan.\nCook on low heat for 5-7 minutes, stirring constantly to prevent curdling.\nGently place fried fish into the yogurt gravy.\nAdd green chilies on top. Cover and cook on low heat for 10 minutes.\nServe with steamed rice.',
    image: '',
    youtubeUrl: '',
    source: 'Traditional Bangladeshi Recipe',
  },
  {
    id: 'bd_7',
    name: 'Morog Polao',
    cuisine: 'Bangladeshi',
    mealType: 'full',
    category: 'Chicken',
    equipment: ['gas_stove'],
    ingredients: [
      { name: 'basmati rice', measure: '3 cups' },
      { name: 'chicken', measure: '500g, pieces' },
      { name: 'onion', measure: '3, sliced' },
      { name: 'ghee', measure: '4 tbsp' },
      { name: 'yogurt', measure: '100g' },
      { name: 'ginger', measure: '1 tbsp paste' },
      { name: 'garlic', measure: '1 tbsp paste' },
      { name: 'cardamom', measure: '5 pods' },
      { name: 'cinnamon', measure: '2 sticks' },
      { name: 'cloves', measure: '5' },
      { name: 'bay leaves', measure: '3' },
      { name: 'saffron', measure: '1/4 tsp in warm milk' },
      { name: 'raisins', measure: '2 tbsp' },
      { name: 'cashews', measure: '10' },
      { name: 'salt', measure: 'to taste' },
      { name: 'water', measure: '4 cups' },
    ],
    instructions: 'Soak rice for 30 minutes. Drain.\nHeat ghee and fry cashews and raisins until golden. Remove and set aside.\nFry sliced onions until deep golden. Remove half for garnish.\nAdd chicken pieces and brown on all sides.\nAdd ginger-garlic paste, yogurt, and all whole spices. Cook until oil separates.\nAdd water and salt. Bring to a boil and simmer until chicken is tender.\nAdd soaked rice and saffron milk. Stir gently.\nCook on high until water is almost absorbed, then cover tightly.\nCook on very low heat (dum) for 20 minutes.\nGarnish with fried onions, cashews, and raisins before serving.',
    image: '',
    youtubeUrl: '',
    source: 'Traditional Bangladeshi Recipe',
  },
  {
    id: 'bd_8',
    name: 'Begun Bharta',
    cuisine: 'Bangladeshi',
    mealType: 'full',
    category: 'Vegetarian',
    equipment: ['gas_stove'],
    ingredients: [
      { name: 'eggplant', measure: '2 large' },
      { name: 'onion', measure: '1, finely chopped' },
      { name: 'green chili', measure: '3-4, chopped' },
      { name: 'mustard oil', measure: '2 tbsp' },
      { name: 'cilantro', measure: '2 tbsp, chopped' },
      { name: 'salt', measure: 'to taste' },
    ],
    instructions: 'Roast whole eggplants directly over a gas flame, turning frequently until the skin is charred and the flesh is completely soft.\nPeel off the charred skin under running water.\nMash the roasted eggplant flesh with a fork.\nAdd finely chopped onion, green chilies, salt, and raw mustard oil.\nMix everything well by hand.\nGarnish with chopped cilantro.\nServe immediately with hot steamed rice.',
    image: '',
    youtubeUrl: '',
    source: 'Traditional Bangladeshi Recipe',
  },
  {
    id: 'bd_9',
    name: 'Aloo Bhorta',
    cuisine: 'Bangladeshi',
    mealType: 'full',
    category: 'Vegetarian',
    equipment: ['gas_stove'],
    ingredients: [
      { name: 'potato', measure: '4 large' },
      { name: 'onion', measure: '1, finely chopped' },
      { name: 'green chili', measure: '3-4, chopped' },
      { name: 'mustard oil', measure: '2 tbsp' },
      { name: 'cilantro', measure: '2 tbsp, chopped' },
      { name: 'salt', measure: 'to taste' },
    ],
    instructions: 'Boil potatoes until fully tender. Peel and mash well.\nAdd finely chopped onion, green chilies, salt, and raw mustard oil.\nMash and mix everything together vigorously by hand.\nGarnish with chopped cilantro and an extra drizzle of mustard oil.\nServe with steamed rice and dal.',
    image: '',
    youtubeUrl: '',
    source: 'Traditional Bangladeshi Recipe',
  },
  {
    id: 'bd_10',
    name: 'Masoor Daal',
    cuisine: 'Bangladeshi',
    mealType: 'full',
    category: 'Vegetarian',
    equipment: ['gas_stove'],
    ingredients: [
      { name: 'red lentils', measure: '1.5 cups' },
      { name: 'onion', measure: '1, sliced' },
      { name: 'turmeric', measure: '1/2 tsp' },
      { name: 'garlic', measure: '3 cloves, sliced' },
      { name: 'green chili', measure: '2-3' },
      { name: 'vegetable oil', measure: '2 tbsp' },
      { name: 'cumin', measure: '1/2 tsp seeds' },
      { name: 'salt', measure: 'to taste' },
      { name: 'water', measure: '3 cups' },
      { name: 'cilantro', measure: 'for garnish' },
    ],
    instructions: 'Wash red lentils until water runs clear.\nBoil lentils with turmeric, salt, and water until completely soft and mushy (about 20 minutes).\nIn a separate pan, heat oil. Add cumin seeds and let them splutter.\nAdd sliced garlic and fry until golden.\nAdd sliced onion and fry until soft.\nPour the tempering over the cooked lentils. Stir well.\nAdd green chilies and cook for 2-3 more minutes.\nGarnish with cilantro and serve with steamed rice.',
    image: '',
    youtubeUrl: '',
    source: 'Traditional Bangladeshi Recipe',
  },
  {
    id: 'bd_11',
    name: 'Chotpoti',
    cuisine: 'Bangladeshi',
    mealType: 'snack',
    category: 'Starter',
    equipment: ['gas_stove'],
    ingredients: [
      { name: 'chickpeas', measure: '2 cups, boiled' },
      { name: 'potato', measure: '2, boiled and diced' },
      { name: 'onion', measure: '1, finely chopped' },
      { name: 'green chili', measure: '2-3, chopped' },
      { name: 'cilantro', measure: '3 tbsp, chopped' },
      { name: 'tamarind', measure: '2 tbsp paste' },
      { name: 'cumin', measure: '1 tsp, roasted powder' },
      { name: 'chili powder', measure: '1/2 tsp' },
      { name: 'eggs', measure: '2, boiled' },
      { name: 'salt', measure: 'to taste' },
      { name: 'lemon juice', measure: '1 tbsp' },
    ],
    instructions: 'In a large bowl, combine boiled chickpeas and diced boiled potatoes.\nAdd chopped onion, green chilies, and cilantro.\nMix in tamarind paste, roasted cumin powder, chili powder, salt, and lemon juice.\nToss everything together well.\nSlice boiled eggs and place on top.\nDrizzle with extra tamarind sauce.\nServe immediately as a street-food style snack.',
    image: '',
    youtubeUrl: '',
    source: 'Traditional Bangladeshi Recipe',
  },
  {
    id: 'bd_12',
    name: 'Fuchka',
    cuisine: 'Bangladeshi',
    mealType: 'snack',
    category: 'Starter',
    equipment: ['gas_stove'],
    ingredients: [
      { name: 'semolina', measure: '1 cup' },
      { name: 'all-purpose flour', measure: '1/2 cup' },
      { name: 'potato', measure: '3, boiled and mashed' },
      { name: 'chickpeas', measure: '1 cup, boiled' },
      { name: 'onion', measure: '1, finely chopped' },
      { name: 'green chili', measure: '3-4, chopped' },
      { name: 'tamarind', measure: '100g' },
      { name: 'jaggery', measure: '50g' },
      { name: 'cumin', measure: '1 tsp, roasted powder' },
      { name: 'salt', measure: 'to taste' },
      { name: 'vegetable oil', measure: 'for deep frying' },
    ],
    instructions: 'Make dough by mixing semolina, flour, and a pinch of salt with water. Knead into a stiff dough. Rest for 30 minutes.\nRoll out very thin and cut into small circles.\nDeep fry the circles in hot oil until puffed and crispy (puri shells).\nFor the filling: mix mashed potatoes, boiled chickpeas, chopped onion, green chili, cumin powder, and salt.\nFor tamarind water: soak tamarind in warm water, strain, add jaggery, salt, cumin powder, and chili. Mix well.\nTo serve: make a small hole in each puri, fill with potato-chickpea mixture, and pour tamarind water inside.\nServe immediately.',
    image: '',
    youtubeUrl: '',
    source: 'Traditional Bangladeshi Recipe',
  },
  {
    id: 'bd_13',
    name: 'Singara',
    cuisine: 'Bangladeshi',
    mealType: 'snack',
    category: 'Starter',
    equipment: ['gas_stove'],
    ingredients: [
      { name: 'all-purpose flour', measure: '2 cups' },
      { name: 'vegetable oil', measure: 'for deep frying + 3 tbsp' },
      { name: 'potato', measure: '3, boiled and diced small' },
      { name: 'onion', measure: '1, finely chopped' },
      { name: 'green peas', measure: '1/2 cup' },
      { name: 'cumin', measure: '1/2 tsp seeds' },
      { name: 'turmeric', measure: '1/4 tsp' },
      { name: 'chili powder', measure: '1/2 tsp' },
      { name: 'ginger', measure: '1 tsp, grated' },
      { name: 'cilantro', measure: '2 tbsp, chopped' },
      { name: 'salt', measure: 'to taste' },
    ],
    instructions: 'Make the dough: combine flour, 3 tbsp oil, salt, and water. Knead into a firm dough. Rest for 20 minutes.\nFor the filling: heat oil, add cumin seeds. When they splutter, add onion and ginger. Sauté until soft.\nAdd peas, turmeric, chili powder, and salt. Cook for 3 minutes.\nAdd diced potatoes and cilantro. Mix well and let cool.\nDivide dough into balls. Roll each into an oval, cut in half.\nForm each half into a cone, fill with potato mixture, seal edges with water.\nDeep fry in medium-hot oil until golden brown and crispy.\nDrain on paper towels and serve hot with chutney.',
    image: '',
    youtubeUrl: '',
    source: 'Traditional Bangladeshi Recipe',
  },
  {
    id: 'bd_14',
    name: 'Bhapa Pitha',
    cuisine: 'Bangladeshi',
    mealType: 'snack',
    category: 'Dessert',
    equipment: ['gas_stove'],
    ingredients: [
      { name: 'rice flour', measure: '2 cups' },
      { name: 'coconut', measure: '1 cup, grated' },
      { name: 'jaggery', measure: '1/2 cup, grated' },
      { name: 'cardamom', measure: '1/2 tsp powder' },
      { name: 'salt', measure: 'a pinch' },
      { name: 'water', measure: 'as needed' },
    ],
    instructions: 'Mix grated coconut with grated jaggery and cardamom powder to make the filling.\nAdd a little water to rice flour and mix until crumbly (not a dough — it should feel like wet sand).\nTake a pitha mold or a small bowl. Place a layer of rice flour.\nAdd a spoonful of coconut-jaggery filling in the center.\nCover with another layer of rice flour.\nPlace in a steamer and steam for 12-15 minutes until cooked through.\nServe warm. The pitha should be soft and the filling melted.',
    image: '',
    youtubeUrl: '',
    source: 'Traditional Bangladeshi Recipe',
  },
  {
    id: 'bd_15',
    name: 'Jilapi',
    cuisine: 'Bangladeshi',
    mealType: 'snack',
    category: 'Dessert',
    equipment: ['gas_stove'],
    ingredients: [
      { name: 'all-purpose flour', measure: '1 cup' },
      { name: 'yogurt', measure: '2 tbsp' },
      { name: 'baking powder', measure: '1/4 tsp' },
      { name: 'sugar', measure: '1.5 cups (for syrup)' },
      { name: 'water', measure: '1 cup (for syrup)' },
      { name: 'saffron', measure: 'a pinch' },
      { name: 'cardamom', measure: '2 pods, crushed' },
      { name: 'lemon juice', measure: '1 tsp' },
      { name: 'vegetable oil', measure: 'for deep frying' },
    ],
    instructions: 'Make the batter: mix flour, yogurt, baking powder, and enough water to make a smooth, flowing batter (like pancake batter). Rest for 8-12 hours or overnight.\nMake sugar syrup: boil sugar and water together. Add saffron, crushed cardamom, and lemon juice. Simmer until slightly sticky (one-string consistency). Keep warm.\nHeat oil for deep frying to medium heat.\nPour batter into a squeeze bottle or piping bag.\nSqueeze spiral/pretzel shapes directly into the hot oil.\nFry until golden and crispy on both sides.\nImmediately dip hot jilapi into warm sugar syrup for 30 seconds.\nRemove and serve warm or at room temperature.',
    image: '',
    youtubeUrl: '',
    source: 'Traditional Bangladeshi Recipe',
  },
  {
    id: 'bd_16',
    name: 'Beguni',
    cuisine: 'Bangladeshi',
    mealType: 'snack',
    category: 'Starter',
    equipment: ['gas_stove'],
    ingredients: [
      { name: 'eggplant', measure: '1 large, sliced thin' },
      { name: 'rice flour', measure: '1/2 cup' },
      { name: 'all-purpose flour', measure: '1/4 cup' },
      { name: 'turmeric', measure: '1/2 tsp' },
      { name: 'chili powder', measure: '1/2 tsp' },
      { name: 'salt', measure: 'to taste' },
      { name: 'water', measure: 'as needed' },
      { name: 'vegetable oil', measure: 'for deep frying' },
    ],
    instructions: 'Slice eggplant into thin rounds or long slices.\nMake batter by mixing rice flour, all-purpose flour, turmeric, chili powder, salt, and water into a smooth, medium-thick batter.\nHeat oil for deep frying.\nDip each eggplant slice into the batter, coating evenly.\nCarefully slide into hot oil and fry until golden and crispy on both sides.\nDrain on paper towels.\nServe hot as a snack, especially popular during rainy days with khichuri.',
    image: '',
    youtubeUrl: '',
    source: 'Traditional Bangladeshi Recipe',
  },
];

// ── TheMealDB API Integration ───────────────────────────────────────────────
const RecipeAPI = {
  cache: new Map(),

  // Fetch with custom 3-second timeout to prevent hanging page loads
  async fetchWithCache(url) {
    if (this.cache.has(url)) {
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
      return data;
    } catch (error) {
      clearTimeout(id);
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
      for (const [key, val] of Object.entries(mappings)) {
        if (q.includes(key)) {
          q = q.replace(new RegExp(key, 'g'), val);
        }
      }
      return q;
    }

    const normalizedQuery = normalizeQueryForAPI(query);
    const queryLower = query.toLowerCase().trim();
    const normalizedQueryLower = normalizedQuery.toLowerCase().trim();

    // 1. Fetch matching recipes from local Bangladeshi recipes using fuzzy & substring checks
    const localMatches = BangladeshiRecipes.filter(r => {
      const name = r.name.toLowerCase();
      const category = r.category.toLowerCase();
      
      const scoreQuery = getStringSimilarity(name, queryLower);
      const scoreNorm = getStringSimilarity(name, normalizedQueryLower);
      
      return name.includes(queryLower) || 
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

        // Apply filters (mealType, equipment, cuisine)
        if (filters) {
          const { mealType, equipment, cuisine } = filters;
          if (mealType && mealType !== 'all') {
            allRecipes = allRecipes.filter(r => r.mealType === mealType);
          }
          if (equipment && equipment.length > 0) {
            allRecipes = allRecipes.filter(r => {
              if (r.equipment.includes('no_cook')) return true;
              return r.equipment.some(eq => equipment.includes(eq));
            });
          }
          if (cuisine && cuisine !== 'Any') {
            if (cuisine === 'Bangladeshi') {
              allRecipes = allRecipes.filter(r => r.cuisine === 'Bangladeshi');
            } else {
              allRecipes = allRecipes.filter(r => r.cuisine === cuisine);
            }
          }
        }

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
        return BangladeshiRecipes.filter(r => {
          const name = r.name.toLowerCase();
          const category = r.category.toLowerCase();
          return name.includes(queryLower) || 
                 category.includes(queryLower) ||
                 getStringSimilarity(name, queryLower) > 0.35;
        });
      });
  },

  async getAllIngredients() {
    try {
      const data = await this.fetchWithCache(`${API_BASE}/list.php?i=list`);
      const apiIngredients = data && data.meals
        ? data.meals.map(m => m.strIngredient.toLowerCase().trim()).filter(Boolean)
        : [];

      // Merge in Bangladeshi recipe ingredients
      const bdIngredients = new Set();
      BangladeshiRecipes.forEach(r => {
        r.ingredients.forEach(i => bdIngredients.add(i.name.toLowerCase().trim()));
      });

      const allSet = new Set([...apiIngredients, ...bdIngredients]);
      return [...allSet].sort();
    } catch (error) {
      console.warn('Failed to load ingredient list, using local fallback only:', error);
      const bdIngredients = new Set();
      BangladeshiRecipes.forEach(r => {
        r.ingredients.forEach(i => bdIngredients.add(i.name.toLowerCase().trim()));
      });
      return [...bdIngredients].sort();
    }
  },

  async searchByIngredient(ingredient) {
    const encoded = encodeURIComponent(ingredient.trim());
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
    if (/\boven\b|preheat|bake\b|roast\b/i.test(instructions)) equipment.push('oven');
    if (/\bmicrowave\b/i.test(instructions)) equipment.push('microwave');
    if (/\bstove\b|\bpan\b|\bskillet\b|\bsaut[eé]\b|\bfry\b|\bsimmer\b|\bboil\b|\bpot\b|\bwok\b/i.test(instructions)) {
      equipment.push('gas_stove');
      equipment.push('induction');
    }
    if (/\bgrill\b|\bbbq\b|\bbarbecue\b/i.test(instructions)) equipment.push('gas_stove');
    if (equipment.length === 0) equipment.push('no_cook');

    // Determine meal type from category
    const snackCategories = ['starter', 'side', 'dessert', 'breakfast', 'miscellaneous'];
    const category = (raw.strCategory || '').toLowerCase();
    const mealType = snackCategories.includes(category) ? 'snack' : 'full';

    // Estimate cook time from instruction length
    const wordCount = (raw.strInstructions || '').split(/\s+/).length;
    let cookTime;
    if (wordCount < 100) cookTime = '~20 min';
    else if (wordCount < 200) cookTime = '~30 min';
    else if (wordCount < 350) cookTime = '~45 min';
    else cookTime = '~60+ min';

    // Map cuisine
    const areaMap = {
      'American': 'American', 'British': 'British', 'Canadian': 'American',
      'Chinese': 'Chinese', 'Croatian': 'Mediterranean', 'Dutch': 'Mediterranean',
      'Egyptian': 'Middle Eastern', 'Filipino': 'Thai', 'French': 'French',
      'Greek': 'Mediterranean', 'Indian': 'Indian', 'Irish': 'British',
      'Italian': 'Italian', 'Jamaican': 'American', 'Japanese': 'Japanese',
      'Kenyan': 'Middle Eastern', 'Malaysian': 'Thai', 'Mexican': 'Mexican',
      'Moroccan': 'Middle Eastern', 'Polish': 'Mediterranean', 'Portuguese': 'Mediterranean',
      'Russian': 'Mediterranean', 'Spanish': 'Mediterranean', 'Thai': 'Thai',
      'Tunisian': 'Middle Eastern', 'Turkish': 'Middle Eastern', 'Vietnamese': 'Vietnamese',
      'Korean': 'Korean',
    };
    const cuisine = areaMap[raw.strArea] || raw.strArea || 'World';

    return {
      id: raw.idMeal,
      name: raw.strMeal,
      cuisine,
      mealType,
      category: raw.strCategory || '',
      equipment: [...new Set(equipment)],
      ingredients,
      instructions: raw.strInstructions || '',
      cookTime,
      image: raw.strMealThumb || '',
      youtubeUrl: raw.strYoutube || '',
      source: raw.strSource || '',
    };
  },

  async findRecipes(userIngredients, filters) {
    const { mealType, equipment, cuisine } = filters;
    const userIngsLower = userIngredients.map(i => i.toLowerCase().trim());

    if (userIngsLower.length === 0) return [];

    try {
      // 1. Search by each user ingredient in parallel (with batching)
      const mealCounts = new Map(); // mealId -> { count, info }
      const batchSize = 5;

      for (let i = 0; i < userIngsLower.length; i += batchSize) {
        const batch = userIngsLower.slice(i, i + batchSize);
        const results = await Promise.allSettled(
          batch.map(ing => this.searchByIngredient(ing))
        );

        results.forEach(result => {
          if (result.status === 'fulfilled' && result.value) {
            result.value.forEach(meal => {
              const existing = mealCounts.get(meal.idMeal);
              if (existing) {
                existing.count++;
              } else {
                mealCounts.set(meal.idMeal, { count: 1, info: meal });
              }
            });
          }
        });

        // Small delay between batches
        if (i + batchSize < userIngsLower.length) {
          await new Promise(resolve => setTimeout(resolve, 100));
        }
      }

      // 2. Sort by count descending, take top 25
      const sorted = [...mealCounts.entries()]
        .sort((a, b) => b[1].count - a[1].count)
        .slice(0, 25);

      // 3. Fetch full details for candidates
      const detailResults = await Promise.allSettled(
        sorted.map(([id]) => this.getMealById(id))
      );

      let recipes = detailResults
        .filter(r => r.status === 'fulfilled' && r.value)
        .map(r => r.value);

      // 4. Apply cuisine filter
      if (cuisine && cuisine !== 'Any') {
        if (cuisine === 'Bangladeshi') {
          recipes = []; // TheMealDB won't have Bangladeshi, only local
        } else {
          recipes = recipes.filter(r => r.cuisine === cuisine);
        }
      }

      // 5. Apply meal type filter
      if (mealType && mealType !== 'all') {
        recipes = recipes.filter(r => r.mealType === mealType);
      }

      // 6. Apply equipment filter
      if (equipment && equipment.length > 0) {
        recipes = recipes.filter(r => {
          if (r.equipment.includes('no_cook')) return true;
          return r.equipment.some(eq => equipment.includes(eq));
        });
      }

      // 7. Calculate match scores
      recipes = recipes.map(recipe => {
        const recipeIngs = recipe.ingredients.map(i => i.name.toLowerCase());
        const matched = [];
        const missing = [];

        recipeIngs.forEach(ri => {
          const hasIt = userIngsLower.some(ui => ingredientMatch(ui, ri));
          if (hasIt) matched.push(ri);
          else missing.push(ri);
        });

        const substitutable = missing.filter(mi => {
          const subs = findSubstitutes(mi);
          return subs && subs.some(sub =>
            userIngsLower.some(ui => ingredientMatch(ui, sub.toLowerCase()))
          );
        });

        const matchPercent = recipeIngs.length > 0
          ? ((matched.length + substitutable.length * 0.5) / recipeIngs.length) * 100
          : 0;

        return {
          ...recipe,
          matchedIngredients: matched,
          missingIngredients: missing,
          substitutableIngredients: substitutable.map(s => ({ name: s })),
          matchPercent: Math.min(matchPercent, 100),
        };
      });

      // 8. Merge Bangladeshi recipes
      let bdRecipes = [...BangladeshiRecipes];

      // Filter Bangladeshi recipes
      if (cuisine && cuisine !== 'Any' && cuisine !== 'Bangladeshi') {
        bdRecipes = [];
      }
      if (mealType && mealType !== 'all') {
        bdRecipes = bdRecipes.filter(r => r.mealType === mealType);
      }
      if (equipment && equipment.length > 0) {
        bdRecipes = bdRecipes.filter(r => {
          return r.equipment.some(eq => equipment.includes(eq));
        });
      }

      // Score Bangladeshi recipes
      bdRecipes = bdRecipes.map(recipe => {
        const recipeIngs = recipe.ingredients.map(i => i.name.toLowerCase());
        const matched = [];
        const missing = [];

        recipeIngs.forEach(ri => {
          const hasIt = userIngsLower.some(ui => ingredientMatch(ui, ri));
          if (hasIt) matched.push(ri);
          else missing.push(ri);
        });

        const substitutable = missing.filter(mi => {
          const subs = findSubstitutes(mi);
          return subs && subs.some(sub =>
            userIngsLower.some(ui => ingredientMatch(ui, sub.toLowerCase()))
          );
        });

        const matchPercent = recipeIngs.length > 0
          ? ((matched.length + substitutable.length * 0.5) / recipeIngs.length) * 100
          : 0;

        return {
          ...recipe,
          matchedIngredients: matched,
          missingIngredients: missing,
          substitutableIngredients: substitutable.map(s => ({ name: s })),
          matchPercent: Math.min(matchPercent, 100),
        };
      });

      // Combine and sort
      const allRecipes = [...recipes, ...bdRecipes]
        .filter(r => r.matchPercent > 10) // Only show recipes with some match
        .sort((a, b) => b.matchPercent - a.matchPercent);

      return allRecipes;

    } catch (error) {
      console.error('findRecipes error:', error);
      // Fallback: at least return matching Bangladeshi recipes
      return BangladeshiRecipes
        .filter(r => mealType === 'all' || r.mealType === mealType)
        .filter(r => cuisine === 'Any' || r.cuisine === cuisine || cuisine === 'Bangladeshi')
        .map(recipe => ({
          ...recipe,
          matchedIngredients: [],
          missingIngredients: recipe.ingredients.map(i => i.name),
          substitutableIngredients: [],
          matchPercent: 20,
        }));
    }
  },
};

// ── Helper Functions ────────────────────────────────────────────────────────

function ingredientMatch(userIngredient, recipeIngredient) {
  const u = userIngredient.toLowerCase().trim();
  const r = recipeIngredient.toLowerCase().trim();

  // Exact match
  if (u === r) return true;

  // One contains the other (fuzzy)
  if (r.includes(u) || u.includes(r)) return true;

  // Handle plurals
  if (u + 's' === r || u === r + 's') return true;
  if (u + 'es' === r || u === r + 'es') return true;

  // Handle common variations
  const normalizations = {
    'tomatoes': 'tomato', 'potatoes': 'potato', 'onions': 'onion',
    'carrots': 'carrot', 'eggs': 'egg', 'lemons': 'lemon',
    'limes': 'lime', 'peppers': 'pepper', 'mushrooms': 'mushroom',
    'chillies': 'chili', 'chilli': 'chili', 'chilies': 'chili',
    'aubergine': 'eggplant', 'courgette': 'zucchini',
    'coriander': 'cilantro', 'capsicum': 'bell pepper',
    'prawns': 'shrimp', 'spring onion': 'scallion',
    'green onion': 'scallion', 'scallions': 'scallion',
  };

  const nu = normalizations[u] || u;
  const nr = normalizations[r] || r;
  if (nu === nr) return true;
  if (nr.includes(nu) || nu.includes(nr)) return true;

  return false;
}

function findSubstitutes(ingredient) {
  const ing = ingredient.toLowerCase().trim();

  // Direct lookup
  if (SubstituteDB[ing]) return SubstituteDB[ing];

  // Try without plurals
  const singular = ing.replace(/s$/, '').replace(/es$/, '');
  if (SubstituteDB[singular]) return SubstituteDB[singular];

  // Try partial match
  for (const [key, subs] of Object.entries(SubstituteDB)) {
    if (ing.includes(key) || key.includes(ing)) {
      return subs;
    }
  }

  return [];
}

function getVideoUrl(recipeName, cuisine) {
  const query = `how to make ${recipeName} ${cuisine || ''} recipe`.trim();
  return `https://www.youtube.com/results?search_query=${encodeURIComponent(query)}`;
}

function isHalalRecipe(recipe) {
  if (!recipe || !recipe.ingredients || !Array.isArray(recipe.ingredients)) return true;

  const nameLower = (recipe.name || '').toLowerCase();
  const categoryLower = (recipe.category || '').toLowerCase();
  if (categoryLower.includes('pork') || nameLower.includes('pork') || nameLower.includes('bacon') || nameLower.includes('ham')) {
    return false;
  }

  const nonHalalTerms = ['pork', 'bacon', 'ham', 'lard', 'prosciutto', 'gelatin', 'pepperoni', 'salami', 'pancetta'];
  const alcoholTerms = ['wine', 'beer', 'rum', 'brandy', 'sherry', 'sake', 'mirin', 'champagne', 'bourbon', 'whiskey', 'vodka', 'alcohol', 'liqueur'];

  for (const ing of recipe.ingredients) {
    if (!ing) continue;
    const ingName = (typeof ing === 'string' ? ing : ing.name || '').toLowerCase().trim();
    if (!ingName) continue;
    if (ingName.includes('vinegar')) continue;

    if (nonHalalTerms.some(term => ingName.includes(term))) return false;
    if (alcoholTerms.some(term => ingName.includes(term))) return false;
  }

  const instructions = (recipe.instructions || '').toLowerCase();
  const nonHalalRegex = /\b(pork|bacon|ham|lard|prosciutto|salami|pancetta)\b/i;
  if (nonHalalRegex.test(instructions)) return false;

  const words = instructions.split(/\s+/).filter(Boolean);
  for (let i = 0; i < words.length; i++) {
    const w = words[i].replace(/[.,\/#!$%\^&\*;:{}=\-_`~()]/g,"");
    if (!w) continue;
    if (alcoholTerms.includes(w)) {
      const nextWord = i + 1 < words.length ? words[i+1].replace(/[.,\/#!$%\^&\*;:{}=\-_`~()]/g,"") : '';
      if (nextWord === 'vinegar') continue;
      return false;
    }
  }

  return true;
}

// ── Global Exports ──────────────────────────────────────────────────────────
window.RecipeAPI = RecipeAPI;
window.BangladeshiRecipes = BangladeshiRecipes;
window.SubstituteDB = SubstituteDB;
window.ingredientMatch = ingredientMatch;
window.findSubstitutes = findSubstitutes;
window.getVideoUrl = getVideoUrl;
window.isHalalRecipe = isHalalRecipe;
