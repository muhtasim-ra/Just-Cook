# Just Cook 

**Just Cook** is a sleek, modern, and high-speed single-page web dashboard designed in the style of **Supercook** and **Food.com**. It helps users instantly find recipes they can cook at home based on the ingredients they have in their pantry, or by searching for specific dish names.

It is specifically customized for Bangladeshi and Muslim-friendly dietary preferences, prioritizing Halal dishes, classifying non-Halal items, and supporting fuzzy matching for common South Asian spelling variations.

---

##  Key Features

*   **Pantry-First Search Mode**: Type ingredients you have in your fridge. Matches are queried, updated, and rendered in real-time.
*   **Pantry Essentials (Basics)**: Quick-select rounded button chips for common kitchen staples (Water, Salt, Sugar, Garlic, Onion, Ginger, Pepper) checked by default. Uncheck any item you run out of to instantly update results.
*   **Search by Recipe Name Mode**: Search for specific dish names (e.g., *Biryani*, *Pasta*, *Curry*). The app searches the database and maps all required ingredients against your pantry, showing exactly which items you are missing.
*   **Fuzzy Matching & Spelling Tolerance**: Dice's Coefficient bigram similarity checks for spelling tolerance on dish names, mapping common variations (e.g., `biriyani` or `beryani` -> `biryani`, `chiken` -> `chicken`, `daal` -> `lentils`).
*   **Halal Sorting & Prioritization**: Automatically inspects recipe names, categories, ingredients, and instructions to filter out non-Halal items (containing pork, lard, alcohol, bacon, wine, etc.). Non-Halal dishes are pushed to the absolute bottom of the list and marked with warning tags, while Halal dishes are prioritized at the top.
*   **Recipe Details & Video badges**: Click any recipe card to open a full modal containing detailed steps, measures, substitute recommendations, and direct YouTube video tutorials.
*   **Hover Tooltips**: Hover over the red cross indicator (`✗ X missing`) on any card to see a tooltip listing exactly what ingredients you are missing.
*   **Responsive Dark Mode Design**: High-contrast, premium pitch-black layout with bold orange accents, optimized for desktops, tablets, and smartphones.

---

##  Technology Stack

*   **Core**: HTML5, Vanilla JavaScript (ES6)
*   **Styling**: Pure CSS3 variables, animations, and responsive flex/grid systems
*   **API Integrations**: TheMealDB API (with client-side request timeout and cache controls)
*   **Local Database**: Custom traditional Bangladeshi recipe collection (`recipes.js`)

---

##  Running Locally

Just Cook runs completely in the browser without requiring complex backend servers or database installations.

### Option 1: Direct Run
Simply double-click `index.html` to open the app directly in your web browser.

### Option 2: Local Web Server (Recommended)
To run it on a local web server (to support correct pathing and caching):
1.  Open your terminal in the project directory.
2.  Run:
    ```bash
    npx http-server -p 8080
    ```
3.  Open **`http://localhost:8080`** in your browser.

---

##  Project Structure

```
recipe-finder/
├── index.html     # Main HTML structure and layout
├── styles.css     # CSS Variables, Animations, and Layout sheets
├── recipes.js     # API requests, Local Bangladeshi DB, Halal classification, and Fuzzy search algorithms
├── app.js         # Core UI state handlers and DOM bindings
├── tests/         # Automated checks for matching, halal labels, filters and search
└── README.md      # Repository documentation
```

---

##  Running the Tests

With [Node.js](https://nodejs.org) 22 or newer installed, run this in the project directory:

```bash
node --test
```
