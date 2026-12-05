const meals = [
    {
        name: "Vegetable Curry",
        description: "Hearty vegetarian curry with coconut milk",
        image: "https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=900",
        rating: 4.6,
        reviews: 289,
        difficulty: "Easy",
        category: "Asian",
        prepTime: 20,
        cookTime: 30,
        servings: 4,
        ingredients: [
            "2 potatoes, cubed",
            "1 cauliflower, florets",
            "2 carrots, sliced",
            "1 can chickpeas",
            "400ml coconut milk",
            "3 tablespoons curry powder",
            "1 onion, diced",
            "3 cloves garlic, minced",
            "Fresh spinach"
        ],
        instructions: [
            "Wash and cut all vegetables.",
            "Heat oil in a large pan.",
            "Add onion and garlic and cook until soft.",
            "Add curry powder and stir well.",
            "Add potatoes, carrots and cauliflower.",
            "Pour in coconut milk and add chickpeas.",
            "Simmer for 25 minutes until vegetables are tender.",
            "Add fresh spinach and serve."
        ],
        nutrition: {
            calories: "350 kcal",
            protein: "12g",
            carbohydrates: "45g",
            fat: "14g",
            fiber: "9g",
            sugar: "8g"
        },
        tips: [
            "Use fresh vegetables for better flavor.",
            "Add more coconut milk for a creamier curry.",
            "Serve with steamed rice.",
            "You can add chili for extra spice."
        ]
    },

    {
        name: "Chicken Pasta",
        description: "Creamy chicken pasta with garlic and parmesan",
        image: "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?w=900",
        rating: 4.8,
        reviews: 356,
        difficulty: "Medium",
        category: "Italian",
        prepTime: 15,
        cookTime: 25,
        servings: 2,
        ingredients: [
            "200g pasta",
            "1 chicken breast",
            "1 cup cooking cream",
            "2 cloves garlic",
            "2 tablespoons olive oil",
            "50g parmesan cheese",
            "Salt and black pepper",
            "Fresh parsley"
        ],
        instructions: [
            "Boil pasta in salted water.",
            "Cut chicken into small pieces.",
            "Heat olive oil in a pan.",
            "Cook chicken until golden.",
            "Add garlic and stir.",
            "Pour in cooking cream.",
            "Add parmesan cheese and seasoning.",
            "Mix pasta with the sauce and serve."
        ],
        nutrition: {
            calories: "450 kcal",
            protein: "30g",
            carbohydrates: "50g",
            fat: "18g",
            fiber: "4g",
            sugar: "5g"
        },
        tips: [
            "Use freshly grated parmesan.",
            "Do not overcook the pasta.",
            "Add mushrooms for extra flavor.",
            "Serve while hot."
        ]
    },

    {
        name: "Beef Burger",
        description: "Juicy homemade beef burger with fresh vegetables",
        image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=900",
        rating: 4.9,
        reviews: 421,
        difficulty: "Easy",
        category: "American",
        prepTime: 15,
        cookTime: 15,
        servings: 2,
        ingredients: [
            "300g ground beef",
            "2 burger buns",
            "2 slices cheddar cheese",
            "1 tomato, sliced",
            "Lettuce leaves",
            "1 onion, sliced",
            "2 tablespoons burger sauce",
            "Salt and black pepper"
        ],
        instructions: [
            "Season the ground beef.",
            "Shape the beef into burger patties.",
            "Cook the patties in a hot pan.",
            "Add cheddar cheese on top.",
            "Toast the burger buns.",
            "Spread burger sauce on the buns.",
            "Add lettuce, tomato and onion.",
            "Place the beef patty inside and serve."
        ],
        nutrition: {
            calories: "520 kcal",
            protein: "32g",
            carbohydrates: "38g",
            fat: "25g",
            fiber: "3g",
            sugar: "6g"
        },
        tips: [
            "Use fresh ground beef.",
            "Toast the buns for a crispy texture.",
            "Add your favorite sauce.",
            "Serve with homemade fries."
        ]
    },

    {
        name: "Greek Salad",
        description: "Fresh Mediterranean salad with feta cheese",
        image: "https://images.unsplash.com/photo-1540420773420-3366772f4999?w=900",
        rating: 4.7,
        reviews: 198,
        difficulty: "Easy",
        category: "Mediterranean",
        prepTime: 10,
        cookTime: 0,
        servings: 3,
        ingredients: [
            "2 cucumbers",
            "3 tomatoes",
            "1 red onion",
            "100g feta cheese",
            "50g black olives",
            "2 tablespoons olive oil",
            "1 tablespoon lemon juice",
            "Dried oregano"
        ],
        instructions: [
            "Wash all vegetables.",
            "Cut cucumbers and tomatoes.",
            "Slice the red onion.",
            "Add vegetables to a large bowl.",
            "Add olives and feta cheese.",
            "Mix olive oil with lemon juice.",
            "Pour dressing over the salad.",
            "Sprinkle oregano and serve."
        ],
        nutrition: {
            calories: "220 kcal",
            protein: "8g",
            carbohydrates: "15g",
            fat: "15g",
            fiber: "4g",
            sugar: "7g"
        },
        tips: [
            "Use ripe tomatoes.",
            "Add feta cheese just before serving.",
            "Use extra virgin olive oil.",
            "Serve chilled."
        ]
    },

    {
        name: "Chocolate Pancakes",
        description: "Soft and fluffy pancakes with chocolate sauce",
        image: "https://images.unsplash.com/photo-1528207776546-365bb710ee93?w=900",
        rating: 4.9,
        reviews: 512,
        difficulty: "Easy",
        category: "Dessert",
        prepTime: 10,
        cookTime: 15,
        servings: 4,
        ingredients: [
            "1 cup flour",
            "2 tablespoons cocoa powder",
            "1 egg",
            "1 cup milk",
            "2 tablespoons sugar",
            "1 teaspoon baking powder",
            "1 teaspoon vanilla",
            "Chocolate sauce",
            "Fresh strawberries"
        ],
        instructions: [
            "Mix flour, cocoa powder and baking powder.",
            "Add egg, milk, sugar and vanilla.",
            "Whisk until the mixture is smooth.",
            "Heat a non-stick pan.",
            "Pour a small amount of batter into the pan.",
            "Cook until bubbles appear.",
            "Flip and cook the other side.",
            "Add chocolate sauce and strawberries."
        ],
        nutrition: {
            calories: "320 kcal",
            protein: "9g",
            carbohydrates: "48g",
            fat: "11g",
            fiber: "3g",
            sugar: "18g"
        },
        tips: [
            "Do not overmix the batter.",
            "Use medium heat.",
            "Add bananas for extra flavor.",
            "Serve with warm chocolate sauce."
        ]
    },

    {
        name: "Grilled Chicken",
        description: "Tender grilled chicken with herbs and lemon",
        image: "https://images.unsplash.com/photo-1532550907401-a500c9a57435?w=900",
        rating: 4.8,
        reviews: 276,
        difficulty: "Medium",
        category: "Healthy",
        prepTime: 20,
        cookTime: 30,
        servings: 3,
        ingredients: [
            "500g chicken breast",
            "2 tablespoons olive oil",
            "2 cloves garlic",
            "1 lemon",
            "1 teaspoon paprika",
            "1 teaspoon oregano",
            "Salt and black pepper",
            "Fresh parsley"
        ],
        instructions: [
            "Mix olive oil, garlic and spices.",
            "Add lemon juice to the mixture.",
            "Coat chicken with the marinade.",
            "Let the chicken rest for 15 minutes.",
            "Preheat the grill.",
            "Cook chicken until fully cooked.",
            "Check that the center reaches a safe temperature.",
            "Garnish with fresh parsley and serve."
        ],
        nutrition: {
            calories: "290 kcal",
            protein: "42g",
            carbohydrates: "5g",
            fat: "11g",
            fiber: "1g",
            sugar: "1g"
        },
        tips: [
            "Marinate chicken for better flavor.",
            "Avoid cooking on excessively high heat.",
            "Use a food thermometer to check doneness.",
            "Serve with fresh vegetables."
        ]
    }
];

