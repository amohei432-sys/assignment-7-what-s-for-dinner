// Images
var images = {
    carbonara: "img/carbonara.jpg",
    fatta: "img/fatta.jpg",
    greekSalad: "img/greek-salad.jpg",
    koshari: "img/koshari.jpg",
    molokhia: "img/molokhia.jpg",
    paella: "img/seafood-paella.png",
    shakshuka: "img/shakshuka.jpg",
    shawarma: "img/shawarma.png",
    pizza: "img/pizza-margherita.jpg",
    burger: "img/beef-burguer_1064331-290.avif"
};

// Recipes
var recipes = [
{ id: "carbonara", name: "Spaghetti Carbonara", description: "Creamy Italian spaghetti with crispy bacon", category: "Italian", difficulty: "Easy",
  prep: "15 min", cook: "20 min", servings: "3 people",
  ingredients: ["250g spaghetti","150g bacon","2 eggs","50g parmesan cheese","Black pepper","Salt"],
  instructions: ["Boil spaghetti in salted water.","Cook bacon until crispy.","Mix eggs with parmesan cheese.","Add spaghetti to the bacon.","Add egg mixture and mix well.","Serve immediately."],
  nutrition: ["Calories: 450 kcal","Protein: 20g","Carbohydrates: 55g","Fat: 18g"],
  tips: ["Use freshly grated parmesan.","Keep some pasta water.","Mix the sauce off the heat."] },
{ id: "fatta", name: "Egyptian Fatta", description: "Traditional Egyptian fatta with rice, crispy bread and tomato sauce", category: "Egyptian", difficulty: "Medium",
  prep: "20 min", cook: "40 min", servings: "4 people",
  ingredients: ["2 cups Egyptian rice","2 pieces baladi bread","500g boiled beef","3 garlic cloves","2 tablespoons vinegar","2 cups tomato sauce","2 tablespoons butter","Meat broth","Salt and pepper"],
  instructions: ["Cook the rice until soft.","Cut bread into small pieces.","Toast bread until crispy.","Prepare garlic with butter.","Add vinegar and tomato sauce.","Add meat broth to the bread.","Put rice over the bread.","Add tomato sauce on top.","Serve with boiled meat."],
  nutrition: ["Calories: 550 kcal","Protein: 30g","Carbohydrates: 65g","Fat: 20g"],
  tips: ["Use fresh baladi bread.","Make the bread crispy.","Add garlic sauce before serving."] },
{ id: "greekSalad", name: "Greek Salad", description: "Fresh Greek salad with feta cheese, olives and vegetables", category: "Mediterranean", difficulty: "Easy",
  prep: "15 min", cook: "0 min", servings: "2 people",
  ingredients: ["2 tomatoes","1 cucumber","1 red onion","1 green bell pepper","100g feta cheese","Black olives","2 tablespoons olive oil","1 tablespoon lemon juice","Dried oregano","Salt and pepper"],
  instructions: ["Wash all vegetables.","Cut tomatoes into medium pieces.","Slice cucumber and onion.","Cut green pepper into slices.","Add vegetables to a large bowl.","Add black olives.","Add feta cheese on top.","Mix olive oil with lemon juice.","Pour dressing over the salad.","Sprinkle oregano and serve."],
  nutrition: ["Calories: 250 kcal","Protein: 9g","Carbohydrates: 15g","Fat: 18g"],
  tips: ["Use fresh vegetables.","Use good quality feta cheese.","Add dressing before serving.","Serve chilled."] },
{ id: "koshari", name: "Egyptian Koshari", description: "Traditional Egyptian koshari with rice, lentils, pasta and crispy onions", category: "Egyptian", difficulty: "Medium",
  prep: "20 min", cook: "40 min", servings: "4 people",
  ingredients: ["1 cup Egyptian rice","1 cup brown lentils","1 cup small pasta","1 cup spaghetti","1 cup boiled chickpeas","2 onions","2 cups tomato sauce","4 garlic cloves","2 tablespoons vinegar","Cooking oil","Salt and pepper","Cumin"],
  instructions: ["Wash and cook the lentils.","Cook rice until soft.","Boil pasta in salted water.","Fry onions until crispy and golden.","Prepare tomato sauce with garlic.","Add vinegar and spices to the sauce.","Prepare garlic and vinegar dressing.","Put rice and lentils in a plate.","Add pasta and chickpeas.","Pour tomato sauce on top.","Finish with crispy onions and serve."],
  nutrition: ["Calories: 520 kcal","Protein: 18g","Carbohydrates: 85g","Fat: 12g"],
  tips: ["Fry onions until crispy.","Use fresh tomato sauce.","Serve with spicy shatta.","Add dakka for extra flavor."] },
{ id: "molokhia", name: "Egyptian Molokhia", description: "Traditional Egyptian molokhia with garlic and coriander", category: "Egyptian", difficulty: "Easy",
  prep: "15 min", cook: "25 min", servings: "4 people",
  ingredients: ["500g fresh or frozen molokhia","4 cups chicken broth","5 garlic cloves","2 tablespoons ghee","1 tablespoon dried coriander","Salt","Black pepper","Cooked chicken"],
  instructions: ["Heat the chicken broth in a pot.","Add molokhia to the hot broth.","Stir gently until well combined.","Crush the garlic cloves.","Heat ghee in a small pan.","Add garlic and coriander.","Cook until golden and fragrant.","Pour the garlic mixture over molokhia.","Stir gently and serve hot.","Serve with rice and chicken."],
  nutrition: ["Calories: 180 kcal","Protein: 12g","Carbohydrates: 10g","Fat: 11g"],
  tips: ["Do not boil molokhia for too long.","Use fresh garlic for better flavor.","Add coriander to the garlic mixture.","Serve with Egyptian rice."] },
{ id: "paella", name: "Seafood Paella", description: "Traditional Spanish rice with shrimp, mussels and delicious seafood", category: "Spanish", difficulty: "Medium",
  prep: "20 min", cook: "35 min", servings: "4 people",
  ingredients: ["2 cups short-grain rice","300g shrimp","200g mussels","200g squid","1 onion","2 garlic cloves","1 red bell pepper","3 cups seafood broth","1 teaspoon paprika","Saffron","2 tablespoons olive oil","Salt and pepper","Lemon slices"],
  instructions: ["Heat olive oil in a large pan.","Add chopped onion and garlic.","Add red bell pepper and cook.","Add paprika and saffron.","Add rice and mix well.","Pour in seafood broth.","Cook rice until partially tender.","Add shrimp, mussels and squid.","Cook until seafood is fully cooked.","Garnish with lemon slices and serve."],
  nutrition: ["Calories: 480 kcal","Protein: 32g","Carbohydrates: 55g","Fat: 14g"],
  tips: ["Use fresh seafood.","Do not stir rice too much.","Use saffron for authentic flavor.","Serve with fresh lemon."] },
{ id: "shakshuka", name: "Shakshuka", description: "Delicious eggs cooked in a rich tomato sauce with peppers and spices", category: "Middle Eastern", difficulty: "Easy",
  prep: "10 min", cook: "15 min", servings: "2 people",
  ingredients: ["4 eggs","3 fresh tomatoes","1 onion","1 green bell pepper","2 garlic cloves","2 tablespoons olive oil","1 teaspoon paprika","1/2 teaspoon cumin","Salt and black pepper","Fresh parsley"],
  instructions: ["Heat olive oil in a frying pan.","Add chopped onion and garlic.","Add green pepper and cook.","Add chopped tomatoes.","Add paprika, cumin, salt and pepper.","Cook until the tomato sauce thickens.","Make small spaces in the sauce.","Crack the eggs into the spaces.","Cover the pan until eggs are cooked.","Garnish with fresh parsley and serve."],
  nutrition: ["Calories: 280 kcal","Protein: 16g","Carbohydrates: 18g","Fat: 17g"],
  tips: ["Use fresh ripe tomatoes.","Cook sauce until thick.","Do not overcook the eggs.","Serve with fresh bread."] },
{ id: "shawarma", name: "Chicken Shawarma", description: "Juicy marinated chicken strips cooked with delicious Middle Eastern spices.", category: "Middle Eastern", difficulty: "Medium",
  prep: "20 min", cook: "20 min", servings: "3 people",
  ingredients: ["500g chicken breast","1/2 cup yogurt","2 tablespoons olive oil","2 garlic cloves","1 tablespoon lemon juice","1 teaspoon paprika","1 teaspoon cumin","Salt and black pepper","Pita bread"],
  instructions: ["Cut chicken into thin strips.","Mix yogurt, olive oil, garlic and lemon juice.","Add spices, salt and pepper.","Marinate chicken for 30 minutes.","Heat a frying pan.","Cook chicken until golden and fully cooked.","Serve with pita bread and garlic sauce."],
  nutrition: ["Calories: 350 kcal","Protein: 32g","Carbohydrates: 28g","Fat: 12g"],
  tips: ["Marinate chicken for better flavor.","Do not overcrowd the pan.","Serve with garlic sauce and pickles."] },
{ id: "pizza", name: "Margherita Pizza", description: "Classic Italian pizza with tomato sauce, mozzarella cheese and fresh basil.", category: "Italian", difficulty: "Medium",
  prep: "25 min", cook: "15 min", servings: "2 people",
  ingredients: ["1 pizza dough","1/2 cup tomato sauce","200g mozzarella cheese","2 fresh tomatoes","Fresh basil leaves","2 tablespoons olive oil","1/2 teaspoon oregano","Salt and black pepper"],
  instructions: ["Preheat oven to 220°C.","Roll out the pizza dough.","Spread tomato sauce over the dough.","Add mozzarella cheese.","Arrange tomato slices.","Sprinkle oregano.","Drizzle with olive oil.","Bake for 12-15 minutes.","Add fresh basil and serve."],
  nutrition: ["Calories: 320 kcal","Protein: 15g","Carbohydrates: 38g","Fat: 12g"],
  tips: ["Use fresh mozzarella cheese.","Preheat the oven properly.","Avoid adding too much sauce."] },
{ id: "burger", name: "Beef Burger", description: "Homemade beef burger with melted cheese, fresh lettuce and tomato.", category: "American", difficulty: "Easy",
  prep: "15 min", cook: "15 min", servings: "2 people",
  ingredients: ["300g ground beef","2 burger buns","2 cheese slices","2 lettuce leaves","1 tomato","1/2 onion","2 tablespoons mayonnaise","1 tablespoon ketchup","Salt and black pepper"],
  instructions: ["Season ground beef with salt and pepper.","Divide beef into two portions.","Shape each portion into a burger patty.","Heat a frying pan.","Cook patties until fully cooked.","Add cheese slices.","Toast the burger buns.","Add mayonnaise and ketchup.","Add lettuce, tomato and onion.","Place patties inside buns and serve."],
  nutrition: ["Calories: 450 kcal","Protein: 28g","Carbohydrates: 35g","Fat: 22g"],
  tips: ["Use fresh ground beef.","Do not press the burger while cooking.","Toast buns for extra flavor."] }
];

