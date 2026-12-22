// ============================================================================
// Just Cook — Recipe Data Layer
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
      // Replace whole words only, so "dal" does not rewrite part of "vindaloo",
      // and drop repeats, so "kacchi biriyani" becomes "biryani".
      q = q.split(/\s+/)
        .map(word => mappings[word] || word)
        .filter((word, i, words) => word !== words[i - 1])
        .join(' ');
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
        return BangladeshiRecipes.filter(r => {
          const name = r.name.toLowerCase();
          const category = r.category.toLowerCase();
          return name.includes(queryLower) || 
                 category.includes(queryLower) ||
                 getStringSimilarity(name, queryLower) > 0.35;
        });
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

    // Estimate cook time from instruction length
    const wordCount = (raw.strInstructions || '').split(/\s+/).length;
    let cookTime;
    if (wordCount < 100) cookTime = '~20 min';
    else if (wordCount < 200) cookTime = '~30 min';
    else if (wordCount < 350) cookTime = '~45 min';
    else cookTime = '~60+ min';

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
      cookTime,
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
    return applyFilters([...details.filter(Boolean), ...BangladeshiRecipes], filters)
      .map(recipe => scoreRecipe(recipe, available))
      .filter(r => r.matchPercent > 10) // Only show recipes with some match
      .sort((a, b) => b.matchPercent - a.matchPercent);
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
window.BangladeshiRecipes = BangladeshiRecipes;
window.SubstituteDB = SubstituteDB;
window.ingredientMatch = ingredientMatch;
window.findSubstitutes = findSubstitutes;
window.getVideoUrl = getVideoUrl;
window.isHalalRecipe = isHalalRecipe;
window.scoreRecipe = scoreRecipe;
window.hasEquipment = hasEquipment;
