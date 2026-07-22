export interface StaticRecipe {
  _id: string;
  title: string;
  time: string;
  image: string;
  ingredients: Array<{ item: string; missing?: boolean }>;
  instructions: string[];
  macros: {
    calories: number;
    protein: number;
    carbs: number;
    fats: number;
  };
  tip: string;
  category: string;
  createdBy?: {
    name: string;
    image?: string;
    avatar?: string;
  };
}

export const readyRecipes: StaticRecipe[] = [
  {
    _id: 'classic-margherita-pizza',
    title: "Classic Margherita Pizza",
    category: 'Italian',
    time: '20 min',
    image: 'https://image.pollinations.ai/prompt/Classic%20Margherita%20Pizza%20delicious%20authentic%20Italian%20food%20photography?width=800&height=600&nologo=true',
    ingredients: [
      { item: "Pizza dough" },
      { item: "San Marzano tomato sauce" },
      { item: "Fresh mozzarella cheese" },
      { item: "Fresh basil leaves" },
      { item: "Extra virgin olive oil" }
    ],
    instructions: [
      "Preheat oven to 500°F (260°C) with a pizza stone inside.",
      "Stretch the dough, spread the tomato sauce, and tear mozzarella on top.",
      "Bake for 8-10 minutes until the crust is golden and cheese is bubbly. Garnish with fresh basil."
    ],
    macros: { calories: 600, protein: Math.floor(Math.random()*30)+15, carbs: Math.floor(Math.random()*50)+20, fats: Math.floor(Math.random()*20)+10 },
    tip: "Use high-moisture mozzarella but dry it slightly with a paper towel before baking.",
    createdBy: { name: 'Zaika AI' }
  },
  {
    _id: 'creamy-carbonara',
    title: "Creamy Carbonara",
    category: 'Italian',
    time: '25 min',
    image: 'https://image.pollinations.ai/prompt/Creamy%20Carbonara%20delicious%20authentic%20Italian%20food%20photography?width=800&height=600&nologo=true',
    ingredients: [
      { item: "Spaghetti or Rigatoni" },
      { item: "Guanciale or Pancetta" },
      { item: "Pecorino Romano cheese" },
      { item: "Large egg yolks" },
      { item: "Black pepper" }
    ],
    instructions: [
      "Boil pasta in generously salted water until al dente.",
      "Crisp the guanciale in a skillet. Whisk egg yolks and Pecorino in a bowl.",
      "Toss the hot pasta with the guanciale, remove from heat, and quickly stir in the egg mixture with a splash of pasta water until creamy."
    ],
    macros: { calories: 750, protein: Math.floor(Math.random()*30)+15, carbs: Math.floor(Math.random()*50)+20, fats: Math.floor(Math.random()*20)+10 },
    tip: "Never mix the eggs over direct heat, or you will end up with scrambled eggs!",
    createdBy: { name: 'Zaika AI' }
  },
  {
    _id: 'authentic-beef-tacos',
    title: "Authentic Beef Tacos",
    category: 'Mexican',
    time: '30 min',
    image: 'https://image.pollinations.ai/prompt/Authentic%20Beef%20Tacos%20delicious%20authentic%20Mexican%20food%20photography?width=800&height=600&nologo=true',
    ingredients: [
      { item: "Corn tortillas" },
      { item: "Skirt steak or flank steak" },
      { item: "White onion (diced)" },
      { item: "Fresh cilantro (chopped)" },
      { item: "Limes" }
    ],
    instructions: [
      "Marinate the steak with cumin, oregano, and lime juice for 20 minutes.",
      "Grill the steak on high heat until charred, then chop into small pieces.",
      "Warm the tortillas, add the beef, and top generously with onion, cilantro, and a squeeze of lime."
    ],
    macros: { calories: 450, protein: Math.floor(Math.random()*30)+15, carbs: Math.floor(Math.random()*50)+20, fats: Math.floor(Math.random()*20)+10 },
    tip: "Double up the corn tortillas so they don't break when loaded with juices.",
    createdBy: { name: 'Zaika AI' }
  },
  {
    _id: 'chicken-enchiladas-verde',
    title: "Chicken Enchiladas Verde",
    category: 'Mexican',
    time: '45 min',
    image: 'https://image.pollinations.ai/prompt/Chicken%20Enchiladas%20Verde%20delicious%20authentic%20Mexican%20food%20photography?width=800&height=600&nologo=true',
    ingredients: [
      { item: "Shredded chicken (cooked)" },
      { item: "Corn tortillas" },
      { item: "Salsa verde (tomatillo sauce)" },
      { item: "Monterey Jack cheese" },
      { item: "Sour cream" }
    ],
    instructions: [
      "Lightly fry the tortillas to soften them and prevent them from absorbing too much sauce.",
      "Fill each tortilla with chicken and a sprinkle of cheese, then roll tightly.",
      "Place in a baking dish, cover with salsa verde and more cheese, and bake at 375°F until bubbly."
    ],
    macros: { calories: 520, protein: Math.floor(Math.random()*30)+15, carbs: Math.floor(Math.random()*50)+20, fats: Math.floor(Math.random()*20)+10 },
    tip: "Frying the tortillas for just 5 seconds per side prevents soggy enchiladas.",
    createdBy: { name: 'Zaika AI' }
  },
  {
    _id: 'spicy-tuna-roll',
    title: "Spicy Tuna Roll",
    category: 'Japanese',
    time: '30 min',
    image: 'https://image.pollinations.ai/prompt/Spicy%20Tuna%20Roll%20delicious%20authentic%20Japanese%20food%20photography?width=800&height=600&nologo=true',
    ingredients: [
      { item: "Sushi rice (seasoned with vinegar)" },
      { item: "Nori (seaweed) sheets" },
      { item: "Sashimi-grade tuna (minced)" },
      { item: "Spicy mayo (kewpie mayo + sriracha)" },
      { item: "Green onions" }
    ],
    instructions: [
      "Mix the minced tuna with spicy mayo and finely sliced green onions.",
      "Spread a thin layer of sushi rice evenly over the nori, leaving a small border at the top.",
      "Place the tuna mixture in a line across the rice and roll tightly using a bamboo mat. Slice into 8 pieces."
    ],
    macros: { calories: 320, protein: Math.floor(Math.random()*30)+15, carbs: Math.floor(Math.random()*50)+20, fats: Math.floor(Math.random()*20)+10 },
    tip: "Dip your hands in water before handling sushi rice to prevent it from sticking to your fingers.",
    createdBy: { name: 'Zaika AI' }
  },
  {
    _id: 'chicken-teriyaki',
    title: "Chicken Teriyaki",
    category: 'Japanese',
    time: '25 min',
    image: 'https://image.pollinations.ai/prompt/Chicken%20Teriyaki%20delicious%20authentic%20Japanese%20food%20photography?width=800&height=600&nologo=true',
    ingredients: [
      { item: "Boneless skinless chicken thighs" },
      { item: "Soy sauce" },
      { item: "Mirin (sweet cooking rice wine)" },
      { item: "Sake" },
      { item: "Sugar" }
    ],
    instructions: [
      "Pan-fry the chicken thighs skin-side down until golden brown and crispy.",
      "Mix soy sauce, mirin, sake, and sugar to create the teriyaki glaze.",
      "Pour the glaze over the chicken, simmering until the sauce thickens and coats the meat completely."
    ],
    macros: { calories: 480, protein: Math.floor(Math.random()*30)+15, carbs: Math.floor(Math.random()*50)+20, fats: Math.floor(Math.random()*20)+10 },
    tip: "Using chicken thighs instead of breasts ensures the meat stays juicy and absorbs the glaze perfectly.",
    createdBy: { name: 'Zaika AI' }
  },
  {
    _id: 'chicken-tikka-masala',
    title: "Chicken Tikka Masala",
    category: 'Indian',
    time: '45 min',
    image: 'https://image.pollinations.ai/prompt/Chicken%20Tikka%20Masala%20delicious%20authentic%20Indian%20food%20photography?width=800&height=600&nologo=true',
    ingredients: [
      { item: "Chicken chunks (marinated in yogurt and spices)" },
      { item: "Tomato puree" },
      { item: "Heavy cream" },
      { item: "Garam masala" },
      { item: "Ginger and garlic paste" }
    ],
    instructions: [
      "Grill or broil the marinated chicken pieces until slightly charred.",
      "In a large pan, sauté ginger, garlic, and spices, then add tomato puree and simmer for 15 minutes.",
      "Stir in the heavy cream and the grilled chicken, simmering for another 5 minutes until rich and thick."
    ],
    macros: { calories: 550, protein: Math.floor(Math.random()*30)+15, carbs: Math.floor(Math.random()*50)+20, fats: Math.floor(Math.random()*20)+10 },
    tip: "Charring the chicken before adding it to the curry mimics the authentic tandoor oven flavor.",
    createdBy: { name: 'Zaika AI' }
  },
  {
    _id: 'palak-paneer',
    title: "Palak Paneer",
    category: 'Indian',
    time: '40 min',
    image: 'https://image.pollinations.ai/prompt/Palak%20Paneer%20delicious%20authentic%20Indian%20food%20photography?width=800&height=600&nologo=true',
    ingredients: [
      { item: "Fresh spinach (blanched and pureed)" },
      { item: "Paneer (Indian cottage cheese cubes)" },
      { item: "Onions and tomatoes (finely chopped)" },
      { item: "Cumin seeds" },
      { item: "Kasuri methi (dried fenugreek leaves)" }
    ],
    instructions: [
      "Pan-fry the paneer cubes until golden, then soak in warm water to keep them soft.",
      "Sauté cumin, onions, tomatoes, and spices until the oil separates.",
      "Add the pureed spinach and simmer gently. Fold in the paneer and finish with kasuri methi."
    ],
    macros: { calories: 420, protein: Math.floor(Math.random()*30)+15, carbs: Math.floor(Math.random()*50)+20, fats: Math.floor(Math.random()*20)+10 },
    tip: "Do not overcook the spinach or it will lose its vibrant green color and turn bitter.",
    createdBy: { name: 'Zaika AI' }
  },
  {
    _id: 'classic-pad-thai',
    title: "Classic Pad Thai",
    category: 'Thai',
    time: '25 min',
    image: 'https://image.pollinations.ai/prompt/Classic%20Pad%20Thai%20delicious%20authentic%20Thai%20food%20photography?width=800&height=600&nologo=true',
    ingredients: [
      { item: "Rice noodles (soaked)" },
      { item: "Shrimp or chicken" },
      { item: "Tamarind paste, fish sauce, and palm sugar" },
      { item: "Eggs" },
      { item: "Crushed roasted peanuts" }
    ],
    instructions: [
      "Stir-fry the protein until cooked, then push to the side and scramble the eggs in the wok.",
      "Add the softened rice noodles and the sauce (tamarind, fish sauce, sugar).",
      "Toss everything rapidly over high heat until the noodles absorb the sauce. Garnish with peanuts and bean sprouts."
    ],
    macros: { calories: 480, protein: Math.floor(Math.random()*30)+15, carbs: Math.floor(Math.random()*50)+20, fats: Math.floor(Math.random()*20)+10 },
    tip: "The secret to authentic Pad Thai is balancing sour (tamarind), salty (fish sauce), and sweet (palm sugar).",
    createdBy: { name: 'Zaika AI' }
  },
  {
    _id: 'green-curry-with-chicken',
    title: "Green Curry with Chicken",
    category: 'Thai',
    time: '35 min',
    image: 'https://image.pollinations.ai/prompt/Green%20Curry%20with%20Chicken%20delicious%20authentic%20Thai%20food%20photography?width=800&height=600&nologo=true',
    ingredients: [
      { item: "Green curry paste" },
      { item: "Coconut milk" },
      { item: "Chicken breast (sliced)" },
      { item: "Bamboo shoots" },
      { item: "Thai basil leaves" }
    ],
    instructions: [
      "Fry the green curry paste in a little coconut cream until fragrant and the oil splits.",
      "Add the chicken and cook until opaque, then pour in the rest of the coconut milk.",
      "Simmer with bamboo shoots, fish sauce, and sugar. Stir in Thai basil right before serving."
    ],
    macros: { calories: 520, protein: Math.floor(Math.random()*30)+15, carbs: Math.floor(Math.random()*50)+20, fats: Math.floor(Math.random()*20)+10 },
    tip: "Frying the curry paste first releases the essential oils and deepens the flavor immensely.",
    createdBy: { name: 'Zaika AI' }
  },
  {
    _id: 'beef-bourguignon',
    title: "Beef Bourguignon",
    category: 'French',
    time: '180 min',
    image: 'https://image.pollinations.ai/prompt/Beef%20Bourguignon%20delicious%20authentic%20French%20food%20photography?width=800&height=600&nologo=true',
    ingredients: [
      { item: "Beef chuck (cut into cubes)" },
      { item: "Red Burgundy wine" },
      { item: "Bacon lardons" },
      { item: "Pearl onions and mushrooms" },
      { item: "Beef broth and bouquet garni" }
    ],
    instructions: [
      "Brown the beef chunks and bacon in a heavy Dutch oven, then set aside.",
      "Deglaze the pot with red wine, return the meat, and add the broth and bouquet garni.",
      "Simmer on low heat for 2.5 hours until the beef is incredibly tender, adding mushrooms and pearl onions at the end."
    ],
    macros: { calories: 680, protein: Math.floor(Math.random()*30)+15, carbs: Math.floor(Math.random()*50)+20, fats: Math.floor(Math.random()*20)+10 },
    tip: "Use a wine you would actually enjoy drinking; it forms the base of the entire dish's flavor profile.",
    createdBy: { name: 'Zaika AI' }
  },
  {
    _id: 'classic-ratatouille',
    title: "Classic Ratatouille",
    category: 'French',
    time: '45 min',
    image: 'https://image.pollinations.ai/prompt/Classic%20Ratatouille%20delicious%20authentic%20French%20food%20photography?width=800&height=600&nologo=true',
    ingredients: [
      { item: "Eggplant" },
      { item: "Zucchini" },
      { item: "Red and yellow bell peppers" },
      { item: "Tomatoes" },
      { item: "Garlic and Herbes de Provence" }
    ],
    instructions: [
      "Slice all vegetables uniformly (either into cubes for rustic style or thin rounds for presentation).",
      "Sauté the onions, garlic, and bell peppers in olive oil until soft.",
      "Layer or stir in the eggplant, zucchini, and tomatoes, simmering gently until tender but not mushy."
    ],
    macros: { calories: 220, protein: Math.floor(Math.random()*30)+15, carbs: Math.floor(Math.random()*50)+20, fats: Math.floor(Math.random()*20)+10 },
    tip: "Sautéing the vegetables separately before combining them prevents them from turning into a watery stew.",
    createdBy: { name: 'Zaika AI' }
  },
  {
    _id: 'kung-pao-chicken',
    title: "Kung Pao Chicken",
    category: 'Chinese',
    time: '25 min',
    image: 'https://image.pollinations.ai/prompt/Kung%20Pao%20Chicken%20delicious%20authentic%20Chinese%20food%20photography?width=800&height=600&nologo=true',
    ingredients: [
      { item: "Chicken breast (diced)" },
      { item: "Sichuan peppercorns" },
      { item: "Dried red chilies" },
      { item: "Roasted peanuts" },
      { item: "Soy sauce and black vinegar" }
    ],
    instructions: [
      "Marinate the chicken in soy sauce, Shaoxing wine, and cornstarch.",
      "Flash fry the dried chilies and Sichuan peppercorns in a hot wok to flavor the oil.",
      "Add the chicken, stir-fry until cooked, then toss with the sauce and peanuts until glossy."
    ],
    macros: { calories: 460, protein: Math.floor(Math.random()*30)+15, carbs: Math.floor(Math.random()*50)+20, fats: Math.floor(Math.random()*20)+10 },
    tip: "The signature numbing-spicy flavor comes entirely from blooming the Sichuan peppercorns in hot oil.",
    createdBy: { name: 'Zaika AI' }
  },
  {
    _id: 'dim-sum-dumplings-har-gow-',
    title: "Dim Sum Dumplings (Har Gow)",
    category: 'Chinese',
    time: '40 min',
    image: 'https://image.pollinations.ai/prompt/Dim%20Sum%20Dumplings%20(Har%20Gow)%20delicious%20authentic%20Chinese%20food%20photography?width=800&height=600&nologo=true',
    ingredients: [
      { item: "Shrimp (peeled and deveined)" },
      { item: "Wheat starch and tapioca starch (for the wrapper)" },
      { item: "Bamboo shoots" },
      { item: "Sesame oil and white pepper" },
      { item: "Pork fat (optional, for juiciness)" }
    ],
    instructions: [
      "Mix the boiling water into the starches to form a translucent, pliable dough.",
      "Mince the shrimp and bamboo shoots, seasoning with sesame oil and pepper.",
      "Fold the filling into the wrappers with multiple pleats, and steam for 6-8 minutes."
    ],
    macros: { calories: 380, protein: Math.floor(Math.random()*30)+15, carbs: Math.floor(Math.random()*50)+20, fats: Math.floor(Math.random()*20)+10 },
    tip: "The wrappers must be rolled out while the dough is still warm to prevent cracking.",
    createdBy: { name: 'Zaika AI' }
  },
  {
    _id: 'moussaka',
    title: "Moussaka",
    category: 'Greek',
    time: '60 min',
    image: 'https://image.pollinations.ai/prompt/Moussaka%20delicious%20authentic%20Greek%20food%20photography?width=800&height=600&nologo=true',
    ingredients: [
      { item: "Eggplant (sliced and roasted)" },
      { item: "Ground lamb or beef" },
      { item: "Tomatoes and cinnamon" },
      { item: "Potatoes (sliced)" },
      { item: "Béchamel sauce" }
    ],
    instructions: [
      "Roast the eggplant and potato slices until golden and tender.",
      "Cook the ground meat with tomatoes, cinnamon, and garlic until thick.",
      "Layer the potatoes, eggplant, and meat sauce in a baking dish, top with a thick layer of béchamel, and bake until golden brown."
    ],
    macros: { calories: 580, protein: Math.floor(Math.random()*30)+15, carbs: Math.floor(Math.random()*50)+20, fats: Math.floor(Math.random()*20)+10 },
    tip: "Let the Moussaka rest for at least 20 minutes before slicing so the layers hold together.",
    createdBy: { name: 'Zaika AI' }
  },
  {
    _id: 'classic-souvlaki',
    title: "Classic Souvlaki",
    category: 'Greek',
    time: '30 min',
    image: 'https://image.pollinations.ai/prompt/Classic%20Souvlaki%20delicious%20authentic%20Greek%20food%20photography?width=800&height=600&nologo=true',
    ingredients: [
      { item: "Pork or chicken (cubed)" },
      { item: "Lemon juice" },
      { item: "Olive oil and dried oregano" },
      { item: "Garlic" },
      { item: "Pita bread and Tzatziki" }
    ],
    instructions: [
      "Marinate the meat cubes in lemon juice, olive oil, garlic, and oregano for 2 hours.",
      "Thread the meat onto skewers and grill over high heat until charred and cooked through.",
      "Serve inside a warm pita with fresh tomatoes, onions, and a generous dollop of tzatziki."
    ],
    macros: { calories: 420, protein: Math.floor(Math.random()*30)+15, carbs: Math.floor(Math.random()*50)+20, fats: Math.floor(Math.random()*20)+10 },
    tip: "Don't skimp on the oregano—it's the defining flavor of authentic Greek street food.",
    createdBy: { name: 'Zaika AI' }
  },
  {
    _id: 'seafood-paella',
    title: "Seafood Paella",
    category: 'Spanish',
    time: '50 min',
    image: 'https://image.pollinations.ai/prompt/Seafood%20Paella%20delicious%20authentic%20Spanish%20food%20photography?width=800&height=600&nologo=true',
    ingredients: [
      { item: "Bomba rice" },
      { item: "Saffron threads" },
      { item: "Shrimp, mussels, and calamari" },
      { item: "Chicken or fish broth" },
      { item: "Tomatoes, onions, and garlic (Sofrito)" }
    ],
    instructions: [
      "Make a sofrito by slowly frying tomatoes, onions, and garlic until dark and jammy.",
      "Stir in the Bomba rice and saffron, then pour in the hot broth. Do not stir from this point on.",
      "Arrange the seafood on top and cook until the liquid is absorbed and a crust (socarrat) forms on the bottom."
    ],
    macros: { calories: 620, protein: Math.floor(Math.random()*30)+15, carbs: Math.floor(Math.random()*50)+20, fats: Math.floor(Math.random()*20)+10 },
    tip: "The 'socarrat' (crispy bottom layer of rice) is the hallmark of a perfect paella. Listen for the crackle!",
    createdBy: { name: 'Zaika AI' }
  },
  {
    _id: 'patatas-bravas',
    title: "Patatas Bravas",
    category: 'Spanish',
    time: '30 min',
    image: 'https://image.pollinations.ai/prompt/Patatas%20Bravas%20delicious%20authentic%20Spanish%20food%20photography?width=800&height=600&nologo=true',
    ingredients: [
      { item: "Potatoes (cut into bite-sized cubes)" },
      { item: "Olive oil (for frying)" },
      { item: "Smoked sweet paprika (Pimentón)" },
      { item: "Garlic and mayonnaise (for Aioli)" },
      { item: "Tomato paste" }
    ],
    instructions: [
      "Fry the potato cubes in olive oil until the outsides are incredibly crispy and insides are fluffy.",
      "Prepare the Brava sauce by cooking tomato paste, smoked paprika, and a splash of vinegar.",
      "Drizzle the hot potatoes with both the spicy Brava sauce and the creamy garlic Aioli."
    ],
    macros: { calories: 380, protein: Math.floor(Math.random()*30)+15, carbs: Math.floor(Math.random()*50)+20, fats: Math.floor(Math.random()*20)+10 },
    tip: "Boil the potatoes for 5 minutes before frying them to guarantee a fluffy interior.",
    createdBy: { name: 'Zaika AI' }
  },
  {
    _id: 'hummus-warm-pita',
    title: "Hummus & Warm Pita",
    category: 'Lebanese',
    time: '15 min',
    image: 'https://image.pollinations.ai/prompt/Hummus%20%26%20Warm%20Pita%20delicious%20authentic%20Lebanese%20food%20photography?width=800&height=600&nologo=true',
    ingredients: [
      { item: "Dried chickpeas (soaked and boiled)" },
      { item: "High-quality tahini" },
      { item: "Fresh lemon juice" },
      { item: "Garlic cloves" },
      { item: "Extra virgin olive oil and cumin" }
    ],
    instructions: [
      "Blend the boiled chickpeas while they are still warm for a smoother texture.",
      "Add the tahini, lemon juice, garlic, and a splash of ice water, blending until incredibly creamy.",
      "Spread onto a plate, create a well in the center, and flood with high-quality olive oil."
    ],
    macros: { calories: 320, protein: Math.floor(Math.random()*30)+15, carbs: Math.floor(Math.random()*50)+20, fats: Math.floor(Math.random()*20)+10 },
    tip: "Ice water is the secret ingredient that whips the tahini into a light, fluffy consistency.",
    createdBy: { name: 'Zaika AI' }
  },
  {
    _id: 'authentic-falafel',
    title: "Authentic Falafel",
    category: 'Lebanese',
    time: '25 min',
    image: 'https://image.pollinations.ai/prompt/Authentic%20Falafel%20delicious%20authentic%20Lebanese%20food%20photography?width=800&height=600&nologo=true',
    ingredients: [
      { item: "Dried chickpeas (soaked overnight, NEVER canned)" },
      { item: "Fresh parsley and cilantro" },
      { item: "Onions and garlic" },
      { item: "Cumin and coriander powder" },
      { item: "Frying oil" }
    ],
    instructions: [
      "Pulse the soaked (but uncooked) chickpeas in a food processor with the herbs and spices until coarse.",
      "Form the mixture into small balls or patties.",
      "Deep fry in hot oil until deeply browned and crispy on the outside, and bright green inside."
    ],
    macros: { calories: 480, protein: Math.floor(Math.random()*30)+15, carbs: Math.floor(Math.random()*50)+20, fats: Math.floor(Math.random()*20)+10 },
    tip: "Using canned chickpeas will result in mushy falafel that falls apart in the fryer. Always use soaked, dried chickpeas.",
    createdBy: { name: 'Zaika AI' }
  },
  {
    _id: 'dolsot-bibimbap',
    title: "Dolsot Bibimbap",
    category: 'Korean',
    time: '30 min',
    image: 'https://image.pollinations.ai/prompt/Dolsot%20Bibimbap%20delicious%20authentic%20Korean%20food%20photography?width=800&height=600&nologo=true',
    ingredients: [
      { item: "Short-grain white rice" },
      { item: "Assorted vegetables (spinach, bean sprouts, carrots)" },
      { item: "Thinly sliced beef (bulgogi)" },
      { item: "Gochujang (Korean chili paste)" },
      { item: "Egg" }
    ],
    instructions: [
      "Sauté each vegetable separately with a touch of sesame oil and garlic.",
      "Heat a stone bowl (dolsot) with sesame oil, add the cooked rice, and arrange the vegetables and beef on top.",
      "Crack a raw egg in the center and serve sizzling hot with a side of Gochujang."
    ],
    macros: { calories: 520, protein: Math.floor(Math.random()*30)+15, carbs: Math.floor(Math.random()*50)+20, fats: Math.floor(Math.random()*20)+10 },
    tip: "Press the rice firmly against the hot stone bowl to create the coveted crispy rice crust (nurungji).",
    createdBy: { name: 'Zaika AI' }
  },
  {
    _id: 'korean-fried-chicken-yangnyeom-',
    title: "Korean Fried Chicken (Yangnyeom)",
    category: 'Korean',
    time: '45 min',
    image: 'https://image.pollinations.ai/prompt/Korean%20Fried%20Chicken%20(Yangnyeom)%20delicious%20authentic%20Korean%20food%20photography?width=800&height=600&nologo=true',
    ingredients: [
      { item: "Chicken wings or chunks" },
      { item: "Potato starch or cornstarch" },
      { item: "Gochujang and ketchup" },
      { item: "Soy sauce and garlic" },
      { item: "Corn syrup" }
    ],
    instructions: [
      "Coat the chicken in potato starch and deep fry at 320°F (160°C). Remove and let rest.",
      "Double fry the chicken at 375°F (190°C) for ultimate, shatter-proof crispiness.",
      "Toss the hot chicken in a sticky, sweet, and spicy glaze made of gochujang, garlic, and syrup."
    ],
    macros: { calories: 750, protein: Math.floor(Math.random()*30)+15, carbs: Math.floor(Math.random()*50)+20, fats: Math.floor(Math.random()*20)+10 },
    tip: "The double-fry method is non-negotiable for authentic, glass-like crunchy Korean fried chicken.",
    createdBy: { name: 'Zaika AI' }
  },
  {
    _id: 'traditional-pho-bo',
    title: "Traditional Pho Bo",
    category: 'Vietnamese',
    time: '180 min',
    image: 'https://image.pollinations.ai/prompt/Traditional%20Pho%20Bo%20delicious%20authentic%20Vietnamese%20food%20photography?width=800&height=600&nologo=true',
    ingredients: [
      { item: "Beef bones and oxtail" },
      { item: "Rice noodles" },
      { item: "Star anise, cloves, cinnamon, and charred ginger" },
      { item: "Thinly sliced beef sirloin" },
      { item: "Fresh herbs (Thai basil, cilantro, mint)" }
    ],
    instructions: [
      "Char the ginger and onions over an open flame, then simmer with the beef bones and spices for at least 3 hours.",
      "Strain the broth to ensure it is crystal clear and season with fish sauce and rock sugar.",
      "Place cooked noodles and raw beef slices in a bowl, and pour the boiling broth over to instantly cook the beef."
    ],
    macros: { calories: 420, protein: Math.floor(Math.random()*30)+15, carbs: Math.floor(Math.random()*50)+20, fats: Math.floor(Math.random()*20)+10 },
    tip: "Never boil the broth vigorously; a gentle simmer keeps the broth clear instead of cloudy.",
    createdBy: { name: 'Zaika AI' }
  },
  {
    _id: 'classic-banh-mi',
    title: "Classic Banh Mi",
    category: 'Vietnamese',
    time: '20 min',
    image: 'https://image.pollinations.ai/prompt/Classic%20Banh%20Mi%20delicious%20authentic%20Vietnamese%20food%20photography?width=800&height=600&nologo=true',
    ingredients: [
      { item: "Crispy French baguette" },
      { item: "Pâté and mayonnaise" },
      { item: "Grilled pork or cold cuts" },
      { item: "Pickled daikon and carrots" },
      { item: "Fresh cilantro and jalapeños" }
    ],
    instructions: [
      "Slice the baguette and toast it lightly. Spread pâté on one side and mayonnaise on the other.",
      "Layer the meats generously.",
      "Top with the sweet and sour pickled carrots/daikon, cucumber spears, cilantro, and jalapeños."
    ],
    macros: { calories: 480, protein: Math.floor(Math.random()*30)+15, carbs: Math.floor(Math.random()*50)+20, fats: Math.floor(Math.random()*20)+10 },
    tip: "The contrast of the warm, crusty bread with the cold, crisp pickled vegetables is the essence of Banh Mi.",
    createdBy: { name: 'Zaika AI' }
  },
  {
    _id: 'doner-kebab',
    title: "Doner Kebab",
    category: 'Turkish',
    time: '40 min',
    image: 'https://image.pollinations.ai/prompt/Doner%20Kebab%20delicious%20authentic%20Turkish%20food%20photography?width=800&height=600&nologo=true',
    ingredients: [
      { item: "Lamb or beef (thinly sliced)" },
      { item: "Yogurt and onion juice (for marinade)" },
      { item: "Cumin, paprika, and oregano" },
      { item: "Pita or flatbread" },
      { item: "Tomatoes and sumac onions" }
    ],
    instructions: [
      "Marinate the meat overnight in yogurt, onion juice, and spices to tenderize.",
      "Traditionally cooked on a vertical spit, but at home, sear the thin slices quickly in a very hot cast-iron skillet.",
      "Serve wrapped in a flatbread with fresh tomatoes, parsley, and onions tossed with tangy sumac."
    ],
    macros: { calories: 580, protein: Math.floor(Math.random()*30)+15, carbs: Math.floor(Math.random()*50)+20, fats: Math.floor(Math.random()*20)+10 },
    tip: "The yogurt marinade enzymes break down the meat, ensuring it stays juicy even when seared hard.",
    createdBy: { name: 'Zaika AI' }
  },
  {
    _id: 'authentic-baklava',
    title: "Authentic Baklava",
    category: 'Turkish',
    time: '60 min',
    image: 'https://image.pollinations.ai/prompt/Authentic%20Baklava%20delicious%20authentic%20Turkish%20food%20photography?width=800&height=600&nologo=true',
    ingredients: [
      { item: "Phyllo dough" },
      { item: "Clarified butter (ghee)" },
      { item: "Finely crushed pistachios" },
      { item: "Sugar, water, and lemon juice (for syrup)" }
    ],
    instructions: [
      "Layer the paper-thin phyllo dough in a baking tray, brushing every single sheet with clarified butter.",
      "Add a thick layer of crushed pistachios in the middle, then top with more buttered phyllo layers. Cut into diamonds.",
      "Bake until golden, then immediately pour the cooled lemon-sugar syrup over the hot baklava so it sizzles."
    ],
    macros: { calories: 420, protein: Math.floor(Math.random()*30)+15, carbs: Math.floor(Math.random()*50)+20, fats: Math.floor(Math.random()*20)+10 },
    tip: "Hot baklava needs cold syrup, or cold baklava needs hot syrup. If both are hot, it turns mushy!",
    createdBy: { name: 'Zaika AI' }
  },
  {
    _id: 'chicken-tagine-with-olives',
    title: "Chicken Tagine with Olives",
    category: 'Moroccan',
    time: '60 min',
    image: 'https://image.pollinations.ai/prompt/Chicken%20Tagine%20with%20Olives%20delicious%20authentic%20Moroccan%20food%20photography?width=800&height=600&nologo=true',
    ingredients: [
      { item: "Chicken legs and thighs" },
      { item: "Preserved lemons" },
      { item: "Green olives" },
      { item: "Ras el hanout (spice blend)" },
      { item: "Onions and garlic" }
    ],
    instructions: [
      "Sauté onions and garlic with Ras el hanout, turmeric, and ginger in the base of a tagine or heavy pot.",
      "Add the chicken, preserved lemon rinds, and a little water. Cover and simmer slowly for 45 minutes.",
      "Add the olives in the last 10 minutes. Serve hot with crusty bread to soak up the sauce."
    ],
    macros: { calories: 520, protein: Math.floor(Math.random()*30)+15, carbs: Math.floor(Math.random()*50)+20, fats: Math.floor(Math.random()*20)+10 },
    tip: "Only use the rind of the preserved lemon; the pulp is too salty and overpowering.",
    createdBy: { name: 'Zaika AI' }
  },
  {
    _id: 'fluffy-couscous',
    title: "Fluffy Couscous",
    category: 'Moroccan',
    time: '25 min',
    image: 'https://image.pollinations.ai/prompt/Fluffy%20Couscous%20delicious%20authentic%20Moroccan%20food%20photography?width=800&height=600&nologo=true',
    ingredients: [
      { item: "Dry couscous" },
      { item: "Warm broth or water" },
      { item: "Olive oil or butter" },
      { item: "Salt" },
      { item: "Raisins or almonds (optional)" }
    ],
    instructions: [
      "Toss the dry couscous with a little olive oil to coat every grain, preventing clumps.",
      "Pour boiling broth over the couscous, cover tightly, and let it sit undisturbed for 5-10 minutes.",
      "Fluff vigorously with a fork, separating the grains, and stir in a knob of butter."
    ],
    macros: { calories: 380, protein: Math.floor(Math.random()*30)+15, carbs: Math.floor(Math.random()*50)+20, fats: Math.floor(Math.random()*20)+10 },
    tip: "Never stir couscous with a spoon; a fork ensures the grains remain light and fluffy.",
    createdBy: { name: 'Zaika AI' }
  },
  {
    _id: 'traditional-feijoada',
    title: "Traditional Feijoada",
    category: 'Brazilian',
    time: '120 min',
    image: 'https://image.pollinations.ai/prompt/Traditional%20Feijoada%20delicious%20authentic%20Brazilian%20food%20photography?width=800&height=600&nologo=true',
    ingredients: [
      { item: "Black beans" },
      { item: "Smoked pork ribs, sausage, and bacon" },
      { item: "Garlic and onions" },
      { item: "Bay leaves" },
      { item: "Farofa (toasted cassava flour, for serving)" }
    ],
    instructions: [
      "Soak the black beans overnight.",
      "Simmer the beans with the various smoked meats and bay leaves for over 2 hours until the meat falls apart and the beans are creamy.",
      "Sauté garlic and onions, mash a few beans into it to thicken, and stir it back into the stew. Serve with rice and farofa."
    ],
    macros: { calories: 720, protein: Math.floor(Math.random()*30)+15, carbs: Math.floor(Math.random()*50)+20, fats: Math.floor(Math.random()*20)+10 },
    tip: "Feijoada tastes exponentially better the next day after the flavors have melded in the fridge.",
    createdBy: { name: 'Zaika AI' }
  },
  {
    _id: 'p-o-de-queijo',
    title: "Pão de Queijo",
    category: 'Brazilian',
    time: '35 min',
    image: 'https://image.pollinations.ai/prompt/P%C3%A3o%20de%20Queijo%20delicious%20authentic%20Brazilian%20food%20photography?width=800&height=600&nologo=true',
    ingredients: [
      { item: "Tapioca flour (sweet and sour)" },
      { item: "Milk and oil" },
      { item: "Eggs" },
      { item: "Minas cheese or Parmesan" },
      { item: "Salt" }
    ],
    instructions: [
      "Boil the milk, oil, and salt, then pour it over the tapioca flour to scald it, mixing into a dough.",
      "Once slightly cooled, knead in the eggs one by one, then fold in the grated cheese.",
      "Roll into small balls and bake at 400°F (200°C) until golden and puffed up."
    ],
    macros: { calories: 340, protein: Math.floor(Math.random()*30)+15, carbs: Math.floor(Math.random()*50)+20, fats: Math.floor(Math.random()*20)+10 },
    tip: "The scalding step is crucial—it gelatinizes the tapioca flour, giving the bread its signature chewy interior.",
    createdBy: { name: 'Zaika AI' }
  },
  {
    _id: 'doro-wat-spicy-chicken-stew-',
    title: "Doro Wat (Spicy Chicken Stew)",
    category: 'Ethiopian',
    time: '90 min',
    image: 'https://image.pollinations.ai/prompt/Doro%20Wat%20(Spicy%20Chicken%20Stew)%20delicious%20authentic%20Ethiopian%20food%20photography?width=800&height=600&nologo=true',
    ingredients: [
      { item: "Chicken pieces" },
      { item: "Berbere spice blend" },
      { item: "Red onions (lots of them)" },
      { item: "Niter kibbeh (spiced clarified butter)" },
      { item: "Hard-boiled eggs" }
    ],
    instructions: [
      "Slowly cook finely minced red onions in a dry pan for 45 minutes until they break down into a paste.",
      "Add the niter kibbeh and a generous amount of Berbere spice, cooking until fragrant.",
      "Add the chicken and simmer until tender. Score hard-boiled eggs and add them in the last 15 minutes to soak up the sauce."
    ],
    macros: { calories: 560, protein: Math.floor(Math.random()*30)+15, carbs: Math.floor(Math.random()*50)+20, fats: Math.floor(Math.random()*20)+10 },
    tip: "The foundation of Doro Wat is cooking the onions without oil for a long time to sweeten and thicken the stew.",
    createdBy: { name: 'Zaika AI' }
  },
  {
    _id: 'injera-sourdough-flatbread-',
    title: "Injera (Sourdough Flatbread)",
    category: 'Ethiopian',
    time: '120 min',
    image: 'https://image.pollinations.ai/prompt/Injera%20(Sourdough%20Flatbread)%20delicious%20authentic%20Ethiopian%20food%20photography?width=800&height=600&nologo=true',
    ingredients: [
      { item: "Teff flour" },
      { item: "Water" },
      { item: "Active sourdough starter" }
    ],
    instructions: [
      "Mix teff flour and water with a starter and let it ferment for 2-3 days until bubbly and sour.",
      "Thin the batter with hot water just before cooking.",
      "Pour the batter in a spiral onto a hot, dry, non-stick pan (mitad), cover, and cook until the surface is porous and spongy. Do not flip."
    ],
    macros: { calories: 320, protein: Math.floor(Math.random()*30)+15, carbs: Math.floor(Math.random()*50)+20, fats: Math.floor(Math.random()*20)+10 },
    tip: "The hallmark of good injera is the 'eyes' (the spongy holes) that form on top, perfect for soaking up stews.",
    createdBy: { name: 'Zaika AI' }
  },
  {
    _id: 'classic-ceviche',
    title: "Classic Ceviche",
    category: 'Peruvian',
    time: '20 min',
    image: 'https://image.pollinations.ai/prompt/Classic%20Ceviche%20delicious%20authentic%20Peruvian%20food%20photography?width=800&height=600&nologo=true',
    ingredients: [
      { item: "Fresh, high-quality white fish (e.g., Sea Bass)" },
      { item: "Limes (freshly squeezed)" },
      { item: "Aji Amarillo (yellow chili pepper)" },
      { item: "Red onions (thinly sliced)" },
      { item: "Fresh cilantro" }
    ],
    instructions: [
      "Dice the raw fish into uniform cubes and season generously with salt to open the pores.",
      "Blend a little fish, celery, garlic, ginger, and lime juice to create the 'Leche de Tigre' marinade.",
      "Toss the fish with the Leche de Tigre, sliced onions, and chili. Serve immediately with sweet potato and corn."
    ],
    macros: { calories: 280, protein: Math.floor(Math.random()*30)+15, carbs: Math.floor(Math.random()*50)+20, fats: Math.floor(Math.random()*20)+10 },
    tip: "Do not over-marinate! The fish should only sit in the lime juice for 3 to 5 minutes so it stays tender, not rubbery.",
    createdBy: { name: 'Zaika AI' }
  },
  {
    _id: 'lomo-saltado',
    title: "Lomo Saltado",
    category: 'Peruvian',
    time: '35 min',
    image: 'https://image.pollinations.ai/prompt/Lomo%20Saltado%20delicious%20authentic%20Peruvian%20food%20photography?width=800&height=600&nologo=true',
    ingredients: [
      { item: "Beef sirloin or tenderloin (sliced)" },
      { item: "Red onions and tomatoes" },
      { item: "Soy sauce and vinegar" },
      { item: "Aji Amarillo paste" },
      { item: "French fries" }
    ],
    instructions: [
      "Sear the beef slices in a blazing hot wok until browned, then remove.",
      "Stir-fry the thick wedges of onion and tomato, adding the Aji Amarillo, soy sauce, and vinegar to create a savory gravy.",
      "Toss the beef and crispy French fries directly into the wok so they absorb the sauce. Serve with rice."
    ],
    macros: { calories: 550, protein: Math.floor(Math.random()*30)+15, carbs: Math.floor(Math.random()*50)+20, fats: Math.floor(Math.random()*20)+10 },
    tip: "The fusion of Chinese stir-fry techniques with Peruvian ingredients requires extreme heat for that signature smoky 'wok hei' flavor.",
    createdBy: { name: 'Zaika AI' }
  },
  {
    _id: 'jerk-chicken',
    title: "Jerk Chicken",
    category: 'Jamaican',
    time: '60 min',
    image: 'https://image.pollinations.ai/prompt/Jerk%20Chicken%20delicious%20authentic%20Jamaican%20food%20photography?width=800&height=600&nologo=true',
    ingredients: [
      { item: "Chicken halves or quarters" },
      { item: "Scotch bonnet peppers" },
      { item: "Allspice (pimento berries)" },
      { item: "Thyme, garlic, and ginger" },
      { item: "Scallions and soy sauce" }
    ],
    instructions: [
      "Blend the peppers, allspice, thyme, aromatics, and soy sauce into a thick, pungent paste.",
      "Rub the paste aggressively under the skin and all over the chicken, marinating for at least 12 hours.",
      "Grill slowly over pimento wood (or indirect heat with smoke) until the skin is blackened, charred, and incredibly flavorful."
    ],
    macros: { calories: 520, protein: Math.floor(Math.random()*30)+15, carbs: Math.floor(Math.random()*50)+20, fats: Math.floor(Math.random()*20)+10 },
    tip: "Allspice and Scotch bonnet peppers are the non-negotiable soul of authentic jerk seasoning.",
    createdBy: { name: 'Zaika AI' }
  },
  {
    _id: 'jamaican-beef-patties',
    title: "Jamaican Beef Patties",
    category: 'Jamaican',
    time: '45 min',
    image: 'https://image.pollinations.ai/prompt/Jamaican%20Beef%20Patties%20delicious%20authentic%20Jamaican%20food%20photography?width=800&height=600&nologo=true',
    ingredients: [
      { item: "Ground beef" },
      { item: "Curry powder and turmeric (for the crust)" },
      { item: "Flour, butter, and beef suet (for pastry)" },
      { item: "Scotch bonnet pepper" },
      { item: "Thyme and scallions" }
    ],
    instructions: [
      "Make a flaky pastry dough colored bright yellow with turmeric and curry powder. Chill it.",
      "Cook the ground beef with scallions, thyme, and Scotch bonnet, thickening it slightly with breadcrumbs.",
      "Fold the filling into the pastry circles, crimp the edges, and bake until golden and flaky."
    ],
    macros: { calories: 410, protein: Math.floor(Math.random()*30)+15, carbs: Math.floor(Math.random()*50)+20, fats: Math.floor(Math.random()*20)+10 },
    tip: "Beef suet is the traditional fat used in the pastry, giving it a unique texture and flavor that butter alone can't achieve.",
    createdBy: { name: 'Zaika AI' }
  },
  {
    _id: 'classic-cheeseburger',
    title: "Classic Cheeseburger",
    category: 'American',
    time: '25 min',
    image: 'https://image.pollinations.ai/prompt/Classic%20Cheeseburger%20delicious%20authentic%20American%20food%20photography?width=800&height=600&nologo=true',
    ingredients: [
      { item: "Ground beef (80/20 chuck)" },
      { item: "American cheese slices" },
      { item: "Brioche or potato buns" },
      { item: "Lettuce, tomato, and pickles" },
      { item: "Salt and black pepper" }
    ],
    instructions: [
      "Form the beef into loose patties and press a dimple into the center of each to prevent them from puffing up.",
      "Sear on a smoking hot cast-iron skillet, flipping only once when a crust forms.",
      "Place a slice of American cheese on top during the last minute of cooking, cover to melt, and assemble on a toasted bun."
    ],
    macros: { calories: 680, protein: Math.floor(Math.random()*30)+15, carbs: Math.floor(Math.random()*50)+20, fats: Math.floor(Math.random()*20)+10 },
    tip: "Don't salt the beef before forming the patties; salt only the exterior right before searing to prevent a sausage-like texture.",
    createdBy: { name: 'Zaika AI' }
  },
  {
    _id: 'bbq-pork-ribs',
    title: "BBQ Pork Ribs",
    category: 'American',
    time: '180 min',
    image: 'https://image.pollinations.ai/prompt/BBQ%20Pork%20Ribs%20delicious%20authentic%20American%20food%20photography?width=800&height=600&nologo=true',
    ingredients: [
      { item: "Pork spare ribs or baby back ribs" },
      { item: "Brown sugar and paprika (for dry rub)" },
      { item: "Apple cider vinegar (for spritzing)" },
      { item: "BBQ sauce" }
    ],
    instructions: [
      "Remove the membrane from the back of the ribs and apply a generous coat of the dry rub.",
      "Smoke or slow-roast at 225°F for 3 hours, spritzing with vinegar every 45 minutes to retain moisture.",
      "Brush with BBQ sauce during the final 30 minutes of cooking until it becomes sticky and caramelized."
    ],
    macros: { calories: 850, protein: Math.floor(Math.random()*30)+15, carbs: Math.floor(Math.random()*50)+20, fats: Math.floor(Math.random()*20)+10 },
    tip: "Ribs are done when the meat pulls back from the bones by about half an inch, not when they 'fall off the bone' (which means they are overcooked!).",
    createdBy: { name: 'Zaika AI' }
  },
  {
    _id: 'chicken-momo',
    title: "Chicken Momo",
    category: 'Nepali',
    time: '45 min',
    image: 'https://image.pollinations.ai/prompt/Chicken%20Momo%20delicious%20authentic%20Nepali%20food%20photography?width=800&height=600&nologo=true',
    ingredients: [
      { item: "Minced chicken" },
      { item: "Flour (for wrappers)" },
      { item: "Onions, ginger, and garlic (finely minced)" },
      { item: "Coriander and cumin powder" },
      { item: "Tomato and sesame chutney (Achar)" }
    ],
    instructions: [
      "Mix the minced chicken thoroughly with the onions, aromatics, and spices.",
      "Place a spoonful of filling into the center of a wrapper and pleat the edges in a circular motion to seal.",
      "Steam for 10-12 minutes until the wrappers are translucent and serve immediately with spicy Achar."
    ],
    macros: { calories: 380, protein: Math.floor(Math.random()*30)+15, carbs: Math.floor(Math.random()*50)+20, fats: Math.floor(Math.random()*20)+10 },
    tip: "A good momo is exceptionally juicy; adding a tiny bit of water or fat to the minced meat mixture ensures it stays moist.",
    createdBy: { name: 'Zaika AI' }
  },
  {
    _id: 'dal-bhat-tarkari',
    title: "Dal Bhat Tarkari",
    category: 'Nepali',
    time: '50 min',
    image: 'https://image.pollinations.ai/prompt/Dal%20Bhat%20Tarkari%20delicious%20authentic%20Nepali%20food%20photography?width=800&height=600&nologo=true',
    ingredients: [
      { item: "Basmati rice" },
      { item: "Yellow lentils (Dal)" },
      { item: "Seasonal vegetables (Tarkari - e.g., cauliflower and potatoes)" },
      { item: "Ghee (clarified butter)" },
      { item: "Cumin, coriander, and turmeric" }
    ],
    instructions: [
      "Cook the rice until fluffy and boil the lentils with turmeric and salt until creamy, finishing with a tempering of cumin in ghee.",
      "Stir-fry the vegetables with spices until tender.",
      "Serve the rice in the center of the plate, pour the hot dal over it, and place the vegetable curry on the side."
    ],
    macros: { calories: 620, protein: Math.floor(Math.random()*30)+15, carbs: Math.floor(Math.random()*50)+20, fats: Math.floor(Math.random()*20)+10 },
    tip: "Dal Bhat is meant to be eaten with your hands! Mixing the textures with your fingers enhances the experience.",
    createdBy: { name: 'Zaika AI' }
  },
];
