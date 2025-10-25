import tapsilog from "../assets/tapsilog.jpg"
import avocado from "../assets/avocadotoastwithegg.jpg"
import pancake from "../assets/pancake.jpg"
import oatmeal from "../assets/bananaoatmeal.jpg"
import friedrice from "../assets/garlicfriedrice.jpg"
import eggs from "../assets/eggsbenedict.jpg"
import chicken from "../assets/chickenceasarwrap.jpg"
import tortilla from "../assets/spanishtortilla.jpg"
import bagel from "../assets/bagelwithsmokesalmon.jpg"
import toast from "../assets/frenchtoastwithberries.jpg"
import adobo from "../assets/adoboricebowl.jpg"
import chickensalad from "../assets/grilledchickensalad.jpg"
import beef from "../assets/beefbulgogi.jpg"
import tuna from "../assets/tunapesto.jpg"
import teriyaki from "../assets/teriyaki.jpg"
import baboy from "../assets/sinigangbaboy.jpg"
import spaghetti from "../assets/spaghetti.jpg"
import shrimp from "../assets/shrimp.jpg"
import roastchicken from "../assets/roastchicken.jpg"
import mushroom from "../assets/mushroom.jpg"
import cheesygarlicbreadstick from "../assets/cheesygarlic.jpg"
import turon from "../assets/turon.jpg"
import popcornbites from "../assets/popcornchicken.jpg"
import fries from "../assets/loadedfries.jpg"
import vegetablelumpia from "../assets/vegetablelumpia.jpg"
import lecheflan from "../assets/lecheflan.jpg"
import chocolatelava from "../assets/chocolatelava.jpg"
import mangofloat from "../assets/mangofloat.jpg"
import brownies from "../assets/brownies.jpg"
import pandan from "../assets/pandan.jpg"

export interface RecipeItem {
    image: string;
    header: string;
    content: string;
    category: string;
    id: number;
    video_url: string;
    ingredients: string[];
    procedure: string[];
}

