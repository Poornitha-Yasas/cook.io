/**
 * @license MIT
 * @copyright 2026 Poornitha Yasas
 * @author Poornitha Yasas <https://github.com/Poornitha-Yasas>
 */

"use strict";

/**
 * Curated culinary dataset formatted to match the Edamam Recipes v2 schema
 * so the application works 100% reliably out-of-the-box with or without API keys.
 */

const buildRecipe = ({
  id,
  label,
  image,
  source,
  totalTime,
  servings,
  calories,
  cuisineType,
  mealType,
  dishType,
  dietLabels = [],
  healthLabels = [],
  ingredientLines = [],
  instructions = [],
  nutrition = {}
}) => ({
  recipe: {
    uri: `http://www.edamam.com/ontologies/edamam.owl#recipe_${id}`,
    label,
    image,
    images: {
      LARGE: { url: image, width: 800, height: 600 },
      REGULAR: { url: image, width: 600, height: 450 },
      SMALL: { url: image, width: 400, height: 300 },
      THUMBNAIL: { url: image, width: 200, height: 150 }
    },
    source,
    totalTime,
    yield: servings,
    calories,
    cuisineType,
    mealType,
    dishType,
    dietLabels,
    healthLabels,
    ingredientLines,
    ingredients: ingredientLines.map(text => ({ text })),
    instructions,
    totalNutrients: {
      PROCNT: { label: "Protein", quantity: nutrition.protein ?? 18, unit: "g" },
      CHOCDF: { label: "Carbs", quantity: nutrition.carbs ?? 42, unit: "g" },
      FAT: { label: "Fat", quantity: nutrition.fat ?? 16, unit: "g" },
      FIBTG: { label: "Fiber", quantity: nutrition.fiber ?? 6, unit: "g" }
    }
  }
});

