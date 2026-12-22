// ============================================================================
// Just Cook — English / Bangla text
// ============================================================================

const STRINGS = {
  en: {
    pageTitle: 'Just Cook — Find Recipes with What You Have',
    tabRecipes: 'Recipes', tabFavourites: 'Favourites', tabPlan: 'Meal plan', tabShopping: 'Shopping list',
    yourIngredients: 'Your Ingredients', ingredientPlaceholder: 'Add ingredient (e.g., chicken, rice...)',
    addIngredient: 'Add ingredient', ingredientNone: 'Add at least 1 ingredient',
    ingredientOne: '1 ingredient added ✓', ingredientMany: '{n} ingredients added ✓', remove: 'Remove {name}',
    basics: 'Basics', basicsHint: "We assume you have these. Untick any you don't.",
    filters: 'Filters', halalOnly: 'Halal only', halalHint: 'Hides recipes with pork or alcohol',
    mealType: 'Meal Type', any: 'Any', meal: 'Meal', snack: 'Snack',
    equipment: 'Cooking Equipment', gas_stove: 'Gas Stove', induction: 'Induction', oven: 'Electric Oven',
    microwave: 'Microwave', no_cook: 'No Cooking', cuisine: 'Cuisine', anyCuisine: 'Any Cuisine',
    reset: 'Reset All', install: '📲 Install app',
    suggestedRecipes: 'Suggested Recipes', enterIngredients: 'Enter your ingredients to see recipes',
    searching: 'Searching matches...', noneFound: 'No matching recipes found', foundOne: 'Found 1 recipe',
    foundMany: 'Found {n} recipes', foundFor: 'Showing results for "{query}" ({n} found)',
    searchFailed: 'Something went wrong while searching. Please try again.',
    searchPlaceholder: 'Search recipe name...', clearSearch: 'Clear search', sortBy: 'Sort by:',
    sortMatch: 'Match %', sortName: 'Name', sortTime: 'Cooking time',
    startTitle: 'Start Adding Ingredients',
    startText: 'Type what you have in your fridge or kitchen cabinets to find matching recipes immediately.',
    orSearch: 'or search a recipe', dishPlaceholder: 'Type a dish name (e.g. Biryani, Pasta, Curry...)', search: 'Search',
    loadingTitle: 'Searching recipes...', loadingText: 'Checking matching dishes and substitute options',
    emptyTitle: 'No matches found', emptyText: 'Try adding common ingredients or changing your filters.',
    serviceDown: "The online recipe service can't be reached. Only the built-in Bangladeshi recipes and anything saved from earlier are shown.",
    servicePartial: 'Some online recipes could not be loaded, so this list may be incomplete.', retry: 'Try again',
    match: '{n}% Match', matched: '✓ {n} matched', missing: '✗ {n} missing', missingList: 'Missing: {list}',
    cookableWithSubs: 'Cookable with substitutes!', canSubstitute: '{n} can be substituted',
    nonHalal: 'Contains Pork/Alcohol (Non-Halal)', watchVideo: 'Watch Video Tutorial',
    minutes: '{n} min', aboutMinutes: '~{n} min', unknownTime: 'Time not given', close: 'Close',
    addFavourite: 'Add to favourites', removeFavourite: 'Remove from favourites',
    ingredientsList: 'Ingredients List', servings: 'Serves {n}', batch: '{n}× recipe',
    fewerServings: 'Make less', moreServings: 'Make more',
    addMissing: '🛒 Add missing to shopping list', addedMissing: 'Added {n} to your shopping list',
    nothingMissing: 'You have everything for this recipe',
    planThis: 'Add to meal plan', day: 'Day', mealSlot: 'Meal', add: 'Add', planned: 'Added to {day}, {meal}',
    substitutes: 'Suggested Substitutes', missingItem: 'Missing', use: 'Use', or: 'or', inYourList: '(in your list!)', useThis: '→ (Use {name})',
    instructions: 'Instructions', noInstructions: 'Check the video for step-by-step instructions.', englishOnly: '',
    original: '📎 Original Recipe Website', photoBy: 'Photo: {by}, {license}',
    favouritesTitle: 'Your Favourites', favouritesEmpty: 'No favourites yet. Tap the heart on any recipe to save it here.',
    planTitle: 'Weekly Meal Plan', planHint: 'Open a recipe and choose "Add to meal plan" to fill a slot.', emptySlot: 'Empty',
    planToShopping: '🛒 Make shopping list for this plan', clearPlan: 'Clear plan', clearPlanAgain: 'Tap again to clear',
    planEmpty: 'Your plan is empty',
    sat: 'Saturday', sun: 'Sunday', mon: 'Monday', tue: 'Tuesday', wed: 'Wednesday', thu: 'Thursday', fri: 'Friday',
    breakfast: 'Breakfast', lunch: 'Lunch', dinner: 'Dinner',
    shoppingTitle: 'Shopping List', shoppingPlaceholder: 'Add an item (e.g., milk)', addItem: 'Add item',
    shoppingEmpty: 'Your list is empty. Add missing ingredients from a recipe or your meal plan.',
    itemsLeft: '{n} left to buy', copyList: '📋 Copy list', copied: 'List copied', copyFailed: 'Could not copy the list',
    clearBought: 'Remove bought items', storageFull: 'This browser could not save your changes.',
  },
  bn: {
    pageTitle: 'জাস্ট কুক — ঘরে যা আছে তাই দিয়ে রান্না',
    tabRecipes: 'রেসিপি', tabFavourites: 'প্রিয়', tabPlan: 'খাবারের পরিকল্পনা', tabShopping: 'বাজারের তালিকা',
    yourIngredients: 'আপনার উপকরণ', ingredientPlaceholder: 'উপকরণ লিখুন (যেমন মুরগি, চাল...)',
    addIngredient: 'উপকরণ যোগ করুন', ingredientNone: 'অন্তত ১টি উপকরণ যোগ করুন',
    ingredientOne: '১টি উপকরণ যোগ হয়েছে ✓', ingredientMany: '{n}টি উপকরণ যোগ হয়েছে ✓', remove: '{name} বাদ দিন',
    basics: 'সাধারণ উপকরণ', basicsHint: 'ধরে নিচ্ছি এগুলো আপনার আছে। না থাকলে চাপ দিয়ে বাদ দিন।',
    filters: 'ফিল্টার', halalOnly: 'শুধু হালাল', halalHint: 'শূকরের মাংস বা অ্যালকোহলযুক্ত রেসিপি লুকানো থাকবে',
    mealType: 'খাবারের ধরন', any: 'সব', meal: 'মূল খাবার', snack: 'নাস্তা',
    equipment: 'রান্নার সরঞ্জাম', gas_stove: 'গ্যাসের চুলা', induction: 'ইন্ডাকশন', oven: 'ইলেকট্রিক ওভেন',
    microwave: 'মাইক্রোওয়েভ', no_cook: 'রান্না ছাড়া', cuisine: 'কোন দেশের রান্না', anyCuisine: 'সব দেশ',
    reset: 'সব রিসেট করুন', install: '📲 অ্যাপ ইনস্টল করুন',
    suggestedRecipes: 'প্রস্তাবিত রেসিপি', enterIngredients: 'রেসিপি দেখতে উপকরণ লিখুন',
    searching: 'খোঁজা হচ্ছে...', noneFound: 'কোনো রেসিপি পাওয়া যায়নি', foundOne: '১টি রেসিপি পাওয়া গেছে',
    foundMany: '{n}টি রেসিপি পাওয়া গেছে', foundFor: '"{query}" এর ফলাফল ({n}টি)',
    searchFailed: 'খুঁজতে সমস্যা হয়েছে। আবার চেষ্টা করুন।',
    searchPlaceholder: 'রেসিপির নাম খুঁজুন...', clearSearch: 'খোঁজা মুছুন', sortBy: 'সাজান:',
    sortMatch: 'মিল %', sortName: 'নাম', sortTime: 'রান্নার সময়',
    startTitle: 'উপকরণ যোগ করা শুরু করুন',
    startText: 'ফ্রিজে বা রান্নাঘরে যা আছে লিখুন, সাথে সাথে মিলে যাওয়া রেসিপি দেখুন।',
    orSearch: 'অথবা রেসিপি খুঁজুন', dishPlaceholder: 'খাবারের নাম লিখুন (যেমন বিরিয়ানি, খিচুড়ি...)', search: 'খুঁজুন',
    loadingTitle: 'রেসিপি খোঁজা হচ্ছে...', loadingText: 'মিলে যাওয়া খাবার ও বিকল্প উপকরণ দেখা হচ্ছে',
    emptyTitle: 'কিছু পাওয়া যায়নি', emptyText: 'আরও সাধারণ উপকরণ যোগ করুন বা ফিল্টার বদলান।',
    serviceDown: 'অনলাইন রেসিপি সেবায় সংযোগ করা যাচ্ছে না। শুধু অ্যাপের নিজস্ব বাংলাদেশি রেসিপি ও আগে সংরক্ষিত রেসিপি দেখানো হচ্ছে।',
    servicePartial: 'কিছু অনলাইন রেসিপি আনা যায়নি, তাই তালিকাটি অসম্পূর্ণ হতে পারে।', retry: 'আবার চেষ্টা করুন',
    match: '{n}% মিল', matched: '✓ {n}টি আছে', missing: '✗ {n}টি নেই', missingList: 'নেই: {list}',
    cookableWithSubs: 'বিকল্প দিয়ে রান্না করা যাবে!', canSubstitute: '{n}টির বিকল্প আছে',
    nonHalal: 'শূকর/অ্যালকোহল আছে (হালাল নয়)', watchVideo: 'ভিডিও দেখুন',
    minutes: '{n} মিনিট', aboutMinutes: 'প্রায় {n} মিনিট', unknownTime: 'সময় দেওয়া নেই', close: 'বন্ধ করুন',
    addFavourite: 'প্রিয়তে রাখুন', removeFavourite: 'প্রিয় থেকে বাদ দিন',
    ingredientsList: 'উপকরণের তালিকা', servings: '{n} জনের জন্য', batch: 'রেসিপির {n} গুণ',
    fewerServings: 'পরিমাণ কমান', moreServings: 'পরিমাণ বাড়ান',
    addMissing: '🛒 যা নেই তা বাজারের তালিকায় দিন', addedMissing: 'বাজারের তালিকায় {n}টি যোগ হয়েছে',
    nothingMissing: 'এই রেসিপির সবকিছু আপনার আছে',
    planThis: 'পরিকল্পনায় যোগ করুন', day: 'দিন', mealSlot: 'বেলা', add: 'যোগ করুন', planned: '{day}, {meal}: যোগ হয়েছে',
    substitutes: 'বিকল্প উপকরণ', missingItem: 'নেই', use: 'ব্যবহার করুন', or: 'বা', inYourList: '(আপনার আছে!)', useThis: '→ ({name} দিন)',
    instructions: 'রান্নার পদ্ধতি', noInstructions: 'ধাপে ধাপে দেখতে ভিডিওটি দেখুন।', englishOnly: 'এই রেসিপির রান্নার পদ্ধতি শুধু ইংরেজিতে আছে।',
    original: '📎 মূল রেসিপির ওয়েবসাইট', photoBy: 'ছবি: {by}, {license}',
    favouritesTitle: 'আপনার প্রিয় রেসিপি', favouritesEmpty: 'এখনো কিছু নেই। যেকোনো রেসিপির হৃদয় চিহ্নে চাপ দিলে এখানে জমা হবে।',
    planTitle: 'সাপ্তাহিক খাবারের পরিকল্পনা', planHint: 'রেসিপি খুলে "পরিকল্পনায় যোগ করুন" বেছে নিন।', emptySlot: 'খালি',
    planToShopping: '🛒 এই পরিকল্পনার বাজারের তালিকা করুন', clearPlan: 'পরিকল্পনা মুছুন', clearPlanAgain: 'মুছতে আবার চাপুন',
    planEmpty: 'আপনার পরিকল্পনা খালি',
    sat: 'শনিবার', sun: 'রবিবার', mon: 'সোমবার', tue: 'মঙ্গলবার', wed: 'বুধবার', thu: 'বৃহস্পতিবার', fri: 'শুক্রবার',
    breakfast: 'সকাল', lunch: 'দুপুর', dinner: 'রাত',
    shoppingTitle: 'বাজারের তালিকা', shoppingPlaceholder: 'কিছু যোগ করুন (যেমন দুধ)', addItem: 'যোগ করুন',
    shoppingEmpty: 'তালিকা খালি। রেসিপি বা পরিকল্পনা থেকে যা নেই তা যোগ করুন।',
    itemsLeft: 'আরও {n}টি কেনা বাকি', copyList: '📋 তালিকা কপি করুন', copied: 'তালিকা কপি হয়েছে', copyFailed: 'তালিকা কপি করা যায়নি',
    clearBought: 'কেনা জিনিস সরান', storageFull: 'এই ব্রাউজারে আপনার পরিবর্তন সংরক্ষণ করা যায়নি।',
  },
};