export const RecipeList = [
    {
        image: tapsilog,
        header: "Tapsilog",
        content: "A Filipino classic featuring marinated beef tapa, garlic fried rice, and fried egg, perfect for a hearty start.",
        category: "Breakfast",
        id: 1,
        video_url: "https://www.youtube.com/watch?v=o8FQs1FDvJ0",
        ingredients: [
            "1 pound beef sirloin, thinly sliced",
            "5 cloves garlic, minced",
            "1/4 cup soy sauce",
            "3 tablespoons calamansi juice or lemon juice",
            "1 teaspoon sugar",
            "1/2 teaspoon ground black pepper",
            "3 tablespoons cooking oil",
            "4 pieces eggs",
            "4 cups cooked rice",
            "2 cloves garlic, minced (for the rice)",
            "Salt to taste"
        ],
        procedure: [
            "Combine soy sauce, calamansi juice, 5 cloves minced garlic, sugar, and ground black pepper in a bowl to make the marinade.",
            "Add the sliced beef to the marinade and mix well to coat. Let it marinate for at least 1 hour or overnight in the refrigerator for better flavor.",
            "Heat 3 tablespoons of cooking oil in a pan over medium heat.",
            "Add the marinated beef and fry until cooked through and slightly caramelized, about 5-7 minutes. Remove from the pan and set aside.",
            "In the same pan, add a little more oil if needed and sauté 2 cloves minced garlic until golden brown.",
            "Add the cooked rice to the pan and stir-fry for about 5 minutes, seasoning with salt to taste.",
            "In a separate pan, fry the eggs sunny-side up or to your preferred doneness.",
            "Plate the tapa, sinangag (garlic rice), and fried eggs together. Serve hot with sliced tomatoes or vinegar dip if desired."
        ]
    },
    {
        image: avocado,
        header: "Avocado Toast with Egg",
        content: "A quick, protein-packed breakfast on toasted bread topped with creamy avocado and sunny-side-up egg.",
        category: "Breakfast",
        id: 2,
        video_url: "https://www.youtube.com/watch?v=MZSQE9UyugY",
        ingredients: [
            "1 ripe avocado",
            "2 slices whole grain bread",
            "2 large eggs",
            "1 teaspoon lemon juice",
            "Salt to taste",
            "Black pepper to taste",
            "Red pepper flakes (optional)",
            "1 tablespoon olive oil or butter for frying"
        ],
        procedure: [
            "Toast the bread slices in a toaster or on a pan until golden and crisp.",
            "Cut the avocado in half, remove the pit, and scoop the flesh into a bowl.",
            "Mash the avocado with a fork, adding lemon juice, salt, and black pepper to taste.",
            "Spread the mashed avocado evenly on the toasted bread slices.",
            "Heat olive oil or butter in a non-stick pan over medium heat.",
            "Crack the eggs into the pan and fry until the whites are set but the yolks are still runny, about 2-3 minutes for sunny-side up.",
            "Place one fried egg on each avocado toast.",
            "Sprinkle with red pepper flakes if desired and serve immediately."
        ]
    },
    {
        image: pancake,
        header: "Pancake Stack with Maple Syrup",
        content: "Fluffy pancakes drizzled with syrup — simple comfort food to kickstart your day.",
        category: "Breakfast",
        id: 3,
        video_url: "https://www.youtube.com/watch?v=AB2mOsHqk9Q",
        ingredients: [
            "1 1/2 cups all-purpose flour",
            "3 1/2 teaspoons baking powder",
            "1 teaspoon salt",
            "1 tablespoon white sugar",
            "1 1/4 cups milk",
            "1 egg",
            "3 tablespoons butter, melted",
            "Maple syrup for serving",
            "Butter for serving (optional)"
        ],
        procedure: [
            "Sift together the flour, baking powder, salt, and sugar in a large bowl.",
            "Make a well in the center and pour in the milk, egg, and melted butter.",
            "Mix until smooth, but do not overmix; the batter should be slightly lumpy.",
            "Heat a lightly oiled griddle or frying pan over medium-high heat.",
            "Scoop the batter onto the griddle, using approximately 1/4 cup for each pancake.",
            "Cook until bubbles form on the surface and the edges are dry, about 2-3 minutes.",
            "Flip and cook until browned on the other side, about 2 minutes more.",
            "Stack the pancakes, top with butter if desired, and drizzle with maple syrup before serving."
        ]
    },
    {
        image: oatmeal,
        header: "Oatmeal Banana Bowl",
        content: "Warm oats topped with sliced bananas, nuts, and honey for a wholesome morning meal.",
        category: "Breakfast",
        id: 4,
        video_url: "https://www.youtube.com/watch?v=LgZeATxZPDk",
        ingredients: [
            "1 cup rolled oats",
            "2 cups milk or water",
            "1 banana, sliced",
            "1 tablespoon honey",
            "1/4 cup chopped nuts (almonds or walnuts)",
            "1/2 teaspoon cinnamon (optional)",
            "Pinch of salt"
        ],
        procedure: [
            "Bring the milk or water to a boil in a medium saucepan over medium heat.",
            "Add the rolled oats and a pinch of salt, reduce heat to low, and simmer for 5 minutes, stirring occasionally, until the oats are soft and have absorbed most of the liquid.",
            "Remove from heat and stir in cinnamon if using.",
            "Pour the oatmeal into a bowl.",
            "Top with sliced banana, chopped nuts, and drizzle with honey.",
            "Serve warm."
        ]
    },
    {
        image: friedrice,
        header: "Garlic Fried Rice (Sinangag)",
        content: "Fragrant rice sautéed with garlic — a Filipino breakfast staple that pairs with almost anything.",
        category: "Breakfast",
        id: 5,
        video_url: "https://www.youtube.com/watch?v=51SXyPeptBs",
        ingredients: [
            "4 cups cooked rice (preferably day-old)",
            "6 cloves garlic, minced",
            "3 tablespoons cooking oil",
            "Salt to taste",
            "Ground black pepper to taste",
            "2 green onions, chopped (optional)"
        ],
        procedure: [
            "Heat the cooking oil in a large pan or wok over medium heat.",
            "Add the minced garlic and sauté until golden brown and crispy, about 2-3 minutes. Be careful not to burn it.",
            "Add the cooked rice to the pan.",
            "Break up any clumps and stir-fry the rice, ensuring it's evenly coated with the garlic oil.",
            "Season with salt and ground black pepper to taste.",
            "Continue stirring for 5-7 minutes until the rice is heated through and slightly crispy.",
            "Garnish with chopped green onions if desired and serve hot."
        ]
    },
    {
        image: eggs,
        header: "Eggs Benedict",
        content: "Poached eggs on toasted English muffins, layered with ham and covered in creamy hollandaise sauce.",
        category: "Brunch",
        id: 6,
        video_url: "https://www.youtube.com/watch?v=c8T_gtzHa5g",
        ingredients: [
            "4 English muffins, split and toasted",
            "8 slices Canadian bacon or ham",
            "8 large eggs",
            "2 teaspoons white vinegar",
            "1/2 cup unsalted butter",
            "3 large egg yolks",
            "1 tablespoon lemon juice",
            "Salt and pepper to taste",
            "Cayenne pepper (optional)",
            "Chopped parsley for garnish"
        ],
        procedure: [
            "Melt the butter in a small saucepan and keep hot.",
            "In a heatproof bowl, whisk the egg yolks and lemon juice until thickened.",
            "Place the bowl over a pot of simmering water (double boiler) and gradually whisk in the hot melted butter until the sauce is thickened.",
            "Season the hollandaise sauce with salt, pepper, and cayenne if using. Keep warm.",
            "Heat a skillet over medium heat and cook the Canadian bacon until warmed and slightly browned.",
            "Bring a large pot of water to a gentle simmer and add the vinegar.",
            "Crack each egg into the water and poach for 3-5 minutes until whites are set but yolks are runny.",
            "Place toasted English muffin halves on plates, top with bacon, poached egg, and hollandaise sauce.",
            "Garnish with parsley and serve immediately."
        ]
    },
    {
        image: chicken,
        header: "Chicken Caesar Wrap",
        content: "Crisp lettuce, grilled chicken, and Caesar dressing wrapped up for an easy midmorning treat.",
        category: "Brunch",
        id: 7,
        video_url: "https://www.youtube.com/watch?v=hSYtqP9Rgg8",
        ingredients: [
            "2 boneless chicken breasts, grilled and sliced",
            "4 large flour tortillas",
            "2 cups romaine lettuce, chopped",
            "1/2 cup Parmesan cheese, grated",
            "1/2 cup Caesar dressing",
            "1/4 cup croutons, crushed (optional)",
            "Salt and pepper to taste"
        ],
        procedure: [
            "Season the chicken breasts with salt and pepper, then grill over medium heat for 6-7 minutes per side until cooked through. Let rest and slice thinly.",
            "In a bowl, toss the chopped lettuce with Caesar dressing and grated Parmesan cheese.",
            "Add the sliced chicken and crushed croutons to the bowl and mix gently.",
            "Warm the tortillas in a microwave or on a pan.",
            "Place the chicken mixture in the center of each tortilla.",
            "Fold the sides and roll tightly to form wraps.",
            "Cut in half and serve."
        ]
    },
    {
        image: tortilla,
        header: "Spanish Tortilla (Omelette)",
        content: "A thick egg and potato omelette that’s soft inside and golden outside — a brunch favorite.",
        category: "Brunch",
        id: 8,
        video_url: "https://www.youtube.com/watch?v=epIdjMaHa_w",
        ingredients: [
            "4 medium potatoes, peeled and thinly sliced",
            "1 onion, thinly sliced",
            "6 large eggs",
            "1/2 cup olive oil",
            "Salt to taste"
        ],
        procedure: [
            "Heat the olive oil in a large skillet over medium heat.",
            "Add the sliced potatoes and onion, cooking until soft but not browned, about 15-20 minutes. Stir occasionally.",
            "Drain the potatoes and onion, reserving some oil, and season with salt.",
            "In a bowl, beat the eggs with a pinch of salt.",
            "Add the potato-onion mixture to the eggs and let sit for 5 minutes.",
            "Heat 2 tablespoons of reserved oil in the skillet over medium heat.",
            "Pour in the egg mixture and cook until the bottom is set, about 5 minutes.",
            "Place a plate over the skillet, flip the tortilla onto the plate, then slide back into the skillet to cook the other side for 5 minutes.",
            "Slide onto a plate, let cool slightly, and serve warm or at room temperature."
        ]
    },
    {
        image: bagel,
        header: "Bagel with Smoked Salmon",
        content: "A chewy bagel topped with cream cheese, smoked salmon, and capers — light yet flavorful.",
        category: "Brunch",
        id: 9,
        video_url: "https://www.youtube.com/watch?v=p2l5D8sa7Q4",
        ingredients: [
            "2 bagels, split and toasted",
            "4 ounces smoked salmon",
            "4 ounces cream cheese",
            "2 tablespoons capers",
            "1 red onion, thinly sliced",
            "1 lemon, cut into wedges",
            "Fresh dill for garnish (optional)"
        ],
        procedure: [
            "Toast the bagel halves until golden.",
            "Spread cream cheese evenly on each bagel half.",
            "Layer slices of smoked salmon on top of the cream cheese.",
            "Add thinly sliced red onion and capers.",
            "Garnish with fresh dill if using.",
            "Serve with lemon wedges on the side for squeezing."
        ]
    },
    {
        image: toast,
        header: "French Toast with Berries",
        content: "Bread slices dipped in egg and milk, pan-fried until golden, and topped with fresh berries.",
        category: "Brunch",
        id: 10,
        video_url: "https://www.youtube.com/watch?v=hUvfJXY9Yz0",
        ingredients: [
            "4 slices thick bread",
            "2 large eggs",
            "1/2 cup milk",
            "1 teaspoon vanilla extract",
            "1/2 teaspoon cinnamon",
            "2 tablespoons butter",
            "1 cup mixed berries (strawberries, blueberries)",
            "Powdered sugar for dusting",
            "Maple syrup for serving"
        ],
        procedure: [
            "In a shallow bowl, whisk together the eggs, milk, vanilla extract, and cinnamon.",
            "Heat butter in a large skillet over medium heat.",
            "Dip each bread slice in the egg mixture, coating both sides.",
            "Place the dipped bread in the skillet and cook until golden brown, about 2-3 minutes per side.",
            "Transfer to plates and top with mixed berries.",
            "Dust with powdered sugar and serve with maple syrup."
        ]
    },
    {
        image: adobo,
        header: "Adobo Rice Bowl",
        content: "The iconic Filipino adobo served over rice for a savory, tangy, and satisfying lunch.",
        category: "Lunch",
        id: 11,
        video_url: "https://www.youtube.com/watch?v=LjIS7P05nX8",
        ingredients: [
            "1 pound chicken thighs, cut into pieces",
            "1/2 cup soy sauce",
            "1/4 cup vinegar",
            "1 head garlic, minced",
            "1 onion, chopped",
            "3 bay leaves",
            "1 teaspoon black peppercorns",
            "1 cup water",
            "2 tablespoons cooking oil",
            "4 cups cooked rice"
        ],
        procedure: [
            "Heat oil in a pan over medium heat and sauté garlic and onion until fragrant.",
            "Add chicken pieces and brown on all sides.",
            "Pour in soy sauce, vinegar, water, bay leaves, and peppercorns.",
            "Bring to a boil, then reduce heat and simmer for 30-40 minutes until chicken is tender and sauce thickens.",
            "Remove bay leaves.",
            "Serve the adobo over cooked rice in bowls."
        ]
    },
    {
        image: chickensalad,
        header: "Grilled Chicken Salad",
        content: "Juicy grilled chicken over greens with a zesty vinaigrette — light but filling.",
        category: "Lunch",
        id: 12,
        video_url: "https://www.youtube.com/watch?v=v1VUg6r4yFA",
        ingredients: [
            "2 boneless chicken breasts",
            "4 cups mixed greens",
            "1 cup cherry tomatoes, halved",
            "1 cucumber, sliced",
            "1/4 red onion, sliced",
            "1/4 cup olive oil",
            "2 tablespoons balsamic vinegar",
            "1 teaspoon Dijon mustard",
            "Salt and pepper to taste"
        ],
        procedure: [
            "Season chicken breasts with salt and pepper.",
            "Grill over medium heat for 6-7 minutes per side until cooked through. Let rest and slice.",
            "In a bowl, whisk olive oil, balsamic vinegar, Dijon mustard, salt, and pepper to make vinaigrette.",
            "Toss mixed greens, tomatoes, cucumber, and red onion with the vinaigrette.",
            "Top with sliced grilled chicken and serve."
        ]
    },
    {
        image: beef,
        header: "Beef Bulgogi Bowl",
        content: "Korean-style marinated beef stir-fried and served with rice and sesame vegetables.",
        category: "Lunch",
        id: 13,
        video_url: "https://www.youtube.com/watch?v=UYIUTOrL618",
        ingredients: [
            "1 pound beef sirloin, thinly sliced",
            "1/4 cup soy sauce",
            "2 tablespoons sesame oil",
            "2 tablespoons sugar",
            "4 cloves garlic, minced",
            "1 onion, sliced",
            "1 carrot, julienned",
            "2 green onions, chopped",
            "1 tablespoon sesame seeds",
            "4 cups cooked rice"
        ],
        procedure: [
            "In a bowl, mix soy sauce, sesame oil, sugar, garlic, and green onions to make marinade.",
            "Add sliced beef to the marinade and let sit for 30 minutes.",
            "Heat a pan over high heat and stir-fry the beef until browned, about 5 minutes.",
            "Add onion and carrot, stir-fry until vegetables are tender.",
            "Serve over cooked rice, sprinkled with sesame seeds."
        ]
    },
    {
        image: tuna,
        header: "Tuna Pesto Pasta",
        content: "Al dente pasta tossed with basil pesto and chunks of tuna for a refreshing twist.",
        category: "Lunch",
        id: 14,
        video_url: "https://www.youtube.com/watch?v=wqmLeGW8z_0",
        ingredients: [
            "8 ounces pasta",
            "1 can tuna, drained",
            "1/2 cup basil pesto",
            "1/4 cup Parmesan cheese, grated",
            "2 tablespoons olive oil",
            "Salt and pepper to taste",
            "Cherry tomatoes for garnish (optional)"
        ],
        procedure: [
            "Cook pasta in boiling salted water according to package instructions until al dente. Drain.",
            "In a large bowl, mix the cooked pasta with basil pesto and olive oil.",
            "Add drained tuna and toss gently to combine.",
            "Season with salt and pepper.",
            "Sprinkle with Parmesan cheese and garnish with cherry tomatoes if using.",
            "Serve warm or chilled."
        ]
    },
    {
        image: teriyaki,
        header: "Teriyaki Chicken Rice Meal",
        content: "Tender chicken glazed with teriyaki sauce and served with steamed rice and veggies.",
        category: "Lunch",
        id: 15,
        video_url: "https://www.youtube.com/watch?v=n2fMN_XVzFY&t=193s",
        ingredients: [
            "1 pound chicken thighs, cut into pieces",
            "1/4 cup soy sauce",
            "1/4 cup mirin",
            "2 tablespoons sugar",
            "1 tablespoon sake (optional)",
            "1 teaspoon ginger, grated",
            "2 cups steamed rice",
            "1 cup broccoli, steamed",
            "1 carrot, sliced and steamed",
            "Sesame seeds for garnish"
        ],
        procedure: [
            "In a bowl, mix soy sauce, mirin, sugar, sake, and grated ginger to make teriyaki sauce.",
            "Heat a pan over medium heat and add chicken pieces, cooking until browned.",
            "Pour in the teriyaki sauce and simmer until the chicken is glazed and cooked through, about 10 minutes.",
            "Steam the broccoli and carrot until tender.",
            "Serve the teriyaki chicken over steamed rice with the vegetables on the side.",
            "Garnish with sesame seeds."
        ]
    },
    {
        image: baboy,
        header: "Sinigang na Baboy",
        content: "A comforting Filipino sour pork soup with tamarind, vegetables, and a warm, savory broth.",
        category: "Dinner",
        id: 16,
        video_url: "https://www.youtube.com/watch?v=t-beBtUZz3E",
        ingredients: [
            "1 pound pork belly or ribs, cut into pieces",
            "1 packet tamarind soup base or 10 pieces fresh tamarind",
            "1 onion, quartered",
            "2 tomatoes, quartered",
            "2 eggplants, sliced",
            "1 radish, sliced",
            "2 green beans bundles, cut",
            "3 green chilies",
            "6 cups water",
            "Salt or fish sauce to taste"
        ],
        procedure: [
            "Boil the pork in 6 cups water with onion and tomatoes until tender, about 45 minutes.",
            "If using fresh tamarind, boil separately, mash, and strain juice into the pot.",
            "If using packet, add the tamarind soup base to the pot.",
            "Add radish and simmer for 5 minutes.",
            "Add eggplants, green beans, and green chilies, simmer until vegetables are tender.",
            "Season with salt or fish sauce.",
            "Serve hot with rice."
        ]
    },
    {
        image: spaghetti,
        header: "Spaghetti Bolognese",
        content: "A classic Italian dish with rich tomato sauce, ground meat, and perfectly cooked pasta.",
        category: "Dinner",
        id: 17,
        video_url: "https://www.youtube.com/watch?v=udGdhx0eXzE",
        ingredients: [
            "8 ounces spaghetti",
            "1 pound ground beef",
            "1 onion, chopped",
            "2 cloves garlic, minced",
            "1 carrot, finely chopped",
            "1 celery stalk, finely chopped",
            "1 can (28 ounces) crushed tomatoes",
            "2 tablespoons tomato paste",
            "1/2 cup red wine (optional)",
            "2 tablespoons olive oil",
            "Salt and pepper to taste",
            "Parmesan cheese for serving"
        ],
        procedure: [
            "Heat olive oil in a large pan over medium heat.",
            "Add onion, garlic, carrot, and celery, sauté until softened.",
            "Add ground beef and cook until browned, breaking it up with a spoon.",
            "Stir in tomato paste and cook for 2 minutes.",
            "Add red wine if using and let reduce.",
            "Add crushed tomatoes, salt, and pepper. Simmer for 30-45 minutes.",
            "Cook spaghetti in boiling salted water until al dente. Drain.",
            "Toss pasta with the sauce and serve with grated Parmesan."
        ]
    },
    {
        image: shrimp,
        header: "Garlic Butter Shrimp",
        content: "Succulent shrimp sautéed in garlic and butter — simple, elegant, and flavorful.",
        category: "Dinner",
        id: 18,
        video_url: "https://www.youtube.com/watch?v=f8wO2wsaUz0",
        ingredients: [
            "1 pound large shrimp, peeled and deveined",
            "4 cloves garlic, minced",
            "4 tablespoons butter",
            "2 tablespoons olive oil",
            "1 tablespoon lemon juice",
            "Salt and pepper to taste",
            "Chopped parsley for garnish",
            "Red pepper flakes (optional)"
        ],
        procedure: [
            "Heat olive oil and 2 tablespoons butter in a large skillet over medium-high heat.",
            "Add minced garlic and sauté until fragrant, about 1 minute.",
            "Add shrimp, season with salt, pepper, and red pepper flakes if using.",
            "Cook shrimp for 2-3 minutes per side until pink and opaque.",
            "Add remaining butter and lemon juice, stir to coat.",
            "Remove from heat, garnish with parsley, and serve."
        ]
    },
    {
        image: roastchicken,
        header: "Roast Chicken with Vegetables",
        content: "Oven-roasted chicken paired with seasoned potatoes and carrots for a family dinner.",
        category: "Dinner",
        id: 19,
        video_url: "https://www.youtube.com/watch?v=eLyRsKt5GwM",
        ingredients: [
            "1 whole chicken (4 pounds)",
            "4 potatoes, quartered",
            "4 carrots, cut into chunks",
            "1 onion, quartered",
            "4 cloves garlic, smashed",
            "2 tablespoons olive oil",
            "1 teaspoon thyme",
            "1 teaspoon rosemary",
            "Salt and pepper to taste",
            "1 lemon, halved"
        ],
        procedure: [
            "Preheat oven to 425°F (220°C).",
            "Pat the chicken dry and season inside and out with salt, pepper, thyme, and rosemary.",
            "Stuff the cavity with lemon halves, garlic, and onion quarters.",
            "Toss potatoes and carrots with olive oil, salt, and pepper.",
            "Place vegetables in a roasting pan and set the chicken on top.",
            "Roast for 1 hour 15 minutes or until chicken reaches 165°F internally.",
            "Let rest for 10 minutes before carving and serve with vegetables."
        ]
    },
    {
        image: mushroom,
        header: "Creamy Mushroom Risotto",
        content: "Italian rice slowly cooked with broth and mushrooms for a creamy, luxurious meal.",
        category: "Dinner",
        id: 20,
        video_url: "https://www.youtube.com/watch?v=ju9H1RlYNxk",
        ingredients: [
            "1 cup Arborio rice",
            "8 ounces mushrooms, sliced",
            "1 onion, finely chopped",
            "2 cloves garlic, minced",
            "4 cups vegetable or chicken broth, warm",
            "1/2 cup white wine",
            "1/2 cup Parmesan cheese, grated",
            "2 tablespoons butter",
            "2 tablespoons olive oil",
            "Salt and pepper to taste",
            "Chopped parsley for garnish"
        ],
        procedure: [
            "Heat olive oil in a large pan over medium heat.",
            "Add onion and garlic, sauté until translucent.",
            "Add mushrooms and cook until softened.",
            "Add Arborio rice and stir to coat with oil, about 2 minutes.",
            "Pour in white wine and stir until absorbed.",
            "Add warm broth one ladle at a time, stirring constantly until absorbed before adding more, for about 18-20 minutes until rice is creamy and al dente.",
            "Stir in butter and Parmesan cheese, season with salt and pepper.",
            "Garnish with parsley and serve."
        ]
    },
    {
        image: cheesygarlicbreadstick,
        header: "Cheesy Garlic Breadsticks",
        content: "Warm breadsticks topped with melted cheese and garlic butter — great for snacking or sharing.",
        category: "Snack",
        id: 21,
        video_url: "https://www.youtube.com/watch?v=ZmDbk3h6ObQ",
        ingredients: [
            "1 pound pizza dough",
            "4 tablespoons butter, melted",
            "3 cloves garlic, minced",
            "1 cup mozzarella cheese, shredded",
            "1/4 cup Parmesan cheese, grated",
            "1 teaspoon Italian seasoning",
            "Salt to taste",
            "Marinara sauce for dipping (optional)"
        ],
        procedure: [
            "Preheat oven to 425°F (220°C).",
            "Roll out pizza dough into a rectangle on a floured surface.",
            "Mix melted butter with minced garlic and brush over the dough.",
            "Sprinkle mozzarella, Parmesan, Italian seasoning, and salt over the dough.",
            "Cut into strips and twist if desired.",
            "Bake for 12-15 minutes until golden and cheese is melted.",
            "Serve warm with marinara sauce if desired."
        ]
    },
    {
        image: turon,
        header: "Turon (Banana Spring Rolls)",
        content: "Crispy fried spring rolls filled with banana and jackfruit, coated in caramelized sugar.",
        category: "Snack",
        id: 22,
        video_url: "https://www.youtube.com/watch?v=knIzh7-FByY",
        ingredients: [
            "6 ripe bananas, halved lengthwise",
            "12 spring roll wrappers",
            "1/2 cup brown sugar",
            "12 strips jackfruit (optional)",
            "Vegetable oil for frying",
            "Water for sealing"
        ],
        procedure: [
            "Place a banana half and jackfruit strip on a spring roll wrapper.",
            "Roll tightly, sealing the edge with water.",
            "Roll the wrapped banana in brown sugar to coat.",
            "Heat oil in a deep pan over medium heat.",
            "Fry the turon until golden brown and the sugar caramelizes, about 3-5 minutes.",
            "Drain on paper towels and serve warm."
        ]
    },
    {
        image: popcornbites,
        header: "Popcorn Chicken Bites",
        content: "Crispy bite-sized chicken pieces seasoned and fried to golden perfection.",
        category: "Snack",
        id: 23,
        video_url: "https://www.youtube.com/watch?v=VRctr-tviIA",
        ingredients: [
            "1 pound chicken breast, cut into bite-sized pieces",
            "1 cup buttermilk",
            "1 cup all-purpose flour",
            "1 teaspoon paprika",
            "1 teaspoon garlic powder",
            "1 teaspoon salt",
            "1/2 teaspoon black pepper",
            "Vegetable oil for frying"
        ],
        procedure: [
            "Soak chicken pieces in buttermilk for at least 30 minutes.",
            "In a bowl, mix flour, paprika, garlic powder, salt, and pepper.",
            "Dredge chicken in the flour mixture, shaking off excess.",
            "Heat oil in a deep fryer or pan to 350°F (175°C).",
            "Fry chicken in batches until golden and cooked through, about 3-4 minutes.",
            "Drain on paper towels and serve with dipping sauce."
        ]
    },
    {
        image: fries,
        header: "Loaded Fries",
        content: "Golden fries topped with melted cheese, bacon bits, and a drizzle of sauce.",
        category: "Snack",
        id: 24,
        video_url: "https://www.youtube.com/watch?v=rTMlWAhMgHk&t=1s",
        ingredients: [
            "1 pound frozen French fries",
            "1 cup cheddar cheese, shredded",
            "4 slices bacon, cooked and crumbled",
            "2 green onions, chopped",
            "1/4 cup sour cream",
            "1/4 cup ranch dressing (optional)"
        ],
        procedure: [
            "Bake or fry the French fries according to package instructions until crispy.",
            "Place fries on a baking sheet or plate.",
            "Sprinkle shredded cheddar cheese over the hot fries and let melt, or broil for 1-2 minutes.",
            "Top with crumbled bacon and chopped green onions.",
            "Drizzle with sour cream or ranch dressing.",
            "Serve immediately."
        ]
    },
    {
        image: vegetablelumpia,
        header: "Vegetable Lumpia",
        content: "Crispy Filipino spring rolls filled with seasoned vegetables — light yet satisfying.",
        category: "Snack",
        id: 25,
        video_url: "https://www.youtube.com/watch?v=Mb1ygN911jk",
        ingredients: [
            "20 spring roll wrappers",
            "2 cups cabbage, shredded",
            "1 carrot, julienned",
            "1/2 cup green beans, chopped",
            "1 onion, chopped",
            "2 cloves garlic, minced",
            "2 tablespoons soy sauce",
            "Vegetable oil for frying",
            "Salt and pepper to taste"
        ],
        procedure: [
            "Heat 1 tablespoon oil in a pan and sauté garlic and onion until fragrant.",
            "Add carrot, green beans, and cabbage, stir-fry until tender.",
            "Season with soy sauce, salt, and pepper. Let cool.",
            "Place a spoonful of vegetable mixture on a wrapper and roll tightly, sealing with water.",
            "Heat oil in a deep pan to 350°F (175°C).",
            "Fry lumpia in batches until golden brown, about 3-5 minutes.",
            "Drain on paper towels and serve with sweet and sour sauce."
        ]
    },
    {
        image: lecheflan,
        header: "Leche Flan",
        content: "Rich and creamy Filipino custard dessert topped with caramel syrup.",
        category: "Dessert",
        id: 26,
        video_url: "https://www.youtube.com/watch?v=iDJxsbWzrY4",
        ingredients: [
            "1 cup sugar (for caramel)",
            "10 egg yolks",
            "1 can (14 ounces) sweetened condensed milk",
            "1 can (12 ounces) evaporated milk",
            "1 teaspoon vanilla extract"
        ],
        procedure: [
            "In a pan over low heat, melt sugar until golden caramel, then pour into a mold and let harden.",
            "In a bowl, whisk egg yolks gently.",
            "Add condensed milk, evaporated milk, and vanilla extract, mix until smooth.",
            "Strain the mixture into the caramel-lined mold.",
            "Cover with foil and steam over simmering water for 45-60 minutes until set.",
            "Let cool, refrigerate for a few hours, then invert onto a plate to serve."
        ]
    },
    {
        image: chocolatelava,
        header: "Chocolate Lava Cake",
        content: "Moist chocolate cake with a gooey molten center — a true crowd-pleaser.",
        category: "Dessert",
        id: 27,
        video_url: "https://www.youtube.com/watch?v=gW3JtHpuzrk",
        ingredients: [
            "1/2 cup unsalted butter",
            "4 ounces bittersweet chocolate",
            "1 cup powdered sugar",
            "2 large eggs",
            "2 egg yolks",
            "1 teaspoon vanilla extract",
            "1/2 cup all-purpose flour",
            "Pinch of salt"
        ],
        procedure: [
            "Preheat oven to 425°F (220°C) and grease 4 ramekins.",
            "Melt butter and chocolate in a microwave or double boiler until smooth.",
            "Whisk in powdered sugar until combined.",
            "Add eggs, egg yolks, and vanilla, whisk until smooth.",
            "Fold in flour and salt.",
            "Divide batter into ramekins.",
            "Bake for 12-14 minutes until edges are set but center is soft.",
            "Invert onto plates and serve immediately."
        ]
    },
    {
        image: mangofloat,
        header: "Mango Float",
        content: "A layered dessert of graham crackers, whipped cream, and ripe mangoes chilled to perfection.",
        category: "Dessert",
        id: 28,
        video_url: "https://www.youtube.com/watch?v=8zj1SyTwX3w",
        ingredients: [
            "3 ripe mangoes, sliced",
            "1 pack graham crackers",
            "2 cups heavy cream",
            "1 can (14 ounces) sweetened condensed milk",
            "1 teaspoon vanilla extract"
        ],
        procedure: [
            "Whip heavy cream until soft peaks form.",
            "Fold in condensed milk and vanilla extract.",
            "Layer graham crackers in a dish.",
            "Spread a layer of cream mixture over the crackers.",
            "Add a layer of sliced mangoes.",
            "Repeat layers, ending with cream and mangoes on top.",
            "Refrigerate for at least 4 hours or overnight before serving."
        ]
    },
    {
        image: brownies,
        header: "Classic Brownies",
        content: "Fudgy chocolate brownies with a crisp top and chewy center — simple and indulgent.",
        category: "Dessert",
        id: 29,
        video_url: "https://www.youtube.com/watch?v=w5FagJwVfag",
        ingredients: [
            "1/2 cup butter",
            "1 cup sugar",
            "2 large eggs",
            "1 teaspoon vanilla extract",
            "1/3 cup cocoa powder",
            "1/2 cup all-purpose flour",
            "1/4 teaspoon salt",
            "1/4 teaspoon baking powder"
        ],
        procedure: [
            "Preheat oven to 350°F (175°C) and grease an 8-inch square pan.",
            "Melt butter in a saucepan, then stir in sugar, eggs, and vanilla.",
            "Beat in cocoa, flour, salt, and baking powder until combined.",
            "Spread batter into the prepared pan.",
            "Bake for 25-30 minutes until a toothpick comes out with fudgy crumbs.",
            "Let cool before cutting into squares."
        ]
    },
    {
        image: pandan,
        header: "Buko Pandan",
        content: "A Filipino favorite made with young coconut, pandan jelly, and sweet cream.",
        category: "Dessert",
        id: 30,
        video_url: "https://www.youtube.com/watch?v=Vfh7fDkcjJQ",
        ingredients: [
            "2 cups young coconut strips",
            "1 pack pandan-flavored jelly, prepared and cubed",
            "1 can (14 ounces) sweetened condensed milk",
            "2 cups heavy cream",
            "1 cup evaporated milk",
            "1 teaspoon pandan extract (optional)"
        ],
        procedure: [
            "Prepare pandan jelly according to package instructions, cool, and cut into cubes.",
            "In a bowl, mix condensed milk, evaporated milk, heavy cream, and pandan extract if using.",
            "Add young coconut strips and pandan jelly cubes to the cream mixture.",
            "Stir gently to combine.",
            "Refrigerate for at least 2 hours before serving chilled."
        ]
    }
];
