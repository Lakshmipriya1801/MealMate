/* =========================
   GENERATE MEAL PLAN
========================= */

function generatePlan() {

    let food =
        document.getElementById("foodType").value;

    let cuisine =
        document.getElementById("cuisine").value;

    let budget =
        document.getElementById("budget").value;

    let time =
        document.getElementById("time").value;


    localStorage.setItem("food", food);

    localStorage.setItem("cuisine", cuisine);

    localStorage.setItem("budget", budget);

    localStorage.setItem("time", time);


    window.location.href = "meal-plan.html";
}


/* =========================
   SHOW MEAL PLAN
========================= */

let mealList =
    document.getElementById("mealList");


if (mealList) {

    let food =
        localStorage.getItem("food")
        || "Vegetarian";

    let cuisine =
        localStorage.getItem("cuisine")
        || "South Indian";

    let budget =
        localStorage.getItem("budget")
        || "200";


    document.getElementById("preferences").innerText =
        food +
        " • " +
        cuisine +
        " • Daily budget ₹" +
        budget;


    /* South Indian */

    if (cuisine === "South Indian") {

        mealList.innerHTML = `

            <div class="meal-card">

                <div class="meal-top">

                    <span class="meal-day">
                        MONDAY
                    </span>

                    <h2>
                        Idli & Sambar
                    </h2>

                </div>

                <div class="meal-content">

                    <h3>
                        🌅 Breakfast
                    </h3>

                    <p class="meal-info">
                        ₹40 • 20 minutes
                    </p>

                    <button
                        class="favorite"
                        onclick="favorite(this)">

                        ♡ Add to Favorite

                    </button>

                </div>

            </div>


            <div class="meal-card">

                <div class="meal-top">

                    <span class="meal-day">
                        TUESDAY
                    </span>

                    <h2>
                        Lemon Rice
                    </h2>

                </div>

                <div class="meal-content">

                    <h3>
                        ☀️ Lunch
                    </h3>

                    <p class="meal-info">
                        ₹50 • 20 minutes
                    </p>

                    <button
                        class="favorite"
                        onclick="favorite(this)">

                        ♡ Add to Favorite

                    </button>

                </div>

            </div>


            <div class="meal-card">

                <div class="meal-top">

                    <span class="meal-day">
                        WEDNESDAY
                    </span>

                    <h2>
                        Vegetable Dosa
                    </h2>

                </div>

                <div class="meal-content">

                    <h3>
                        🌙 Dinner
                    </h3>

                    <p class="meal-info">
                        ₹60 • 25 minutes
                    </p>

                    <button
                        class="favorite"
                        onclick="favorite(this)">

                        ♡ Add to Favorite

                    </button>

                </div>

            </div>

        `;

    }


    /* North Indian */

    else if (cuisine === "North Indian") {

        mealList.innerHTML = `

            <div class="meal-card">

                <div class="meal-top">

                    <span class="meal-day">
                        MONDAY
                    </span>

                    <h2>
                        Poha
                    </h2>

                </div>

                <div class="meal-content">

                    <h3>
                        🌅 Breakfast
                    </h3>

                    <p class="meal-info">
                        ₹40 • 15 minutes
                    </p>

                    <button
                        class="favorite"
                        onclick="favorite(this)">

                        ♡ Add to Favorite

                    </button>

                </div>

            </div>


            <div class="meal-card">

                <div class="meal-top">

                    <span class="meal-day">
                        TUESDAY
                    </span>

                    <h2>
                        Rajma Rice
                    </h2>

                </div>

                <div class="meal-content">

                    <h3>
                        ☀️ Lunch
                    </h3>

                    <p class="meal-info">
                        ₹80 • 30 minutes
                    </p>

                    <button
                        class="favorite"
                        onclick="favorite(this)">

                        ♡ Add to Favorite

                    </button>

                </div>

            </div>


            <div class="meal-card">

                <div class="meal-top">

                    <span class="meal-day">
                        WEDNESDAY
                    </span>

                    <h2>
                        Paneer Roti
                    </h2>

                </div>

                <div class="meal-content">

                    <h3>
                        🌙 Dinner
                    </h3>

                    <p class="meal-info">
                        ₹100 • 30 minutes
                    </p>

                    <button
                        class="favorite"
                        onclick="favorite(this)">

                        ♡ Add to Favorite

                    </button>

                </div>

            </div>

        `;

    }


    /* Chinese */

    else {

        mealList.innerHTML = `

            <div class="meal-card">

                <div class="meal-top">

                    <span class="meal-day">
                        MONDAY
                    </span>

                    <h2>
                        Vegetable Noodles
                    </h2>

                </div>

                <div class="meal-content">

                    <h3>
                        🍜 Lunch
                    </h3>

                    <p class="meal-info">
                        ₹90 • 25 minutes
                    </p>

                    <button
                        class="favorite"
                        onclick="favorite(this)">

                        ♡ Add to Favorite

                    </button>

                </div>

            </div>


            <div class="meal-card">

                <div class="meal-top">

                    <span class="meal-day">
                        TUESDAY
                    </span>

                    <h2>
                        Fried Rice
                    </h2>

                </div>

                <div class="meal-content">

                    <h3>
                        🍚 Lunch
                    </h3>

                    <p class="meal-info">
                        ₹100 • 30 minutes
                    </p>

                    <button
                        class="favorite"
                        onclick="favorite(this)">

                        ♡ Add to Favorite

                    </button>

                </div>

            </div>

        `;

    }


    /* Weekly budget */

    let weekly =
        Number(budget) * 7;

    document.getElementById(
        "totalBudget"
    ).innerText =
        "₹" + weekly;

}


/* =========================
   FAVORITE
========================= */

function favorite(button) {

    button.innerText =
        "♥ Added to Favorites";

}