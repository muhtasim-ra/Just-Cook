# Just Cook 

**Just Cook** is a sleek, modern, and high-speed single-page web dashboard designed in the style of **Supercook** and **Food.com**. It helps users instantly find recipes they can cook at home based on the ingredients they have in their pantry, or by searching for specific dish names.

It is specifically customized for Bangladeshi and Muslim-friendly dietary preferences, prioritizing Halal dishes, classifying non-Halal items, and supporting fuzzy matching for common South Asian spelling variations.

---

##  Key Features

*   **Pantry search**: Type the ingredients you have, in English, Bangla (`আলু`) or romanised Bangla (`alu`). Your pantry and filters are remembered between visits.
*   **Dish search**: Search by name with spelling tolerance (`biriyani`, `beryani`), including Bangla names (`বিরিয়ানি`).
*   **28 built-in Bangladeshi recipes**: Full steps in English and Bangla, with cooking time and serving size. More recipes come from TheMealDB.
*   **Halal labels and "Halal only"**: Recipes that mention pork or alcohol are marked and listed last, or hidden. This is a word check, so check labels on items such as sausages yourself.
*   **Substitutes**: Shows when something you have can replace a missing ingredient.
*   **Serving sizes**: Scale the amounts up or down.
*   **Favourites, weekly meal plan and shopping list**: Add missing ingredients from one recipe or the whole week, tick them off, or copy the list.
*   **English and Bangla**: Switch the whole app with one button. Steps for online recipes stay in English.
*   **Works like an app**: Install it on a phone or computer. The built-in recipes and anything opened before work offline.

Everything you save stays in your own browser. There is no account and no server.

---

##  Technology Stack

*   **Core**: HTML5, Vanilla JavaScript (ES6)
*   **Styling**: Pure CSS3 variables, animations, and responsive flex/grid systems
*   **API**: TheMealDB, with a request timeout and caching
*   **Storage**: The browser's own local storage
*   **Offline**: Service worker and web app manifest

---

##  Running Locally

Just Cook runs completely in the browser without requiring complex backend servers or database installations.

### Option 1: Direct Run
Double-click `index.html`. Everything works except installing the app and offline mode, which need Option 2 or the published website.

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
Just-Cook/
├── index.html               # Page layout
├── styles.css               # Colours, layout and phone design
├── bangladeshi-recipes.js   # The 28 built-in recipes, English and Bangla
├── recipes.js               # TheMealDB, ingredient matching, substitutes, halal check
├── i18n.js                  # English and Bangla text and ingredient names
├── kitchen.js               # Saved data, meal plan, shopping list, serving sizes
├── app.js                   # Connects everything to the page
├── sw.js                    # Offline support
├── manifest.webmanifest     # Makes the app installable
├── icons/                   # App icons
├── images/recipes/          # Dish photos (see images/CREDITS.md)
├── tests/                   # Automated checks
└── README.md
```

---

##  Running the Tests

With [Node.js](https://nodejs.org) 22 or newer installed, run this in the project directory:

```bash
node --test
```
