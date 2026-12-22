// ============================================================================
// Just Cook — Page logic
// ============================================================================

(function () {
  'use strict';

  const { I18n, RecipeAPI, Kitchen } = window;
  const { Store, PLAN_DAYS, PLAN_MEALS } = Kitchen;
  const t = (key, values) => I18n.t(key, values);
  const $ = (id) => document.getElementById(id);
  const $$ = (selector) => [...document.querySelectorAll(selector)];

  const BASICS = ['water', 'salt', 'sugar', 'garlic', 'onion', 'ginger', 'pepper'];
  const EQUIPMENT = ['gas_stove', 'induction', 'oven', 'microwave'];
  const DEFAULT_FILTERS = { basics: BASICS, mealType: 'all', equipment: EQUIPMENT, cuisine: 'Any', sortBy: 'match' };
  const BATCH_SIZES = [0.5, 1, 1.5, 2, 3, 4]; // For recipes that do not say how many they serve

  // ── State ──────────────────────────────────────────────────────────────────
  const state = {
    ingredients: [],
    ...DEFAULT_FILTERS,
    halalOnly: false,
    view: 'recipes',
    searchMode: 'ingredients', // 'ingredients' | 'name'
    recipeQuery: '',
    allIngredients: [],        // Suggestions while typing
    results: null,             // Last search, or null before the first one
    openRecipe: null,          // Recipe in the modal
    factor: 1,                 // How many times the original amounts
    favourites: Store.load('favourites', []),
    plan: Store.load('plan', {}),
    shopping: Store.load('shopping', []),
  };

  function loadPantry() {
    const saved = Store.load('pantry', {});
    const listOf = (value, allowed) => Array.isArray(value)
      && value.every(v => typeof v === 'string' && (!allowed || allowed.includes(v)));
    if (listOf(saved.ingredients)) state.ingredients = saved.ingredients;
    if (listOf(saved.basics, BASICS)) state.basics = saved.basics;
    if (listOf(saved.equipment, EQUIPMENT)) state.equipment = saved.equipment;
    if (['all', 'full', 'snack'].includes(saved.mealType)) state.mealType = saved.mealType;
    if (['match', 'name', 'time'].includes(saved.sortBy)) state.sortBy = saved.sortBy;
    if ($$('.cuisine-chip').some(c => c.dataset.value === saved.cuisine)) state.cuisine = saved.cuisine;
    state.halalOnly = saved.halalOnly === true;
    if (Store.load('lang', 'en') === 'bn') I18n.lang = 'bn';
  }

  function savePantry() {
    const { ingredients, basics, equipment, mealType, sortBy, cuisine, halalOnly } = state;
    save('pantry', { ingredients, basics, equipment, mealType, sortBy, cuisine, halalOnly });
  }

  function save(key, value) {
    if (!Store.save(key, value)) toast(t('storageFull'));
  }

  // Everything the user has: typed ingredients plus the ticked basics
  function availableIngredients() {
    return [...state.ingredients, ...state.basics];
  }

  function rescore(recipe) {
    return window.scoreRecipe(recipe, availableIngredients());
  }

  // ── Initialize ─────────────────────────────────────────────────────────────
  async function init() {
    loadPantry();
    if (window.matchMedia('(max-width: 820px)').matches) $('filters').open = false;
    bindEvents();
    renderEverything();
    triggerSearch();
    setUpApp();

    // Suggestions work from the built-in list straight away and grow once the
    // API answers. If the API is unreachable, the built-in list stays.
    state.allIngredients = I18n.ingredientNames();
    const names = await RecipeAPI.getAllIngredients();
    state.allIngredients = [...new Set([...state.allIngredients, ...names])].sort();
  }

  // Used at the start and whenever the language changes
  function renderEverything() {
    document.documentElement.lang = I18n.lang;
    document.title = t('pageTitle');
    $$('[data-i18n]').forEach(el => { el.textContent = t(el.dataset.i18n); });
    $$('[data-i18n-placeholder]').forEach(el => { el.placeholder = t(el.dataset.i18nPlaceholder); });
    $$('[data-i18n-label]').forEach(el => {
      el.setAttribute('aria-label', t(el.dataset.i18nLabel));
      el.title = t(el.dataset.i18nLabel);
    });
    $$('.basic-chip').forEach(c => { c.textContent = I18n.ingredient(c.dataset.value); });
    $$('.cuisine-chip').forEach(c => {
      c.textContent = c.dataset.value === 'Any' ? t('anyCuisine') : I18n.tag(c.dataset.value);
    });
    $('langBtn').textContent = I18n.lang === 'en' ? 'বাংলা' : 'English';
    $('planDay').innerHTML = PLAN_DAYS.map(d => `<option value="${d}">${t(d)}</option>`).join('');
    $('planMeal').innerHTML = PLAN_MEALS.map(m => `<option value="${m}">${t(m)}</option>`).join('');

    renderFilters();
    renderChips();
    renderView();
    if (state.openRecipe) renderModal();
  }

  // ── Event Bindings ─────────────────────────────────────────────────────────
  function bindEvents() {
    const input = $('ingredientInput');
    input.addEventListener('input', handleIngredientInput);
    input.addEventListener('keydown', handleIngredientKeydown);
    input.addEventListener('focus', handleIngredientInput);
    $('addIngredientBtn').addEventListener('click', addCurrentIngredient);
    document.addEventListener('click', (e) => {
      if (!e.target.closest('.input-container')) closeSuggestions();
    });

    $('langBtn').addEventListener('click', () => {
      I18n.lang = I18n.lang === 'en' ? 'bn' : 'en';
      save('lang', I18n.lang);
      renderEverything();
    });

    // Filters
    const pickOne = (selector, key) => $$(selector).forEach(chip => {
      chip.addEventListener('click', () => changeFilter(key, chip.dataset.value));
    });
    const pickMany = (selector, key) => $$(selector).forEach(chip => {
      chip.addEventListener('click', () => {
        const value = chip.dataset.value;
        changeFilter(key, state[key].includes(value)
          ? state[key].filter(v => v !== value)
          : [...state[key], value]);
      });
    });
    pickOne('.toggle-btn', 'mealType');
    pickOne('.cuisine-chip', 'cuisine');
    pickMany('.basic-chip', 'basics');
    pickMany('.equip-chip', 'equipment');

    // Halal and sorting only change what is shown, so no new search is needed
    $('halalToggle').addEventListener('click', () => {
      state.halalOnly = !state.halalOnly;
      savePantry();
      renderFilters();
      renderView();
    });
    $('sortSelect').addEventListener('change', (e) => {
      state.sortBy = e.target.value;
      savePantry();
      renderResults();
    });

    // Search by dish name
    const searchFrom = (field) => {
      state.recipeQuery = field.value.trim();
      state.searchMode = state.recipeQuery ? 'name' : 'ingredients';
      triggerSearch();
    };
    ['initialRecipeSearch', 'headerRecipeSearch'].forEach(id => {
      $(id).addEventListener('keydown', (e) => { if (e.key === 'Enter') searchFrom(e.target); });
    });
    $('initialRecipeSearchBtn').addEventListener('click', () => {
      if ($('initialRecipeSearch').value.trim()) searchFrom($('initialRecipeSearch'));
    });
    $('headerSearchClear').addEventListener('click', () => {
      $('headerRecipeSearch').value = '';
      searchFrom($('headerRecipeSearch'));
    });
    $('retryBtn').addEventListener('click', triggerSearch);

    $('clearAllBtn').addEventListener('click', resetAll);
    $('brandHeader').addEventListener('click', resetAll);
    $$('.view-tab').forEach(tab => tab.addEventListener('click', () => showView(tab.dataset.view)));

    // Recipe window
    $('modalClose').addEventListener('click', closeModal);
    $('recipeModal').addEventListener('click', (e) => { if (e.target === $('recipeModal')) closeModal(); });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeModal(); });
    $('modalFavourite').addEventListener('click', () => toggleFavourite(state.openRecipe));
    $('fewerServings').addEventListener('click', () => changeServings(-1));
    $('moreServings').addEventListener('click', () => changeServings(1));
    $('addMissingBtn').addEventListener('click', addMissingToShopping);
    $('planForm').addEventListener('submit', addToPlan);

    // Meal plan and shopping list
    $('planToShoppingBtn').addEventListener('click', planToShopping);
    $('clearPlanBtn').addEventListener('click', clearPlan);
    $('shoppingForm').addEventListener('submit', addShoppingItem);
    $('copyListBtn').addEventListener('click', copyShoppingList);
    $('clearBoughtBtn').addEventListener('click', () => {
      setShopping(state.shopping.filter(item => !item.bought));
    });
  }

  function changeFilter(key, value) {
    state[key] = value;
    savePantry();
    renderFilters();
    triggerSearch();
  }

  function renderFilters() {
    const mark = (selector, isActive) => $$(selector).forEach(chip => {
      const active = isActive(chip.dataset.value);
      chip.classList.toggle('active', active);
      chip.setAttribute('aria-pressed', active);
    });
    mark('.toggle-btn', v => v === state.mealType);
    mark('.cuisine-chip', v => v === state.cuisine);
    mark('.basic-chip', v => state.basics.includes(v));
    mark('.equip-chip', v => state.equipment.includes(v));
    $('halalToggle').setAttribute('aria-checked', state.halalOnly);
    $('sortSelect').value = state.sortBy;
  }

  // ── Views ──────────────────────────────────────────────────────────────────
  function showView(view) {
    state.view = view;
    renderView();
    window.scrollTo(0, 0);
  }

  function renderView() {
    $$('.view-tab').forEach(tab => {
      const active = tab.dataset.view === state.view;
      tab.classList.toggle('active', active);
      tab.setAttribute('aria-current', active ? 'page' : 'false');
    });
    $$('.view').forEach(v => v.classList.toggle('hidden', v.id !== `view-${state.view}`));
    document.body.dataset.view = state.view;

    renderResults();
    renderFavourites();
    renderPlan();
    renderShopping();
  }

  // ── Ingredient Input ───────────────────────────────────────────────────────
  let highlightedIndex = -1;

  function closeSuggestions() {
    $('autocompleteDropdown').classList.remove('active');
    highlightedIndex = -1;
  }

  // Finds "potato" from "pot", "আলু" or "alu"
  function matchesTyped(name, typed) {
    return name.includes(typed) || I18n.spellings(name).some(s => s.startsWith(typed));
  }

  function handleIngredientInput() {
    const dropdown = $('autocompleteDropdown');
    const typed = $('ingredientInput').value.trim().toLowerCase().normalize('NFC');
    highlightedIndex = -1; // The list is rebuilt, so an old highlight points elsewhere

    // Names that begin with the typed text come before names that contain it
    const matches = typed ? state.allIngredients
      .filter(name => !state.ingredients.includes(name) && matchesTyped(name, typed))
      .sort((a, b) => b.startsWith(typed) - a.startsWith(typed))
      .slice(0, 8) : [];
    if (matches.length === 0) {
      closeSuggestions();
      return;
    }

    dropdown.innerHTML = matches.map(name => {
      const label = I18n.ingredient(name);
      const start = label.toLowerCase().normalize('NFC').indexOf(typed);
      if (start < 0) return suggestion(name, escapeHtml(label));
      const shown = label.normalize('NFC');
      const end = start + typed.length;
      return suggestion(name, `${escapeHtml(shown.slice(0, start))}<strong>${
        escapeHtml(shown.slice(start, end))}</strong>${escapeHtml(shown.slice(end))}`);
    }).join('');
    dropdown.classList.add('active');

    dropdown.querySelectorAll('.autocomplete-item').forEach(item => {
      item.addEventListener('click', () => submitIngredient(item.dataset.value));
    });
  }

  function suggestion(name, html) {
    return `<div class="autocomplete-item" data-value="${escapeHtml(name)}">${html}</div>`;
  }

  function handleIngredientKeydown(e) {
    const items = [...$('autocompleteDropdown').querySelectorAll('.autocomplete-item')];
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault();
      const step = e.key === 'ArrowDown' ? 1 : -1;
      highlightedIndex = Math.max(-1, Math.min(highlightedIndex + step, items.length - 1));
      items.forEach((item, i) => item.classList.toggle('highlighted', i === highlightedIndex));
      if (items[highlightedIndex]) items[highlightedIndex].scrollIntoView({ block: 'nearest' });
    } else if (e.key === 'Enter') {
      e.preventDefault();
      if (items[highlightedIndex]) submitIngredient(items[highlightedIndex].dataset.value);
      else addCurrentIngredient();
    }
  }

  function addCurrentIngredient() {
    submitIngredient($('ingredientInput').value);
  }

  function submitIngredient(text) {
    const name = I18n.toEnglish(text); // Recipes are matched in English
    $('ingredientInput').value = '';
    closeSuggestions();
    $('ingredientInput').focus();
    if (name && !state.ingredients.includes(name)) setIngredients([...state.ingredients, name]);
  }

  function setIngredients(ingredients) {
    state.ingredients = ingredients;
    savePantry();
    renderChips();
    if (state.view !== 'recipes') renderView();
    triggerSearch();
  }

  function renderChips() {
    $('ingredientsList').innerHTML = state.ingredients.map((name, i) => {
      const label = escapeHtml(I18n.ingredient(name));
      return `
        <div class="ingredient-chip">
          <span>${label}</span>
          <button type="button" class="remove-btn" data-index="${i}" aria-label="${escapeHtml(t('remove', { name: I18n.ingredient(name) }))}">&times;</button>
        </div>`;
    }).join('');
    $$('#ingredientsList .remove-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        setIngredients(state.ingredients.filter((_, i) => i !== Number(btn.dataset.index)));
      });
    });

    const n = state.ingredients.length;
    $('ingredientCount').textContent = n === 0 ? t('ingredientNone') : n === 1 ? t('ingredientOne') : t('ingredientMany', { n });
    $('ingredientCount').classList.toggle('text-success', n > 0);
  }

  // ── Recipe Search ──────────────────────────────────────────────────────────
  let searchDebounceTimer = null;
  let latestSearchId = 0;

  function triggerSearch() {
    // Any earlier search is now out of date, whether it is waiting or running
    clearTimeout(searchDebounceTimer);
    const searchId = ++latestSearchId;

    $('serviceNotice').classList.add('hidden');
    $('headerRecipeSearch').value = state.recipeQuery;
    $('headerSearchClear').classList.toggle('active', state.searchMode === 'name');

    if (state.searchMode === 'ingredients' && state.ingredients.length === 0) {
      state.results = null;
      renderResults();
      return;
    }
    state.results = null;
    showScreen('loadingContainer');
    $('resultsCount').textContent = t('searching');

    // Debounce calls to prevent rapid parallel API fetches
    searchDebounceTimer = setTimeout(async () => {
      const { mealType, equipment, cuisine } = state;
      const filters = { mealType, equipment, cuisine };
      const before = { ...RecipeAPI.stats };
      let results;
      try {
        results = state.searchMode === 'ingredients'
          ? await RecipeAPI.findRecipes(state.ingredients, state.basics, filters)
          : (await RecipeAPI.searchRecipesByName(state.recipeQuery, filters)).map(rescore);
      } catch (err) {
        console.error('Recipe lookup failed:', err);
      }
      if (searchId !== latestSearchId) return;

      if (!results) {
        showScreen('emptyState');
        $('resultsCount').textContent = t('searchFailed');
        return;
      }
      state.results = results;
      renderResults();
      showServiceNotice(RecipeAPI.stats.ok - before.ok, RecipeAPI.stats.failed - before.failed);
    }, 400);
  }

  function showServiceNotice(ok, failed) {
    if (failed === 0) return;
    $('serviceNoticeText').dataset.i18n = ok === 0 ? 'serviceDown' : 'servicePartial';
    $('serviceNoticeText').textContent = t($('serviceNoticeText').dataset.i18n);
    $('serviceNotice').classList.remove('hidden');
  }

  function showScreen(id) {
    ['initialState', 'loadingContainer', 'emptyState', 'resultsGrid'].forEach(screen => {
      $(screen).classList.toggle('hidden', screen !== id);
    });
    document.querySelector('.header-search-wrapper').classList.toggle('hidden', id === 'initialState');
  }

  function sortRecipes(recipes) {
    const halalRank = (r) => (window.isHalalRecipe(r) ? 0 : 1); // Halal first, always
    const compare = {
      match: (a, b) => b.matchPercent - a.matchPercent,
      name: (a, b) => recipeName(a).localeCompare(recipeName(b), I18n.lang),
      time: (a, b) => (a.minutes || Infinity) - (b.minutes || Infinity) || b.matchPercent - a.matchPercent,
    }[state.sortBy];
    return [...recipes].sort((a, b) => halalRank(a) - halalRank(b) || compare(a, b));
  }

  function renderResults() {
    if (!state.results) {
      // A search still running keeps its loading screen
      if (state.searchMode === 'ingredients' && state.ingredients.length === 0) {
        showScreen('initialState');
        $('resultsCount').textContent = t('enterIngredients');
      }
      return;
    }
    const recipes = sortRecipes(state.results.filter(r => !state.halalOnly || window.isHalalRecipe(r)));
    const n = recipes.length;
    if (n === 0) {
      showScreen('emptyState');
      $('resultsCount').textContent = t('noneFound');
      return;
    }
    showScreen('resultsGrid');
    if (state.searchMode === 'name') $('resultsCount').textContent = t('foundFor', { query: state.recipeQuery, n });
    else $('resultsCount').textContent = n === 1 ? t('foundOne') : t('foundMany', { n });
    renderCards($('resultsGrid'), recipes);
  }

  // ── Recipe Cards ───────────────────────────────────────────────────────────
  function recipeName(recipe) {
    return (I18n.lang === 'bn' && recipe.nameBn) || recipe.name;
  }

  function matchClass(percent) {
    return percent >= 80 ? 'match-high' : percent >= 50 ? 'match-medium' : 'match-low';
  }

  function timeText(recipe) {
    if (!recipe.minutes) return t('unknownTime');
    return t(recipe.minutesEstimated ? 'aboutMinutes' : 'minutes', { n: recipe.minutes });
  }

  function renderCards(grid, recipes) {
    grid.innerHTML = recipes.map((recipe, index) => {
      const name = recipeName(recipe);
      const missing = recipe.missingIngredients;
      const substitutes = recipe.substitutableIngredients.length;
      const missingText = t('missingList', { list: missing.map(m => I18n.ingredient(m)).join(', ') });
      const favourite = isFavourite(recipe);
      const videoUrl = recipe.youtubeUrl || window.getVideoUrl(recipe.name, recipe.cuisine);

      return `
        <article class="recipe-card" data-index="${index}">
          <div class="card-image">
            <img src="${escapeHtml(recipe.image || placeholderImage(name))}" alt="" loading="lazy">
            <div class="match-badge ${matchClass(recipe.matchPercent)}">${escapeHtml(t('match', { n: Math.round(recipe.matchPercent) }))}</div>
            <button type="button" class="favourite-btn" aria-pressed="${favourite}" aria-label="${escapeHtml(t(favourite ? 'removeFavourite' : 'addFavourite'))}">${favourite ? '❤️' : '🤍'}</button>
            <a href="${escapeHtml(videoUrl)}" target="_blank" rel="noopener" class="video-badge" aria-label="${escapeHtml(t('watchVideo'))}">▶</a>
          </div>
          <div class="card-body">
            <h3 class="card-title"><button type="button" class="card-open">${escapeHtml(name)}</button></h3>
            <div class="card-tags">
              <span class="cuisine-tag">${escapeHtml(I18n.tag(recipe.cuisine))}</span>
              ${recipe.category ? `<span class="category-tag">${escapeHtml(I18n.tag(recipe.category))}</span>` : ''}
              <span class="cuisine-tag">⏱ ${escapeHtml(timeText(recipe))}</span>
            </div>
            <div class="card-stats">
              <span>${escapeHtml(t('matched', { n: recipe.matchedIngredients.length }))}</span>
              ${missing.length > 0 ? `<span class="stat-missing" title="${escapeHtml(missingText)}">${escapeHtml(t('missing', { n: missing.length }))}</span>` : ''}
            </div>
            ${substitutes > 0 ? `<div class="substitute-alert">⚠ ${escapeHtml(missing.length === 0 ? t('cookableWithSubs') : t('canSubstitute', { n: substitutes }))}</div>` : ''}
            ${window.isHalalRecipe(recipe) ? '' : `<div class="non-halal-badge">⚠️ ${escapeHtml(t('nonHalal'))}</div>`}
          </div>
        </article>`;
    }).join('');

    grid.querySelectorAll('.recipe-card').forEach(card => {
      const recipe = recipes[Number(card.dataset.index)];
      usePlaceholderOnError(card.querySelector('img'), recipeName(recipe));
      card.querySelector('.video-badge').addEventListener('click', e => e.stopPropagation());
      card.querySelector('.favourite-btn').addEventListener('click', (e) => {
        e.stopPropagation();
        toggleFavourite(recipe);
      });
      card.addEventListener('click', () => openModal(recipe));
    });
  }

  // ── Favourites ─────────────────────────────────────────────────────────────
  function isFavourite(recipe) {
    return state.favourites.some(f => f.id === recipe.id);
  }

  function toggleFavourite(recipe) {
    state.favourites = isFavourite(recipe)
      ? state.favourites.filter(f => f.id !== recipe.id)
      : [Kitchen.plainRecipe(recipe), ...state.favourites];
    save('favourites', state.favourites);
    renderView();
    if (state.openRecipe) renderFavouriteButton();
  }

  function renderFavourites() {
    $('favouritesEmpty').classList.toggle('hidden', state.favourites.length > 0);
    renderCards($('favouritesGrid'), state.favourites.map(rescore));
  }

  // ── Meal Plan ──────────────────────────────────────────────────────────────
  function setPlan(plan) {
    state.plan = plan;
    save('plan', plan);
    renderPlan();
  }

  function addToPlan(e) {
    e.preventDefault();
    const day = $('planDay').value;
    const meal = $('planMeal').value;
    const entry = { recipe: Kitchen.plainRecipe(state.openRecipe), factor: state.factor };
    setPlan({ ...state.plan, [day]: { ...state.plan[day], [meal]: entry } });
    toast(t('planned', { day: t(day), meal: t(meal) }));
  }

  function renderPlan() {
    $('planGrid').innerHTML = PLAN_DAYS.map(day => `
      <div class="plan-day">
        <h3>${t(day)}</h3>
        ${PLAN_MEALS.map(meal => {
          const entry = state.plan[day] && state.plan[day][meal];
          if (!entry) return `<div class="plan-slot"><small>${t(meal)}</small><span class="plan-empty">${t('emptySlot')}</span></div>`;
          const name = recipeName(entry.recipe);
          return `
            <div class="plan-slot filled" data-day="${day}" data-meal="${meal}">
              <small>${t(meal)}</small>
              <button type="button" class="plan-open">${escapeHtml(name)}</button>
              <button type="button" class="remove-btn" aria-label="${escapeHtml(t('remove', { name }))}">&times;</button>
            </div>`;
        }).join('')}
      </div>`).join('');

    $$('.plan-slot.filled').forEach(slot => {
      const { day, meal } = slot.dataset;
      const { recipe, factor } = state.plan[day][meal];
      slot.querySelector('.plan-open').addEventListener('click', () => openModal(recipe, factor));
      slot.querySelector('.remove-btn').addEventListener('click', () => {
        setPlan({ ...state.plan, [day]: { ...state.plan[day], [meal]: null } });
      });
    });
    const empty = Kitchen.plannedMeals(state.plan).length === 0;
    $('planToShoppingBtn').disabled = empty;
    $('clearPlanBtn').disabled = empty;
    $('clearPlanBtn').textContent = t('clearPlan');
    delete $('clearPlanBtn').dataset.armed;
  }

  // The first tap asks, the second one clears
  function clearPlan() {
    const button = $('clearPlanBtn');
    if (button.dataset.armed) {
      setPlan({});
      return;
    }
    button.dataset.armed = 'true';
    button.textContent = t('clearPlanAgain');
  }

  function planToShopping() {
    const before = state.shopping.length;
    setShopping(Kitchen.addPlanToList(state.shopping, state.plan, availableIngredients()));
    toast(t('addedMissing', { n: Math.max(0, state.shopping.length - before) }));
    showView('shopping');
  }

  // ── Shopping List ──────────────────────────────────────────────────────────
  function setShopping(list) {
    state.shopping = list;
    save('shopping', list);
    renderShopping();
  }

  function addMissingToShopping() {
    const recipe = rescore(state.openRecipe);
    setShopping(Kitchen.addMissingToList(
      state.shopping, recipe, availableIngredients(), state.factor, `recipe:${recipe.id}`
    ));
    toast(t('addedMissing', { n: recipe.missingIngredients.length }));
  }

  function addShoppingItem(e) {
    e.preventDefault();
    const name = I18n.toEnglish($('shoppingInput').value);
    $('shoppingInput').value = '';
    if (name) setShopping(Kitchen.addToShoppingList(state.shopping, name, { id: 'manual' }));
  }

  function sourceText(source) {
    const recipe = (I18n.lang === 'bn' && source.recipeBn) || source.recipe;
    if (!recipe) return '';
    return source.measure ? `${I18n.measure(source.measure)} (${recipe})` : recipe;
  }

  function renderShopping() {
    const list = [...state.shopping].sort((a, b) => a.bought - b.bought);
    const left = list.filter(item => !item.bought).length;

    $('shoppingBadge').textContent = I18n.number(left);
    $('shoppingBadge').classList.toggle('hidden', left === 0);
    $('shoppingCount').textContent = list.length ? t('itemsLeft', { n: left }) : '';
    $('shoppingEmpty').classList.toggle('hidden', list.length > 0);
    $('shoppingActions').classList.toggle('hidden', list.length === 0);
    $('clearBoughtBtn').disabled = left === list.length;

    $('shoppingItems').innerHTML = list.map(item => {
      const name = I18n.ingredient(item.name);
      const details = item.sources.map(sourceText).filter(Boolean).join(' · ');
      return `
        <li class="shopping-item${item.bought ? ' bought' : ''}" data-key="${escapeHtml(item.key)}">
          <label>
            <input type="checkbox"${item.bought ? ' checked' : ''}>
            <span><strong>${escapeHtml(name)}</strong>${details ? `<small>${escapeHtml(details)}</small>` : ''}</span>
          </label>
          <button type="button" class="remove-btn" aria-label="${escapeHtml(t('remove', { name }))}">&times;</button>
        </li>`;
    }).join('');

    $$('.shopping-item').forEach(row => {
      const { key } = row.dataset;
      row.querySelector('input').addEventListener('change', (e) => {
        setShopping(state.shopping.map(i => (i.key === key ? { ...i, bought: e.target.checked } : i)));
      });
      row.querySelector('.remove-btn').addEventListener('click', () => {
        setShopping(state.shopping.filter(i => i.key !== key));
      });
    });
  }

  async function copyShoppingList() {
    const lines = state.shopping.filter(i => !i.bought).map(item => {
      const amounts = item.sources.map(s => s.measure && I18n.measure(s.measure)).filter(Boolean).join(' + ');
      return `- ${I18n.ingredient(item.name)}${amounts ? `: ${amounts}` : ''}`;
    });
    try {
      await navigator.clipboard.writeText([t('shoppingTitle'), ...lines].join('\n'));
      toast(t('copied'));
    } catch {
      toast(t('copyFailed'));
    }
  }

  // ── Recipe Window ──────────────────────────────────────────────────────────
  let focusBeforeModal = null;

  function openModal(recipe, factor = 1) {
    focusBeforeModal = document.activeElement;
    state.openRecipe = Kitchen.plainRecipe(recipe);
    state.factor = factor;
    renderModal();
    $('recipeModal').classList.add('active');
    document.querySelector('.modal-content').scrollTop = 0;
    document.body.style.overflow = 'hidden';
    $('modalClose').focus();
  }

  function closeModal() {
    if (!state.openRecipe) return;
    state.openRecipe = null;
    $('recipeModal').classList.remove('active');
    document.body.style.overflow = '';
    if (focusBeforeModal && focusBeforeModal.isConnected) focusBeforeModal.focus();
  }

  function renderModal() {
    const recipe = rescore(state.openRecipe);
    const image = $('modalImage');
    usePlaceholderOnError(image, ''); // The title is already on top of the image
    image.src = recipe.image || placeholderImage('');

    $('modalTitle').textContent = recipeName(recipe);
    $('modalCuisine').textContent = I18n.tag(recipe.cuisine);
    $('modalMatch').textContent = t('match', { n: Math.round(recipe.matchPercent) });
    $('modalMatch').className = `modal-badge-match ${matchClass(recipe.matchPercent)}`;
    $('modalNonHalal').textContent = `⚠️ ${t('nonHalal')}`;
    $('modalNonHalal').classList.toggle('hidden', window.isHalalRecipe(recipe));
    $('modalTime').textContent = timeText(recipe);
    $('modalCategory').textContent = I18n.tag(recipe.category || recipe.cuisine);
    $('modalVideoBtn').href = recipe.youtubeUrl || window.getVideoUrl(recipe.name, recipe.cuisine);

    renderFavouriteButton();
    renderModalIngredients(recipe);
    renderModalSubstitutes(recipe);
    renderModalEquipment(recipe);
    renderModalInstructions(recipe);

    const hasSource = recipe.source.startsWith('http');
    $('modalSource').classList.toggle('hidden', !hasSource);
    if (hasSource) $('modalSource').href = recipe.source;

    const credit = recipe.imageCredit;
    $('modalPhotoCredit').classList.toggle('hidden', !credit);
    if (credit) {
      $('modalPhotoCredit').href = credit.url;
      $('modalPhotoCredit').textContent = t('photoBy', { by: credit.by, license: credit.license });
    }
  }

  function renderFavouriteButton() {
    const favourite = isFavourite(state.openRecipe);
    const button = $('modalFavourite');
    button.textContent = favourite ? '❤️' : '🤍';
    button.setAttribute('aria-pressed', favourite);
    button.setAttribute('aria-label', t(favourite ? 'removeFavourite' : 'addFavourite'));
  }

  // Recipes with a known serving size step one person at a time. The rest are
  // scaled as whole batches.
  function changeServings(step) {
    const { servings } = state.openRecipe;
    if (servings) {
      const people = Math.round(state.factor * servings) + step;
      state.factor = Math.min(30, Math.max(1, people)) / servings;
    } else {
      const index = BATCH_SIZES.indexOf(state.factor) + step;
      state.factor = BATCH_SIZES[Math.min(BATCH_SIZES.length - 1, Math.max(0, index))];
    }
    renderModalIngredients(rescore(state.openRecipe));
  }

  function renderModalIngredients(recipe) {
    $('servingsLabel').textContent = recipe.servings
      ? t('servings', { n: Math.round(state.factor * recipe.servings) })
      : t('batch', { n: state.factor });

    // Same result the card shows, so the two screens cannot disagree
    const matched = new Set(recipe.matchedIngredients);
    const substitutes = new Map(recipe.substitutableIngredients.map(s => [s.name, s.usable]));

    $('modalIngredients').innerHTML = recipe.ingredients.map(({ name, measure }) => {
      const usable = substitutes.get(name);
      const [status, icon] = matched.has(name) ? ['available', '✓'] : usable ? ['substitutable', '⚠'] : ['missing', '✗'];
      const amount = I18n.measure(Kitchen.scaleMeasure(measure, state.factor));
      return `
        <div class="ingredient-item ${status}">
          <span class="ingredient-status">${icon}</span>
          <span class="ingredient-name">${escapeHtml(I18n.ingredient(name))}</span>
          <span class="ingredient-measure">${escapeHtml(amount)}</span>
          ${usable ? `<span class="substitute-note">${escapeHtml(t('useThis', { name: I18n.ingredient(usable[0]) }))}</span>` : ''}
        </div>`;
    }).join('');

    const nothingMissing = recipe.missingIngredients.length === 0;
    $('addMissingBtn').disabled = nothingMissing;
    $('addMissingBtn').textContent = t(nothingMissing ? 'nothingMissing' : 'addMissing');
  }

  function renderModalSubstitutes(recipe) {
    const substitutes = recipe.substitutableIngredients;
    $('modalSubstitutesSection').classList.toggle('hidden', substitutes.length === 0);
    $('modalSubstitutes').innerHTML = substitutes.map(({ name, usable }) => {
      const options = usable.map(s => escapeHtml(I18n.ingredient(s))).join(` ${t('or')} `);
      const original = `<strong>${escapeHtml(I18n.ingredient(name))}</strong>`;
      return `
        <div class="substitute-item">
          <span class="sub-original">${I18n.lang === 'bn' ? `${original} ${t('missingItem')}` : `${t('missingItem')} ${original}`}</span>
          <span class="sub-arrow">→</span>
          <span class="sub-options">${I18n.lang === 'bn' ? `<strong>${options}</strong> ${t('use')}` : `${t('use')} <strong>${options}</strong>`} ${t('inYourList')}</span>
        </div>`;
    }).join('');
  }

  function renderModalEquipment(recipe) {
    const icons = { oven: '🔲', gas_stove: '🔥', induction: '🫕', microwave: '📡', no_cook: '🥗' };
    $('modalEquipment').innerHTML = recipe.equipment.map(eq => {
      const has = eq === 'no_cook' || window.hasEquipment(eq, state.equipment);
      return `<span class="equipment-tag ${has ? 'equipment-available' : 'equipment-needed'}">${icons[eq]} ${t(eq)}</span>`;
    }).join('');
  }

  function splitSteps(text) {
    const lines = text.split(/\r?\n/)
      .map(s => s.trim().replace(/^step\s*\d+\s*[:.]?\s*/i, '').replace(/^\d+[.)](?!\d)\s*/, ''))
      .filter(s => /[^\d\W]|[\u0980-\u09FF]/.test(s)); // Skip lines that were only "Step 1" or "2."
    if (lines.length > 1) return lines;
    return text.split(/(?<=[.!?])\s+/).map(s => s.trim()).filter(Boolean);
  }

  function renderModalInstructions(recipe) {
    const inBangla = I18n.lang === 'bn' && recipe.instructionsBn;
    const steps = splitSteps(inBangla ? recipe.instructionsBn : recipe.instructions || '');
    $('englishOnlyNote').classList.toggle('hidden', I18n.lang === 'en' || Boolean(inBangla) || steps.length === 0);
    $('modalInstructions').innerHTML = steps.length > 0
      ? `<ol${inBangla ? ' class="bangla-steps"' : ''}>${steps.map(s => `<li>${escapeHtml(s)}</li>`).join('')}</ol>`
      : `<p>${t('noInstructions')}</p>`;
  }

  // ── Reset ──────────────────────────────────────────────────────────────────
  // Clears the search and filters. "Halal only", favourites, the meal plan and
  // the shopping list stay.
  function resetAll() {
    Object.assign(state, DEFAULT_FILTERS, { ingredients: [], results: null, searchMode: 'ingredients', recipeQuery: '' });
    $('ingredientInput').value = '';
    $('initialRecipeSearch').value = '';
    savePantry();
    renderFilters();
    renderChips();
    triggerSearch();
    showView('recipes');
  }

  // ── Installable App ────────────────────────────────────────────────────────
  function setUpApp() {
    if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
      navigator.serviceWorker.register('sw.js').catch(err => console.warn('Offline mode is off:', err));
    }
    let installPrompt = null;
    window.addEventListener('beforeinstallprompt', (e) => {
      e.preventDefault();
      installPrompt = e;
      $('installBtn').classList.remove('hidden');
    });
    $('installBtn').addEventListener('click', async () => {
      if (!installPrompt) return;
      await installPrompt.prompt();
      installPrompt = null; // The browser allows each prompt once
      $('installBtn').classList.add('hidden');
    });
  }

  // ── Utilities ──────────────────────────────────────────────────────────────
  let toastTimer = null;

  function toast(message) {
    $('toast').textContent = message;
    $('toast').classList.add('active');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => $('toast').classList.remove('active'), 2500);
  }

  // Safe in both text and quoted attributes
  function escapeHtml(str) {
    const entities = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
    return String(str || '').replace(/[&<>"']/g, c => entities[c]);
  }

  // Drawn in the browser, so it cannot go offline like an image service can
  function placeholderImage(name) {
    const label = name.length > 26 ? `${name.slice(0, 25)}…` : name;
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 250">
      <rect width="400" height="250" fill="#121212"/>
      <text x="200" y="115" font-size="48" text-anchor="middle">🍲</text>
      <text x="200" y="165" font-size="22" font-family="sans-serif" fill="#ff6b00" text-anchor="middle">${escapeHtml(label)}</text>
    </svg>`;
    return `data:image/svg+xml,${encodeURIComponent(svg)}`;
  }

  function usePlaceholderOnError(img, name) {
    img.onerror = () => {
      img.onerror = null; // Never loop if the placeholder fails too
      img.src = placeholderImage(name);
    };
  }

  // ── Run init ───────────────────────────────────────────────────────────────
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
