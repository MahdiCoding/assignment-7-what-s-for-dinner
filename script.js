
const recipes = [
  {
    name: "Pad Thai",
    description: "Popular Thai stir-fried noodles with shrimp and peanuts",
    image: "C:\\Users\\mahdi\\OneDrive\\Desktop\\assigment7\\images (1).jpg",
    level: "Intermediate",
    cuisine: "Asian",
    rating: 4.8,
    reviews: 445,
    prep: 20,
    cook: 15,
    servings: 2,
    ingredients: [
      "200g rice noodles", "200g shrimp, peeled", "2 eggs", "3 tablespoons tamarind paste",
      "2 tablespoons fish sauce", "1 tablespoon palm sugar", "Bean sprouts", "Crushed peanuts",
      "Lime wedges and cilantro"
    ],
    instructions: [
      "Soak the rice noodles in warm water for 20 minutes, then drain.",
      "Mix tamarind paste, fish sauce and palm sugar to make the sauce.",
      "Stir-fry the shrimp in a hot wok until pink. Push to the side.",
      "Scramble the eggs in the same wok, then add the noodles and sauce.",
      "Toss in bean sprouts, top with peanuts, lime and cilantro."
    ],
    nutrition: { Calories: "520", Protein: "28g", Carbs: "68g", Fat: "16g" },
    tips: [
      "Use a very hot wok and cook in small batches.",
      "Don't over-soak the noodles, they keep cooking in the pan.",
      "Squeeze fresh lime right before eating."
    ]
  },
  {
    name: "Chicken Tikka Masala",
    description: "Rich and creamy Indian curry with tender chicken pieces",
    image: "C:\\Users\\mahdi\\OneDrive\\Desktop\\assigment7\\images (2).jpg",
    level: "Intermediate",
    cuisine: "Indian",
    rating: 4.7,
    reviews: 389,
    prep: 20,
    cook: 30,
    servings: 4,
    ingredients: [
      "600g chicken breast, cubed", "1 cup plain yogurt", "2 tablespoons tikka masala paste",
      "400ml coconut cream", "1 onion, diced", "4 cloves garlic, minced",
      "2 tablespoons ginger, grated", "400g canned tomatoes", "Fresh cilantro for garnish"
    ],
    instructions: [
      "Marinate chicken in half the yogurt and 1 tablespoon tikka paste for at least 30 minutes.",
      "Heat oil in a large pan, cook marinated chicken until browned. Remove and set aside.",
      "In the same pan, sauté onion until soft. Add garlic and ginger, cook for 1 minute.",
      "Add remaining tikka paste and canned tomatoes. Simmer for 10 minutes.",
      "Stir in coconut cream and remaining yogurt. Add chicken back to the pan.",
      "Simmer 10 more minutes and garnish with cilantro."
    ],
    nutrition: { Calories: "480", Protein: "38g", Carbs: "16g", Fat: "28g" },
    tips: [
      "Marinate overnight for the most tender chicken.",
      "Serve with warm naan or basmati rice.",
      "Add a pinch of sugar if the tomatoes taste too sharp."
    ]
  },
  {
    name: "Koshari",
    description: "Egypt's favorite street food: rice, lentils and pasta with spicy tomato sauce",
    image: "C:\\Users\\mahdi\\OneDrive\\Desktop\\assigment7\\images (3).jpg",
    level: "Intermediate",
    cuisine: "Egyptian",
    rating: 4.9,
    reviews: 612,
    prep: 25,
    cook: 40,
    servings: 4,
    ingredients: [
      "1 cup rice", "1 cup brown lentils", "1 cup short pasta", "1 cup chickpeas, cooked",
      "3 onions, sliced thin", "400g tomato sauce", "3 cloves garlic", "2 tablespoons vinegar",
      "Cumin, salt and chili"
    ],
    instructions: [
      "Boil the lentils until tender, then drain.",
      "Cook the rice with the lentils, then cook the pasta separately.",
      "Fry the sliced onions until deep golden and crispy.",
      "Simmer tomato sauce with garlic, cumin and chili for 15 minutes.",
      "Layer rice, pasta and chickpeas, then top with sauce and crispy onions."
    ],
    nutrition: { Calories: "610", Protein: "21g", Carbs: "102g", Fat: "14g" },
    tips: [
      "Fry the onions in batches so they stay crispy.",
      "Add garlic vinegar (daqqa) on top for the classic taste."
    ]
  },
  {
    name: "Spaghetti Carbonara",
    description: "Classic Roman pasta with eggs, cheese and crispy pancetta",
    image: "C:\\Users\\mahdi\\OneDrive\\Desktop\\assigment7\\canva-bacon-cheeseburger-with-lettuce-and-tomato-MAHGJ9VaF9E.webp",
    level: "Easy",
    cuisine: "Italian",
    rating: 4.6,
    reviews: 521,
    prep: 10,
    cook: 15,
    servings: 2,
    ingredients: [
      "200g spaghetti", "100g pancetta or beef bacon", "2 eggs + 1 yolk",
      "50g Parmesan, grated", "2 cloves garlic", "Black pepper", "Salt for the pasta water"
    ],
    instructions: [
      "Boil the spaghetti in salted water until al dente. Keep a cup of pasta water.",
      "Fry the pancetta until crispy with the garlic.",
      "Whisk eggs, yolk, Parmesan and lots of black pepper.",
      "Toss hot pasta with pancetta off the heat, then add the egg mixture.",
      "Loosen with a splash of pasta water until creamy."
    ],
    nutrition: { Calories: "640", Protein: "30g", Carbs: "70g", Fat: "26g" },
    tips: [
      "Take the pan off the heat before adding the eggs.",
      "Never add cream, the sauce comes from eggs and pasta water."
    ]
  },
  {
    name: "Chicken Shawarma Wraps",
    description: "Juicy spiced chicken wrapped with garlic sauce, pickles and fresh veggies",
    image: "C:\\Users\\mahdi\\OneDrive\\Desktop\\assigment7\\صور-اكل-وطعام-المصدر-بالداخل-2.jpeg",
    level: "Easy",
    cuisine: "Middle Eastern",
    rating: 4.7,
    reviews: 478,
    prep: 15,
    cook: 20,
    servings: 3,
    ingredients: [
      "500g chicken thighs, sliced", "3 tablespoons yogurt", "2 tablespoons shawarma spice mix",
      "3 cloves garlic, minced", "Juice of 1 lemon", "3 pita breads",
      "Garlic sauce (toum)", "Pickled cucumbers", "Tomato and lettuce"
    ],
    instructions: [
      "Mix chicken with yogurt, spices, garlic and lemon juice. Marinate for at least 30 minutes.",
      "Heat a pan over high heat with a little oil.",
      "Cook the chicken in batches until golden and slightly charred.",
      "Warm the pita bread for 30 seconds on each side.",
      "Spread garlic sauce, add chicken, pickles and veggies, then roll tightly."
    ],
    nutrition: { Calories: "450", Protein: "35g", Carbs: "38g", Fat: "17g" },
    tips: [
      "Use chicken thighs, they stay juicier than breast.",
      "Don't crowd the pan, or the chicken will steam instead of char.",
      "Wrap in foil for a few minutes so the roll holds its shape."
    ]
  }
];

