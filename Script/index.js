const recipes = [
  {
    id: 1,
    title: "Creamy Spaghetti Carbonara",
    description: "A classic Italian pasta dish with eggs, cheese, and pancetta",
    difficulty: "Easy",
    category: "Italian",
    rating: 4.8,
    reviews: 234,
    image: "images\\photo-1612874742237-6526221588e3.jpg",
    prepTime: "15 min",
    cookTime: "20 min",
    servings: "4 people",
    ingredients: [
      "400g spaghetti pasta",
      "150g pancetta, diced",
      "4 large eggs",
      "1 cup Pecorino Romano, grated",
      "1/2 cup Parmesan, grated",
      "2 cloves garlic, minced",
      "Freshly cracked black pepper",
      "Salt, to taste",
      "Reserved pasta water"
    ],
    instructions: [
      "Cook spaghetti in salted boiling water until al dente.",
      "While pasta cooks, crisp the pancetta in a pan over medium heat.",
      "Add garlic to the pancetta and cook for 30 seconds.",
      "Whisk eggs, Pecorino, and Parmesan together in a bowl.",
      "Drain the pasta, reserving a cup of pasta water, then add pasta to the pancetta pan off the heat.",
      "Quickly stir in the egg-cheese mixture, adding pasta water gradually until creamy.",
      "Finish with plenty of cracked black pepper and serve immediately."
    ],
    nutrition: { calories: 520, protein: "28g", carbs: "62g", fat: "18g", fiber: "3g", sodium: "680mg" },
    chefTips: [
      "Take the pan off the heat before adding the eggs or they'll scramble.",
      "Reserved starchy pasta water is what makes the sauce silky, not cream.",
      "Use freshly cracked pepper — it's a defining flavor in this dish, not a garnish."
    ]
  },
  {
    id: 2,
    title: "Turkey & Swiss Deli Sandwich",
    description: "Toasted baguette stacked with fresh veggies and melted cheese",
    difficulty: "Easy",
    category: "Sandwich",
    rating: 4.6,
    reviews: 212,
    image: "images\\photo-1509722747041-616f39b57569.jpg",
    prepTime: "15 min",
    cookTime: "5 min",
    servings: "1 person",
    ingredients: [
      "1 fresh baguette",
      "4 slices Swiss cheese",
      "Romaine and red leaf lettuce",
      "Cherry tomatoes, halved",
      "1/4 red onion, thinly sliced",
      "2 tablespoons mayonnaise",
      "1 tablespoon mustard",
      "Olive oil",
      "Salt and pepper"
    ],
    instructions: [
      "Slice the baguette lengthwise and lightly toast in the oven.",
      "Layer the Swiss cheese while the bread is still warm so it softens.",
      "Add lettuce, tomatoes, and red onion.",
      "Spread mayonnaise and mustard on the top half.",
      "Season with salt and pepper.",
      "Close the sandwich and slice in half to serve."
    ],
    nutrition: { calories: 480, protein: "22g", carbs: "52g", fat: "20g", fiber: "4g", sodium: "780mg" },
    chefTips: [
      "Toast the bread for extra crunch against the soft fillings.",
      "Let the cheese sit on warm bread a minute to soften before adding cold veggies.",
      "Go light on wet toppings so the bread doesn't turn soggy."
    ]
  },
  {
    id: 3,
    title: "Butter Chicken Curry",
    description: "Tender chicken simmered in a rich tomato-butter sauce, served with warm naan",
    difficulty: "Medium",
    category: "Indian",
    rating: 4.9,
    reviews: 512,
    image: "images\\photo-1565557623262-b51c2513a641.jpg",
    prepTime: "15 min",
    cookTime: "30 min",
    servings: "4 people",
    ingredients: [
      "600g chicken thighs, cubed",
      "1/2 cup plain yogurt",
      "2 tablespoons garam masala",
      "1 tablespoon ginger-garlic paste",
      "4 tablespoons butter",
      "1 cup tomato puree",
      "1/2 cup heavy cream",
      "1 teaspoon cumin",
      "1 teaspoon paprika",
      "Naan bread, to serve",
      "Fresh cilantro, chopped"
    ],
    instructions: [
      "Marinate chicken in yogurt, garam masala, and ginger-garlic paste for at least 30 minutes.",
      "Sear the marinated chicken in a hot pan until browned, then set aside.",
      "In the same pan, melt butter and cook tomato puree with cumin and paprika until thickened.",
      "Return chicken to the pan and simmer in the sauce until cooked through.",
      "Stir in the heavy cream and simmer 5 more minutes.",
      "Garnish with cilantro and serve with warm naan."
    ],
    nutrition: { calories: 610, protein: "38g", carbs: "34g", fat: "34g", fiber: "3g", sodium: "690mg" },
    chefTips: [
      "Marinate at least an hour for the most tender chicken.",
      "Use full-fat yogurt so the marinade doesn't split when cooked.",
      "Char the naan directly over a flame or hot pan for authentic flavor."
    ]
  },
  {
    id: 4,
    title: "Margherita Pizza",
    description: "Classic Neapolitan pizza with crushed tomatoes, fresh mozzarella, and basil",
    difficulty: "Medium",
    category: "Italian",
    rating: 4.9,
    reviews: 890,
    image: "images\\photo-1574071318508-1cdbab80d002.jpg",
    prepTime: "20 min",
    cookTime: "10 min",
    servings: "2 people",
    ingredients: [
      "1 ball pizza dough",
      "1/2 cup crushed San Marzano tomatoes",
      "150g fresh mozzarella, torn",
      "Fresh basil leaves",
      "2 tablespoons olive oil",
      "Salt, to taste",
      "Semolina flour, for dusting"
    ],
    instructions: [
      "Preheat oven or pizza stone as hot as it will go.",
      "Dust your surface with semolina and stretch the dough into a round.",
      "Spread crushed tomatoes evenly, leaving a border for the crust.",
      "Scatter torn mozzarella over the top.",
      "Bake until the crust is charred and the cheese is bubbling.",
      "Top with fresh basil and a drizzle of olive oil before serving."
    ],
    nutrition: { calories: 720, protein: "28g", carbs: "82g", fat: "30g", fiber: "4g", sodium: "980mg" },
    chefTips: [
      "The hotter the oven, the closer you'll get to a real pizzeria crust.",
      "Don't overload the toppings or the center will turn soggy.",
      "Add the basil after baking so it stays bright green and fragrant."
    ]
  },
  {
    id: 5,
    title: "Pan-Seared Salmon with Cucumber Salsa",
    description: "Crispy-skinned salmon over wilted spinach with a bright, fresh salsa",
    difficulty: "Medium",
    category: "Seafood",
    rating: 4.7,
    reviews: 341,
    image: "images\\photo-1467003909585-2f8a72700288.jpg",
    prepTime: "15 min",
    cookTime: "12 min",
    servings: "2 people",
    ingredients: [
      "2 salmon fillets, skin-on",
      "1/2 cucumber, diced",
      "1/2 cup cherry tomatoes, diced",
      "1/2 apple, diced",
      "Fresh dill, chopped",
      "Juice of 1 lemon",
      "2 tablespoons olive oil",
      "2 cups baby spinach",
      "Balsamic reduction, for drizzling",
      "Salt and pepper"
    ],
    instructions: [
      "Pat the salmon fillets completely dry and season with salt and pepper.",
      "Sear skin-side down in a hot pan until crisp, about 5-6 minutes.",
      "Flip and cook until just done, then remove from the pan.",
      "Wilt the spinach quickly in the same pan.",
      "Toss cucumber, tomato, apple, dill, and lemon juice together for the salsa.",
      "Plate the salmon over the spinach, top with salsa, and drizzle with balsamic reduction."
    ],
    nutrition: { calories: 460, protein: "36g", carbs: "14g", fat: "28g", fiber: "3g", sodium: "410mg" },
    chefTips: [
      "Dry the salmon skin thoroughly — moisture is the enemy of crispiness.",
      "Resist flipping too early so a proper crust can form.",
      "Make the salsa just before serving so it stays crisp and fresh."
    ]
  },
  {
    id: 6,
    title: "Lasagna Bolognese",
    description: "Layered baked pasta topped with crispy prosciutto over tomato sauce",
    difficulty: "Hard",
    category: "Italian",
    rating: 4.8,
    reviews: 267,
    image: "images\\photo-1574894709920-11b28e7367e3.jpg",
    prepTime: "30 min",
    cookTime: "45 min",
    servings: "6 people",
    ingredients: [
      "12 lasagna sheets",
      "500g ricotta cheese",
      "300g mozzarella, shredded",
      "1/2 cup parmesan, grated",
      "3 cups tomato sauce",
      "6 slices prosciutto",
      "Fresh thyme",
      "Cherry tomatoes, halved",
      "1/4 cup toasted breadcrumbs",
      "Olive oil"
    ],
    instructions: [
      "Cook the lasagna sheets until just al dente.",
      "Layer sauce, pasta, ricotta, and mozzarella, repeating until the dish is full.",
      "Top with parmesan and bake until golden and bubbling.",
      "Meanwhile, crisp the prosciutto separately in the oven or a dry pan.",
      "Let the lasagna rest 10 minutes before topping with crispy prosciutto, breadcrumbs, thyme, and cherry tomatoes."
    ],
    nutrition: { calories: 640, protein: "34g", carbs: "48g", fat: "36g", fiber: "4g", sodium: "860mg" },
    chefTips: [
      "Let the lasagna rest before cutting for clean, stacked slices.",
      "Crisp the prosciutto separately so it doesn't go soggy in the oven.",
      "Toasted breadcrumbs add a nice crunch against the soft layers."
    ]
  },
  {
    id: 7,
    title: "Creamy Tomato Soup",
    description: "Silky tomato soup finished with cream, toasted pumpkin seeds, and almonds",
    difficulty: "Easy",
    category: "Soup",
    rating: 4.7,
    reviews: 398,
    image: "images\\photo-1547592166-23ac45744acd.jpg",
    prepTime: "10 min",
    cookTime: "25 min",
    servings: "4 people",
    ingredients: [
      "1kg ripe tomatoes (or canned whole tomatoes)",
      "1 onion, diced",
      "3 cloves garlic, minced",
      "3 cups vegetable stock",
      "1/4 cup heavy cream",
      "2 tablespoons olive oil",
      "Toasted pumpkin seeds",
      "Chopped almonds",
      "Fresh parsley",
      "Salt and pepper"
    ],
    instructions: [
      "Sauté onion and garlic in olive oil until soft.",
      "Add tomatoes and stock, then simmer for 20 minutes.",
      "Blend the soup until completely smooth.",
      "Stir in the heavy cream and season to taste.",
      "Ladle into bowls and top with pumpkin seeds, almonds, and parsley."
    ],
    nutrition: { calories: 320, protein: "7g", carbs: "28g", fat: "20g", fiber: "5g", sodium: "540mg" },
    chefTips: [
      "Roasting the tomatoes first deepens the flavor considerably.",
      "Blend thoroughly (or strain) for that silky restaurant texture.",
      "Toast the nuts and seeds right before serving for maximum crunch."
    ]
  },
  {
    id: 8,
    title: "Thai Red Curry",
    description: "Spicy coconut curry loaded with eggplant, chilies, and fresh basil",
    difficulty: "Medium",
    category: "Thai",
    rating: 4.8,
    reviews: 456,
    image: "images\\photo-1455619452474-d2be8b1e70cd.jpg",
    prepTime: "15 min",
    cookTime: "25 min",
    servings: "4 people",
    ingredients: [
      "3 tablespoons red curry paste",
      "2 cans coconut milk",
      "2 Thai eggplants, sliced",
      "1 bell pepper, sliced",
      "Dried red chilies",
      "Fresh red chilies, sliced",
      "Thai basil leaves",
      "2 tablespoons fish sauce",
      "1 tablespoon palm sugar",
      "Jasmine rice, for serving"
    ],
    instructions: [
      "Fry the curry paste in a splash of oil until fragrant.",
      "Stir in the coconut milk and bring to a gentle simmer.",
      "Add the eggplant and bell pepper, and simmer until tender.",
      "Season with fish sauce and palm sugar.",
      "Stir in basil and fresh chilies just before removing from heat.",
      "Serve hot over jasmine rice."
    ],
    nutrition: { calories: 480, protein: "14g", carbs: "32g", fat: "34g", fiber: "6g", sodium: "710mg" },
    chefTips: [
      "Fry the paste well — this is where most of the flavor comes from.",
      "Adjust the chilies to your own heat tolerance.",
      "Add the basil at the very end so it stays fragrant, not wilted."
    ]
  },
  {
    id: 9,
    title: "Vegetable Lo Mein",
    description: "Stir-fried noodles tossed with crisp vegetables in a savory soy glaze",
    difficulty: "Easy",
    category: "Asian",
    rating: 4.6,
    reviews: 289,
    image: "images\\photo-1585032226651-759b368d7246.jpg",
    prepTime: "15 min",
    cookTime: "10 min",
    servings: "3 people",
    ingredients: [
      "300g lo mein noodles",
      "1 carrot, julienned",
      "1 cup cabbage, shredded",
      "1 bell pepper, sliced",
      "2 green onions, sliced",
      "2 cloves garlic, minced",
      "3 tablespoons soy sauce",
      "1 tablespoon sesame oil",
      "1 tablespoon oyster sauce",
      "Vegetable oil, for frying"
    ],
    instructions: [
      "Boil the noodles until just tender, then drain.",
      "Heat oil in a wok over high heat.",
      "Stir-fry garlic and vegetables until crisp-tender.",
      "Add the noodles along with soy sauce, sesame oil, and oyster sauce.",
      "Toss everything together until well coated and heated through.",
      "Garnish with green onion and serve immediately."
    ],
    nutrition: { calories: 420, protein: "12g", carbs: "68g", fat: "12g", fiber: "4g", sodium: "890mg" },
    chefTips: [
      "Use the highest heat you can for that authentic wok flavor.",
      "Don't overcook the noodles before stir-frying — they'll finish cooking in the wok.",
      "Prep every ingredient before you start; stir-frying moves fast."
    ]
  },
  {
    id: 10,
    title: "Tofu Poke Bowl",
    description: "Fresh veggie bowl with crispy seasoned tofu, edamame, and soft-boiled eggs",
    difficulty: "Easy",
    category: "Salad",
    rating: 4.7,
    reviews: 198,
    image: "images\\photo-1546069901-ba9599a7e63c.jpg",
    prepTime: "20 min",
    cookTime: "10 min",
    servings: "2 people",
    ingredients: [
      "300g firm tofu, cubed",
      "3 tablespoons soy sauce",
      "1 tablespoon sesame oil",
      "1/2 cup edamame",
      "1/2 cup corn kernels",
      "1/2 cup cherry tomatoes, halved",
      "1/2 cucumber, diced",
      "1/2 cup red cabbage, shredded",
      "Mixed lettuce",
      "2 soft-boiled eggs, halved",
      "Green onion and sesame seeds, to garnish"
    ],
    instructions: [
      "Press the tofu to remove excess water, then cube it.",
      "Marinate briefly in soy sauce and sesame oil.",
      "Pan-sear the tofu until golden on all sides.",
      "Arrange lettuce as the base in each bowl.",
      "Top with edamame, corn, tomatoes, cucumber, and cabbage.",
      "Add the tofu and egg halves, then garnish with green onion and sesame seeds."
    ],
    nutrition: { calories: 380, protein: "22g", carbs: "30g", fat: "18g", fiber: "7g", sodium: "520mg" },
    chefTips: [
      "Press the tofu well — the drier it is, the crispier the sear.",
      "Soft-boil the eggs for 6-7 minutes for a jammy yolk.",
      "Prep all the veggies ahead of time so assembly is quick."
    ]
  }
];

