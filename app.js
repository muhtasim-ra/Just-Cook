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
    await loadIngredientList();
    refreshUIState();
  }

  // Load list of ingredients for autocomplete from API
  async function loadIngredientList() {
    try {
      state.allIngredients = await window.RecipeAPI.getAllIngredients();
    } catch (e) {
      console.warn('Failed to load ingredient list, using local fallback', e);
      state.allIngredients = getFallbackIngredients();
    }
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

    if (query.length < 1) {
      dropdown.classList.remove('active');
      highlightedIndex = -1;
      return;
    }

    const matches = state.allIngredients
      .filter(ing => {
        const name = (typeof ing === 'string' ? ing : ing.name || ing).toLowerCase();
        return name.includes(query) && !state.ingredients.includes(name);
      })
      .slice(0, 8);

    if (matches.length === 0) {
      dropdown.classList.remove('active');
      highlightedIndex = -1;
      return;
    }

    dropdown.innerHTML = matches.map((ing, i) => {
      const name = typeof ing === 'string' ? ing : ing.name || ing;
      const displayName = capitalize(name);
      const highlighted = query ? displayName.replace(
        new RegExp(`(${escapeRegex(query)})`, 'gi'),
        '<strong>$1</strong>'
      ) : displayName;
      return `<div class="autocomplete-item${i === highlightedIndex ? ' highlighted' : ''}" 
                   data-value="${name.toLowerCase()}">${highlighted}</div>`;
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
      <div class="ingredient-chip" data-ingredient="${ing}">
        <span>${capitalize(ing)}</span>
        <button class="remove-btn" aria-label="Remove ${ing}">&times;</button>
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

  function matchRecipeAgainstUserIngredients(recipe, userIngs) {
    const recipeIngs = recipe.ingredients.map(i => i.name.toLowerCase());
    const userIngsLower = userIngs.map(ui => ui.toLowerCase().trim());

    const matched = [];
    const missing = [];
    const substitutes = [];

    recipeIngs.forEach(ri => {
      const hasIt = userIngsLower.some(ui => window.ingredientMatch(ui, ri));
      if (hasIt) {
        matched.push(ri);
      } else {
        const subs = window.findSubstitutes(ri);
        const foundSub = subs.find(s => userIngsLower.some(ui => window.ingredientMatch(ui, s)));
        if (foundSub) {
          matched.push(ri);
          substitutes.push({ original: ri, usedSubstitute: foundSub });
        } else {
          missing.push(ri);
        }
      }
    });

    const total = recipeIngs.length;
    const matchedCount = matched.length;
    const matchPercent = total > 0 ? Math.round((matchedCount / total) * 100) : 100;

    return {
      ...recipe,
      matchedIngredients: matched,
      missingIngredients: missing.map(m => capitalize(m)),
      substitutableIngredients: substitutes,
      matchPercent: matchPercent,
    };
  }

  // ── Recipe Search Orchestration ───────────────────────────────────────────
  let searchDebounceTimer = null;

  function triggerSearch() {
    const searchIngredients = [...state.ingredients, ...state.basics];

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
    clearTimeout(searchDebounceTimer);
    searchDebounceTimer = setTimeout(async () => {
      try {
        const filters = {
          mealType: state.mealType,
          equipment: state.equipment,
          cuisine: state.cuisine,
        };

        let results = [];
        if (state.searchMode === 'ingredients') {
          results = await window.RecipeAPI.findRecipes(searchIngredients, filters);
        } else {
          const rawMatches = await window.RecipeAPI.searchRecipesByName(state.recipeQuery, filters);
          results = rawMatches.map(r => matchRecipeAgainstUserIngredients(r, searchIngredients));
        }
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
        DOM.loadingContainer().classList.add('hidden');
        DOM.emptyState().classList.remove('hidden');
        DOM.resultsCount().innerHTML = `<span style="color:var(--danger);font-family:monospace;font-size:0.8rem;display:block;white-space:pre-wrap;text-align:left;">Error: ${err.message}\nStack: ${err.stack}</span>`;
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

      const hasVideo = recipe.youtubeUrl || true;
      const hasSubstitutes = recipe.substitutableIngredients && recipe.substitutableIngredients.length > 0;
      const missingCount = recipe.missingIngredients ? recipe.missingIngredients.length : 0;
      const missingListStr = recipe.missingIngredients ? recipe.missingIngredients.map(capitalize).join(', ') : '';
      const isHalal = window.isHalalRecipe(recipe);

      const placeholderImg = `https://via.placeholder.com/400x250/121212/ff6b00?text=${encodeURIComponent(recipe.name)}`;
      const imgSrc = recipe.image || placeholderImg;
      const videoUrl = recipe.youtubeUrl || window.getVideoUrl(recipe.name, recipe.cuisine);

      return `
        <div class="recipe-card" data-recipe-index="${index}">
          <div class="card-image">
            <img src="${imgSrc}" alt="${escapeHtml(recipe.name)}" 
                 onerror="this.src='${placeholderImg}'" loading="lazy">
            <div class="match-badge ${matchColor}">${Math.round(recipe.matchPercent)}% Match</div>
            ${hasVideo ? `<a href="${videoUrl}" target="_blank" rel="noopener" class="video-badge" title="Watch video tutorial" onclick="event.stopPropagation();">▶</a>` : ''}
          </div>
          <div class="card-body">
            <h3 class="card-title">${escapeHtml(recipe.name)}</h3>
            <div class="card-tags">
              <span class="cuisine-tag">${escapeHtml(recipe.cuisine || 'World')}</span>
              <span class="category-tag">${escapeHtml(recipe.category || 'Mains')}</span>
            </div>
            <div class="card-stats">
              <span>✓ ${recipe.matchedIngredients ? recipe.matchedIngredients.length : 0} matched</span>
              ${missingCount > 0 ? `<span class="stat-missing" title="Missing: ${escapeHtml(missingListStr)}">✗ ${missingCount} missing</span>` : ''}
            </div>
            ${hasSubstitutes ? `
              <div class="substitute-alert">
                ⚠ Cookable with substitutes!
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
    const placeholderImg = `https://via.placeholder.com/800x300/121212/ff6b00?text=${encodeURIComponent(recipe.name)}`;
    DOM.modalImage().src = recipe.image || placeholderImg;
    DOM.modalImage().onerror = function() { this.src = placeholderImg; };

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

    const userIngredients = state.ingredients.map(i => i.toLowerCase());

    container.innerHTML = recipe.ingredients.map(ing => {
      const ingName = (ing.name || ing).toLowerCase().trim();
      const measure = ing.measure || '';

      const isAvailable = userIngredients.some(ui => window.ingredientMatch(ui, ingName));

      let substituteInfo = null;
      if (!isAvailable) {
        const subs = window.findSubstitutes(ingName);
        if (subs && subs.length > 0) {
          const availableSub = subs.find(sub =>
            userIngredients.some(ui => window.ingredientMatch(ui, sub.toLowerCase()))
          );
          if (availableSub) {
            substituteInfo = availableSub;
          }
        }
      }

      let statusClass, statusIcon;
      if (isAvailable) {
        statusClass = 'available';
        statusIcon = '✓';
      } else if (substituteInfo) {
        statusClass = 'substitutable';
        statusIcon = '⚠';
      } else {
        statusClass = 'missing';
        statusIcon = '✗';
      }

      return `
        <div class="ingredient-item ${statusClass}">
          <span class="ingredient-status">${statusIcon}</span>
          <span class="ingredient-name">${capitalize(ingName)}</span>
          <span class="ingredient-measure">${escapeHtml(measure)}</span>
          ${substituteInfo ? `<span class="substitute-note">→ (Use ${capitalize(substituteInfo)})</span>` : ''}
        </div>
      `;
    }).join('');
  }

  function renderModalSubstitutes(recipe) {
    const section = DOM.modalSubstitutesSection();
    const container = DOM.modalSubstitutes();

    if (!recipe.substitutableIngredients || recipe.substitutableIngredients.length === 0) {
      section.classList.add('hidden');
      return;
    }

    section.classList.remove('hidden');

    const userIngredients = state.ingredients.map(i => i.toLowerCase());

    container.innerHTML = recipe.substitutableIngredients.map(sub => {
      const subs = window.findSubstitutes(sub.name || sub);
      const subName = (sub.name || sub).toLowerCase();
      const availableSubs = subs ? subs.filter(s =>
        userIngredients.some(ui => window.ingredientMatch(ui, s.toLowerCase()))
      ) : [];

      return `
        <div class="substitute-item">
          <span class="sub-original">Missing <strong>${capitalize(subName)}</strong></span>
          <span class="sub-arrow">→</span>
          <span class="sub-options">
            ${availableSubs.length > 0
              ? `Use <strong>${availableSubs.map(s => capitalize(s)).join(' or ')}</strong> (in your list!)`
              : subs && subs.length > 0
                ? `Swap with: ${subs.slice(0, 3).map(s => capitalize(s)).join(', ')}`
                : 'No substitutes'
            }
          </span>
        </div>
      `;
    }).join('');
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
      const userHas = state.equipment.includes(eq);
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
      .map(s => s.replace(/^(step\s*\d+[:.]\s*)/i, '').replace(/^\d+[.)]\s*/, ''));

    if (steps.length <= 1) {
      const sentences = recipe.instructions
        .split(/(?<=[.!?])\s+/)
        .map(s => s.trim())
        .filter(s => s.length > 10);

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

  function escapeHtml(str) {
    if (!str) return '';
    const div = document.createElement('div');
    div.textContent = str;
    return div.innerHTML;
  }

  function escapeRegex(str) {
    return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  }

  // ── Run init ──────────────────────────────────────────────────────────────
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

})();