let currentRecipe = null;
let currentTab = "ingredients";
const savedRecipes = [];

function getRandomRecipe() {
  let randomRecipe;
  do {
    const index = Math.floor(Math.random() * recipes.length);
    randomRecipe = recipes[index];
  } while (randomRecipe === currentRecipe && recipes.length > 1);
  return randomRecipe;
}

function renderTab() {
  const box = document.getElementById("tabContent");
  const r = currentRecipe;
  let html = "";

  if (currentTab === "ingredients") {
    html = `<div class="ingredients-box">` +
      r.ingredients.map((item, i) =>
        `<div class="ingredient"><span class="num-circle">${i + 1}</span><span>${item}</span></div>`
      ).join("") + `</div>`;
  }

  if (currentTab === "instructions") {
    html = r.instructions.map((step, i) =>
      `<div class="step"><span class="num-square">${i + 1}</span><span class="pt-2">${step}</span></div>`
    ).join("");
  }

  if (currentTab === "nutrition") {
    html = `<div class="row g-3">` +
      Object.entries(r.nutrition).map(([label, value]) =>
        `<div class="col-6"><div class="nutri-item"><div class="v">${value}</div><div class="l">${label}</div></div></div>`
      ).join("") + `</div>`;
  }

  if (currentTab === "tips") {
    html = r.tips.map(t =>
      `<div class="tip"><i class="fa-solid fa-lightbulb"></i><span>${t}</span></div>`
    ).join("");
  }

  box.innerHTML = html;
  box.scrollTop = 0;
}

function setTab(tabName) {
  currentTab = tabName;
  document.querySelectorAll(".tab-btn").forEach(btn =>
    btn.classList.toggle("active", btn.dataset.tab === tabName)
  );
  renderTab();
}

function showRecipe(recipe) {
  currentRecipe = recipe;

  document.getElementById("name").textContent = recipe.name;
  document.getElementById("description").textContent = recipe.description;
  document.getElementById("level").textContent = recipe.level;
  document.getElementById("cuisine").textContent = recipe.cuisine;
  document.getElementById("rating").textContent = recipe.rating;
  document.getElementById("reviews").textContent = `(${recipe.reviews} reviews)`;
  document.getElementById("prep").textContent = `${recipe.prep} min`;
  document.getElementById("cook").textContent = `${recipe.cook} min`;
  document.getElementById("servings").textContent = `${recipe.servings} people`;

  const img = document.getElementById("recipeImage");
  const placeholder = document.getElementById("imgPlaceholder");

  if (recipe.image) {
    img.src = recipe.image;
    img.alt = recipe.name;
    img.hidden = false;
    placeholder.hidden = true;
  } else {
    img.hidden = true;
    placeholder.hidden = false;
  }

  document.getElementById("timeAlert").hidden = (recipe.prep + recipe.cook) <= 45;

  document.getElementById("saveBtn").classList.toggle("saved", savedRecipes.includes(recipe));

  setTab("ingredients");
}

document.getElementById("anotherBtn").addEventListener("click", () => showRecipe(getRandomRecipe()));

document.getElementById("tabs").addEventListener("click", (e) => {
  const btn = e.target.closest(".tab-btn");
  if (btn) setTab(btn.dataset.tab);
});

document.getElementById("saveBtn").addEventListener("click", () => {
  const i = savedRecipes.indexOf(currentRecipe);
  if (i === -1) savedRecipes.push(currentRecipe);
  else savedRecipes.splice(i, 1);
  document.getElementById("saveBtn").classList.toggle("saved", i === -1);
});

document.getElementById("shareBtn").addEventListener("click", () => {
  const text = `Tonight's dinner: ${currentRecipe.name}`;
  if (navigator.share) navigator.share({ title: "What's For Dinner", text });
  else navigator.clipboard?.writeText(text);
});

const avatar = document.getElementById("avatar");
if (!avatar.getAttribute("src")) avatar.style.visibility = "hidden";

showRecipe(getRandomRecipe());