const foodItems = [
    {
        name: "Chicken Teriyaki Bowl",
        restaurant: "Campus Cafe",
        price: 12.50,
        calories: 550,
        protein: 32,
        carbohydrates: 65,
        fat: 16
    },

    {
        name: "Salmon Sushi Roll",
        restaurant: "Sakura Kitchen",
        price: 10.00,
        calories: 420,
        protein: 24,
        carbohydrates: 55,
        fat: 12
    },

    {
        name: "Classic Beef Burger",
        restaurant: "Corner Burger",
        price: 15.00,
        calories: 680,
        protein: 35,
        carbohydrates: 48,
        fat: 34
    },

    {
        name: "Yoghurt Granola Bowl",
        restaurant: "Daily Grind Cafe",
        price: 8.50,
        calories: 320,
        protein: 15,
        carbohydrates: 42,
        fat: 10
    }
];

const foodGrid = document.getElementById("foodGrid");
const nutritionDialog = document.getElementById("nutritionDialog");


function displayFoodItems() {

    foodGrid.replaceChildren();

    foodItems.forEach(function(food, index) {

        const card = document.createElement("div");
        card.className = "food-card";

        const name = document.createElement("h3");
        name.textContent = food.name;

        const restaurant = document.createElement("p");
        restaurant.textContent = food.restaurant;

        const price = document.createElement("p");
        price.className = "food-price";
        price.textContent = "$" + food.price.toFixed(2);

        const button = document.createElement("button");
        button.type = "button";
        button.className = "nutrition-button";
        button.textContent = "View nutrition";

        button.addEventListener("click", function() {
            showNutrition(index);
        });

        card.append(name, restaurant, price, button);

        foodGrid.appendChild(card);

    });
}

function showNutrition(index) {

    const food = foodItems[index];

    if (!food) {
        return;
    }

    document.getElementById("nutritionName").textContent =
        food.name;

    document.getElementById("nutritionRestaurant").textContent =
        "Available at " + food.restaurant;

    document.getElementById("nutritionCalories").textContent =
        food.calories + " kcal";

    document.getElementById("nutritionProtein").textContent =
        food.protein + " g";

    document.getElementById("nutritionCarbs").textContent =
        food.carbohydrates + " g";

    document.getElementById("nutritionFat").textContent =
        food.fat + " g";

    nutritionDialog.showModal();
}

function closeNutrition() {
    nutritionDialog.close();
}

document.getElementById("closeDialog")
    .addEventListener("click", closeNutrition);

document.getElementById("doneButton")
    .addEventListener("click", closeNutrition);

displayFoodItems();
