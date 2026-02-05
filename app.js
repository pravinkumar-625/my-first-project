 const recipes = [
  { title: "Pasta Carbonara", difficulty: "easy", time: 20 },
  { title: "Chicken Biryani", difficulty: "hard", time: 60 },
  { title: "Vegetable Stir Fry", difficulty: "easy", time: 15 },
  { title: "Paneer Butter Masala", difficulty: "medium", time: 35 },
  { title: "Grilled Sandwich", difficulty: "easy", time: 10 },
  { title: "Beef Steak", difficulty: "hard", time: 45 },
  { title: "Tomato Soup", difficulty: "medium", time: 25 },
  { title: "Fried Rice", difficulty: "medium", time: 30 }
];

const recipeContainer = document.getElementById("recipe-container");

/* -------------------------------
   Render (from Part 1)
--------------------------------*/

const renderRecipes = (recipesToRender) => {
  recipeContainer.innerHTML = "";

  recipesToRender.forEach(recipe => {
    const card = document.createElement("div");
    card.className = "recipe-card";

    card.innerHTML = `
      <h3>${recipe.title}</h3>
      <div class="recipe-meta">
        Difficulty: ${recipe.difficulty}<br/>
        Time: ${recipe.time} mins
      </div>
    `;

    recipeContainer.appendChild(card);
  });
};

/* -------------------------------
   State
--------------------------------*/

let currentFilter = "all";
let currentSort = "none";

/* -------------------------------
   Button references
--------------------------------*/

const filterButtons = document.querySelectorAll("[data-filter]");
const sortButtons = document.querySelectorAll("[data-sort]");

/* -------------------------------
   Pure filter functions
--------------------------------*/

const filterByDifficulty = (recipes, level) => {
  return recipes.filter(r => r.difficulty === level);
};

const filterByTime = (recipes, maxTime) => {
  return recipes.filter(r => r.time < maxTime);
};

const applyFilter = (recipes, filterType) => {
  switch (filterType) {
    case "easy":
      return filterByDifficulty(recipes, "easy");
    case "medium":
      return filterByDifficulty(recipes, "medium");
    case "hard":
      return filterByDifficulty(recipes, "hard");
    case "quick":
      return filterByTime(recipes, 30);
    default:
      return recipes;
  }
};

/* -------------------------------
   Pure sort functions
--------------------------------*/

const sortByName = (recipes) => {
  return [...recipes].sort((a, b) =>
    a.title.localeCompare(b.title)
  );
};

const sortByTime = (recipes) => {
  return [...recipes].sort((a, b) => a.time - b.time);
};

const applySort = (recipes, sortType) => {
  switch (sortType) {
    case "name":
      return sortByName(recipes);
    case "time":
      return sortByTime(recipes);
    default:
      return recipes;
  }
};

/* -------------------------------
   Update display
--------------------------------*/

const updateDisplay = () => {
  let recipesToDisplay = recipes;

  recipesToDisplay = applyFilter(recipesToDisplay, currentFilter);
  recipesToDisplay = applySort(recipesToDisplay, currentSort);

  renderRecipes(recipesToDisplay);

  console.log(
    `Displaying ${recipesToDisplay.length} recipes (Filter: ${currentFilter}, Sort: ${currentSort})`
  );
};

/* -------------------------------
   Active button UI
--------------------------------*/

const updateActiveButtons = () => {
  filterButtons.forEach(btn => {
    btn.classList.remove("active");
    if (btn.dataset.filter === currentFilter) {
      btn.classList.add("active");
    }
  });

  sortButtons.forEach(btn => {
    btn.classList.remove("active");
    if (btn.dataset.sort === currentSort) {
      btn.classList.add("active");
    }
  });
};

/* -------------------------------
   Event handlers
--------------------------------*/

const handleFilterClick = (event) => {
  const filterType = event.target.dataset.filter;
  if (!filterType) return;

  currentFilter = filterType;
  updateActiveButtons();
  updateDisplay();
};

const handleSortClick = (event) => {
  const sortType = event.target.dataset.sort;
  if (!sortType) return;

  currentSort = sortType;
  updateActiveButtons();
  updateDisplay();
};

/* -------------------------------
   Setup
--------------------------------*/

const setupEventListeners = () => {
  filterButtons.forEach(btn => {
    btn.addEventListener("click", handleFilterClick);
  });

  sortButtons.forEach(btn => {
    btn.addEventListener("click", handleSortClick);
  });
};

/* -------------------------------
   Init
--------------------------------*/

setupEventListeners();
updateActiveButtons();
updateDisplay();