// Cuisine and category names that come from recipe data
const TAGS_BN = {
  Bangladeshi: 'বাংলাদেশি', Indian: 'ভারতীয়', Italian: 'ইতালীয়', Mexican: 'মেক্সিকান', Chinese: 'চীনা',
  Japanese: 'জাপানি', Thai: 'থাই', American: 'আমেরিকান', Mediterranean: 'ভূমধ্যসাগরীয়', 'Middle Eastern': 'মধ্যপ্রাচ্যের',
  British: 'ব্রিটিশ', French: 'ফরাসি', Vietnamese: 'ভিয়েতনামি', World: 'আন্তর্জাতিক',
  Beef: 'গরু', Chicken: 'মুরগি', Lamb: 'খাসি/ভেড়া', Goat: 'খাসি', Seafood: 'মাছ', Vegetarian: 'নিরামিষ', Vegan: 'নিরামিষ (ভেগান)',
  Dessert: 'মিষ্টান্ন', Starter: 'নাস্তা', Side: 'সাইড ডিশ', Breakfast: 'সকালের নাস্তা', Pasta: 'পাস্তা', Eggs: 'ডিম',
  Drink: 'পানীয়', Miscellaneous: 'বিবিধ', Pork: 'শূকর',
};

// English ingredient name -> Bangla. The first Bangla name is shown; extra
// names after a "/" are only used to understand what people type.
const INGREDIENTS_BN = {
  'water': 'পানি', 'salt': 'লবণ/নুন', 'sugar': 'চিনি', 'garlic': 'রসুন', 'onion': 'পেঁয়াজ/পিয়াজ', 'ginger': 'আদা',
  'pepper': 'গোলমরিচ', 'black pepper': 'কালো গোলমরিচ', 'chicken': 'মুরগি/মুরগির মাংস', 'chicken breast': 'মুরগির বুকের মাংস',
  'beef': 'গরুর মাংস/গরু', 'lamb': 'খাসির মাংস/ভেড়ার মাংস', 'goat': 'ছাগলের মাংস', 'fish': 'মাছ', 'hilsa': 'ইলিশ/ইলিশ মাছ',
  'prawns': 'চিংড়ি/চিংড়ি মাছ', 'shrimp': 'ছোট চিংড়ি', 'eggs': 'ডিম', 'egg yolks': 'ডিমের কুসুম', 'egg white': 'ডিমের সাদা অংশ',
  'tuna': 'টুনা মাছ', 'salmon': 'স্যামন মাছ', 'tofu': 'টোফু', 'paneer': 'পনির', 'cheese': 'চিজ',
  'rice': 'চাল/ভাত', 'basmati rice': 'বাসমতি চাল', 'rice flour': 'চালের গুঁড়া', 'flour': 'আটা/ময়দা আটা', 'all-purpose flour': 'ময়দা',
  'plain flour': 'সাদা ময়দা', 'semolina': 'সুজি', 'bulgur wheat': 'ভাঙা গম/গম ভাঙা', 'vermicelli': 'সেমাই', 'noodles': 'নুডলস',
  'pasta': 'পাস্তা', 'bread': 'পাউরুটি/রুটি', 'breadcrumbs': 'ব্রেডক্রাম্ব', 'oats': 'ওটস', 'cornstarch': 'কর্নফ্লাওয়ার',
  'baking powder': 'বেকিং পাউডার', 'baking soda': 'বেকিং সোডা', 'yeast': 'ইস্ট',
  'potato': 'আলু', 'sweet potato': 'মিষ্টি আলু', 'tomato': 'টমেটো', 'tomato puree': 'টমেটো পিউরি', 'eggplant': 'বেগুন',
  'carrot': 'গাজর', 'cabbage': 'বাঁধাকপি', 'cauliflower': 'ফুলকপি', 'broccoli': 'ব্রকলি', 'spinach': 'পালং শাক/শাক', 'pumpkin': 'মিষ্টি কুমড়া/কুমড়া',
  'radish': 'মুলা', 'green beans': 'বরবটি/শিম', 'green peas': 'মটরশুঁটি', 'peas': 'মটর', 'corn': 'ভুট্টা', 'cucumber': 'শসা', 'lettuce': 'লেটুস',
  'mushrooms': 'মাশরুম', 'bell pepper': 'ক্যাপসিকাম', 'zucchini': 'জুকিনি', 'celery': 'সেলারি', 'okra': 'ঢেঁড়স', 'bitter melon': 'করলা', 'bottle gourd': 'লাউ',
  'green chili': 'কাঁচা মরিচ/মরিচ', 'chili powder': 'মরিচ গুঁড়া/শুকনা মরিচ', 'chili flakes': 'চিলি ফ্লেক্স', 'scallions': 'পেঁয়াজ পাতা', 'shallots': 'ছোট পেঁয়াজ',
  'turmeric': 'হলুদ/হলুদ গুঁড়া', 'cumin': 'জিরা/জিরা গুঁড়া', 'coriander': 'ধনিয়া/ধনে গুঁড়া', 'cilantro': 'ধনেপাতা/ধনিয়া পাতা', 'garam masala': 'গরম মসলা',
  'panch phoron': 'পাঁচফোড়ন', 'cinnamon': 'দারুচিনি', 'cardamom': 'এলাচ', 'cloves': 'লবঙ্গ', 'bay leaves': 'তেজপাতা', 'nutmeg': 'জায়ফল', 'mace': 'জয়ত্রী',
  'saffron': 'জাফরান', 'poppy seeds': 'পোস্তদানা/পোস্ত', 'mustard': 'সরিষা/সর্ষে', 'mustard seeds': 'সরিষা দানা', 'mustard powder': 'সরিষা গুঁড়া', 'sesame seeds': 'তিল', 'paprika': 'পাপরিকা',
  'curry powder': 'কারি পাউডার', 'mint': 'পুদিনা/পুদিনা পাতা', 'parsley': 'পার্সলে', 'basil': 'বেসিল', 'oregano': 'অরিগানো', 'thyme': 'থাইম', 'rosemary': 'রোজমেরি',
  'milk': 'দুধ', 'yogurt': 'দই/টক দই', 'butter': 'মাখন', 'ghee': 'ঘি', 'cream': 'ক্রিম', 'condensed milk': 'কনডেন্সড মিল্ক', 'coconut milk': 'নারকেল দুধ', 'coconut': 'নারকেল',
  'oil': 'তেল', 'vegetable oil': 'সয়াবিন তেল/ভোজ্য তেল', 'mustard oil': 'সরিষার তেল', 'olive oil': 'অলিভ অয়েল/জলপাই তেল', 'sunflower oil': 'সূর্যমুখী তেল', 'sesame oil': 'তিলের তেল',
  'lentils': 'ডাল/মুগ ডাল', 'red lentils': 'মসুর ডাল', 'chickpeas': 'ছোলা/কাবুলি ছোলা', 'kidney beans': 'রাজমা', 'black beans': 'কালো শিমের বিচি',
  'cashews': 'কাজু বাদাম/কাজু', 'almonds': 'কাঠবাদাম', 'peanuts': 'চিনাবাদাম/বাদাম', 'walnuts': 'আখরোট', 'raisins': 'কিশমিশ',
  'tamarind': 'তেঁতুল', 'jaggery': 'গুড়', 'brown sugar': 'লাল চিনি', 'caster sugar': 'মিহি চিনি', 'honey': 'মধু', 'rose water': 'গোলাপ জল', 'lemon': 'লেবু', 'lemon juice': 'লেবুর রস', 'lime': 'কাগজি লেবু',
  'vinegar': 'সিরকা/ভিনেগার', 'soy sauce': 'সয়া সস', 'fish sauce': 'ফিশ সস', 'tomato sauce': 'টমেটো সস', 'ketchup': 'কেচাপ', 'mayonnaise': 'মেয়োনিজ', 'chicken stock': 'মুরগির স্টক', 'beef stock': 'গরুর স্টক', 'vegetable stock': 'সবজির স্টক',
  'vanilla extract': 'ভ্যানিলা', 'banana': 'কলা', 'mango': 'আম', 'apple': 'আপেল', 'orange': 'কমলা', 'pineapple': 'আনারস', 'avocado': 'অ্যাভোকাডো', 'dark chocolate': 'ডার্ক চকলেট',
};