// App
var current = 0, currentTab = "ingredients";
var saved = JSON.parse(localStorage.getItem("saved") || "[]");
var $ = id => document.getElementById(id);
var fields = { foodName: "name", description: "description", difficulty: "difficulty", category: "category", prepTime: "prep", cookTime: "cook", servings: "servings" };

function displayRecipe(i) {
    var r = recipes[i];
    console.log("Current Recipe:", r.name);
    for (var id in fields) $(id).textContent = r[fields[id]];
    $("foodImage").src = images[r.id];
    showTab(currentTab);
    updateBookmark();
}

function changeRecipe() {
    var n;
    do { n = Math.floor(Math.random() * recipes.length); } while (n === current);
    current = n;
    currentTab = "ingredients";
    console.log("New Recipe Number:", current);
    displayRecipe(n);
}

function showTab(tab) {
    currentTab = tab;
    $("recipeContent").innerHTML = "<ol class='list-unstyled'>" +
        recipes[current][tab].map((t, i) => `<li><span class='number'>${i + 1}</span>${t}</li>`).join("") + "</ol>";
    document.querySelectorAll(".tab-btn").forEach(b => b.classList.toggle("active", b.dataset.tab === tab));
}

function updateBookmark() {
    var on = saved.includes(recipes[current].name);
    $("bookmarkBtn").classList.toggle("saved", on);
    $("bookmarkBtn").innerHTML = `<i class="fa-${on ? "solid" : "regular"} fa-bookmark"></i>`;
}

function toggleBookmark() {
    var n = recipes[current].name;
    saved = saved.includes(n) ? saved.filter(x => x !== n) : [...saved, n];
    localStorage.setItem("saved", JSON.stringify(saved));
    updateBookmark();
}

function shareRecipe() {
    var r = recipes[current], text = r.name + " - " + r.description;
    if (navigator.share) navigator.share({ title: r.name, text: text });
    else navigator.clipboard.writeText(text).then(() => alert("Recipe copied!"));
}

displayRecipe(current);
console.log("Website Loaded Successfully!");