export const CURATED_RECIPES = [
  // ===================== BREAKFAST (6) =====================
  buildRecipe({
    id: "avocado-poached-egg-sourdough",
    label: "Smashed Avocado & Poached Egg Sourdough Toast",
    image: "https://images.unsplash.com/photo-1525351484163-7529414344d8?auto=format&fit=crop&w=900&q=80",
    source: "Cook.io Test Kitchen",
    totalTime: 15,
    servings: 2,
    calories: 420,
    cuisineType: ["american", "mediterranean"],
    mealType: ["breakfast", "brunch"],
    dishType: ["sandwiches", "bread"],
    dietLabels: ["Balanced", "High-Fiber"],
    healthLabels: ["Vegetarian", "Peanut-Free", "Tree-Nut-Free", "Soy-Free", "Alcohol-Free", "Dairy-Free", "Sugar-Conscious"],
    ingredientLines: [
      "2 thick slices country sourdough bread",
      "1 ripe Hass avocado, halved and pitted",
      "2 large pasture-raised eggs",
      "1 tbsp fresh lemon juice",
      "1 tsp white wine vinegar (for poaching)",
      "0.5 tsp crushed red chili flakes",
      "2 tbsp fresh microgreens or chives",
      "0.5 tsp flaky sea salt and cracked black pepper"
    ],
    instructions: [
      "Bring a medium saucepan of water to a gentle simmer and stir in the white wine vinegar.",
      "Toast the sourdough slices until deeply golden and crisp around the edges.",
      "Mash the avocado in a small bowl with lemon juice, flaky salt, and black pepper until chunky-smooth.",
      "Crack each egg into a ramekin, swirl the simmering water gently, and slide eggs in; poach for 3 minutes until whites are set and yolks remain runny.",
      "Spread smashed avocado generously over warm toast, top with poached eggs, chili flakes, and microgreens. Serve immediately."
    ],
    nutrition: { protein: 18, carbs: 36, fat: 24, fiber: 10 }
  }),
  buildRecipe({
    id: "fluffy-blueberry-ricotta-pancakes",
    label: "Lemon Ricotta Pancakes with Wild Blueberries",
    image: "https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?auto=format&fit=crop&w=900&q=80",
    source: "Sunday Morning Table",
    totalTime: 25,
    servings: 4,
    calories: 480,
    cuisineType: ["american", "italian"],
    mealType: ["breakfast", "brunch"],
    dishType: ["pancake", "breakfast"],
    dietLabels: ["Balanced"],
    healthLabels: ["Vegetarian", "Peanut-Free", "Tree-Nut-Free", "Soy-Free", "Alcohol-Free"],
    ingredientLines: [
      "1.5 cups all-purpose flour",
      "1 cup whole-milk ricotta cheese",
      "0.75 cup whole milk",
      "3 large eggs, separated",
      "2 tbsp granulated sugar",
      "1 tbsp freshly grated lemon zest",
      "2 tsp baking powder",
      "1 cup fresh wild blueberries",
      "2 tbsp unsalted butter for the griddle",
      "4 tbsp pure maple syrup for serving"
    ],
    instructions: [
      "Whisk together ricotta, milk, egg yolks, sugar, and lemon zest until silky.",
      "Fold in the flour, baking powder, and a pinch of salt until just combined.",
      "Whip the egg whites to soft peaks and gently fold into the batter to keep it cloud-light.",
      "Heat a buttered skillet over medium-low heat, ladle 1/3 cup portions, scatter blueberries on top, and cook 2-3 minutes per side until puffed and golden.",
      "Stack warm pancakes and drizzle with pure maple syrup."
    ],
    nutrition: { protein: 16, carbs: 58, fat: 19, fiber: 4 }
  }),
  buildRecipe({
    id: "shakshuka-spiced-tomato-eggs",
    label: "Skillet Shakshuka with Feta & Fresh Herbs",
    image: "https://images.unsplash.com/photo-1590412200988-a436970781fa?auto=format&fit=crop&w=900&q=80",
    source: "Levant Kitchen",
    totalTime: 30,
    servings: 4,
    calories: 360,
    cuisineType: ["middle eastern", "mediterranean"],
    mealType: ["breakfast", "brunch", "lunch"],
    dishType: ["main course", "egg"],
    dietLabels: ["High-Protein", "Low-Carb"],
    healthLabels: ["Vegetarian", "Gluten-Free", "Wheat-Free", "Peanut-Free", "Tree-Nut-Free", "Soy-Free", "Mediterranean", "Alcohol-Free", "Keto-Friendly"],
    ingredientLines: [
      "2 tbsp extra-virgin olive oil",
      "1 large yellow onion, finely diced",
      "1 red bell pepper, diced",
      "4 cloves garlic, minced",
      "1 tsp ground cumin",
      "1 tsp smoked paprika",
      "1 can (28 oz) crushed San Marzano tomatoes",
      "6 large eggs",
      "0.5 cup crumbled sheep's milk feta",
      "0.25 cup chopped fresh cilantro and parsley"
    ],
    instructions: [
      "Warm olive oil in a wide cast-iron skillet over medium heat. Saute onion and red bell pepper for 6 minutes until softened.",
      "Add garlic, cumin, smoked paprika, and a pinch of cayenne; stir for 1 minute until fragrant.",
      "Pour in crushed tomatoes, season with salt and pepper, and simmer 10 minutes until thickened.",
      "Make 6 shallow wells in the sauce, crack an egg into each well, cover, and cook 5-7 minutes until whites are set.",
      "Scatter crumbled feta and fresh herbs over the skillet and serve hot with warm pita."
    ],
    nutrition: { protein: 22, carbs: 18, fat: 22, fiber: 5 }
  }),
  buildRecipe({
    id: "japanese-souffle-matcha-oat-bowl",
    label: "Warm Cinnamon Berry & Almond Butter Oatmeal",
    image: "https://images.unsplash.com/photo-1517673132405-a56a62b18caf?auto=format&fit=crop&w=900&q=80",
    source: "Wholesome Pantry",
    totalTime: 12,
    servings: 2,
    calories: 340,
    cuisineType: ["american", "nordic"],
    mealType: ["breakfast"],
    dishType: ["cereals"],
    dietLabels: ["High-Fiber", "Low-Sodium"],
    healthLabels: ["Vegan", "Vegetarian", "Dairy-Free", "Egg-Free", "Soy-Free", "Peanut-Free", "Alcohol-Free", "No-oil-added"],
    ingredientLines: [
      "1 cup rolled oats",
      "2 cups unsweetened almond milk",
      "1 tsp ground Ceylon cinnamon",
      "1 tbsp chia seeds",
      "2 tbsp roasted almond butter",
      "1 cup mixed fresh raspberries and blackberries",
      "1 tbsp maple syrup"
    ],
    instructions: [
      "Combine rolled oats, almond milk, cinnamon, chia seeds, and a pinch of salt in a saucepan.",
      "Simmer over medium-low heat for 7-8 minutes, stirring occasionally, until creamy.",
      "Divide into warmed bowls and swirl in roasted almond butter.",
      "Top with fresh berries and a light drizzle of maple syrup."
    ],
    nutrition: { protein: 12, carbs: 46, fat: 13, fiber: 11 }
  }),
  buildRecipe({
    id: "french-brioche-french-toast",
    label: "Caramelized Vanilla Brioche French Toast",
    image: "https://images.unsplash.com/photo-1484723091739-30a097e8f929?auto=format&fit=crop&w=900&q=80",
    source: "Bistro Lumiere",
    totalTime: 20,
    servings: 4,
    calories: 460,
    cuisineType: ["french"],
    mealType: ["breakfast", "brunch"],
    dishType: ["bread", "desserts"],
    dietLabels: ["Balanced"],
    healthLabels: ["Vegetarian", "Peanut-Free", "Tree-Nut-Free", "Soy-Free", "Alcohol-Free"],
    ingredientLines: [
      "8 thick slices day-old brioche bread",
      "4 large eggs",
      "1 cup heavy cream or half-and-half",
      "2 tsp pure vanilla bean paste",
      "2 tbsp brown sugar",
      "0.5 tsp freshly grated nutmeg",
      "3 tbsp unsalted butter",
      "1 cup fresh sliced strawberries"
    ],
    instructions: [
      "Whisk eggs, cream, vanilla bean paste, brown sugar, and nutmeg in a shallow baking dish.",
      "Dip each brioche slice into the custard for 20 seconds per side so it absorbs without falling apart.",
      "Melt butter in a large nonstick skillet over medium heat and sear slices 3 minutes per side until caramelized and golden.",
      "Serve warm topped with fresh strawberries and a dusting of powdered sugar."
    ],
    nutrition: { protein: 14, carbs: 49, fat: 23, fiber: 3 }
  }),
  buildRecipe({
    id: "masala-dosa-breakfast-crepe",
    label: "Crispy Masala Dosa with Spiced Potato Filling",
    image: "https://images.unsplash.com/photo-1668236543090-82eba5ee5976?auto=format&fit=crop&w=900&q=80",
    source: "Spice Route Kitchen",
    totalTime: 35,
    servings: 4,
    calories: 380,
    cuisineType: ["indian", "asian"],
    mealType: ["breakfast", "lunch"],
    dishType: ["main course", "pancake"],
    dietLabels: ["Low-Fat", "High-Fiber"],
    healthLabels: ["Vegan", "Vegetarian", "Gluten-Free", "Wheat-Free", "Dairy-Free", "Egg-Free", "Peanut-Free", "Soy-Free", "Alcohol-Free"],
    ingredientLines: [
      "2 cups fermented rice and lentil dosa batter",
      "3 medium Yukon gold potatoes, boiled and coarsely mashed",
      "1 medium red onion, thinly sliced",
      "1 tsp black mustard seeds",
      "10 fresh curry leaves",
      "0.5 tsp ground turmeric",
      "2 green chilies, finely sliced",
      "2 tbsp neutral oil or ghee"
    ],
    instructions: [
      "Heat 1 tbsp oil in a skillet, pop the mustard seeds, and sizzle curry leaves and green chilies for 30 seconds.",
      "Saute onions until translucent, stir in turmeric, then fold in mashed potatoes and salt; keep warm.",
      "Heat a flat cast-iron tawa over medium-high heat, pour a ladle of batter in the center, and swirl outward into a thin crepe.",
      "Drizzle edges with oil and cook until crisp and golden brown.",
      "Spoon spiced potato filling into the center, fold over, and serve immediately with coconut chutney."
    ],
    nutrition: { protein: 11, carbs: 64, fat: 9, fiber: 7 }
  }),

  // ===================== LUNCH (6) =====================
  buildRecipe({
    id: "mediterranean-grilled-chicken-bowl",
    label: "Mediterranean Herb Chicken & Quinoa Power Bowl",
    image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=900&q=80",
    source: "Sunlit Kitchen",
    totalTime: 28,
    servings: 4,
    calories: 510,
    cuisineType: ["mediterranean"],
    mealType: ["lunch", "dinner"],
    dishType: ["salad", "main course"],
    dietLabels: ["High-Protein", "High-Fiber", "Balanced"],
    healthLabels: ["Gluten-Free", "Wheat-Free", "Egg-Free", "Peanut-Free", "Tree-Nut-Free", "Soy-Free", "Mediterranean", "Alcohol-Free", "Pork-Free", "Red-Meat-Free"],
    ingredientLines: [
      "1.5 lbs boneless skinless chicken breast",
      "1 cup tri-color quinoa, rinsed",
      "1 English cucumber, diced",
      "1 cup cherry tomatoes, halved",
      "0.5 cup Kalamata olives, pitted",
      "0.5 cup crumbled feta cheese",
      "3 tbsp extra-virgin olive oil",
      "2 tbsp fresh lemon juice",
      "1 tsp dried oregano and 2 cloves minced garlic"
    ],
    instructions: [
      "Cook quinoa in 2 cups salted water for 15 minutes until fluffy, then let cool slightly.",
      "Toss chicken with 1 tbsp olive oil, garlic, oregano, salt, and pepper. Grill or pan-sear 6 minutes per side until juicy and charred; rest 5 minutes then slice.",
      "Whisk remaining olive oil with lemon juice and a pinch of oregano for the dressing.",
      "Arrange quinoa, cucumber, tomatoes, olives, feta, and sliced chicken in bowls and drizzle with lemon-herb dressing."
    ],
    nutrition: { protein: 42, carbs: 38, fat: 21, fiber: 7 }
  }),
  buildRecipe({
    id: "spicy-miso-ramen-soft-egg",
    label: "Rich Spicy Miso Ramen with Jammy Soft Egg",
    image: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&w=900&q=80",
    source: "Tokyo Noodle Bar",
    totalTime: 30,
    servings: 2,
    calories: 540,
    cuisineType: ["japanese", "asian"],
    mealType: ["lunch", "dinner"],
    dishType: ["soup", "main course"],
    dietLabels: ["High-Protein", "Balanced"],
    healthLabels: ["Dairy-Free", "Peanut-Free", "Tree-Nut-Free", "Alcohol-Free", "Red-Meat-Free"],
    ingredientLines: [
      "2 packs fresh ramen noodles",
      "4 cups rich chicken or vegetable dashi broth",
      "3 tbsp red miso paste",
      "1 tbsp toasted sesame oil",
      "1 tbsp chili crisp or doubanjiang",
      "3 cloves garlic and 1 tbsp fresh grated ginger",
      "2 soft-boiled eggs (6.5 minutes)",
      "2 baby bok choy, halved",
      "2 scallions, thinly sliced, plus toasted sesame seeds"
    ],
    instructions: [
      "Saute garlic and ginger in toasted sesame oil for 1 minute, then stir in miso paste and chili crisp until aromatic.",
      "Whisk in the hot broth and simmer gently for 10 minutes without boiling.",
      "Blanch bok choy in the broth for 2 minutes; boil ramen noodles separately according to package directions.",
      "Divide noodles into deep bowls, ladle piping-hot spicy miso broth over top, and garnish with halved jammy eggs, bok choy, scallions, and sesame seeds."
    ],
    nutrition: { protein: 28, carbs: 62, fat: 19, fiber: 6 }
  }),
  buildRecipe({
    id: "french-nicoise-seared-tuna-salad",
    label: "Classic French Salad Nicoise with Seared Tuna",
    image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=900&q=80",
    source: "Provence Table",
    totalTime: 25,
    servings: 4,
    calories: 410,
    cuisineType: ["french", "mediterranean"],
    mealType: ["lunch"],
    dishType: ["salad"],
    dietLabels: ["High-Protein", "Low-Carb"],
    healthLabels: ["Pescatarian", "Gluten-Free", "Wheat-Free", "Dairy-Free", "Peanut-Free", "Tree-Nut-Free", "Soy-Free", "Mediterranean", "Alcohol-Free", "Pork-Free", "Red-Meat-Free"],
    ingredientLines: [
      "1 lb sushi-grade ahi tuna steak",
      "8 oz haricots verts (French green beans), trimmed",
      "12 oz baby fingerling potatoes, halved",
      "4 hard-boiled eggs, quartered",
      "1 cup cherry tomatoes, halved",
      "0.5 cup Nicoise olives",
      "1 head butter lettuce",
      "3 tbsp extra-virgin olive oil, 1 tbsp Dijon mustard, 1 tbsp red wine vinegar"
    ],
    instructions: [
      "Boil fingerling potatoes in salted water for 12 minutes; add haricots verts for the final 3 minutes, then drain and shock in ice water.",
      "Season tuna with salt and cracked pepper; sear in a hot oiled skillet for 90 seconds per side for a rosy center, then slice.",
      "Whisk olive oil, Dijon mustard, and red wine vinegar into a silky vinaigrette.",
      "Arrange lettuce, potatoes, beans, tomatoes, eggs, olives, and seared tuna on a platter and spoon vinaigrette over top."
    ],
    nutrition: { protein: 36, carbs: 24, fat: 19, fiber: 6 }
  }),
  buildRecipe({
    id: "thai-basil-chicken-stir-fry",
    label: "Pad Kra Pao — Thai Chili Basil Chicken Stir-Fry",
    image: "https://images.unsplash.com/photo-1562967916-eb82221dfb92?auto=format&fit=crop&w=900&q=80",
    source: "Bangkok Street Eats",
    totalTime: 18,
    servings: 4,
    calories: 450,
    cuisineType: ["south east asian", "asian"],
    mealType: ["lunch", "dinner"],
    dishType: ["main course"],
    dietLabels: ["High-Protein", "Low-Fat"],
    healthLabels: ["Dairy-Free", "Peanut-Free", "Tree-Nut-Free", "Alcohol-Free", "Pork-Free", "Red-Meat-Free"],
    ingredientLines: [
      "1.25 lbs ground chicken",
      "5 cloves garlic, finely chopped",
      "3 Thai bird's eye chilies, minced",
      "2 tbsp oyster sauce",
      "1.5 tbsp soy sauce",
      "1 tbsp fish sauce",
      "1 tsp palm or brown sugar",
      "1.5 cups fresh Thai holy basil leaves",
      "4 cups steamed jasmine rice for serving"
    ],
    instructions: [
      "Mix oyster sauce, soy sauce, fish sauce, and sugar in a small bowl.",
      "Heat a wok over high heat with 1 tbsp neutral oil; stir-fry garlic and chilies for 20 seconds.",
      "Add ground chicken, breaking it up, and cook 4-5 minutes until lightly caramelized.",
      "Pour in the sauce mixture, toss for 1 minute, turn off the heat, and fold in fresh Thai basil leaves until wilted.",
      "Serve immediately over steamed jasmine rice with a crispy fried egg on top if desired."
    ],
    nutrition: { protein: 34, carbs: 48, fat: 12, fiber: 2 }
  }),
  buildRecipe({
    id: "caprese-pesto-ciabatta-panini",
    label: "Heirloom Tomato, Mozzarella & Basil Pesto Panini",
    image: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?auto=format&fit=crop&w=900&q=80",
    source: "Trattoria Verde",
    totalTime: 15,
    servings: 2,
    calories: 490,
    cuisineType: ["italian"],
    mealType: ["lunch"],
    dishType: ["sandwiches"],
    dietLabels: ["Balanced"],
    healthLabels: ["Vegetarian", "Egg-Free", "Soy-Free", "Peanut-Free", "Alcohol-Free"],
    ingredientLines: [
      "2 crusty ciabatta rolls, sliced horizontally",
      "4 tbsp fresh Genovese basil pesto",
      "6 oz fresh buffalo mozzarella, sliced",
      "1 large heirloom tomato, sliced thick",
      "1 tbsp aged balsamic glaze",
      "1 handful baby arugula",
      "1 tbsp extra-virgin olive oil"
    ],
    instructions: [
      "Spread basil pesto generously on the cut sides of both ciabatta rolls.",
      "Layer fresh mozzarella, heirloom tomato slices, a pinch of sea salt, and drizzle with balsamic glaze.",
      "Brush the outside of the bread lightly with olive oil and press in a panini grill or weighted skillet for 4-5 minutes until crisp and melty.",
      "Tuck fresh arugula inside just before slicing diagonally and serving."
    ],
    nutrition: { protein: 22, carbs: 44, fat: 25, fiber: 4 }
  }),
  buildRecipe({
    id: "french-croque-monsieur-gruyere",
    label: "Golden Parisian Croque Monsieur with Gruyere",
    image: "https://images.unsplash.com/photo-1550507992-eb63ffee0847?auto=format&fit=crop&w=900&q=80",
    source: "Cafe de Flore Style",
    totalTime: 22,
    servings: 2,
    calories: 560,
    cuisineType: ["french"],
    mealType: ["lunch", "brunch"],
    dishType: ["sandwiches"],
    dietLabels: ["High-Protein"],
    healthLabels: ["Peanut-Free", "Tree-Nut-Free", "Soy-Free", "Alcohol-Free"],
    ingredientLines: [
      "4 slices artisan pain de mie or sourdough",
      "6 oz shaved French jambon (ham)",
      "1.5 cups freshly grated Gruyere cheese",
      "2 tsp Dijon mustard",
      "2 tbsp unsalted butter",
      "2 tbsp all-purpose flour",
      "1 cup warm whole milk",
      "1 pinch freshly grated nutmeg"
    ],
    instructions: [
      "Make a quick bechamel: melt butter in a small saucepan, whisk in flour for 1 minute, slowly whisk in warm milk until thick, and season with nutmeg and salt.",
      "Spread Dijon mustard on two bread slices, layer with ham and half the Gruyere, and close the sandwiches.",
      "Spoon bechamel over the top of each sandwich and pile on the remaining Gruyere.",
      "Broil for 4-5 minutes until bubbling and deeply spotted golden brown. Serve hot."
    ],
    nutrition: { protein: 35, carbs: 38, fat: 29, fiber: 2 }
  }),

  // ===================== DINNER (8) =====================
  buildRecipe({
    id: "creamy-butter-chicken-murgh-makhani",
    label: "Velvety Butter Chicken (Murgh Makhani) with Naan",
    image: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?auto=format&fit=crop&w=900&q=80",
    source: "Delhi Royal Kitchen",
    totalTime: 45,
    servings: 4,
    calories: 580,
    cuisineType: ["indian", "asian"],
    mealType: ["dinner"],
    dishType: ["main course"],
    dietLabels: ["High-Protein"],
    healthLabels: ["Gluten-Free", "Wheat-Free", "Egg-Free", "Peanut-Free", "Soy-Free", "Alcohol-Free", "Pork-Free", "Red-Meat-Free"],
    ingredientLines: [
      "1.5 lbs boneless chicken thighs, cut into bite-size pieces",
      "0.5 cup plain Greek yogurt",
      "2 tbsp garam masala, divided",
      "3 tbsp unsalted butter",
      "1 large onion, finely chopped",
      "4 cloves garlic and 1 tbsp fresh grated ginger",
      "14 oz crushed tomatoes",
      "0.5 cup heavy cream",
      "1 tsp Kashmiri red chili powder and 1 tbsp dried fenugreek leaves (kasuri methi)"
    ],
    instructions: [
      "Marinate chicken thighs in yogurt, 1 tbsp garam masala, chili powder, and salt for at least 20 minutes.",
      "Sear marinated chicken in 1 tbsp butter over high heat until lightly charred on the edges; set aside.",
      "In the same pan, melt remaining butter, saute onion until golden, then add garlic, ginger, and remaining garam masala.",
      "Pour in crushed tomatoes and simmer 12 minutes; blend until velvety smooth.",
      "Return chicken to the sauce, stir in heavy cream and crushed fenugreek leaves, and simmer 8 minutes. Serve with warm garlic naan or basmati rice."
    ],
    nutrition: { protein: 38, carbs: 16, fat: 40, fiber: 3 }
  }),
  buildRecipe({
    id: "french-coq-au-vin-burgundy",
    label: "Classic French Coq au Vin with Pearl Onions",
    image: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=900&q=80",
    source: "Maison Bourgogne",
    totalTime: 75,
    servings: 4,
    calories: 620,
    cuisineType: ["french"],
    mealType: ["dinner"],
    dishType: ["main course"],
    dietLabels: ["High-Protein", "Low-Carb"],
    healthLabels: ["Gluten-Free", "Wheat-Free", "Egg-Free", "Peanut-Free", "Tree-Nut-Free", "Soy-Free"],
    ingredientLines: [
      "2.5 lbs bone-in, skin-on chicken thighs and drumsticks",
      "2 cups dry Pinot Noir or Burgundy red wine",
      "1.5 cups chicken stock",
      "8 oz cremini mushrooms, quartered",
      "1 cup peeled pearl onions",
      "2 carrots, cut into thick coins",
      "4 cloves garlic, smashed",
      "3 sprigs fresh thyme and 2 bay leaves",
      "2 tbsp unsalted butter and 2 tbsp tomato paste"
    ],
    instructions: [
      "Season chicken generously and sear skin-side down in a Dutch oven until deeply golden; transfer to a plate.",
      "Saute pearl onions, carrots, and mushrooms in the drippings for 6 minutes, then stir in garlic and tomato paste.",
      "Deglaze with red wine, scraping up browned bits, then add chicken stock, thyme, and bay leaves.",
      "Nestle chicken back in, cover, and braise on low heat for 45 minutes until fall-off-the-bone tender.",
      "Swirl in cold butter to glaze the sauce and serve with creamy mashed potatoes."
    ],
    nutrition: { protein: 46, carbs: 18, fat: 31, fiber: 4 }
  }),
  buildRecipe({
    id: "tuscan-garlic-butter-salmon",
    label: "Pan-Seared Tuscan Salmon with Spinach & Sun-Dried Tomatoes",
    image: "https://images.unsplash.com/photo-1467003909585-2f8a72700288?auto=format&fit=crop&w=900&q=80",
    source: "Coastal Italian Kitchen",
    totalTime: 25,
    servings: 4,
    calories: 520,
    cuisineType: ["italian", "mediterranean"],
    mealType: ["dinner"],
    dishType: ["main course"],
    dietLabels: ["High-Protein", "Low-Carb"],
    healthLabels: ["Pescatarian", "Gluten-Free", "Wheat-Free", "Egg-Free", "Peanut-Free", "Tree-Nut-Free", "Soy-Free", "Keto-Friendly", "Alcohol-Free", "Pork-Free", "Red-Meat-Free"],
    ingredientLines: [
      "4 wild-caught salmon fillets (6 oz each)",
      "2 tbsp olive oil",
      "4 cloves garlic, minced",
      "0.5 cup julienned sun-dried tomatoes",
      "3 cups fresh baby spinach",
      "0.75 cup heavy cream",
      "0.33 cup freshly grated Parmigiano-Reggiano",
      "1 tbsp fresh lemon juice"
    ],
    instructions: [
      "Pat salmon dry, season with salt and pepper, and sear skin-side down in hot olive oil for 4 minutes; flip and cook 2 minutes more. Transfer to a plate.",
      "In the same skillet, saute garlic and sun-dried tomatoes for 1 minute.",
      "Pour in cream and lemon juice, simmer 3 minutes until lightly thickened, then whisk in Parmesan.",
      "Fold in baby spinach until just wilted, return salmon to the pan, spoon creamy Tuscan sauce over top, and serve."
    ],
    nutrition: { protein: 41, carbs: 9, fat: 36, fiber: 2 }
  }),
  buildRecipe({
    id: "korean-gochujang-beef-bibimbap",
    label: "Sizzling Korean Beef Bibimbap with Gochujang",
    image: "https://images.unsplash.com/photo-1553163147-622ab57be1c7?auto=format&fit=crop&w=900&q=80",
    source: "Seoul Kitchen Collective",
    totalTime: 35,
    servings: 4,
    calories: 590,
    cuisineType: ["asian"],
    mealType: ["dinner", "lunch"],
    dishType: ["main course"],
    dietLabels: ["High-Protein", "Balanced"],
    healthLabels: ["Dairy-Free", "Peanut-Free", "Tree-Nut-Free", "Alcohol-Free", "Pork-Free"],
    ingredientLines: [
      "1 lb thinly sliced ribeye or sirloin beef",
      "4 cups cooked short-grain steamed rice",
      "1 cup julienned carrots and 1 cup zucchini ribbons",
      "2 cups fresh spinach, blanched",
      "4 large eggs, fried sunny-side up",
      "3 tbsp gochujang (Korean chili paste)",
      "2 tbsp soy sauce and 2 tbsp toasted sesame oil",
      "1 tbsp rice vinegar and 1 tbsp honey",
      "2 cloves minced garlic and toasted sesame seeds"
    ],
    instructions: [
      "Marinate sliced beef with soy sauce, 1 tbsp sesame oil, half the honey, and garlic for 10 minutes; sear in a hot skillet for 2-3 minutes.",
      "Quickly saute carrots and zucchini separately with a pinch of salt until tender-crisp; toss blanched spinach with a drop of sesame oil.",
      "Whisk gochujang, rice vinegar, remaining honey, and 1 tbsp warm water into a glossy bibimbap sauce.",
      "Divide warm rice into bowls, arrange beef and colorful vegetables around the rim, crown with a fried egg, and drizzle with gochujang sauce."
    ],
    nutrition: { protein: 35, carbs: 64, fat: 21, fiber: 5 }
  }),
  buildRecipe({
    id: "french-ratatouille-provencal",
    label: "Provencal Roasted Ratatouille Tian",
    image: "https://images.unsplash.com/photo-1572453800999-e8d2d1589b7c?auto=format&fit=crop&w=900&q=80",
    source: "Atelier Provencal",
    totalTime: 55,
    servings: 4,
    calories: 240,
    cuisineType: ["french", "mediterranean"],
    mealType: ["dinner", "lunch"],
    dishType: ["main course", "starter"],
    dietLabels: ["Low-Fat", "High-Fiber", "Low-Sodium"],
    healthLabels: ["Vegan", "Vegetarian", "Gluten-Free", "Wheat-Free", "Dairy-Free", "Egg-Free", "Peanut-Free", "Tree-Nut-Free", "Soy-Free", "Mediterranean", "Alcohol-Free", "DASH", "Sugar-Conscious"],
    ingredientLines: [
      "1 medium globe eggplant, thinly sliced into rounds",
      "2 medium zucchini, thinly sliced into rounds",
      "2 yellow squash, thinly sliced into rounds",
      "4 Roma tomatoes, thinly sliced into rounds",
      "1.5 cups roasted red pepper & tomato piperade sauce",
      "3 tbsp extra-virgin olive oil",
      "4 cloves garlic, finely minced",
      "2 tsp fresh thyme leaves and fresh basil"
    ],
    instructions: [
      "Preheat oven to 375°F (190°C) and spread the tomato-pepper piperade evenly across the bottom of a baking dish.",
      "Shingle alternating slices of eggplant, zucchini, yellow squash, and tomato in tight concentric spirals.",
      "Brush generously with olive oil, minced garlic, thyme, sea salt, and cracked black pepper.",
      "Cover with parchment and bake 35 minutes, then uncover and roast 15 minutes more until tender and caramelized at the edges. Garnish with fresh basil."
    ],
    nutrition: { protein: 6, carbs: 26, fat: 12, fiber: 9 }
  }),
  buildRecipe({
    id: "truffle-wild-mushroom-risotto",
    label: "Creamy Wild Mushroom & Parmesan Risotto",
    image: "https://images.unsplash.com/photo-1476124369491-e7addf5db371?auto=format&fit=crop&w=900&q=80",
    source: "Milano Cucina",
    totalTime: 40,
    servings: 4,
    calories: 470,
    cuisineType: ["italian"],
    mealType: ["dinner"],
    dishType: ["main course"],
    dietLabels: ["Balanced"],
    healthLabels: ["Vegetarian", "Gluten-Free", "Wheat-Free", "Egg-Free", "Peanut-Free", "Tree-Nut-Free", "Soy-Free"],
    ingredientLines: [
      "1.5 cups Arborio or Carnaroli rice",
      "12 oz mixed wild mushrooms (chanterelle, cremini, shiitake), sliced",
      "5 cups warm vegetable stock",
      "0.5 cup dry white wine",
      "2 shallots, finely diced",
      "3 tbsp unsalted butter",
      "0.75 cup freshly grated Parmigiano-Reggiano",
      "2 tbsp fresh flat-leaf parsley, chopped"
    ],
    instructions: [
      "Saute sliced wild mushrooms in 1 tbsp butter over high heat until deeply browned; set aside.",
      "Sweat shallots in 1 tbsp butter over medium heat, add Arborio rice, and toast 2 minutes until edges turn translucent.",
      "Deglaze with white wine until absorbed, then add warm stock one ladle at a time, stirring gently for 18-20 minutes until al dente and creamy.",
      "Remove from heat, beat in remaining cold butter and Parmigiano-Reggiano, fold in mushrooms, and finish with fresh parsley."
    ],
    nutrition: { protein: 16, carbs: 61, fat: 16, fiber: 4 }
  }),
  buildRecipe({
    id: "crispy-sesame-tofu-teriyaki-bowl",
    label: "Crispy Glazed Sesame Tofu & Broccoli Bowl",
    image: "https://images.unsplash.com/photo-1546069901-d5bfd2cbfb1f?auto=format&fit=crop&w=900&q=80",
    source: "Plant Craft Kitchen",
    totalTime: 25,
    servings: 4,
    calories: 410,
    cuisineType: ["asian", "japanese"],
    mealType: ["dinner", "lunch"],
    dishType: ["main course"],
    dietLabels: ["High-Protein", "High-Fiber", "Low-Fat"],
    healthLabels: ["Vegan", "Vegetarian", "Dairy-Free", "Egg-Free", "Peanut-Free", "Tree-Nut-Free", "Alcohol-Free", "Pork-Free", "Red-Meat-Free"],
    ingredientLines: [
      "14 oz extra-firm tofu, pressed and cubed",
      "2 tbsp cornstarch",
      "3 cups fresh broccoli florets",
      "0.25 cup low-sodium tamari or soy sauce",
      "2 tbsp maple syrup",
      "1 tbsp rice vinegar and 1 tsp toasted sesame oil",
      "1 tbsp grated fresh ginger and 2 cloves minced garlic",
      "2 tbsp toasted white and black sesame seeds"
    ],
    instructions: [
      "Toss pressed tofu cubes with cornstarch and a pinch of salt; pan-sear or air-fry at 400°F for 15 minutes until crisp and golden.",
      "Steam or stir-fry broccoli florets for 3-4 minutes until vibrant green and tender-crisp.",
      "Simmer tamari, maple syrup, rice vinegar, sesame oil, ginger, and garlic for 2 minutes until glossy.",
      "Toss crispy tofu and broccoli in the warm glaze, sprinkle with sesame seeds, and serve over steamed brown or jasmine rice."
    ],
    nutrition: { protein: 22, carbs: 46, fat: 14, fiber: 7 }
  }),
  buildRecipe({
    id: "charred-carne-asada-street-tacos",
    label: "Citrus-Marinated Carne Asada Street Tacos",
    image: "https://images.unsplash.com/photo-1551504734-5ee1c4a1479b?auto=format&fit=crop&w=900&q=80",
    source: "Taqueria Sol",
    totalTime: 35,
    servings: 4,
    calories: 490,
    cuisineType: ["mexican"],
    mealType: ["dinner"],
    dishType: ["main course"],
    dietLabels: ["High-Protein"],
    healthLabels: ["Gluten-Free", "Wheat-Free", "Dairy-Free", "Egg-Free", "Peanut-Free", "Tree-Nut-Free", "Soy-Free", "Alcohol-Free", "Pork-Free"],
    ingredientLines: [
      "1.5 lbs flank or skirt steak",
      "0.25 cup fresh orange juice and 3 tbsp fresh lime juice",
      "3 cloves garlic, minced",
      "1 tsp ground cumin and 1 tsp smoked paprika",
      "12 warm white corn tortillas",
      "0.5 cup finely diced white onion",
      "0.5 cup chopped fresh cilantro",
      "1 ripe avocado, sliced, plus lime wedges"
    ],
    instructions: [
      "Whisk orange juice, lime juice, garlic, cumin, paprika, 2 tbsp olive oil, and salt; marinate steak for 20 minutes.",
      "Grill or sear steak over blazing-high heat for 3-4 minutes per side for medium-rare; rest 8 minutes before slicing thinly against the grain.",
      "Warm corn tortillas directly over a gas flame or dry skillet until lightly blistered.",
      "Pile chopped steak into double tortillas and top with white onion, cilantro, avocado slices, and a squeeze of lime."
    ],
    nutrition: { protein: 39, carbs: 36, fat: 21, fiber: 6 }
  }),

  // ===================== SNACK (3) =====================
  buildRecipe({
    id: "roasted-garlic-hummus-crudites",
    label: "Whipped Roasted Garlic Hummus & Warm Za'atar Pita",
    image: "https://images.unsplash.com/photo-1577805947697-89e18249d767?auto=format&fit=crop&w=900&q=80",
    source: "Mediterranean Mezze",
    totalTime: 15,
    servings: 4,
    calories: 230,
    cuisineType: ["middle eastern", "mediterranean"],
    mealType: ["snack"],
    dishType: ["starter", "condiments and sauces"],
    dietLabels: ["High-Fiber", "Low-Sodium"],
    healthLabels: ["Vegan", "Vegetarian", "Gluten-Free", "Wheat-Free", "Dairy-Free", "Egg-Free", "Peanut-Free", "Tree-Nut-Free", "Soy-Free", "Mediterranean", "Alcohol-Free", "Sugar-Conscious"],
    ingredientLines: [
      "1 can (15 oz) chickpeas, drained and rinsed",
      "0.33 cup creamy tahini",
      "3 tbsp fresh lemon juice",
      "4 cloves roasted garlic",
      "3 tbsp extra-virgin olive oil plus more for drizzling",
      "0.5 tsp ground cumin",
      "1 tsp za'atar spice blend and smoked paprika"
    ],
    instructions: [
      "Blend tahini and lemon juice in a food processor for 1 minute until pale and whipped.",
      "Add chickpeas, roasted garlic, cumin, salt, and 2-3 tbsp ice water; puree for 2 minutes until ultra-creamy.",
      "Swirl into a shallow bowl, drizzle generously with olive oil, and dust with za'atar and paprika.",
      "Serve with warm pita triangles, cucumber spears, and heirloom radishes."
    ],
    nutrition: { protein: 8, carbs: 22, fat: 13, fiber: 6 }
  }),
  buildRecipe({
    id: "crispy-garlic-edamame-chili",
    label: "Blistered Chili-Garlic Sea Salt Edamame",
    image: "https://images.unsplash.com/photo-1615361200141-f45040f367be?auto=format&fit=crop&w=900&q=80",
    source: "Izakaya Home",
    totalTime: 10,
    servings: 2,
    calories: 190,
    cuisineType: ["japanese", "asian"],
    mealType: ["snack"],
    dishType: ["starter"],
    dietLabels: ["High-Protein", "High-Fiber", "Low-Carb"],
    healthLabels: ["Vegan", "Vegetarian", "Gluten-Free", "Wheat-Free", "Dairy-Free", "Egg-Free", "Peanut-Free", "Tree-Nut-Free", "Alcohol-Free", "Low-Sugar", "Sugar-Conscious"],
    ingredientLines: [
      "12 oz edamame in pods, thawed",
      "1 tbsp toasted sesame oil",
      "3 cloves garlic, thinly sliced",
      "1 tsp red chili flakes or togarashi",
      "1 tbsp tamari or soy sauce",
      "0.5 tsp flaky sea salt"
    ],
    instructions: [
      "Heat sesame oil in a cast-iron skillet over high heat until shimmering.",
      "Add edamame pods and blister undisturbed for 2 minutes, then toss for 2 more minutes until charred in spots.",
      "Stir in garlic, chili flakes, and tamari for 30 seconds until glossy.",
      "Transfer to a bowl, finish with flaky sea salt, and enjoy hot."
    ],
    nutrition: { protein: 16, carbs: 14, fat: 9, fiber: 8 }
  }),
  buildRecipe({
    id: "guacamole-mango-jalapeno-chips",
    label: "Fresh Charred-Lime & Mango Guacamole",
    image: "https://images.unsplash.com/photo-1541519227354-08fa5d50c44d?auto=format&fit=crop&w=900&q=80",
    source: "Casa Fresca",
    totalTime: 10,
    servings: 4,
    calories: 210,
    cuisineType: ["mexican"],
    mealType: ["snack"],
    dishType: ["starter", "condiments and sauces"],
    dietLabels: ["High-Fiber", "Low-Sodium"],
    healthLabels: ["Vegan", "Vegetarian", "Gluten-Free", "Wheat-Free", "Dairy-Free", "Egg-Free", "Peanut-Free", "Tree-Nut-Free", "Soy-Free", "Alcohol-Free", "No-oil-added"],
    ingredientLines: [
      "3 ripe Hass avocados, pitted",
      "0.5 cup diced ripe Ataulfo mango",
      "0.25 cup finely diced red onion",
      "1 jalapeno, seeded and minced",
      "0.33 cup chopped fresh cilantro",
      "3 tbsp fresh lime juice",
      "0.5 tsp kosher salt"
    ],
    instructions: [
      "Coarsely mash the avocados in a molcajete or mixing bowl with lime juice and kosher salt.",
      "Gently fold in diced mango, red onion, jalapeno, and cilantro so the texture stays chunky.",
      "Taste and adjust lime or salt, then serve immediately with warm tortilla chips."
    ],
    nutrition: { protein: 3, carbs: 18, fat: 15, fiber: 9 }
  }),

  // ===================== TEATIME (3) =====================
  buildRecipe({
    id: "french-lemon-madeleines",
    label: "Warm Brown-Butter Lemon French Madeleines",
    image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=900&q=80",
    source: "Patisserie Clair",
    totalTime: 25,
    servings: 6,
    calories: 260,
    cuisineType: ["french"],
    mealType: ["teatime"],
    dishType: ["biscuits and cookies", "desserts"],
    dietLabels: ["Balanced"],
    healthLabels: ["Vegetarian", "Peanut-Free", "Tree-Nut-Free", "Soy-Free", "Alcohol-Free"],
    ingredientLines: [
      "0.5 cup unsalted butter, browned and cooled",
      "2 large eggs, room temperature",
      "0.5 cup granulated sugar",
      "1 cup all-purpose flour",
      "1 tsp baking powder",
      "1 tbsp finely grated lemon zest",
      "1 tsp pure vanilla extract",
      "1 tbsp honey"
    ],
    instructions: [
      "Whip eggs, sugar, honey, and lemon zest on high speed for 4 minutes until pale and ribbon-like.",
      "Sift flour and baking powder over the batter and fold gently.",
      "Stream in the cooled nutty brown butter and vanilla, folding just until glossy; chill batter 15 minutes.",
      "Spoon into buttered shell molds and bake at 375°F (190°C) for 9-11 minutes until golden edges and signature humps form. Dust with icing sugar."
    ],
    nutrition: { protein: 4, carbs: 29, fat: 15, fiber: 1 }
  }),
  buildRecipe({
    id: "matcha-pistachio-shortbread-cookies",
    label: "Ceremonial Matcha & Roasted Pistachio Shortbread",
    image: "https://images.unsplash.com/photo-1558961363-fa8fdf82db35?auto=format&fit=crop&w=900&q=80",
    source: "Kyoto Tea House",
    totalTime: 30,
    servings: 8,
    calories: 220,
    cuisineType: ["japanese", "asian"],
    mealType: ["teatime", "snack"],
    dishType: ["biscuits and cookies", "desserts"],
    dietLabels: ["Low-Sodium"],
    healthLabels: ["Vegetarian", "Egg-Free", "Peanut-Free", "Soy-Free", "Alcohol-Free"],
    ingredientLines: [
      "0.75 cup softened unsalted butter",
      "0.5 cup powdered sugar",
      "1.5 cups all-purpose flour",
      "1.5 tbsp ceremonial-grade matcha powder",
      "0.5 cup chopped roasted pistachios",
      "0.25 tsp fine sea salt"
    ],
    instructions: [
      "Beat softened butter and powdered sugar until light and fluffy.",
      "Sift in flour, matcha powder, and sea salt; mix on low until a soft green dough forms, then fold in pistachios.",
      "Shape into a log, chill 15 minutes, and slice into 1/2-inch rounds.",
      "Bake at 350°F (175°C) for 12-14 minutes until set with barely golden bottoms. Cool on a wire rack and pair with hot sencha."
    ],
    nutrition: { protein: 4, carbs: 24, fat: 13, fiber: 2 }
  }),
  buildRecipe({
    id: "spiced-cardamom-chai-scones",
    label: "Flaky Cardamom Masala Chai Cream Scones",
    image: "https://images.unsplash.com/photo-1509365465985-25d11c17e812?auto=format&fit=crop&w=900&q=80",
    source: "Tea & Crumb",
    totalTime: 28,
    servings: 6,
    calories: 310,
    cuisineType: ["indian", "british"],
    mealType: ["teatime", "breakfast"],
    dishType: ["biscuits and cookies", "bread"],
    dietLabels: ["Balanced"],
    healthLabels: ["Vegetarian", "Egg-Free", "Peanut-Free", "Tree-Nut-Free", "Soy-Free", "Alcohol-Free"],
    ingredientLines: [
      "2 cups all-purpose flour",
      "0.33 cup granulated sugar",
      "1 tbsp baking powder",
      "1 tsp ground cardamom and 0.5 tsp cinnamon",
      "0.5 tsp ground ginger",
      "0.5 cup cold unsalted butter, cubed",
      "0.75 cup cold heavy cream",
      "2 tbsp coarse demerara sugar for topping"
    ],
    instructions: [
      "Whisk flour, sugar, baking powder, cardamom, cinnamon, ginger, and a pinch of salt.",
      "Rub cold butter cubes into the flour until pea-sized crumbs form.",
      "Pour in heavy cream and gently bring dough together; pat into an 8-inch circle and cut into 6 wedges.",
      "Brush tops with cream, sprinkle demerara sugar, and bake at 400°F (200°C) for 16-18 minutes until tall and golden."
    ],
    nutrition: { protein: 5, carbs: 39, fat: 15, fiber: 2 }
  })
];