// Bangla words written in English letters
const ROMAN_BANGLA = {
  aloo: 'potato', alu: 'potato', begun: 'eggplant', murgi: 'chicken', murog: 'chicken', goru: 'beef', 'gorur mangsho': 'beef',
  khashi: 'lamb', mach: 'fish', maach: 'fish', ilish: 'hilsa', chingri: 'prawns', dim: 'eggs', chal: 'rice', bhat: 'rice',
  dal: 'lentils', daal: 'lentils', 'masoor dal': 'red lentils', 'mosur dal': 'red lentils', chola: 'chickpeas', peyaj: 'onion', piyaj: 'onion',
  roshun: 'garlic', ada: 'ginger', holud: 'turmeric', jeera: 'cumin', jira: 'cumin', morich: 'green chili', 'kacha morich': 'green chili',
  dhonepata: 'cilantro', doi: 'yogurt', dudh: 'milk', gur: 'jaggery', chini: 'sugar', lobon: 'salt', pani: 'water', tel: 'oil', narikel: 'coconut',
  lebu: 'lemon', tetul: 'tamarind', shorisha: 'mustard', suji: 'semolina', moyda: 'all-purpose flour', ata: 'flour', shemai: 'vermicelli', kumra: 'pumpkin',
};

// Words used in the built-in recipes' measures. Longer phrases come first.
const MEASURE_WORDS_BN = [
  ['for deep frying', 'ডুবো তেলে ভাজার জন্য'], ['in warm milk', 'গরম দুধে ভেজানো'], ['ground to a paste', 'বাটা'],
  ['finely chopped', 'মিহি কুচি'], ['roasted powder', 'ভাজা গুঁড়া'], ['for garnish', 'সাজানোর জন্য'], ['for syrup', 'সিরার জন্য'],
  ['small pieces', 'ছোট টুকরো'], ['large pieces', 'বড় টুকরো'], ['sliced thin', 'পাতলা স্লাইস'], ['diced small', 'ছোট টুকরো'], ['to taste', 'স্বাদমতো'],
  ['as needed', 'প্রয়োজনমতো'], ['rohu or carp', 'রুই বা কার্প'], ['moong dal', 'মুগ ডাল'], ['full fat', 'ফুল ক্রিম'], ['a pinch', 'এক চিমটি'],
  ['boiled and', 'সেদ্ধ ও'], ['pinch', 'চিমটি'], ['quartered', 'চার টুকরো'], ['tablespoons?', 'টেবিল চামচ'], ['teaspoons?', 'চা চামচ'], ['tbsp?', 'টেবিল চামচ'], ['tbs', 'টেবিল চামচ'], ['tsp', 'চা চামচ'],
  ['cups?', 'কাপ'], ['kg', 'কেজি'], ['ml', 'মিলি'], ['litres?', 'লিটার'], ['g', 'গ্রাম'], ['medium', 'মাঝারি'], ['large', 'বড়'], ['small', 'ছোট'],
  ['sliced', 'স্লাইস করা'], ['paste', 'বাটা'], ['sticks?', 'টুকরো'], ['pods?', 'টি'], ['pieces?', 'টুকরো'], ['chopped', 'কুচি'], ['cubed', 'টুকরো করা'], ['powder', 'গুঁড়া'],
  ['soaked', 'ভেজানো'], ['boiled', 'সেদ্ধ'], ['mashed', 'চটকানো'], ['diced', 'টুকরো করা'], ['seeds', 'আস্ত'], ['cloves?', 'কোয়া'], ['grated', 'কোরানো'], ['crushed', 'থেঁতো করা'],
  ['cleaned', 'পরিষ্কার করা'], ['mixed', 'মেশানো'], ['wedges', 'ফালি'], ['fragrant', 'সুগন্ধি'], ['plain', 'টক'], ['cold', 'ঠান্ডা'], ['leaves', 'পাতা'],
].map(([en, bn]) => [new RegExp(`(?<![a-z])${en}(?![a-z])`, 'gi'), bn]);