let currentMeal = null;
let currentServings = 0;
let currentTab = "ingredients";
let favorites = [];
let history = [];

const mealName = document.getElementById("mealName");
const mealImage = document.getElementById("mealImage");
const description = document.getElementById("description");
const rating = document.getElementById("rating");
const reviews = document.getElementById("reviews");
const prepTime = document.getElementById("prepTime");
const cookTime = document.getElementById("cookTime");
const servings = document.getElementById("servings");
const difficulty = document.getElementById("difficulty");
const category = document.getElementById("category");
const tabContent = document.getElementById("tabContent");
const warning = document.getElementById("warning");

function getRandomMeal() {
    let randomIndex;

    do {
        randomIndex = Math.floor(Math.random() * meals.length);
    } while (meals[randomIndex] === currentMeal && meals.length > 1);

    return meals[randomIndex];
}

function showMeal(meal) {
    currentMeal = meal;
    currentServings = meal.servings;

    mealName.textContent = meal.name;
    mealImage.src = meal.image;
    description.textContent = meal.description;
    rating.textContent = meal.rating;
    reviews.textContent = `(${meal.reviews} reviews)`;

    prepTime.textContent = `${meal.prepTime} min`;
    cookTime.textContent = `${meal.cookTime} min`;
    servings.textContent = currentServings;

    difficulty.textContent = meal.difficulty;
    category.textContent = meal.category;

    if (meal.prepTime + meal.cookTime > 45) {
        warning.style.display = "block";
    } else {
        warning.style.display = "none";
    }

    updateBookmark();
    renderTab(currentTab);
}

