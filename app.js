// ============================================================================
// Just Cook — Main Application Logic (Supercook / Food.com style)
// ============================================================================

(function () {
  'use strict';

  // ── State ──────────────────────────────────────────────────────────────────
  const state = {
    ingredients: [],
    basics: ['water', 'salt', 'sugar', 'garlic', 'onion', 'ginger', 'pepper'],
    mealType: 'all',        // 'all' | 'full' | 'snack'
    equipment: ['gas_stove', 'induction', 'oven', 'microwave'], // all by default
    cuisine: 'Any',
    allIngredients: [],    // Autocomplete dictionary
    results: [],           // Matched recipes list
    sortBy: 'match',       // 'match' | 'name'
    searchMode: 'ingredients', // 'ingredients' | 'name'
    recipeQuery: '',       // The recipe name query
  };

  // ── DOM Selection Helper ───────────────────────────────────────────────────
  const $ = (sel) => document.querySelector(sel);
  const $$ = (sel) => document.querySelectorAll(sel);

  const DOM = {
    // Ingredients Input
    ingredientInput: () => $('#ingredientInput'),
    addBtn: () => $('#addIngredientBtn'),
    autocomplete: () => $('#autocompleteDropdown'),
    ingredientsList: () => $('#ingredientsList'),
    ingredientCount: () => $('#ingredientCount'),

    // Filters
    toggleBtns: () => $$('.toggle-btn'),
    equipChips: () => $$('.equip-chip'),
    basicChips: () => $$('.basic-chip'),
    cuisineChips: () => $$('.cuisine-chip'),
    clearAllBtn: () => $('#clearAllBtn'),

    // Main States
    initialState: () => $('#initialState'),
    loadingContainer: () => $('#loadingContainer'),
    emptyState: () => $('#emptyState'),
    resultsGrid: () => $('#resultsGrid'),
    resultsCount: () => $('#resultsCount'),
    sortSelect: () => $('#sortSelect'),
    initialRecipeSearch: () => $('#initialRecipeSearch'),
    initialRecipeSearchBtn: () => $('#initialRecipeSearchBtn'),
    headerRecipeSearch: () => $('#headerRecipeSearch'),
    headerSearchClear: () => $('#headerSearchClear'),
    headerSearchWrapper: () => $('.header-search-wrapper'),
    brandHeader: () => $('#brandHeader'),

    // Modal
    modal: () => $('#recipeModal'),
    modalClose: () => $('#modalClose'),
    modalImage: () => $('#modalImage'),
    modalTitle: () => $('#modalTitle'),
    modalCuisine: () => $('#modalCuisine'),
    modalMatch: () => $('#modalMatch'),
    modalTime: () => $('#modalTime'),
    modalCategory: () => $('#modalCategory'),
    modalCuisineText: () => $('#modalCuisineText'),
    modalVideoContainer: () => $('#modalVideoContainer'),
    modalVideoBtn: () => $('#modalVideoBtn'),
    modalIngredients: () => $('#modalIngredients'),
    modalSubstitutesSection: () => $('#modalSubstitutesSection'),
    modalSubstitutes: () => $('#modalSubstitutes'),
    modalEquipment: () => $('#modalEquipment'),
    modalInstructions: () => $('#modalInstructions'),
    modalSourceSection: () => $('#modalSourceSection'),
    modalSource: () => $('#modalSource'),
  };

  // ── Initialize ─────────────────────────────────────────────────────────────
  async function init() {
    bindEvents();
    refreshUIState();
    await loadIngredientList();
  }

  // Suggestions work from the built-in list straight away and grow once the API
  // answers. If the API is unreachable, the built-in list stays.
  async function loadIngredientList() {
    state.allIngredients = getFallbackIngredients().sort();
    const names = await window.RecipeAPI.getAllIngredients();
    state.allIngredients = [...new Set([...state.allIngredients, ...names])].sort();
  }

  function getFallbackIngredients() {
    return [
      'chicken', 'beef', 'lamb', 'fish', 'shrimp', 'tofu', 'eggs', 'paneer',
      'rice', 'pasta', 'noodles', 'bread', 'flour', 'potato', 'sweet potato',
      'onion', 'garlic', 'ginger', 'tomato', 'bell pepper', 'carrot', 'celery',
      'broccoli', 'spinach', 'mushrooms', 'eggplant', 'zucchini', 'cabbage',
      'corn', 'peas', 'green beans', 'lettuce', 'cucumber', 'avocado',
      'milk', 'butter', 'cheese', 'yogurt', 'cream', 'coconut milk',
      'olive oil', 'vegetable oil', 'sesame oil', 'soy sauce', 'vinegar',
      'lemon', 'lime', 'honey', 'sugar', 'salt', 'pepper', 'cumin',
      'turmeric', 'paprika', 'cinnamon', 'chili flakes', 'oregano', 'basil',
      'cilantro', 'parsley', 'thyme', 'rosemary', 'bay leaves',
      'chickpeas', 'lentils', 'black beans', 'kidney beans',
      'peanuts', 'almonds', 'cashews', 'walnuts',
      'coconut', 'tamarind', 'mustard oil', 'ghee', 'basmati rice',
    ];
  }

  // ── Event Bindings ─────────────────────────────────────────────────────────
  function bindEvents() {
    // 1. Ingredients Input autocomplete & button
    const input = DOM.ingredientInput();
    if (input) {
      input.addEventListener('input', handleIngredientInput);
      input.addEventListener('keydown', handleIngredientKeydown);
      input.addEventListener('focus', () => {
        if (input.value.trim().length > 0) handleIngredientInput();
      });
    }

    const addBtn = DOM.addBtn();
    if (addBtn) addBtn.addEventListener('click', addCurrentIngredient);

    // Hide suggestions on click outside
    document.addEventListener('click', (e) => {
      const dropdown = DOM.autocomplete();
      if (dropdown && !e.target.closest('.input-container')) {
        dropdown.classList.remove('active');
      }
    });

    // 2. Filters
    DOM.toggleBtns().forEach(btn => {
      btn.addEventListener('click', () => {
        DOM.toggleBtns().forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        state.mealType = btn.dataset.mealType;
        triggerSearch();
      });
    });

    DOM.equipChips().forEach(chip => {
      chip.addEventListener('click', () => {
        chip.classList.toggle('active');
        const activeEquip = [];
        DOM.equipChips().forEach(c => {
          if (c.classList.contains('active')) activeEquip.push(c.dataset.value);
        });
        state.equipment = activeEquip;
        triggerSearch();
      });
    });

    DOM.basicChips().forEach(chip => {
      chip.addEventListener('click', () => {
        chip.classList.toggle('active');
        const activeBasics = [];
        DOM.basicChips().forEach(c => {
          if (c.classList.contains('active')) activeBasics.push(c.dataset.value);
        });
        state.basics = activeBasics;
        triggerSearch();
      });
    });

    DOM.cuisineChips().forEach(chip => {
      chip.addEventListener('click', () => {
        const val = chip.dataset.value;
        DOM.cuisineChips().forEach(c => c.classList.remove('active'));
        chip.classList.add('active');
        state.cuisine = val;
        triggerSearch();
      });
    });

    const initialSearchInput = DOM.initialRecipeSearch();
    const initialSearchBtn = DOM.initialRecipeSearchBtn();
    if (initialSearchInput && initialSearchBtn) {
      const executeInitialSearch = () => {
        const query = initialSearchInput.value.trim();
        if (query) {
          state.searchMode = 'name';
          state.recipeQuery = query;
          const headerInput = DOM.headerRecipeSearch();
          if (headerInput) headerInput.value = query;
          const clearBtn = DOM.headerSearchClear();
          if (clearBtn) clearBtn.classList.add('active');
          triggerSearch();
        }
      };
      initialSearchBtn.addEventListener('click', executeInitialSearch);
      initialSearchInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') executeInitialSearch();
      });
    }

    const headerInput = DOM.headerRecipeSearch();
    const clearBtn = DOM.headerSearchClear();
    if (headerInput) {
      headerInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
          const query = headerInput.value.trim();
          if (query) {
            state.searchMode = 'name';
            state.recipeQuery = query;
            if (clearBtn) clearBtn.classList.add('active');
            triggerSearch();
          } else {
            state.searchMode = 'ingredients';
            state.recipeQuery = '';
            if (clearBtn) clearBtn.classList.remove('active');
            triggerSearch();
          }
        }
      });
    }

    if (clearBtn) {
      clearBtn.addEventListener('click', () => {
        state.searchMode = 'ingredients';
        state.recipeQuery = '';
        if (headerInput) headerInput.value = '';
        clearBtn.classList.remove('active');
        triggerSearch();
      });
    }

    const clearAllBtn = DOM.clearAllBtn();
    if (clearAllBtn) clearAllBtn.addEventListener('click', resetAll);

    const brandHeader = DOM.brandHeader();
    if (brandHeader) brandHeader.addEventListener('click', resetAll);

    // 3. Sorting
    const sortSelect = DOM.sortSelect();
    if (sortSelect) {
      sortSelect.addEventListener('change', () => {
        state.sortBy = sortSelect.value;
        sortAndRenderResults();
      });
    }

    // 4. Detail Modal Close
    const modalClose = DOM.modalClose();
    if (modalClose) modalClose.addEventListener('click', closeModal);

    const modal = DOM.modal();
    if (modal) {
      modal.addEventListener('click', (e) => {
        if (e.target === modal) closeModal();
      });
    }

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeModal();
    });
  }

  // ── Autocomplete / Ingredient Chips ───────────────────────────────────────
  let highlightedIndex = -1;

  function handleIngredientInput() {
    const input = DOM.ingredientInput();
    const dropdown = DOM.autocomplete();
    const query = input.value.trim().toLowerCase();
    highlightedIndex = -1; // The list is rebuilt, so an old highlight points elsewhere

    if (query.length < 1) {
      dropdown.classList.remove('active');
      return;
    }

    const matches = state.allIngredients
      .filter(name => name.includes(query) && !state.ingredients.includes(name))
      .slice(0, 8);

    if (matches.length === 0) {
      dropdown.classList.remove('active');
      return;
    }

    dropdown.innerHTML = matches.map(name => {
      const start = name.indexOf(query);
      const end = start + query.length;
      const label = capitalize(name);
      return `<div class="autocomplete-item" data-value="${escapeHtml(name)}">${
        escapeHtml(label.slice(0, start))}<strong>${escapeHtml(label.slice(start, end))}</strong>${
        escapeHtml(label.slice(end))}</div>`;
    }).join('');

    dropdown.classList.add('active');

    // Autocomplete clicks
    dropdown.querySelectorAll('.autocomplete-item').forEach(item => {
      item.addEventListener('click', () => {
        addIngredient(item.dataset.value);
        input.value = '';
        dropdown.classList.remove('active');
        highlightedIndex = -1;
        input.focus();
      });
    });
  }

  function handleIngredientKeydown(e) {
    const dropdown = DOM.autocomplete();
    const items = dropdown.querySelectorAll('.autocomplete-item');

    if (e.key === 'ArrowDown') {
      e.preventDefault();
      highlightedIndex = Math.min(highlightedIndex + 1, items.length - 1);
      updateHighlight(items);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      highlightedIndex = Math.max(highlightedIndex - 1, -1);
      updateHighlight(items);
    } else if (e.key === 'Enter') {
      e.preventDefault();
      if (highlightedIndex >= 0 && items[highlightedIndex]) {
        addIngredient(items[highlightedIndex].dataset.value);
        DOM.ingredientInput().value = '';
        dropdown.classList.remove('active');
        highlightedIndex = -1;
      } else {
        addCurrentIngredient();
      }
    }
  }

  function updateHighlight(items) {
    items.forEach((item, i) => {
      item.classList.toggle('highlighted', i === highlightedIndex);
    });
    if (highlightedIndex >= 0 && items[highlightedIndex]) {
      items[highlightedIndex].scrollIntoView({ block: 'nearest' });
    }
  }

  function addCurrentIngredient() {
    const input = DOM.ingredientInput();
    const value = input.value.trim().toLowerCase();
    if (value) {
      addIngredient(value);
      input.value = '';
      DOM.autocomplete().classList.remove('active');
      highlightedIndex = -1;
      input.focus();
    }
  }

  function addIngredient(name) {
    name = name.toLowerCase().trim();
    if (!name || state.ingredients.includes(name)) return;

    state.ingredients.push(name);
    renderChips();
    refreshUIState();
    triggerSearch();
  }

  function removeIngredient(name) {
    state.ingredients = state.ingredients.filter(i => i !== name);
    renderChips();
    refreshUIState();
    triggerSearch();
  }

  function renderChips() {
    const container = DOM.ingredientsList();
    container.innerHTML = state.ingredients.map(ing => `
      <div class="ingredient-chip" data-ingredient="${escapeHtml(ing)}">
        <span>${escapeHtml(capitalize(ing))}</span>
        <button class="remove-btn" aria-label="Remove ${escapeHtml(ing)}">&times;</button>
      </div>
    `).join('');

    container.querySelectorAll('.remove-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const chip = e.target.closest('.ingredient-chip');
        removeIngredient(chip.dataset.ingredient);
      });
    });
  }

  function refreshUIState() {
    const countText = DOM.ingredientCount();
    const len = state.ingredients.length;

    if (len >= 1) {
      countText.textContent = `${len} ingredient${len !== 1 ? 's' : ''} added ✓`;
      countText.className = 'ingredient-helper-text text-success';
    } else {
      countText.textContent = `Add at least 1 ingredient (${len}/1)`;
      countText.className = 'ingredient-helper-text';
    }
  }

  // Everything the user has: typed ingredients plus the ticked basics
  function availableIngredients() {
    return [...state.ingredients, ...state.basics];
  }

  // ── Recipe Search Orchestration ───────────────────────────────────────────
  let searchDebounceTimer = null;
  let latestSearchId = 0;

  function triggerSearch() {
    // Any earlier search is now out of date, whether it is waiting or running
    clearTimeout(searchDebounceTimer);
    const searchId = ++latestSearchId;

    if (state.searchMode === 'ingredients') {
      if (state.ingredients.length < 1) {
        DOM.initialState().classList.remove('hidden');
        DOM.resultsGrid().classList.add('hidden');
        DOM.emptyState().classList.add('hidden');
        DOM.loadingContainer().classList.add('hidden');
        DOM.headerSearchWrapper().classList.add('hidden');
        DOM.resultsCount().textContent = 'Enter your ingredients to see recipes';
        return;
      }
    } else {
      if (!state.recipeQuery.trim()) {
        state.searchMode = 'ingredients';
        triggerSearch();
        return;
      }
    }

    // Show loading screen immediately
    DOM.initialState().classList.add('hidden');
    DOM.resultsGrid().classList.add('hidden');
    DOM.emptyState().classList.add('hidden');
    DOM.loadingContainer().classList.remove('hidden');
    DOM.headerSearchWrapper().classList.remove('hidden');
    DOM.resultsCount().textContent = 'Searching matches...';

    // Debounce calls to prevent rapid parallel API fetches
    searchDebounceTimer = setTimeout(async () => {
      try {
        const filters = {
          mealType: state.mealType,
          equipment: state.equipment,
          cuisine: state.cuisine,
        };

        let results = [];
        if (state.searchMode === 'ingredients') {
          results = await window.RecipeAPI.findRecipes(state.ingredients, state.basics, filters);
        } else {
          const rawMatches = await window.RecipeAPI.searchRecipesByName(state.recipeQuery, filters);
          results = rawMatches.map(r => window.scoreRecipe(r, availableIngredients()));
        }
        if (searchId !== latestSearchId) return;
        state.results = results;

        DOM.loadingContainer().classList.add('hidden');

        if (results.length === 0) {
          DOM.emptyState().classList.remove('hidden');
          DOM.resultsCount().textContent = 'No matching recipes found';
        } else {
          DOM.resultsGrid().classList.remove('hidden');
          sortAndRenderResults();
        }
      } catch (err) {
        console.error('Recipe lookup failed:', err);
        if (searchId !== latestSearchId) return;
        DOM.loadingContainer().classList.add('hidden');
        DOM.emptyState().classList.remove('hidden');
        DOM.resultsCount().textContent = 'Something went wrong while searching. Please try again.';
      }
    }, 400);
  }

  function sortAndRenderResults() {
    let sorted = [...state.results];
    
    // Sort logic: Halal first, Non-Halal last
    sorted.sort((a, b) => {
      const aHalal = window.isHalalRecipe(a);
      const bHalal = window.isHalalRecipe(b);
      
      if (aHalal && !bHalal) return -1;
      if (!aHalal && bHalal) return 1;
      
      if (state.sortBy === 'match') {
        return b.matchPercent - a.matchPercent;
      } else {
        return a.name.localeCompare(b.name);
      }
    });

    renderResults(sorted);
  }

  function renderResults(recipes) {
    const grid = DOM.resultsGrid();
    if (state.searchMode === 'name') {
      DOM.resultsCount().textContent = `Showing results for "${state.recipeQuery}" (${recipes.length} found)`;
    } else {
      DOM.resultsCount().textContent = `Found ${recipes.length} recipe${recipes.length !== 1 ? 's' : ''} you can make`;
    }

    grid.innerHTML = recipes.map((recipe, index) => {
      const matchColor = recipe.matchPercent >= 80 ? 'match-high' :
                          recipe.matchPercent >= 50 ? 'match-medium' : 'match-low';

      const substituteCount = recipe.substitutableIngredients.length;
      const missingCount = recipe.missingIngredients.length;
      const missingListStr = recipe.missingIngredients.map(capitalize).join(', ');
      const isHalal = window.isHalalRecipe(recipe);

      const imgSrc = recipe.image || placeholderImage(recipe.name);
      const videoUrl = recipe.youtubeUrl || window.getVideoUrl(recipe.name, recipe.cuisine);

      return `
        <div class="recipe-card" data-recipe-index="${index}">
          <div class="card-image">
            <img src="${escapeHtml(imgSrc)}" alt="${escapeHtml(recipe.name)}" loading="lazy">
            <div class="match-badge ${matchColor}">${Math.round(recipe.matchPercent)}% Match</div>
            <a href="${escapeHtml(videoUrl)}" target="_blank" rel="noopener" class="video-badge" title="Watch video tutorial" onclick="event.stopPropagation();">▶</a>
          </div>
          <div class="card-body">
            <h3 class="card-title">${escapeHtml(recipe.name)}</h3>
            <div class="card-tags">
              <span class="cuisine-tag">${escapeHtml(recipe.cuisine || 'World')}</span>
              <span class="category-tag">${escapeHtml(recipe.category || 'Mains')}</span>
            </div>
            <div class="card-stats">
              <span>✓ ${recipe.matchedIngredients.length} matched</span>
              ${missingCount > 0 ? `<span class="stat-missing" title="Missing: ${escapeHtml(missingListStr)}">✗ ${missingCount} missing</span>` : ''}
            </div>
            ${substituteCount > 0 ? `
              <div class="substitute-alert">
                ⚠ ${missingCount === 0 ? 'Cookable with substitutes!' : `${substituteCount} can be substituted`}
              </div>
            ` : ''}
            ${!isHalal ? `
              <div class="non-halal-badge">
                ⚠️ Contains Pork/Alcohol (Non-Halal)
              </div>
            ` : ''}
          </div>
        </div>
      `;
    }).join('');

    grid.querySelectorAll('.card-image img').forEach((img, index) => {
      usePlaceholderOnError(img, recipes[index].name);
    });

    // Click handlers for cards
    grid.querySelectorAll('.recipe-card').forEach(card => {
      card.addEventListener('click', () => {
        const index = parseInt(card.dataset.recipeIndex);
        openModal(recipes[index]);
      });
    });
  }

  // ── Detail Modal ─────────────────────────────────────────────────────────
  function openModal(recipe) {
    const modal = DOM.modal();

    // Hero image
    const modalImage = DOM.modalImage();
    usePlaceholderOnError(modalImage, ''); // The title is already on top of the image
    modalImage.src = recipe.image || placeholderImage('');

    // Meta title & badges
    DOM.modalTitle().textContent = recipe.name;
    DOM.modalCuisine().textContent = recipe.cuisine || 'World';
    const matchEl = DOM.modalMatch();
    matchEl.textContent = `${Math.round(recipe.matchPercent)}% Match`;
    matchEl.className = 'modal-badge-match ' + (
      recipe.matchPercent >= 80 ? 'match-high' :
      recipe.matchPercent >= 50 ? 'match-medium' : 'match-low'
    );

    // Render Halal Warning in Modal if applicable
    const badgesContainer = $('.modal-badges');
    const existingWarning = $('.modal-badge-warning');
    if (existingWarning) existingWarning.remove();
    
    if (!window.isHalalRecipe(recipe)) {
      const warningBadge = document.createElement('span');
      warningBadge.className = 'modal-badge-warning';
      warningBadge.textContent = '⚠️ Contains Pork/Alcohol (Non-Halal)';
      warningBadge.style.backgroundColor = 'var(--danger)';
      warningBadge.style.color = '#ffffff';
      warningBadge.style.fontSize = '0.75rem';
      warningBadge.style.fontWeight = '700';
      warningBadge.style.padding = '4px 10px';
      warningBadge.style.borderRadius = 'var(--radius-sm)';
      badgesContainer.appendChild(warningBadge);
    }

    // Meta labels
    DOM.modalTime().textContent = recipe.cookTime || 'N/A';
    DOM.modalCategory().textContent = recipe.category || 'N/A';
    DOM.modalCuisineText().textContent = recipe.cuisine || 'World';

    // Video link
    const videoUrl = recipe.youtubeUrl || window.getVideoUrl(recipe.name, recipe.cuisine);
    const videoBtn = DOM.modalVideoBtn();
    const videoContainer = DOM.modalVideoContainer();
    if (videoUrl) {
      videoBtn.href = videoUrl;
      videoContainer.classList.remove('hidden');
    } else {
      videoContainer.classList.add('hidden');
    }

    // Ingredients status
    renderModalIngredients(recipe);

    // Substitutes
    renderModalSubstitutes(recipe);

    // Equipment tags
    renderModalEquipment(recipe);

    // Steps list
    renderModalInstructions(recipe);

    // Source link
    const sourceSection = DOM.modalSourceSection();
    const sourceLink = DOM.modalSource();
    if (recipe.source && recipe.source.startsWith('http')) {
      sourceLink.href = recipe.source;
      sourceSection.classList.remove('hidden');
    } else {
      sourceSection.classList.add('hidden');
    }

    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  function renderModalIngredients(recipe) {
    const container = DOM.modalIngredients();
    if (!recipe.ingredients || recipe.ingredients.length === 0) {
      container.innerHTML = '<p>No ingredients listed.</p>';
      return;
    }

    // Same result the card shows, so the two screens cannot disagree
    const matched = new Set(recipe.matchedIngredients);
    const substitutes = new Map(recipe.substitutableIngredients.map(s => [s.name, s.usable]));

    container.innerHTML = recipe.ingredients.map(({ name, measure }) => {
      const usable = substitutes.get(name);

      let statusClass = 'missing';
      let statusIcon = '✗';
      if (matched.has(name)) {
        statusClass = 'available';
        statusIcon = '✓';
      } else if (usable) {
        statusClass = 'substitutable';
        statusIcon = '⚠';
      }

      return `
        <div class="ingredient-item ${statusClass}">
          <span class="ingredient-status">${statusIcon}</span>
          <span class="ingredient-name">${escapeHtml(capitalize(name))}</span>
          <span class="ingredient-measure">${escapeHtml(measure)}</span>
          ${usable ? `<span class="substitute-note">→ (Use ${escapeHtml(capitalize(usable[0]))})</span>` : ''}
        </div>
      `;
    }).join('');
  }

  function renderModalSubstitutes(recipe) {
    const section = DOM.modalSubstitutesSection();
    const container = DOM.modalSubstitutes();

    if (recipe.substitutableIngredients.length === 0) {
      section.classList.add('hidden');
      return;
    }

    section.classList.remove('hidden');

    container.innerHTML = recipe.substitutableIngredients.map(({ name, usable }) => `
        <div class="substitute-item">
          <span class="sub-original">Missing <strong>${escapeHtml(capitalize(name))}</strong></span>
          <span class="sub-arrow">→</span>
          <span class="sub-options">Use <strong>${usable.map(s => escapeHtml(capitalize(s))).join(' or ')}</strong> (in your list!)</span>
        </div>
      `).join('');
  }

  function renderModalEquipment(recipe) {
    const container = DOM.modalEquipment();

    if (!recipe.equipment || recipe.equipment.length === 0) {
      container.innerHTML = '<span class="equipment-tag">Standard Cookware</span>';
      return;
    }

    const equipmentLabels = {
      oven: '🔲 Oven',
      gas_stove: '🔥 Gas Stove',
      induction: '🫕 Induction',
      microwave: '📡 Microwave',
      no_cook: '🥗 No Cooking',
    };

    container.innerHTML = recipe.equipment.map(eq => {
      const label = equipmentLabels[eq] || eq;
      const userHas = eq === 'no_cook' || window.hasEquipment(eq, state.equipment);
      return `<span class="equipment-tag ${userHas ? 'equipment-available' : 'equipment-needed'}">${capitalize(label)}</span>`;
    }).join('');
  }

  function renderModalInstructions(recipe) {
    const container = DOM.modalInstructions();

    if (!recipe.instructions) {
      container.innerHTML = '<p>Check video for step-by-step instructions.</p>';
      return;
    }

    const steps = recipe.instructions
      .split(/\r?\n/)
      .map(s => s.trim())
      .filter(s => s.length > 0)
      .map(s => s.replace(/^(step\s*\d+[:.]\s*)/i, '').replace(/^\d+[.)](?!\d)\s*/, ''));

    if (steps.length <= 1) {
      const sentences = recipe.instructions
        .split(/(?<=[.!?])\s+/)
        .map(s => s.trim())
        .filter(s => s.length > 0);

      if (sentences.length > 1) {
        container.innerHTML = '<ol>' + sentences.map(s => `<li>${escapeHtml(s)}</li>`).join('') + '</ol>';
        return;
      }
    }

    if (steps.length > 0) {
      container.innerHTML = '<ol>' + steps.map(s => `<li>${escapeHtml(s)}</li>`).join('') + '</ol>';
    } else {
      container.innerHTML = `<p>${escapeHtml(recipe.instructions)}</p>`;
    }
  }

  function closeModal() {
    DOM.modal().classList.remove('active');
    document.body.style.overflow = '';
  }

  // ── Reset ─────────────────────────────────────────────────────────────────
  function resetAll() {
    state.ingredients = [];
    state.basics = ['water', 'salt', 'sugar', 'garlic', 'onion', 'ginger', 'pepper'];
    state.mealType = 'all';
    state.equipment = ['gas_stove', 'induction', 'oven', 'microwave'];
    state.cuisine = 'Any';
    state.sortBy = 'match';
    state.results = [];
    state.searchMode = 'ingredients';
    state.recipeQuery = '';

    // Reset inputs
    DOM.ingredientInput().value = '';
    const initialInput = DOM.initialRecipeSearch();
    if (initialInput) initialInput.value = '';
    const headerInput = DOM.headerRecipeSearch();
    if (headerInput) headerInput.value = '';
    const clearBtn = DOM.headerSearchClear();
    if (clearBtn) clearBtn.classList.remove('active');

    renderChips();
    refreshUIState();

    // Reset filter active states
    DOM.toggleBtns().forEach(btn => {
      btn.classList.toggle('active', btn.dataset.mealType === 'all');
    });

    DOM.equipChips().forEach(chip => {
      chip.classList.add('active');
    });

    DOM.basicChips().forEach(chip => {
      chip.classList.add('active');
    });

    DOM.cuisineChips().forEach(chip => {
      chip.classList.toggle('active', chip.dataset.value === 'Any');
    });

    const sortSelect = DOM.sortSelect();
    if (sortSelect) sortSelect.value = 'match';

    triggerSearch();
  }

  // ── Utilities ─────────────────────────────────────────────────────────────
  function capitalize(str) {
    if (!str) return '';
    return str.charAt(0).toUpperCase() + str.slice(1);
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

  // ── Run init ──────────────────────────────────────────────────────────────
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

})();