const I18n = {
  lang: 'en',

  t(key, values = {}) {
    const text = STRINGS[this.lang][key] ?? STRINGS.en[key] ?? key;
    return text.replace(/\{(\w+)\}/g, (_, name) => (
      typeof values[name] === 'number' ? this.number(values[name]) : values[name]
    ));
  },

  // 25 -> ২৫ in Bangla
  number(value) {
    const text = String(value);
    return this.lang === 'bn' ? text.replace(/\d/g, d => '০১২৩৪৫৬৭৮৯'[d]) : text;
  },

  tag(name) {
    return this.lang === 'bn' ? TAGS_BN[name] || name : name;
  },

  ingredient(name) {
    // Exact name first: coriander (spice) and cilantro (leaf) match each other
    // but have different names in Bangla
    const exact = INGREDIENTS_BN[name.toLowerCase()];
    const bangla = this.lang === 'bn' && (exact ? exact.split('/')[0] : banglaNames().get(normalizeName(name)));
    return bangla || name.charAt(0).toUpperCase() + name.slice(1);
  },

  measure(text) {
    if (this.lang !== 'bn') return text;
    return this.number(MEASURE_WORDS_BN.reduce((t, [pattern, bn]) => t.replace(pattern, bn), text));
  },

  // Turns "আলু" or "alu" into "potato"; anything unknown is returned unchanged
  toEnglish(text) {
    const typed = text.toLowerCase().trim().normalize('NFC');
    return englishNames().get(typed) || typed;
  },

  // Suggestions that work without the online service
  ingredientNames() {
    return Object.keys(INGREDIENTS_BN).sort();
  },

  // Every spelling that should find an ingredient in the suggestions
  spellings(name) {
    return spellingIndex().get(normalizeName(name)) || [];
  },
};

// "Red onions" and "red onion" share one translation
function normalizeName(name) {
  return canonicalIngredient(name).text.trim();
}

// The tables above never change, so each index is built once, on first use
function once(build) {
  let value;
  return () => (value ??= build());
}

const banglaNames = once(() => {
  const map = new Map();
  for (const [en, bn] of Object.entries(INGREDIENTS_BN)) {
    // Earlier entries win where two names mean the same thing (prawns, shrimp)
    if (!map.has(normalizeName(en))) map.set(normalizeName(en), bn.split('/')[0]);
  }
  return map;
});

const englishNames = once(() => {
  const map = new Map(Object.entries(ROMAN_BANGLA));
  for (const [en, names] of Object.entries(INGREDIENTS_BN)) {
    names.split('/').forEach(n => map.set(n.normalize('NFC'), en));
  }
  return map;
});

const spellingIndex = once(() => {
  const map = new Map();
  for (const [spelling, en] of englishNames()) {
    const key = normalizeName(en);
    map.set(key, [...(map.get(key) || []), spelling]);
  }
  return map;
});

window.I18n = I18n;
window.STRINGS = STRINGS;