function renderTab(tab) {
    currentTab = tab;

    document.querySelectorAll(".tab").forEach(button => {
        button.classList.toggle(
            "active",
            button.dataset.tab === tab
        );
    });

    if (tab === "ingredients") {
        showIngredients();
    } else if (tab === "instructions") {
        showInstructions();
    } else if (tab === "nutrition") {
        showNutrition();
    } else if (tab === "tips") {
        showTips();
    }
}

function showIngredients() {
    const multiplier = currentServings / currentMeal.servings;

    tabContent.innerHTML = `
        <ul class="ingredient-list">
            ${currentMeal.ingredients.map(item => {
                const scaledItem = item.replace(
                    /^(\d+(?:\.\d+)?)/,
                    number => {
                        const result = Number(number) * multiplier;
                        return Number.isInteger(result)
                            ? result
                            : result.toFixed(1);
                    }
                );

                return `
                    <li>
                        <input type="checkbox">
                        <span>${scaledItem}</span>
                    </li>
                `;
            }).join("")}
        </ul>
    `;
}

function showInstructions() {
    tabContent.innerHTML = `
        <ol class="instruction-list">
            ${currentMeal.instructions.map((step, index) => `
                <li>
                    <strong>Step ${index + 1}:</strong>
                    ${step}
                </li>
            `).join("")}
        </ol>
    `;
}

function showNutrition() {
    tabContent.innerHTML = `
        <div class="nutrition-grid">
            ${Object.entries(currentMeal.nutrition).map(([key, value]) => `
                <div class="nutrition-item">
                    <p>${key.charAt(0).toUpperCase() + key.slice(1)}</p>
                    <strong>${value}</strong>
                </div>
            `).join("")}
        </div>
    `;
}

function showTips() {
    tabContent.innerHTML = `
        <ul class="tips-list">
            ${currentMeal.tips.map(tip => `
                <li>💡 ${tip}</li>
            `).join("")}
        </ul>
    `;
}

function changeRecipe() {
    const meal = getRandomMeal();

    history.unshift(meal);

    showMeal(meal);
}

function changeServings(amount) {
    currentServings += amount;

    if (currentServings < 1 || currentServings > 12) {
        currentServings -= amount;
        return;
    }

    servings.textContent = currentServings;
    renderTab(currentTab);
}

function toggleFavorite() {
    if (favorites.includes(currentMeal)) {
        favorites = favorites.filter(meal => meal !== currentMeal);
    } else {
        favorites.push(currentMeal);
    }

    updateBookmark();
}

function updateBookmark() {
    const isFavorite = favorites.includes(currentMeal);

    document.getElementById("bookmarkBtn").textContent =
        isFavorite ? "🔖" : "♧";
}

document.querySelectorAll(".tab").forEach(button => {
    button.addEventListener("click", () => {
        renderTab(button.dataset.tab);
    });
});

document.getElementById("tryAnotherRecipe").addEventListener(
    "click",
    changeRecipe
);

document.getElementById("increaseServings").addEventListener(
    "click",
    () => changeServings(1)
);

document.getElementById("decreaseServings").addEventListener(
    "click",
    () => changeServings(-1)
);

document.getElementById("bookmarkBtn").addEventListener(
    "click",
    toggleFavorite
);

document.getElementById("favoritesBtn").addEventListener(
    "click",
    () => {
        if (favorites.length === 0) {
            alert("You haven't saved any favorite recipes yet!");
            return;
        }

        const names = favorites.map(meal => meal.name).join("\n");

        const choice = prompt(
            "Your Favorite Recipes:\n" + names +
            "\n\nEnter a recipe number to open it:"
        );

        const index = Number(choice) - 1;

        if (Number.isInteger(index) && favorites[index]) {
            showMeal(favorites[index]);
        }
    }
);

document.getElementById("historyBtn").addEventListener(
    "click",
    () => {
        if (history.length === 0) {
            alert("No recipe history yet!");
            return;
        }

        const names = history.map(
            (meal, index) => `${index + 1}. ${meal.name}`
        ).join("\n");

        const choice = prompt(
            "Recently viewed recipes:\n" + names +
            "\n\nEnter a recipe number to open it:"
        );

        const index = Number(choice) - 1;

        if (Number.isInteger(index) && history[index]) {
            showMeal(history[index]);
        }
    }
);

document.getElementById("settingsBtn").addEventListener(
    "click",
    () => {
        alert(
            "What's For Dinner Settings\n\n" +
            "Available recipes: " + meals.length +
            "\nSaved favorites: " + favorites.length
        );
    }
);

document.getElementById("shareBtn").addEventListener(
    "click",
    async () => {
        const shareData = {
            title: currentMeal.name,
            text: currentMeal.description
        };

        if (navigator.share) {
            try {
                await navigator.share(shareData);
            } catch (error) {
                console.log("Sharing cancelled");
            }
        } else {
            alert(
                currentMeal.name + "\n" +
                currentMeal.description
            );
        }
    }
);

showMeal(getRandomMeal());