function renderRecipe(recipe) {
  const card = document.getElementById('recipeCard');

  const totalMinutes = parseInt(recipe.prepTime) + parseInt(recipe.cookTime);
  const showWarning = totalMinutes > 45;

  card.innerHTML = `
    <div class="card-image">
      <img src="${recipe.image}" alt="${recipe.title}">
      <div class="rating-badge">
        <span class="stars">⭐ ${recipe.rating}</span>
        <span class="reviews">(${recipe.reviews} reviews)</span>
      </div>
      <div class="meta-box">
        <div class="meta-item">
          <div class="icon"><i class="fa-solid fa-clock"></i></div>
          <div class="label">Prep Time</div>
          <div class="value">${recipe.prepTime}</div>
        </div>
        <div class="meta-item">
          <div class="icon"><i class="fa-solid fa-fire-burner"></i></div>
          <div class="label">Cook Time</div>
          <div class="value">${recipe.cookTime}</div>
        </div>
        <div class="meta-item">
          <div class="icon"><i class="fa-solid fa-users"></i></div>
          <div class="label">Servings</div>
          <div class="value">${recipe.servings}</div>
        </div>
      </div>
    </div>

    <div class="card-details">
      <div class="tags">
        <span class="tag difficulty">${recipe.difficulty}</span>
        <span class="tag category">${recipe.category}</span>
      </div>
      <div class="title-row">
        <h2>${recipe.title}</h2>
        <div class="title-actions">
          <button title="Save"><i class="fa-solid fa-bookmark"></i></button>
          <button title="Share"><i class="fa-solid fa-share-nodes"></i></button>
        </div>
      </div>
      <p class="subtitle">${recipe.description}</p>

      ${showWarning ? `
      <div class="prep-warning">
        <i class="fa-solid fa-triangle-exclamation"></i>
        <div>
          <div class="prep-warning-title">Extended Preparation Time</div>
          <div class="prep-warning-text">This recipe requires more than 45 minutes to prepare. Plan accordingly!</div>
        </div>
      </div>
      ` : ''}

      <div class="tabs">
        <button class="tab active" data-tab="ingredients"><i class="fa-solid fa-list"></i> Ingredients</button>
        <button class="tab" data-tab="instructions"><i class="fa-solid fa-book-open"></i> Instructions</button>
        <button class="tab" data-tab="nutrition"><i class="fa-solid fa-chart-pie"></i> Nutrition</button>
        <button class="tab" data-tab="tips"><i class="fa-solid fa-lightbulb"></i> Chef's Tips</button>
      </div>

      <div class="tab-panel active" data-panel="ingredients">
        <ul class="ingredient-list">
          ${recipe.ingredients.map((ing, i) => `<li><span class="num-badge">${i + 1}</span>${ing}</li>`).join('')}
        </ul>
      </div>
      <div class="tab-panel" data-panel="instructions">
        <ul class="instruction-list">
          ${recipe.instructions.map((step, i) => `<li><span class="step-badge">${i + 1}</span><p>${step}</p></li>`).join('')}
        </ul>
      </div>
      <div class="tab-panel" data-panel="nutrition">
        <div class="nutrition-grid">
          <div class="nutrient-card">
            <div class="nutrient-icon cal"><i class="fa-solid fa-fire"></i></div>
            <div class="nutrient-label">Calories</div>
            <div class="nutrient-value">${recipe.nutrition.calories} kcal</div>
          </div>
          <div class="nutrient-card">
            <div class="nutrient-icon protein"><i class="fa-solid fa-dumbbell"></i></div>
            <div class="nutrient-label">Protein</div>
            <div class="nutrient-value">${recipe.nutrition.protein}</div>
          </div>
          <div class="nutrient-card">
            <div class="nutrient-icon carbs"><i class="fa-solid fa-wheat-awn"></i></div>
            <div class="nutrient-label">Carbohydrates</div>
            <div class="nutrient-value">${recipe.nutrition.carbs}</div>
          </div>
          <div class="nutrient-card">
            <div class="nutrient-icon fat"><i class="fa-solid fa-droplet"></i></div>
            <div class="nutrient-label">Fat</div>
            <div class="nutrient-value">${recipe.nutrition.fat}</div>
          </div>
          <div class="nutrient-card">
            <div class="nutrient-icon fiber"><i class="fa-solid fa-leaf"></i></div>
            <div class="nutrient-label">Fiber</div>
            <div class="nutrient-value">${recipe.nutrition.fiber}</div>
          </div>
          <div class="nutrient-card">
            <div class="nutrient-icon sodium"><i class="fa-solid fa-cube"></i></div>
            <div class="nutrient-label">Sodium</div>
            <div class="nutrient-value">${recipe.nutrition.sodium}</div>
          </div>
        </div>
      </div>
      <div class="tab-panel" data-panel="tips">
        <ul class="tip-list">
          ${recipe.chefTips.map(tip => `<li><span class="tip-icon"><i class="fa-solid fa-check"></i></span><p>${tip}</p></li>`).join('')}
        </ul>
      </div>

      <button class="try-another" id="tryAnotherBtn"><i class="fa-solid fa-arrows-rotate"></i>  Try Another Recipe</button>
    </div>
  `;

  card.querySelectorAll('.tab').forEach(tab => {
    tab.addEventListener('click', () => {
      card.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
      card.querySelectorAll('.tab-panel').forEach(p => p.classList.remove('active'));
      tab.classList.add('active');
      card.querySelector(`.tab-panel[data-panel="${tab.dataset.tab}"]`).classList.add('active');
    });
  });

  card.querySelector('#tryAnotherBtn').addEventListener('click', () => {
    let randomRecipe;
    do {
      randomRecipe = recipes[Math.floor(Math.random() * recipes.length)];
    } while (randomRecipe.id === recipe.id && recipes.length > 1);
    renderRecipe(randomRecipe);
  });
}

renderRecipe(recipes[0]);