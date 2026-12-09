/* =========================================================================
   AMY LOUISE CRISP – SITE CONTENT
   -------------------------------------------------------------------------
   Every recipe, category and the current festive season live here.
   The homepage, Recipes page, recipe pages, search, the "What are you in
   the mood for?" picker and Cook Mode all read from this one place, so a
   new recipe added below appears everywhere automatically.

   In WordPress this file is replaced by the recipe editor (WP Recipe Maker):
   Amy fills in the same fields in a form and the site does the rest.
   ========================================================================= */
window.ALC_DATA = {

  /* ---- Festive Favourites: change this through the year ----------------
     e.g. Christmas, Easter, Summer, Halloween, Bonfire Night              */
  season: {
    name: 'Christmas',
    heading: 'Christmas is coming!',
    text: 'Festive bakes, party food and make‑ahead family dinners to take the stress out of the big day.',
    emoji: '🎄'
  },

  youtubeChannel: 'https://www.youtube.com/channel/UCjtX0o8ZOkc6L4hd2mzneVA',

  /* ---- Categories -------------------------------------------------------
     group "main" = the four "Find Something Delicious" tiles
     group "more" = the extra collections
     group "tag"  = handy filters that aren't full categories             */
  categories: [
    { slug: 'dinners',   name: 'Easy Family Dinners', group: 'main', image: 'img/pasta.jpg', pos: '40% 50%',
      blurb: 'Weeknight wins the whole family will love.' },
    { slug: 'slow',      name: 'Slow Cooker Stash',   group: 'main', image: 'img/amy-chilli.jpg', pos: '50% 40%',
      blurb: 'Pop it on in the morning and come home to dinner that’s ready and waiting.' },
    { slug: 'lunch',     name: 'Lunchbox Line‑Up',    group: 'main', image: 'img/blueberry-muffins.jpg', pos: '50% 50%',
      blurb: 'Packed lunch ideas the kids will actually eat.' },
    { slug: 'baking',    name: 'Baking',              group: 'main', image: 'img/sq-21.jpg',
      blurb: 'Bakes, treats and something for the tin.' },
    { slug: 'festive',   name: 'Festive Favourites',  group: 'more', seasonal: true, image: null,
      blurb: 'Seasonal recipes for every celebration of the year.' },
    { slug: 'fakeaways', name: 'Fakeaways',           group: 'more', image: 'img/sq-7-1.jpg',
      blurb: 'Homemade versions of your favourite takeaways and high‑street treats.' },
    { slug: 'onepan',    name: 'One Pan Wonders',     group: 'more', image: 'img/cheesy-forkful.jpg', pos: '58% 50%',
      blurb: 'Easy family dinners with minimal washing up.' },
    { slug: 'quick',     name: '30 Minute Meals',     group: 'tag',  image: 'img/pasta.jpg',
      blurb: 'On the table in half an hour or less.' }
  ],

  /* ---- "What are you in the mood for?" --------------------------------- */
  moods: [
    { label: 'Something quick',   match: ['quick'] },
    { label: 'Comfort food',      match: ['dinners', 'slow'] },
    { label: 'Less washing up',   match: ['onepan'] },
    { label: 'A sweet treat',     match: ['baking'] },
    { label: 'School lunches',    match: ['lunch'] },
    { label: 'Something festive', match: ['festive'] }
  ],

  /* ---- Recipes ----------------------------------------------------------
     Newest first. Written in plain text in wordpress/recipes_content.py and built
     into this list by wordpress/recipes-source.py (the same text goes into WordPress).
     Ingredient amounts are for the "serves" number and scale automatically;
     [600, 800] is a range, a 4th value like "Approx." is shown before the amount.
     "timers" gives a step (1 = first step) a ready-set Cook Mode timer, in minutes. */
  recipes: [
    {
      "slug": "creamy-chorizo-mac-cheese",
      "title": "Creamy Chorizo Mac & Cheese",
      "categories": [
        "dinners",
        "quick"
      ],
      "isNew": false,
      "image": null,
      "imagePos": "50% 50%",
      "summary": "A rich, creamy three-cheese sauce with crispy chorizo and a lovely smoky flavour running throughout. The ultimate comfort food for a busy midweek evening!",
      "intro": [
        "A rich, creamy three-cheese sauce with crispy chorizo and a lovely smoky flavour running throughout. The ultimate comfort food for a busy midweek evening!"
      ],
      "prep": 0,
      "cook": 25,
      "serves": 4,
      "prepLabel": "–",
      "cookLabel": "About 25 mins",
      "totalLabel": "About 25 mins",
      "facts": [
        [
          "Main ingredient",
          "Pork"
        ],
        [
          "Meal type",
          "Dinner"
        ],
        [
          "Cooking method",
          "Hob"
        ],
        [
          "Cuisine",
          "Italian-inspired"
        ],
        [
          "Difficulty",
          "Easy"
        ],
        [
          "Equipment",
          "Saucepan, frying pan, colander, whisk"
        ]
      ],
      "tags": [
        "Ready in 30 minutes",
        "Freezer-friendly",
        "Make-ahead"
      ],
      "ingredients": [
        {
          "group": "",
          "items": [
            [
              400,
              "g",
              "pasta"
            ],
            [
              1,
              "",
              "chorizo ring"
            ],
            [
              1,
              "",
              "onion, finely diced"
            ],
            [
              null,
              "",
              "A little olive oil"
            ],
            [
              50,
              "g",
              "butter"
            ],
            [
              50,
              "g",
              "plain flour"
            ],
            [
              500,
              "ml",
              "milk"
            ],
            [
              1,
              "tsp",
              "garlic granules"
            ],
            [
              1,
              "tsp",
              "paprika"
            ],
            [
              null,
              "",
              "Mozzarella, to taste"
            ],
            [
              null,
              "",
              "Extra mature cheddar, to taste"
            ],
            [
              null,
              "",
              "Parmesan, to taste"
            ],
            [
              null,
              "",
              "Salt & pepper, to taste"
            ]
          ]
        }
      ],
      "method": [
        "Cook the pasta according to the packet instructions.",
        "Peel and chop the chorizo into small pieces and fry in a little oil until crispy and its oils are released.",
        "Remove the chorizo, leaving the oils in the pan. Cook the diced onion for a couple of minutes until softened.",
        "Add the butter, garlic granules and paprika.",
        "Once the butter melts, stir in the flour and cook for a minute.",
        "Gradually add the milk, stirring continuously until smooth and thickened.",
        "Add the cheeses and stir until melted. Season to taste.",
        "Drain the pasta and mix into the cheese sauce.",
        "Stir through the crispy chorizo or scatter it over the top."
      ],
      "timers": {},
      "tips": [
        [
          "Tip",
          "Keep the chorizo oils for extra flavour."
        ],
        [
          "Tip",
          "Add milk gradually to avoid lumps."
        ]
      ],
      "video": {
        "youtube": "iusCv-ZUtAk",
        "title": "Creamy Chorizo Mac & Cheese – 30 Minute Thursday"
      },
      "keywords": "creamy chorizo mac cheese pork",
      "article": "<h2>Ingredient substitutions &amp; variations</h2><p>Swap the cheeses for your favourites or use a mild chorizo.</p><h2>Serving suggestions</h2><p>Serve with a green salad or steamed broccoli.</p><h2>Make ahead</h2><p>Prepare the chorizo and onion in advance.</p><h2>Leftovers</h2><p>Cool promptly, refrigerate and eat within 48 hours. Reheat only once until steaming hot throughout.</p><h2>Freezing</h2><p>Freeze portions if needed; the cheese sauce may change texture. Cool promptly, freeze in airtight portions, defrost in the fridge and reheat until steaming hot.</p><h2>Frequently asked questions</h2><details><summary>Can I skip the chorizo?</summary><p>Yes, for a simple three-cheese mac and cheese; use vegetarian cheeses if required.</p></details>"
    },
    {
      "slug": "20-minute-chilli-con-carne",
      "title": "20 Minute Chilli Con Carne",
      "categories": [
        "dinners",
        "quick"
      ],
      "isNew": false,
      "image": null,
      "imagePos": "50% 50%",
      "summary": "A rich, mild beef chilli with fluffy rice, smashed avocado and crunchy tortilla chips. A quick family favourite made with everyday ingredients.",
      "intro": [
        "A rich, mild beef chilli with fluffy rice, smashed avocado and crunchy tortilla chips. A quick family favourite made with everyday ingredients."
      ],
      "prep": 0,
      "cook": 20,
      "serves": 4,
      "prepLabel": "–",
      "cookLabel": "About 20 mins",
      "totalLabel": "About 20 mins",
      "facts": [
        [
          "Main ingredient",
          "Beef"
        ],
        [
          "Meal type",
          "Dinner"
        ],
        [
          "Cooking method",
          "Hob"
        ],
        [
          "Cuisine",
          "Tex-Mex-inspired"
        ],
        [
          "Difficulty",
          "Easy"
        ],
        [
          "Equipment",
          "Large frying pan, saucepan, colander"
        ]
      ],
      "tags": [
        "Ready in 30 minutes",
        "Freezer-friendly",
        "Make-ahead"
      ],
      "ingredients": [
        {
          "group": "",
          "items": [
            [
              500,
              "g",
              "beef mince (5% fat)"
            ],
            [
              300,
              "g",
              "uncooked rice"
            ],
            [
              1,
              "",
              "red onion"
            ],
            [
              1,
              "",
              "pepper"
            ],
            [
              2,
              "",
              "large garlic cloves"
            ],
            [
              1,
              "tsp",
              "paprika"
            ],
            [
              1,
              "tsp",
              "ground cumin"
            ],
            [
              1,
              "tsp",
              "mild chilli powder (more to taste)"
            ],
            [
              1,
              "tbsp",
              "tomato purée (plus extra if needed)"
            ],
            [
              400,
              "g",
              "passata"
            ],
            [
              100,
              "ml",
              "water",
              "Approx."
            ],
            [
              1,
              "",
              "beef stock cube"
            ],
            [
              1,
              "",
              "x 400g tin kidney beans, drained"
            ],
            [
              null,
              "",
              "A little oil"
            ],
            [
              null,
              "",
              "Optional chilli flakes or jalapeños"
            ],
            [
              null,
              "",
              "For the avocado (serves 2): 1 ripe avocado, juice of 1 lime, chilli flakes to taste"
            ],
            [
              null,
              "",
              "To serve: Doritos or tortilla chips, optional sour cream"
            ]
          ]
        }
      ],
      "method": [
        "Cook the rice according to the packet instructions.",
        "Finely chop the onion, pepper and garlic.",
        "Heat oil in a large frying pan and soften the onion and pepper over medium heat.",
        "Add paprika, cumin and mild chilli powder and stir.",
        "Add crushed garlic and cook for another minute.",
        "Add mince, break it up and fry until browned.",
        "Stir through tomato purée and passata.",
        "Swill the jar with water and add with the stock cube.",
        "Simmer until reduced and thickened and the mince is fully cooked; add extra purée if needed.",
        "Add drained kidney beans and heat through.",
        "Mash avocado with lime juice and chilli flakes.",
        "Serve chilli over rice with avocado, chips and optional sour cream."
      ],
      "timers": {},
      "tips": [
        [
          "Tip",
          "Keep the chilli mild and add heat to individual portions."
        ]
      ],
      "video": {
        "youtube": "nld7F1OhksI",
        "title": "20 Minute Chilli Con Carne – 30 Minute Thursday"
      },
      "keywords": "20 minute chilli con carne beef",
      "article": "<h2>Ingredient substitutions &amp; variations</h2><p>Use turkey mince or swap kidney beans for another tinned bean.</p><h2>Serving suggestions</h2><p>Serve with rice, avocado, tortilla chips and sour cream.</p><h2>Make ahead</h2><p>Make the chilli ahead; prepare avocado just before serving.</p><h2>Leftovers</h2><p>Cool cooked rice within one hour, refrigerate and eat within 24 hours. Reheat only once until steaming hot throughout. Refrigerate other cooked components for up to 48 hours.</p><h2>Freezing</h2><p>Freeze the chilli separately from rice and toppings. Cool promptly, freeze in airtight portions, defrost in the fridge and reheat until steaming hot. For rice, cool and freeze within one hour; reheat only once.</p><h2>Frequently asked questions</h2><details><summary>Can I make it spicier?</summary><p>Add chilli flakes or jalapeños to individual portions.</p></details>"
    },
    {
      "slug": "chicken-bacon-pasta",
      "title": "Chicken & Bacon Pasta",
      "categories": [
        "dinners",
        "quick"
      ],
      "isNew": false,
      "image": null,
      "imagePos": "50% 50%",
      "summary": "Juicy chicken, smoky bacon and pasta in a rich tomato sauce, finished with golden melted mozzarella. A simple family dinner with plenty of chicken for potential leftovers.",
      "intro": [
        "Juicy chicken, smoky bacon and pasta in a rich tomato sauce, finished with golden melted mozzarella. A simple family dinner with plenty of chicken for potential leftovers."
      ],
      "prep": 0,
      "cook": 29,
      "serves": 4,
      "prepLabel": "–",
      "cookLabel": "About 29 mins",
      "totalLabel": "About 29 mins",
      "facts": [
        [
          "Main ingredient",
          "Chicken & bacon"
        ],
        [
          "Meal type",
          "Dinner"
        ],
        [
          "Cooking method",
          "Hob & grill"
        ],
        [
          "Cuisine",
          "Italian-inspired"
        ],
        [
          "Difficulty",
          "Easy"
        ],
        [
          "Equipment",
          "Saucepan, frying pan, colander, ovenproof dish"
        ]
      ],
      "tags": [
        "Ready in 30 minutes",
        "Freezer-friendly",
        "Make-ahead"
      ],
      "ingredients": [
        {
          "group": "",
          "items": [
            [
              650,
              "g",
              "chicken mini fillets (use less if you do not want leftovers)"
            ],
            [
              3,
              "",
              "rashers smoked bacon, fat removed"
            ],
            [
              null,
              "",
              "Pasta (however much you need for your family)"
            ],
            [
              1,
              "",
              "onion"
            ],
            [
              1,
              "",
              "pepper"
            ],
            [
              3,
              "",
              "garlic cloves (or 2 large cloves)"
            ],
            [
              [
                0.5,
                1
              ],
              "tsp",
              "paprika"
            ],
            [
              1,
              "tsp",
              "dried basil"
            ],
            [
              1,
              "tsp",
              "mixed herbs"
            ],
            [
              1,
              "tsp",
              "dried oregano"
            ],
            [
              1,
              "tbsp",
              "tomato purée"
            ],
            [
              400,
              "g",
              "passata"
            ],
            [
              1,
              "",
              "chicken stock pot"
            ],
            [
              null,
              "",
              "Mozzarella"
            ],
            [
              null,
              "",
              "A little oil"
            ],
            [
              null,
              "",
              "Reserved pasta water, as needed"
            ]
          ]
        }
      ],
      "method": [
        "Cook pasta in salted water according to packet instructions.",
        "Finely chop onion, pepper and garlic; chop bacon and chicken into bite-sized pieces.",
        "Heat oil and cook onion and pepper with paprika, basil, mixed herbs, oregano and garlic until starting to soften.",
        "Add bacon and fry until cooked.",
        "Add chicken and cook until white all over; it will finish in the sauce.",
        "Stir through tomato purée and passata.",
        "Swill the jar with a splash of water and add with the stock pot.",
        "Simmer until chicken is fully cooked and sauce thickens slightly.",
        "Reserve some pasta water before draining.",
        "Mix pasta into sauce, loosening with reserved water if needed.",
        "Top with mozzarella and grill until golden and bubbling, using an ovenproof pan or dish."
      ],
      "timers": {},
      "tips": [
        [
          "Tip",
          "Reserve pasta water and use an ovenproof dish under the grill."
        ]
      ],
      "video": {
        "youtube": "L5ziRSmloRI",
        "title": "Chicken & Bacon Pasta – 30 Minute Thursday"
      },
      "keywords": "chicken bacon pasta",
      "article": "<h2>Ingredient substitutions &amp; variations</h2><p>Swap bacon for turkey bacon or omit it; use cheddar instead of mozzarella.</p><h2>Serving suggestions</h2><p>Serve with salad or garlic bread.</p><h2>Make ahead</h2><p>Prepare vegetables in advance; cook the sauce ahead if needed.</p><h2>Leftovers</h2><p>Cool promptly, refrigerate and eat within 48 hours. Reheat only once until steaming hot throughout.</p><h2>Freezing</h2><p>Freeze the cooked sauce separately for best texture. Cool promptly, freeze in airtight portions, defrost in the fridge and reheat until steaming hot.</p><h2>Frequently asked questions</h2><details><summary>Can I skip the grill?</summary><p>Yes, stir the mozzarella through the hot pasta instead.</p></details>"
    },
    {
      "slug": "crispy-sweet-sour-chicken-with-egg-fried-rice",
      "title": "Crispy Sweet & Sour Chicken with Egg Fried Rice",
      "categories": [
        "dinners",
        "fakeaways"
      ],
      "isNew": false,
      "image": null,
      "imagePos": "50% 50%",
      "summary": "Golden crispy chicken coated in a sticky, sweet and tangy sauce, served with homemade egg fried rice. A delicious family fakeaway.",
      "intro": [
        "Golden crispy chicken coated in a sticky, sweet and tangy sauce, served with homemade egg fried rice. A delicious family fakeaway."
      ],
      "prep": 0,
      "cook": 34,
      "serves": 4,
      "prepLabel": "–",
      "cookLabel": "About 34 mins",
      "totalLabel": "About 34 mins",
      "facts": [
        [
          "Main ingredient",
          "Chicken"
        ],
        [
          "Meal type",
          "Dinner"
        ],
        [
          "Cooking method",
          "Hob"
        ],
        [
          "Cuisine",
          "Chinese-inspired"
        ],
        [
          "Difficulty",
          "Easy"
        ],
        [
          "Equipment",
          "Saucepan, frying pans, mixing bowls"
        ]
      ],
      "tags": [
        "Freezer-friendly",
        "Make-ahead"
      ],
      "ingredients": [
        {
          "group": "For the chicken",
          "items": [
            [
              650,
              "g",
              "mini chicken fillets"
            ],
            [
              2,
              "",
              "eggs"
            ],
            [
              100,
              "g",
              "cornflour",
              "Approx."
            ],
            [
              2,
              "tsp",
              "Chinese five spice"
            ],
            [
              null,
              "",
              "Pinch of salt"
            ],
            [
              null,
              "",
              "Oil for frying"
            ]
          ]
        },
        {
          "group": "For the sauce",
          "items": [
            [
              1,
              "",
              "onion"
            ],
            [
              2,
              "",
              "peppers"
            ],
            [
              null,
              "",
              "Pineapple chunks (optional)"
            ],
            [
              6,
              "tbsp",
              "tomato ketchup"
            ],
            [
              6,
              "tbsp",
              "sweet chilli sauce"
            ],
            [
              6,
              "tbsp",
              "dark soy sauce"
            ],
            [
              150,
              "ml",
              "rice wine vinegar"
            ],
            [
              60,
              "g",
              "caster sugar"
            ],
            [
              150,
              "ml",
              "pineapple juice"
            ]
          ]
        },
        {
          "group": "For the rice",
          "items": [
            [
              250,
              "g",
              "rice (uncooked)"
            ],
            [
              2,
              "tsp",
              "sesame oil"
            ],
            [
              1,
              "tbsp",
              "soy sauce"
            ],
            [
              2,
              "",
              "eggs"
            ],
            [
              null,
              "",
              "Spring onions (optional)"
            ]
          ]
        }
      ],
      "method": [
        "Cook rice according to packet instructions.",
        "Cut chicken into bite-sized chunks. Dip in beaten eggs, then cornflour mixed with five spice and salt.",
        "Fry in oil in batches until golden, crispy and fully cooked; set aside.",
        "In a separate pan add chopped onion and peppers, ketchup, sweet chilli sauce, dark soy sauce, vinegar, sugar and pineapple juice. Add pineapple chunks if using.",
        "Bubble until reduced to a sticky, glossy sauce and vegetables are tender.",
        "Toss crispy chicken in the sauce.",
        "Heat sesame oil in a frying pan and stir in cooked rice.",
        "Add soy sauce and stir.",
        "Push rice aside, scramble the eggs in the empty side until fully cooked, then mix through.",
        "Serve chicken with egg fried rice and optional spring onions."
      ],
      "timers": {},
      "tips": [
        [
          "Tip",
          "Fry in batches and coat chicken just before serving to retain crispness."
        ]
      ],
      "video": {
        "youtube": "BaFDaGzl1_s",
        "title": "Crispy Sweet & Sour Chicken with Egg Fried Rice – 30 Minute Thursday"
      },
      "keywords": "crispy sweet sour chicken with egg fried rice",
      "article": "<h2>Ingredient substitutions &amp; variations</h2><p>Leave out pineapple chunks if preferred; use any colour peppers.</p><h2>Serving suggestions</h2><p>Serve with egg fried rice and optional spring onions.</p><h2>Make ahead</h2><p>Chop vegetables and mix sauce ingredients ahead; fry chicken fresh.</p><h2>Leftovers</h2><p>Cool cooked rice within one hour, refrigerate and eat within 24 hours. Reheat only once until steaming hot throughout. Refrigerate other cooked components for up to 48 hours.</p><h2>Freezing</h2><p>Freeze sauce separately; crispy chicken will soften after freezing. Cool promptly, freeze in airtight portions, defrost in the fridge and reheat until steaming hot. For rice, cool and freeze within one hour; reheat only once.</p><h2>Frequently asked questions</h2><details><summary>Can I leave some chicken plain for the kids?</summary><p>Yes, set aside fully cooked crispy pieces before adding sauce.</p></details>"
    },
    {
      "slug": "chicken-fajitas-with-smashed-avocado",
      "title": "Chicken Fajitas with Smashed Avocado",
      "categories": [
        "dinners",
        "quick",
        "fakeaways"
      ],
      "isNew": false,
      "image": null,
      "imagePos": "50% 50%",
      "summary": "Juicy seasoned chicken, softened peppers and onions, homemade smashed avocado and plenty of cheese, all wrapped up in a soft tortilla. Let everyone build their own!",
      "intro": [
        "Juicy seasoned chicken, softened peppers and onions, homemade smashed avocado and plenty of cheese, all wrapped up in a soft tortilla. Let everyone build their own!"
      ],
      "prep": 0,
      "cook": 19,
      "serves": 4,
      "prepLabel": "–",
      "cookLabel": "About 19 mins",
      "totalLabel": "About 19 mins",
      "facts": [
        [
          "Main ingredient",
          "Chicken"
        ],
        [
          "Meal type",
          "Dinner"
        ],
        [
          "Cooking method",
          "Hob"
        ],
        [
          "Cuisine",
          "Tex-Mex-inspired"
        ],
        [
          "Difficulty",
          "Easy"
        ],
        [
          "Equipment",
          "Large frying pan, chopping board, bowl, fork"
        ]
      ],
      "tags": [
        "Ready in 30 minutes",
        "Freezer-friendly",
        "Make-ahead"
      ],
      "ingredients": [
        {
          "group": "",
          "items": [
            [
              650,
              "g",
              "chicken mini fillets (or breast)"
            ],
            [
              1,
              "",
              "red onion"
            ],
            [
              1,
              "",
              "red pepper"
            ],
            [
              2,
              "tsp",
              "garlic granules (or 2 garlic cloves)"
            ],
            [
              1,
              "tsp",
              "paprika"
            ],
            [
              1,
              "tsp",
              "cumin"
            ],
            [
              null,
              "",
              "Oil for frying"
            ],
            [
              null,
              "",
              "Salt & pepper"
            ],
            [
              null,
              "",
              "Soft cheese (optional)"
            ],
            [
              null,
              "",
              "Tortilla wraps"
            ],
            [
              null,
              "",
              "Grated cheese"
            ],
            [
              null,
              "",
              "Cucumber and additional salad"
            ],
            [
              null,
              "",
              "For the avocado: 1 avocado, juice of ½ lime, chilli flakes to taste"
            ]
          ]
        }
      ],
      "method": [
        "Slice onion and pepper into thin strips and chicken into bite-sized pieces.",
        "Heat oil over medium-high heat and cook onions and peppers until starting to soften.",
        "Add chicken and cook, stirring occasionally, until starting to turn golden.",
        "Add garlic, paprika, cumin, salt and pepper and mix well.",
        "Continue cooking until chicken is fully cooked and vegetables are soft.",
        "For creamy fajitas, stir through optional soft cheese until melted.",
        "Mash avocado with lime juice and chilli flakes, leaving some texture if preferred.",
        "Prepare salad, grate cheese and warm wraps if desired.",
        "Serve chicken in the middle of the table with avocado, cheese, wraps and salad.",
        "Let everyone build their own fajitas."
      ],
      "timers": {},
      "tips": [
        [
          "Tip",
          "Keep toppings separate so everyone can choose their own."
        ]
      ],
      "video": {
        "youtube": "LFH3JSG5dFo",
        "title": "Chicken Fajitas with Smashed Avocado – 30 Minute Thursday"
      },
      "keywords": "chicken fajitas with smashed avocado",
      "article": "<h2>Ingredient substitutions &amp; variations</h2><p>Use chicken breast or add extra peppers; omit soft cheese for the original version.</p><h2>Serving suggestions</h2><p>Serve with wraps, grated cheese, cucumber and smashed avocado.</p><h2>Make ahead</h2><p>Slice vegetables ahead and prepare avocado just before serving.</p><h2>Leftovers</h2><p>Cool promptly, refrigerate and eat within 48 hours. Reheat only once until steaming hot throughout.</p><h2>Freezing</h2><p>Freeze cooked chicken and pepper filling separately; add fresh toppings after reheating. Cool promptly, freeze in airtight portions, defrost in the fridge and reheat until steaming hot.</p><h2>Frequently asked questions</h2><details><summary>Can I make these creamy?</summary><p>Yes, stir in a little soft cheese at the end.</p></details>"
    },
    {
      "slug": "smash-burgers-crispy-potatoes",
      "title": "Smash Burgers & Crispy Potatoes",
      "categories": [
        "dinners",
        "quick",
        "fakeaways"
      ],
      "isNew": false,
      "image": null,
      "imagePos": "50% 50%",
      "summary": "Juicy homemade smash burgers, melted cheese, caramelised onions, toasted brioche buns and crispy seasoned potatoes. A proper family fakeaway.",
      "intro": [
        "Juicy homemade smash burgers, melted cheese, caramelised onions, toasted brioche buns and crispy seasoned potatoes. A proper family fakeaway."
      ],
      "prep": 0,
      "cook": 28,
      "serves": 4,
      "prepLabel": "–",
      "cookLabel": "About 28 mins",
      "totalLabel": "About 28 mins",
      "facts": [
        [
          "Main ingredient",
          "Beef"
        ],
        [
          "Meal type",
          "Dinner"
        ],
        [
          "Cooking method",
          "Hob & air fryer"
        ],
        [
          "Cuisine",
          "American-inspired"
        ],
        [
          "Difficulty",
          "Easy"
        ],
        [
          "Equipment",
          "Air fryer, frying pan, burger press or spatula"
        ]
      ],
      "tags": [
        "Ready in 30 minutes",
        "Freezer-friendly",
        "Make-ahead"
      ],
      "ingredients": [
        {
          "group": "For the burgers",
          "items": [
            [
              500,
              "g",
              "5% fat beef mince"
            ],
            [
              null,
              "",
              "Brioche burger buns"
            ],
            [
              null,
              "",
              "Cheese slices"
            ],
            [
              null,
              "",
              "Onions, sliced"
            ],
            [
              null,
              "",
              "Oil for frying"
            ],
            [
              null,
              "",
              "Salt & pepper"
            ],
            [
              null,
              "",
              "Lettuce and additional fillings"
            ],
            [
              null,
              "",
              "Tesco Comeback Sauce"
            ]
          ]
        },
        {
          "group": "For the potatoes",
          "items": [
            [
              null,
              "",
              "Maris Piper potatoes (however many you need)"
            ],
            [
              1,
              "tsp",
              "paprika"
            ],
            [
              1,
              "tsp",
              "oregano"
            ],
            [
              null,
              "",
              "Salt to season"
            ]
          ]
        }
      ],
      "method": [
        "Cube potatoes and add to salted water. Drain and pat dry thoroughly.",
        "Toss with paprika, oregano and salt.",
        "Spread across two air fryer trays if possible. Air fry at 200°C for 20–25 minutes, shaking halfway, until golden and crispy.",
        "Meanwhile fry sliced onions in a little oil over low heat with salt and pepper until soft and caramelised.",
        "Roll mince into tightly packed balls, sized to preference.",
        "Heat oil in a frying pan over high heat and firmly smash each ball into a thin patty with a burger press or sturdy spatula.",
        "Cook for a couple of minutes each side until browned and fully cooked. Keep warm in a low oven while cooking remaining patties.",
        "Prepare salad and fillings.",
        "Top cooked burgers with cheese and allow to melt.",
        "Slice and lightly toast brioche buns.",
        "Assemble with Comeback Sauce, burgers, cheese, onions and fillings.",
        "Serve with crispy potatoes."
      ],
      "timers": {},
      "tips": [
        [
          "Tip",
          "Dry potatoes thoroughly and avoid crowding the air fryer."
        ]
      ],
      "video": {
        "youtube": "oC6IdthTmdo",
        "title": "Smash Burgers & Crispy Potatoes – 30 Minute Thursday"
      },
      "keywords": "smash burgers crispy potatoes beef",
      "article": "<h2>Ingredient substitutions &amp; variations</h2><p>Use your favourite burger sauce or cheese; swap brioche for ordinary buns.</p><h2>Serving suggestions</h2><p>Serve with crispy potatoes and salad.</p><h2>Make ahead</h2><p>Shape mince balls ahead and refrigerate until cooking.</p><h2>Leftovers</h2><p>Cool promptly, refrigerate and eat within 48 hours. Reheat only once until steaming hot throughout.</p><h2>Freezing</h2><p>Freeze cooked patties separately; make potatoes and assemble buns fresh. Cool promptly, freeze in airtight portions, defrost in the fridge and reheat until steaming hot.</p><h2>Frequently asked questions</h2><details><summary>Do I need a burger press?</summary><p>No, a sturdy spatula or the base of a saucepan works too.</p></details>"
    },
    {
      "slug": "one-pan-pepperoni-pizza-rice",
      "title": "One Pan Pepperoni Pizza Rice",
      "categories": [
        "dinners",
        "quick",
        "onepan"
      ],
      "isNew": false,
      "image": null,
      "imagePos": "50% 50%",
      "summary": "All the delicious flavours of pepperoni pizza in a cheesy, easy one-pan rice dish. Perfect for busy midweek dinners.",
      "intro": [
        "All the delicious flavours of pepperoni pizza in a cheesy, easy one-pan rice dish. Perfect for busy midweek dinners."
      ],
      "prep": 0,
      "cook": 28,
      "serves": 4,
      "prepLabel": "–",
      "cookLabel": "About 28 mins",
      "totalLabel": "About 28 mins",
      "facts": [
        [
          "Main ingredient",
          "Pepperoni & rice"
        ],
        [
          "Meal type",
          "Dinner"
        ],
        [
          "Cooking method",
          "Hob & grill"
        ],
        [
          "Cuisine",
          "Italian-inspired"
        ],
        [
          "Difficulty",
          "Easy"
        ],
        [
          "Equipment",
          "Large ovenproof frying pan, sieve"
        ]
      ],
      "tags": [
        "Ready in 30 minutes",
        "Freezer-friendly",
        "Make-ahead"
      ],
      "ingredients": [
        {
          "group": "",
          "items": [
            [
              300,
              "g",
              "rice"
            ],
            [
              1,
              "",
              "red onion, diced"
            ],
            [
              1,
              "",
              "red pepper, diced"
            ],
            [
              null,
              "",
              "Olive oil"
            ],
            [
              null,
              "",
              "Salt & pepper"
            ],
            [
              2,
              "",
              "garlic cloves, crushed (or garlic purée)"
            ],
            [
              1.5,
              "tsp",
              "dried basil"
            ],
            [
              1.5,
              "tsp",
              "dried oregano"
            ],
            [
              2,
              "tbsp",
              "tomato purée"
            ],
            [
              400,
              "g",
              "passata"
            ],
            [
              400,
              "ml",
              "water"
            ],
            [
              1,
              "",
              "chicken stock cube or bone broth cube"
            ],
            [
              null,
              "",
              "Grated mozzarella or favourite cheese"
            ],
            [
              null,
              "",
              "Pepperoni slices"
            ],
            [
              null,
              "",
              "If using 500g passata, reduce water to approx. 300ml."
            ]
          ]
        }
      ],
      "method": [
        "Heat oil in a large ovenproof pan over medium heat. Fry onion and pepper with salt and pepper until starting to soften.",
        "Weigh and rinse rice.",
        "Stir garlic, basil and oregano into vegetables.",
        "Stir in tomato purée.",
        "Add rinsed rice and mix well.",
        "Add passata, water and stock cube. Bring to boil then simmer gently for approximately 15 minutes or until rice is tender. Stir occasionally and add water if needed.",
        "Top cooked rice with grated cheese and pepperoni.",
        "Grill for a few minutes until golden and bubbling.",
        "Serve straight from the pan."
      ],
      "timers": {},
      "tips": [
        [
          "Tip",
          "Adjust water to the passata quantity and check rice texture before grilling."
        ]
      ],
      "video": {
        "youtube": "_2ZnWyjc0Q0",
        "title": "One Pan Pepperoni Pizza Rice – 30 Minute Thursday"
      },
      "keywords": "one pan pepperoni pizza rice",
      "article": "<h2>Ingredient substitutions &amp; variations</h2><p>Try different pizza toppings or use cheddar instead of mozzarella.</p><h2>Serving suggestions</h2><p>Serve with a simple green salad.</p><h2>Make ahead</h2><p>Chop vegetables ahead; cook rice fresh where possible.</p><h2>Leftovers</h2><p>Cool cooked rice within one hour, refrigerate and eat within 24 hours. Reheat only once until steaming hot throughout. Refrigerate other cooked components for up to 48 hours.</p><h2>Freezing</h2><p>Freeze cooled portions promptly following the rice guidance below. Cool promptly, freeze in airtight portions, defrost in the fridge and reheat until steaming hot. For rice, cool and freeze within one hour; reheat only once.</p><h2>Frequently asked questions</h2><details><summary>Can I use a 500g carton of passata?</summary><p>Yes, reduce water to around 300ml.</p></details>"
    },
    {
      "slug": "creamy-sausage-pasta",
      "title": "Creamy Sausage Pasta",
      "categories": [
        "dinners",
        "quick"
      ],
      "isNew": false,
      "image": null,
      "imagePos": "50% 50%",
      "summary": "Creamy sausage pasta packed with herbs, Parmesan and a squeeze of lemon. Ridiculously easy and perfect for a busy midweek dinner.",
      "intro": [
        "Creamy sausage pasta packed with herbs, Parmesan and a squeeze of lemon. Ridiculously easy and perfect for a busy midweek dinner."
      ],
      "prep": 0,
      "cook": 20,
      "serves": 4,
      "prepLabel": "–",
      "cookLabel": "About 20 mins",
      "totalLabel": "About 20 mins",
      "facts": [
        [
          "Main ingredient",
          "Pork"
        ],
        [
          "Meal type",
          "Dinner"
        ],
        [
          "Cooking method",
          "Hob"
        ],
        [
          "Cuisine",
          "Italian-inspired"
        ],
        [
          "Difficulty",
          "Easy"
        ],
        [
          "Equipment",
          "Saucepan, frying pan, colander"
        ]
      ],
      "tags": [
        "Ready in 30 minutes",
        "Freezer-friendly",
        "Make-ahead"
      ],
      "ingredients": [
        {
          "group": "",
          "items": [
            [
              null,
              "",
              "Pasta (however much you normally use)"
            ],
            [
              6,
              "",
              "sausages (4 would work too)"
            ],
            [
              1,
              "",
              "white onion, diced"
            ],
            [
              1,
              "tbsp",
              "butter"
            ],
            [
              1,
              "tsp",
              "paprika"
            ],
            [
              1,
              "tsp",
              "oregano"
            ],
            [
              1,
              "tsp",
              "basil"
            ],
            [
              1,
              "tsp",
              "thyme"
            ],
            [
              0.5,
              "tsp",
              "rosemary"
            ],
            [
              3,
              "",
              "garlic cloves, crushed"
            ],
            [
              null,
              "",
              "Salt & pepper"
            ],
            [
              0.5,
              "cup",
              "chicken stock"
            ],
            [
              1,
              "tbsp",
              "plain flour",
              "Approx."
            ],
            [
              1,
              "cup",
              "double cream"
            ],
            [
              null,
              "",
              "Juice of ½ lemon"
            ],
            [
              0.5,
              "cup",
              "Parmesan"
            ]
          ]
        }
      ],
      "method": [
        "Cook pasta according to packet instructions.",
        "Melt butter, add onion and sausage meat (remove skins), breaking it up as it cooks. Cook around 5 minutes until browned and onion soft.",
        "Add garlic and herbs and spices; cook another couple of minutes.",
        "Stir in flour, then gradually add chicken stock and double cream. Simmer until thickened and sausage meat fully cooked.",
        "Stir in lemon juice and Parmesan until melted; season to taste.",
        "Drain pasta and mix into sauce.",
        "Finish with black pepper and serve."
      ],
      "timers": {},
      "tips": [
        [
          "Tip",
          "Break sausage meat into small pieces and stir flour through before adding liquid to avoid lumps."
        ]
      ],
      "video": {
        "youtube": "RfTGztqOT0s",
        "title": "Creamy Sausage Pasta – 30 Minute Thursday"
      },
      "keywords": "creamy sausage pasta pork",
      "article": "<h2>Ingredient substitutions &amp; variations</h2><p>Use four sausages to reduce cost or choose your favourite sausage flavour.</p><h2>Serving suggestions</h2><p>Serve with steamed greens or salad.</p><h2>Make ahead</h2><p>Dice onion and remove sausage skins ahead of time.</p><h2>Leftovers</h2><p>Cool promptly, refrigerate and eat within 48 hours. Reheat only once until steaming hot throughout.</p><h2>Freezing</h2><p>Freeze sauce separately if needed; cream may separate slightly. Cool promptly, freeze in airtight portions, defrost in the fridge and reheat until steaming hot.</p><h2>Frequently asked questions</h2><details><summary>Can I use fewer sausages?</summary><p>Yes, four will work too.</p></details>"
    },
    {
      "slug": "honey-herb-roasted-carrots-and-parsnips",
      "title": "Honey & Herb Roasted Carrots and Parsnips",
      "categories": [
        "festive"
      ],
      "isNew": false,
      "image": null,
      "imagePos": "50% 50%",
      "summary": "These might just be the nicest carrots and parsnips I’ve ever made! I’ve well and truly perfected my recipe! Beautifully golden, sticky and caramelised, with no peeling or chopping to worry about on Christmas morning!",
      "intro": [
        "These might just be the nicest carrots and parsnips I’ve ever made! I’ve well and truly perfected my recipe! Beautifully golden, sticky and caramelised, with no peeling or chopping to worry about on Christmas morning!"
      ],
      "prep": 0,
      "cook": 45,
      "serves": 4,
      "prepLabel": "–",
      "cookLabel": "About 30–45 mins (estimated)",
      "totalLabel": "About 30–45 mins (estimated)",
      "facts": [
        [
          "Main ingredient",
          "Carrots & parsnips"
        ],
        [
          "Meal type",
          "Side / Sharing"
        ],
        [
          "Cooking method",
          "Oven"
        ],
        [
          "Cuisine",
          "British"
        ],
        [
          "Difficulty",
          "Easy"
        ],
        [
          "Equipment",
          "Baking tray, Freezer bags"
        ],
        [
          "Dietary",
          "Vegetarian (check individual ingredient labels)"
        ]
      ],
      "tags": [
        "Freezer-friendly",
        "Make-ahead",
        "Vegetarian"
      ],
      "ingredients": [
        {
          "group": "",
          "items": [
            [
              500,
              "g",
              "carrots"
            ],
            [
              500,
              "g",
              "parsnips"
            ],
            [
              [
                2,
                3
              ],
              "tbsp",
              "olive oil"
            ],
            [
              null,
              "",
              "Salt & pepper"
            ]
          ]
        },
        {
          "group": "Honey & herb glaze",
          "items": [
            [
              50,
              "g",
              "salted butter"
            ],
            [
              3,
              "tbsp",
              "honey"
            ],
            [
              0.5,
              "tsp",
              "dried sage"
            ],
            [
              0.5,
              "tsp",
              "dried thyme"
            ]
          ]
        }
      ],
      "method": [
        "Peel and chop your carrots and parsnips into evenly sized, chunky pieces (bigger than you want them to end up as they shrink a little).",
        "Parboil for just 3–4 minutes. You don’t want to overcook them at this stage as they’ll become too soft when roasted.",
        "Drain well, allow to steam dry and leave to cool completely.",
        "Spread out in a single layer on a lined baking tray and pop into the freezer until frozen solid.",
        "Transfer into a freezer bag and freeze until needed. FREEZING & COOKING INSTRUCTIONS Freeze for up to 3 months. From frozen: Spread your carrots and parsnips onto a roasting tray, drizzle with olive oil, season and roast at 200°C fan for 20–25 minutes, turning halfway through. Melt your butter and stir through the honey, sage and thyme before drizzling over the vegetables and tossing to coat. Increase the oven temperature to 220°C fan and roast for a further 10 minutes, turning halfway through, until beautifully golden, sticky and piping hot throughout. Keep an eye on them as the honey can catch quickly! There’s no need to defrost these before cooking! TOP TIP: Don’t throw away your carrot and parsnip peelings!"
      ],
      "timers": {},
      "tips": [
        [
          "Tip",
          "Drain well before freezing."
        ],
        [
          "Tip",
          "Spread in a single layer."
        ]
      ],
      "video": null,
      "keywords": "honey herb roasted carrots and parsnips",
      "article": "<h2>Ingredient substitutions &amp; variations</h2><p>Try rosemary instead of thyme.</p><h2>Serving suggestions</h2><p>Serve alongside Christmas dinner.</p><h2>Make ahead</h2><p>Parboil and freeze flat as described in the method.</p><h2>Leftovers</h2><p>Refrigerate cooked leftovers for up to 48 hours; reheat once until piping hot.</p><h2>Freezing</h2><p>Freeze the parboiled vegetables for up to 3 months and roast directly from frozen as described in the method.</p><h2>Frequently asked questions</h2><details><summary>What should I keep in mind when making this?</summary><p>Drain well before freezing; spread in a single layer.</p></details><h2>Watch me make it</h2><p>Watch the full recipe video on Instagram: <a href=\"https://www.instagram.com/reel/DgqFqLnISNm/\" target=\"_blank\" rel=\"noopener\">Honey & Herb Roasted Carrots and Parsnips on Instagram ↗</a></p>"
    },
    {
      "slug": "boursin-leek-cauliflower-cheese",
      "title": "Boursin, Leek & Cauliflower Cheese",
      "categories": [
        "festive"
      ],
      "isNew": false,
      "image": "img/amy-cauliflower-cheese.jpg",
      "imagePos": "50% 45%",
      "summary": "Boursin, Leek & Cauliflower Cheese is a lovely way to make something delicious from everyday ingredients, without making things complicated.",
      "intro": [
        "Boursin, Leek & Cauliflower Cheese is a lovely way to make something delicious from everyday ingredients, without making things complicated."
      ],
      "prep": 0,
      "cook": 45,
      "serves": 4,
      "prepLabel": "–",
      "cookLabel": "About 30–45 mins (estimated)",
      "totalLabel": "About 30–45 mins (estimated)",
      "facts": [
        [
          "Main ingredient",
          "Cheese"
        ],
        [
          "Meal type",
          "Side / Sharing"
        ],
        [
          "Cooking method",
          "Oven"
        ],
        [
          "Cuisine",
          "British"
        ],
        [
          "Difficulty",
          "Easy"
        ],
        [
          "Equipment",
          "Ovenproof dish"
        ],
        [
          "Dietary",
          "Vegetarian (check individual ingredient labels)"
        ]
      ],
      "tags": [
        "Freezer-friendly",
        "Make-ahead",
        "Vegetarian"
      ],
      "ingredients": [
        {
          "group": "",
          "items": [
            [
              1,
              "",
              "large cauliflower"
            ],
            [
              2,
              "",
              "leeks, finely sliced"
            ],
            [
              null,
              "",
              "Olive oil"
            ],
            [
              50,
              "g",
              "butter"
            ],
            [
              65,
              "g",
              "plain flour"
            ],
            [
              500,
              "ml",
              "milk"
            ],
            [
              75,
              "g",
              "garlic & herb Boursin (½ a pack)"
            ],
            [
              200,
              "g",
              "mature cheddar, grated"
            ],
            [
              null,
              "",
              "Salt & pepper"
            ]
          ]
        }
      ],
      "method": [
        "Cut your cauliflower into florets, drizzle with olive oil, season and roast at 200°C fan for 15 minutes. Roasting rather than boiling helps prevent it from going soggy!",
        "Melt your butter in a pan and gently cook the finely sliced leeks until softened.",
        "Stir through the flour (I started with 50g) and cook for 1–2 minutes before gradually adding the milk, stirring until you have a thick, creamy sauce.",
        "Stir through the Boursin and 150g of cheddar, then season to taste. Add more flour if needed (I added approx 15g more).",
        "Allow the cauliflower to cool before transferring to a freezer-safe ovenproof dish and pouring over the cheese sauce.",
        "Allow to cool completely, sprinkle over the remaining cheddar, cover and freeze within two hours. FREEZING & COOKING INSTRUCTIONS Freeze for up to 3 months. From defrosted: Defrost in the fridge the day before and bake at 180°C fan for 30–40 minutes. From frozen: Bake at 180°C fan, covered with foil, for 45 minutes before removing the foil and cooking for a further 20–25 minutes. Ensure it’s golden, bubbling and piping hot throughout. Cooking times may vary depending on the size and depth of your dish. I personally prefer the texture when it’s defrosted before cooking! TOP TIP: Don’t throw away your cauliflower leaves and vegetable scraps!"
      ],
      "timers": {},
      "tips": [
        [
          "Tip",
          "Roast the cauliflower first to avoid a watery sauce."
        ]
      ],
      "video": null,
      "keywords": "boursin leek cauliflower cheese",
      "article": "<h2>Ingredient substitutions &amp; variations</h2><p>Use another garlic and herb soft cheese.</p><h2>Serving suggestions</h2><p>Serve with roast meat or as a vegetarian side.</p><h2>Make ahead</h2><p>Assemble and cool before freezing.</p><h2>Leftovers</h2><p>Refrigerate cooked leftovers for up to 48 hours; reheat once until piping hot.</p><h2>Freezing</h2><p>Freeze assembled for up to 3 months. Follow the defrosted or frozen baking instructions in the method.</p><h2>Frequently asked questions</h2><details><summary>What should I keep in mind when making this?</summary><p>Roast the cauliflower first to avoid a watery sauce.</p></details><h2>Watch me make it</h2><p>Watch the full recipe video on Instagram: <a href=\"https://www.instagram.com/reel/DgpjS7LiuTm/\" target=\"_blank\" rel=\"noopener\">Boursin, Leek & Cauliflower Cheese on Instagram ↗</a></p>"
    },
    {
      "slug": "festive-cinnamon-buns",
      "title": "Festive Cinnamon Buns",
      "categories": [
        "festive",
        "baking"
      ],
      "isNew": false,
      "image": null,
      "imagePos": "50% 50%",
      "summary": "Soft, fluffy buns filled with orange, cinnamon and ginger butter and topped with orange cream cheese frosting These were an 11/10 and it took every ounce of self-control not to eat all 12!",
      "intro": [
        "Soft, fluffy buns filled with orange, cinnamon and ginger butter and topped with orange cream cheese frosting These were an 11/10 and it took every ounce of self-control not to eat all 12!"
      ],
      "prep": 0,
      "cook": 180,
      "serves": 12,
      "prepLabel": "–",
      "servesUnit": "buns",
      "cookLabel": "About 2–3 hrs incl. proving (estimated)",
      "totalLabel": "About 2–3 hrs incl. proving (estimated)",
      "facts": [
        [
          "Main ingredient",
          "Cinnamon"
        ],
        [
          "Meal type",
          "Dessert & Snack"
        ],
        [
          "Cooking method",
          "Oven & Hob"
        ],
        [
          "Cuisine",
          "British"
        ],
        [
          "Difficulty",
          "Easy"
        ],
        [
          "Equipment",
          "Saucepan"
        ],
        [
          "Dietary",
          "Vegetarian (check individual ingredient labels)"
        ]
      ],
      "tags": [
        "Vegetarian"
      ],
      "ingredients": [
        {
          "group": "Flour paste",
          "items": [
            [
              30,
              "g",
              "strong white bread flour"
            ],
            [
              180,
              "ml",
              "water"
            ]
          ]
        },
        {
          "group": "Dough",
          "items": [
            [
              500,
              "g",
              "strong white bread flour"
            ],
            [
              65,
              "g",
              "caster sugar"
            ],
            [
              7,
              "g",
              "fast-action dried yeast"
            ],
            [
              0.75,
              "tsp",
              "salt"
            ],
            [
              80,
              "ml",
              "warm milk"
            ],
            [
              80,
              "ml",
              "double cream"
            ],
            [
              1,
              "",
              "egg"
            ],
            [
              1,
              "tsp",
              "vanilla extract"
            ],
            [
              100,
              "g",
              "softened butter"
            ]
          ]
        },
        {
          "group": "Festive filling",
          "items": [
            [
              150,
              "g",
              "softened butter"
            ],
            [
              130,
              "g",
              "light brown sugar"
            ],
            [
              1.5,
              "tbsp",
              "ground cinnamon"
            ],
            [
              1.5,
              "tsp",
              "ground ginger"
            ],
            [
              40,
              "g",
              "finely chopped mixed peel"
            ]
          ]
        },
        {
          "group": "Orange cream cheese frosting",
          "items": [
            [
              60,
              "g",
              "softened butter"
            ],
            [
              180,
              "g",
              "full-fat cream cheese"
            ],
            [
              250,
              "g",
              "icing sugar"
            ],
            [
              1,
              "tsp",
              "vanilla extract"
            ],
            [
              null,
              "",
              "Zest of 1 orange"
            ],
            [
              [
                1,
                2
              ],
              "tbsp",
              "orange juice"
            ]
          ]
        }
      ],
      "method": [
        "Whisk the flour and water in a saucepan over a medium-low heat until a thick paste forms. Set aside to cool.",
        "Mix the flour, sugar and yeast before adding the milk, cream, egg, vanilla and cooled flour paste.",
        "Once combined, add the salt and gradually add the softened butter. Knead for 8–12 minutes until smooth and elastic.",
        "Cover and leave to prove until doubled in size.",
        "Combine all the filling ingredients.",
        "Roll the dough into a large rectangle and spread evenly with the festive butter.",
        "Roll up tightly, slice into 12 buns and place in a greased baking dish.",
        "Cover and prove for another 45–60 minutes.",
        "Bake at 160°C fan for 30–35 minutes until golden.",
        "Beat together the butter and icing sugar before adding the cream cheese, vanilla and orange zest. Add orange juice until you reach your desired consistency.",
        "Allow the buns to cool slightly before spreading over the frosting."
      ],
      "timers": {},
      "tips": [
        [
          "Tip",
          "Allow the dough to double in size rather than relying on the clock."
        ]
      ],
      "video": null,
      "keywords": "festive cinnamon buns",
      "article": "<h2>Ingredient substitutions &amp; variations</h2><p>Leave out the mixed peel if preferred.</p><h2>Serving suggestions</h2><p>Serve slightly warm with a cup of tea.</p><h2>Make ahead</h2><p>Make ahead and allow to cool or set fully before storing in an airtight container.</p><h2>Leftovers</h2><p>Store in an airtight container in the fridge. Enjoy within 3 days.</p><h2>Freezing</h2><p>Freeze individual portions in an airtight container if needed; texture or decoration may change. Defrost in the fridge if perishable, otherwise at room temperature. No reheating needed for cold treats.</p><h2>Frequently asked questions</h2><details><summary>What should I keep in mind when making this?</summary><p>Allow the dough to double in size rather than relying on the clock.</p></details><h2>Watch me make it</h2><p>Watch the full recipe video on Instagram: <a href=\"https://www.instagram.com/reel/DgPBx7HizeJ/\" target=\"_blank\" rel=\"noopener\">Festive Cinnamon Buns on Instagram ↗</a></p>"
    },
    {
      "slug": "mince-pie-wreaths",
      "title": "Mince Pie Wreaths",
      "categories": [
        "festive",
        "baking"
      ],
      "isNew": false,
      "image": "img/amy-mince-pie-wreaths.jpg",
      "imagePos": "40% 30%",
      "summary": "Christmas picky bits just keep getting BETTER! If you’re a mince pie lover, you are going to love these adorable little mince pie wreaths!",
      "intro": [
        "Christmas picky bits just keep getting BETTER! If you’re a mince pie lover, you are going to love these adorable little mince pie wreaths!"
      ],
      "prep": 0,
      "cook": 45,
      "serves": 9,
      "prepLabel": "–",
      "servesUnit": "wreaths",
      "cookLabel": "About 30–45 mins (estimated)",
      "totalLabel": "About 30–45 mins (estimated)",
      "facts": [
        [
          "Main ingredient",
          "Store-cupboard ingredients"
        ],
        [
          "Meal type",
          "Dessert & Snack"
        ],
        [
          "Cooking method",
          "Oven"
        ],
        [
          "Cuisine",
          "British"
        ],
        [
          "Difficulty",
          "Easy"
        ],
        [
          "Equipment",
          "Baking tray"
        ]
      ],
      "tags": [
        "Make-ahead"
      ],
      "ingredients": [
        {
          "group": "",
          "items": [
            [
              1,
              "sheet",
              "of ready-rolled puff pastry"
            ],
            [
              1,
              "jar",
              "of mincemeat (you won’t need it all!)"
            ],
            [
              1,
              "",
              "egg for brushing (or milk)"
            ],
            [
              null,
              "",
              "Pomegranate seeds to decorate (optional)"
            ],
            [
              null,
              "",
              "Icing sugar for dusting (optional)"
            ]
          ]
        }
      ],
      "method": [
        "Preheat your oven to 200°C (180°C fan) and line a baking tray with baking paper.",
        "Unroll your puff pastry and spread a thin, even layer of mincemeat over one half, leaving a small border around the edges.",
        "Fold the other half of the pastry over the top and gently press down. Seal the edges with a fork.",
        "Cut into strips, then carefully twist each strip and bring the ends together to form little wreaths, pinching the ends to secure.",
        "Place onto your prepared baking tray and brush with beaten egg.",
        "Bake for approximately 15–20 minutes until beautifully golden and puffed up!",
        "Leave to cool slightly before decorating with a few pomegranate seeds and a dusting of icing sugar for that extra festive touch! And there you have it! The CUTEST little mince pie wreaths that are almost TOO pretty to eat!"
      ],
      "timers": {},
      "tips": [
        [
          "Tip",
          "Keep the filling thin so the twists hold their shape."
        ]
      ],
      "video": null,
      "keywords": "mince pie wreaths store cupboard ingredients",
      "article": "<h2>Ingredient substitutions &amp; variations</h2><p>Try another mincemeat or omit the pomegranate.</p><h2>Serving suggestions</h2><p>Dust with icing sugar just before serving.</p><h2>Make ahead</h2><p>Prepare the ingredients in advance and keep perishable ingredients covered in the fridge until needed.</p><h2>Leftovers</h2><p>Cool promptly, refrigerate and eat within 48 hours. Reheat only once until steaming hot throughout.</p><h2>Freezing</h2><p>Cool cooked portions promptly and freeze in airtight containers if suitable. Defrost in the fridge and reheat until steaming hot.</p><h2>Frequently asked questions</h2><details><summary>What should I keep in mind when making this?</summary><p>Keep the filling thin so the twists hold their shape.</p></details><h2>Watch me make it</h2><p>Watch the full recipe video on Instagram: <a href=\"https://www.instagram.com/reel/Df9Vs9RiGu3/\" target=\"_blank\" rel=\"noopener\">Mince Pie Wreaths on Instagram ↗</a></p>"
    },
    {
      "slug": "rudolph-chocolate-crispy-squares",
      "title": "Rudolph Chocolate Crispy Squares",
      "categories": [
        "festive"
      ],
      "isNew": false,
      "image": "img/amy-rudolph-squares.jpg",
      "imagePos": "45% 30%",
      "summary": "I’ve shared plenty of savoury Christmas picky bits, but let’s be honest, it’s not Christmas without something sweet! And I think I’ve earned myself some serious mum points with these! If you make ONE sweet treat this…",
      "intro": [
        "I’ve shared plenty of savoury Christmas picky bits, but let’s be honest, it’s not Christmas without something sweet! And I think I’ve earned myself some serious mum points with these! If you make ONE sweet treat this festive season, please let it be these adorable Rudolph Chocolate Crispy Squares!"
      ],
      "prep": 0,
      "cook": 45,
      "serves": 8,
      "prepLabel": "–",
      "servesUnit": "squares",
      "cookLabel": "About 30–45 mins + chilling/setting (estimated)",
      "totalLabel": "About 30–45 mins + chilling/setting (estimated)",
      "facts": [
        [
          "Main ingredient",
          "Chocolate"
        ],
        [
          "Meal type",
          "Dessert & Snack"
        ],
        [
          "Cooking method",
          "Hob & No-bake"
        ],
        [
          "Cuisine",
          "British"
        ],
        [
          "Difficulty",
          "Easy"
        ],
        [
          "Equipment",
          "Baking tin, Saucepan"
        ],
        [
          "Dietary",
          "Vegetarian only if using vegetarian marshmallows"
        ]
      ],
      "tags": [
        "Vegetarian"
      ],
      "ingredients": [
        {
          "group": "",
          "items": [
            [
              100,
              "g",
              "Rice Krispies"
            ],
            [
              200,
              "g",
              "milk chocolate"
            ],
            [
              50,
              "g",
              "salted butter"
            ],
            [
              160,
              "g",
              "mini marshmallows"
            ],
            [
              20,
              "g",
              "extra mini marshmallows"
            ]
          ]
        },
        {
          "group": "To decorate",
          "items": [
            [
              150,
              "g",
              "milk chocolate"
            ],
            [
              1,
              "tsp",
              "oil"
            ],
            [
              null,
              "",
              "Salted pretzels"
            ],
            [
              null,
              "",
              "Red Smarties or Skittles"
            ],
            [
              null,
              "",
              "Edible eyes"
            ]
          ]
        }
      ],
      "method": [
        "Add the butter, 200g milk chocolate and 160g mini marshmallows to a saucepan and melt everything together over a low heat, stirring until smooth. Be careful not to let the chocolate burn!",
        "Pour the melted mixture over your Rice Krispies and give everything a really good mix.",
        "Allow to cool slightly before stirring through the remaining 20g of mini marshmallows.",
        "Transfer the mixture into a lined baking tin and press down firmly with the back of a spoon until nice and even.",
        "Melt the remaining 150g milk chocolate with 1 tsp oil and pour over the top, spreading evenly.",
        "Now for the fun part! Decorate with salted pretzels for antlers, edible eyes and red Smarties or Skittles for Rudolph’s nose!",
        "Pop into the fridge for at least 2 hours (or overnight) until completely set, then slice into squares. These are perfect for making ahead of your Christmas celebrations too! Just keep them in an airtight container in the fridge until you’re ready to serve."
      ],
      "timers": {},
      "tips": [
        [
          "Tip",
          "Let the chocolate set fully before slicing."
        ]
      ],
      "video": null,
      "keywords": "rudolph chocolate crispy squares",
      "article": "<h2>Ingredient substitutions &amp; variations</h2><p>Use red chocolate sweets and vegetarian marshmallows if needed.</p><h2>Serving suggestions</h2><p>Serve on a festive sweet platter.</p><h2>Make ahead</h2><p>Make ahead and allow to cool or set fully before storing in an airtight container.</p><h2>Leftovers</h2><p>Store in an airtight container in the fridge. Enjoy within 3 days.</p><h2>Freezing</h2><p>Freeze individual portions in an airtight container if needed; texture or decoration may change. Defrost in the fridge if perishable, otherwise at room temperature. No reheating needed for cold treats.</p><h2>Frequently asked questions</h2><details><summary>What should I keep in mind when making this?</summary><p>Let the chocolate set fully before slicing.</p></details><h2>Watch me make it</h2><p>Watch the full recipe video on Instagram: <a href=\"https://www.instagram.com/reel/DfkLaUMiifl/\" target=\"_blank\" rel=\"noopener\">Rudolph Chocolate Crispy Squares on Instagram ↗</a></p>"
    },
    {
      "slug": "cheesy-bacon-puff-pastries",
      "title": "Cheesy Bacon Puff Pastries",
      "categories": [
        "lunch"
      ],
      "isNew": false,
      "image": null,
      "imagePos": "50% 50%",
      "summary": "You really can’t go wrong with bacon, cheese and puff pastry, can you?! These are so easy to make, absolutely delicious and perfect for popping into lunchboxes or serving as an after school snack!",
      "intro": [
        "You really can’t go wrong with bacon, cheese and puff pastry, can you?! These are so easy to make, absolutely delicious and perfect for popping into lunchboxes or serving as an after school snack!"
      ],
      "prep": 0,
      "cook": 45,
      "serves": 6,
      "prepLabel": "–",
      "servesUnit": "pastries",
      "cookLabel": "About 30–45 mins (estimated)",
      "totalLabel": "About 30–45 mins (estimated)",
      "facts": [
        [
          "Main ingredient",
          "Pork"
        ],
        [
          "Meal type",
          "Lunchbox & Snack"
        ],
        [
          "Cooking method",
          "Oven"
        ],
        [
          "Cuisine",
          "British"
        ],
        [
          "Difficulty",
          "Easy"
        ],
        [
          "Equipment",
          "Freezer bags"
        ]
      ],
      "tags": [
        "Freezer-friendly",
        "Make-ahead",
        "Batch cooking",
        "Lunchbox-friendly"
      ],
      "ingredients": [
        {
          "group": "",
          "items": [
            [
              1,
              "sheet",
              "of ready-rolled puff pastry"
            ],
            [
              3,
              "",
              "rashers of bacon"
            ],
            [
              60,
              "g",
              "Philadelphia cream cheese"
            ],
            [
              60,
              "g",
              "grated cheddar"
            ],
            [
              50,
              "g",
              "grated mozzarella"
            ],
            [
              1,
              "tsp",
              "garlic granules"
            ],
            [
              1,
              "",
              "egg (for brushing)"
            ]
          ]
        }
      ],
      "method": [
        "Preheat your oven to 180°C fan.",
        "Cook your bacon for a few minutes until crispy, then leave to cool slightly and chop into small pieces.",
        "Mix together with the Philadelphia, cheddar and mozzarella.",
        "Unroll your puff pastry and cut into 6 equal rectangles.",
        "Spread the cheese mixture over one half of each rectangle, leaving a little border around the edges.",
        "Fold the pastry over and press the edges together with a fork to seal.",
        "Brush with beaten egg and bake for around 20–25 minutes until beautifully golden and puffed up! FREEZER TIP: Once completely cooled, pop into an airtight container or freezer bag and freeze for up to 3 months. Defrost thoroughly before serving OR freeze before cooking!"
      ],
      "timers": {},
      "tips": [
        [
          "Tip",
          "Cool the bacon before mixing it with the cheese."
        ]
      ],
      "video": null,
      "keywords": "cheesy bacon puff pastries pork",
      "article": "<h2>Ingredient substitutions &amp; variations</h2><p>Swap cheddar for another melting cheese.</p><h2>Serving suggestions</h2><p>Pack cold in a lunchbox with an ice pack.</p><h2>Make ahead</h2><p>Prepare the ingredients in advance and keep perishable ingredients covered in the fridge until needed.</p><h2>Leftovers</h2><p>Cool promptly, refrigerate and eat within 48 hours. Reheat only once until steaming hot throughout.</p><h2>Freezing</h2><p>Cool cooked portions promptly and freeze in airtight containers if suitable. Defrost in the fridge and reheat until steaming hot.</p><h2>Frequently asked questions</h2><details><summary>What should I keep in mind when making this?</summary><p>Cool the bacon before mixing it with the cheese.</p></details><h2>Watch me make it</h2><p>Watch the full recipe video on Instagram: <a href=\"https://www.instagram.com/reel/DffO_1uigYK/\" target=\"_blank\" rel=\"noopener\">Cheesy Bacon Puff Pastries on Instagram ↗</a></p>"
    },
    {
      "slug": "festive-camembert",
      "title": "Festive Camembert",
      "categories": [
        "festive"
      ],
      "isNew": false,
      "image": "img/festive-camembert.jpg",
      "imagePos": "50% 55%",
      "summary": "Pigs in blankets meets Camembert… the Christmas collaboration you never knew you needed! If you make ONE thing for your Christmas picky bits this year please let it be THIS!",
      "intro": [
        "Pigs in blankets meets Camembert… the Christmas collaboration you never knew you needed! If you make ONE thing for your Christmas picky bits this year please let it be THIS!"
      ],
      "prep": 0,
      "cook": 45,
      "serves": 4,
      "prepLabel": "–",
      "cookLabel": "About 30–45 mins (estimated)",
      "totalLabel": "About 30–45 mins (estimated)",
      "facts": [
        [
          "Main ingredient",
          "Cheese"
        ],
        [
          "Meal type",
          "Side / Sharing"
        ],
        [
          "Cooking method",
          "Air fryer & Oven & Hob"
        ],
        [
          "Cuisine",
          "British"
        ],
        [
          "Difficulty",
          "Easy"
        ],
        [
          "Equipment",
          "Air fryer, Ovenproof dish"
        ]
      ],
      "tags": [],
      "ingredients": [
        {
          "group": "",
          "items": [
            [
              1,
              "",
              "whole Camembert"
            ],
            [
              2,
              "",
              "sausages skins removed (although 1 would have been plenty!)"
            ],
            [
              6,
              "",
              "rashers of streaky bacon (I go for smoked)"
            ],
            [
              null,
              "",
              "Cranberry sauce"
            ],
            [
              null,
              "",
              "Fresh rosemary"
            ]
          ]
        }
      ],
      "method": [
        "Start by crisping up your streaky bacon in the air fryer.",
        "Remove the skins from your sausages, break up the sausage meat and fry until browned and cooked through.",
        "Cut your Camembert into chunks and pop into a small ovenproof dish.",
        "Add your crispy bacon and sausage meat, followed by a few dollops of cranberry sauce and some fresh rosemary.",
        "Pop into the air fryer at 200°C for approximately 10 minutes until beautifully melted and gooey! You can also use the oven, just adjust the cooking time accordingly. Serve with some crackers, crusty bread or whatever you fancy for dipping and ENJOY!"
      ],
      "timers": {},
      "tips": [
        [
          "Tip",
          "Use an ovenproof dish that fits your air fryer."
        ]
      ],
      "video": null,
      "keywords": "festive camembert cheese",
      "article": "<h2>Ingredient substitutions &amp; variations</h2><p>Try cooked pancetta instead of bacon.</p><h2>Serving suggestions</h2><p>Serve warm with crackers or crusty bread.</p><h2>Make ahead</h2><p>Prepare the ingredients in advance and keep perishable ingredients covered in the fridge until needed.</p><h2>Leftovers</h2><p>Cool promptly, refrigerate and eat within 48 hours. Reheat only once until steaming hot throughout.</p><h2>Freezing</h2><p>Cool cooked portions promptly and freeze in airtight containers if suitable. Defrost in the fridge and reheat until steaming hot.</p><h2>Frequently asked questions</h2><details><summary>What should I keep in mind when making this?</summary><p>Use an ovenproof dish that fits your air fryer.</p></details><h2>Watch me make it</h2><p>Watch the full recipe video on Instagram: <a href=\"https://www.instagram.com/reel/DfeT4wICtF9/\" target=\"_blank\" rel=\"noopener\">Festive Camembert on Instagram ↗</a></p>"
    },
    {
      "slug": "pigs-in-blankets-swirls",
      "title": "Pigs in Blankets Swirls",
      "categories": [
        "festive",
        "baking"
      ],
      "isNew": false,
      "image": "img/amy-pigs-in-blankets-swirls.jpg",
      "imagePos": "45% 30%",
      "summary": "It’s time to STEP INTO CHRISTMAS! If you make ONE thing this festive season, please let it be these pigs in blankets swirls! I shared these last Christmas and you absolutely LOVED them so of course I had to bring them…",
      "intro": [
        "It’s time to STEP INTO CHRISTMAS! If you make ONE thing this festive season, please let it be these pigs in blankets swirls! I shared these last Christmas and you absolutely LOVED them so of course I had to bring them back!"
      ],
      "prep": 0,
      "cook": 45,
      "serves": 10,
      "prepLabel": "–",
      "servesUnit": "swirls",
      "cookLabel": "About 30–45 mins (estimated)",
      "totalLabel": "About 30–45 mins (estimated)",
      "facts": [
        [
          "Main ingredient",
          "Pork"
        ],
        [
          "Meal type",
          "Side / Sharing"
        ],
        [
          "Cooking method",
          "Air fryer & Oven"
        ],
        [
          "Cuisine",
          "British"
        ],
        [
          "Difficulty",
          "Easy"
        ],
        [
          "Equipment",
          "Air fryer, Rolling pin"
        ]
      ],
      "tags": [
        "Freezer-friendly",
        "Make-ahead"
      ],
      "ingredients": [
        {
          "group": "",
          "items": [
            [
              1,
              "",
              "roll of puff pastry"
            ],
            [
              6,
              "",
              "sausages skins removed (or a packet of sausage meat)"
            ],
            [
              1,
              "pack",
              "of smoked bacon"
            ],
            [
              1,
              "",
              "egg for brushing (or milk)"
            ]
          ]
        }
      ],
      "method": [
        "Preheat your oven to 200°C fan.",
        "Place your sausage meat between two sheets of baking paper and roll it out until it’s roughly the same size as your puff pastry.",
        "Peel off the top sheet of baking paper and flip the sausage meat onto your pastry, pressing down gently (you can use a rolling pin if you like).",
        "Add a layer of bacon, then roll everything up nice and tightly.",
        "Pop into the freezer for 15 minutes to make slicing easier, then cut into swirls.",
        "Brush with egg wash and bake for around 25–30 minutes until golden and the sausage meat is cooked through. These are of course freezer friendly! You can freeze these once cooked, then defrost fully before reheating in the oven or air fryer until piping hot or you can freeze before cooking!"
      ],
      "timers": {},
      "tips": [
        [
          "Tip",
          "Chill the roll before slicing for neater swirls."
        ]
      ],
      "video": null,
      "keywords": "pigs in blankets swirls pork",
      "article": "<h2>Ingredient substitutions &amp; variations</h2><p>Use unsmoked bacon if preferred.</p><h2>Serving suggestions</h2><p>Serve warm on a Christmas buffet.</p><h2>Make ahead</h2><p>Prepare the ingredients in advance and keep perishable ingredients covered in the fridge until needed.</p><h2>Leftovers</h2><p>Cool promptly, refrigerate and eat within 48 hours. Reheat only once until steaming hot throughout.</p><h2>Freezing</h2><p>Cool cooked portions promptly and freeze in airtight containers if suitable. Defrost in the fridge and reheat until steaming hot.</p><h2>Frequently asked questions</h2><details><summary>What should I keep in mind when making this?</summary><p>Chill the roll before slicing for neater swirls.</p></details><h2>Watch me make it</h2><p>Watch the full recipe video on Instagram: <a href=\"https://www.instagram.com/reel/DfPb3tHiA4O/\" target=\"_blank\" rel=\"noopener\">Pigs in Blankets Swirls on Instagram ↗</a></p>"
    },
    {
      "slug": "pizza-bombs",
      "title": "Pizza Bombs",
      "categories": [
        "lunch",
        "baking"
      ],
      "isNew": false,
      "image": "img/pizza-bombs.jpg",
      "imagePos": "50% 50%",
      "summary": "These Pizza Bombs have been so highly requested when I shared them on my story last week! They are so easy to make and such a fun alternative to your usual pizza! Little pockets of cheesy pizza goodness that are perfect…",
      "intro": [
        "These Pizza Bombs have been so highly requested when I shared them on my story last week! They are so easy to make and such a fun alternative to your usual pizza! Little pockets of cheesy pizza goodness that are perfect for popping into lunchboxes You can switch up the fillings depending on what your little ones like, they’re delicious hot or cold AND they’re another brilliant one to batch make and keep in the freeze."
      ],
      "prep": 0,
      "cook": 45,
      "serves": 10,
      "prepLabel": "–",
      "servesUnit": "bombs",
      "cookLabel": "About 30–45 mins (estimated)",
      "totalLabel": "About 30–45 mins (estimated)",
      "facts": [
        [
          "Main ingredient",
          "Store-cupboard ingredients"
        ],
        [
          "Meal type",
          "Lunchbox & Snack"
        ],
        [
          "Cooking method",
          "Oven"
        ],
        [
          "Cuisine",
          "Italian-inspired"
        ],
        [
          "Difficulty",
          "Easy"
        ],
        [
          "Equipment",
          "Baking tray"
        ]
      ],
      "tags": [
        "Freezer-friendly",
        "Make-ahead",
        "Batch cooking",
        "Lunchbox-friendly"
      ],
      "ingredients": [
        {
          "group": "",
          "items": [
            [
              450,
              "g",
              "Greek yoghurt"
            ],
            [
              450,
              "g",
              "self-raising flour"
            ],
            [
              1,
              "tsp",
              "garlic granules"
            ],
            [
              1,
              "tsp",
              "dried oregano"
            ],
            [
              null,
              "",
              "Pizza sauce"
            ],
            [
              null,
              "",
              "Grated mozzarella"
            ],
            [
              null,
              "",
              "Crispy bacon"
            ],
            [
              null,
              "",
              "Sweetcorn"
            ],
            [
              null,
              "",
              "Spray oil"
            ]
          ]
        }
      ],
      "method": [
        "Mix together the Greek yoghurt, self-raising flour, garlic granules and oregano until you’ve got a shaggy dough.",
        "Get stuck in with your hands and bring everything together until you’ve got a smooth dough.",
        "Divide into approximately 10 even-ish balls and roll each one out until fairly flat.",
        "Add a little pizza sauce, mozzarella and your chosen toppings into the centre. I went for crispy bacon and sweetcorn!",
        "Pull the edges together, pinching to seal everything inside, then shape back into a ball.",
        "Pop onto a lined baking tray, seam-side down, and give them a quick spray with oil.",
        "Bake at 180°C fan for approximately 20–25 minutes until lovely and golden and cooked through! QUICKER OPTION: If you’re short on time, you can use ready-rolled puff pastry sheets instead of making the dough! Just cut into squares, add your fillings, seal and bake according to the packet instructions until golden and cooked through. FREEZER TIP: Once completely cooled, pop into a freezer-safe container or bag and freeze for up to 3 months. Defrost thoroughly in the fridge before popping into lunchboxes!"
      ],
      "timers": {},
      "tips": [
        [
          "Tip",
          "Pinch the seams firmly to keep the filling inside."
        ]
      ],
      "video": null,
      "keywords": "pizza bombs store cupboard ingredients",
      "article": "<h2>Ingredient substitutions &amp; variations</h2><p>Try ham, sweetcorn or peppers.</p><h2>Serving suggestions</h2><p>Serve cold in lunchboxes or warm with salad.</p><h2>Make ahead</h2><p>Prepare the ingredients in advance and keep perishable ingredients covered in the fridge until needed.</p><h2>Leftovers</h2><p>Cool promptly, refrigerate and eat within 48 hours. Reheat only once until steaming hot throughout.</p><h2>Freezing</h2><p>Cool cooked portions promptly and freeze in airtight containers if suitable. Defrost in the fridge and reheat until steaming hot.</p><h2>Frequently asked questions</h2><details><summary>What should I keep in mind when making this?</summary><p>Pinch the seams firmly to keep the filling inside.</p></details><h2>Watch me make it</h2><p>Watch the full recipe video on Instagram: <a href=\"https://www.instagram.com/reel/DfNTpw7im7y/\" target=\"_blank\" rel=\"noopener\">Pizza Bombs on Instagram ↗</a></p>"
    },
    {
      "slug": "rice-krispie-squares",
      "title": "Rice Krispie Squares",
      "categories": [
        "lunch"
      ],
      "isNew": false,
      "image": "img/rice-krispie-squares.jpg",
      "imagePos": "50% 50%",
      "summary": "These Rice Krispie Squares are SUCH a nostalgic treat and I could quite happily sit and eat the entire batch They’re ridiculously easy to make, you only need 4 ingredients and they’re perfect for popping into…",
      "intro": [
        "These Rice Krispie Squares are SUCH a nostalgic treat and I could quite happily sit and eat the entire batch They’re ridiculously easy to make, you only need 4 ingredients and they’re perfect for popping into lunchboxes! Plus, they’re another brilliant one to batch make and keep in the freezer"
      ],
      "prep": 0,
      "cook": 45,
      "serves": 18,
      "prepLabel": "–",
      "servesUnit": "squares",
      "cookLabel": "About 30–45 mins + chilling/setting (estimated)",
      "totalLabel": "About 30–45 mins + chilling/setting (estimated)",
      "facts": [
        [
          "Main ingredient",
          "Store-cupboard ingredients"
        ],
        [
          "Meal type",
          "Lunchbox & Snack"
        ],
        [
          "Cooking method",
          "Hob"
        ],
        [
          "Cuisine",
          "British"
        ],
        [
          "Difficulty",
          "Easy"
        ],
        [
          "Equipment",
          "Baking tin, Saucepan"
        ],
        [
          "Dietary",
          "Vegetarian only if using vegetarian marshmallows"
        ]
      ],
      "tags": [
        "Freezer-friendly",
        "Make-ahead",
        "Batch cooking",
        "Lunchbox-friendly"
      ],
      "ingredients": [
        {
          "group": "",
          "items": [
            [
              125,
              "g",
              "butter"
            ],
            [
              250,
              "g",
              "mini marshmallows"
            ],
            [
              165,
              "g",
              "Rice Krispies"
            ],
            [
              1.25,
              "tsp",
              "vanilla extract"
            ],
            [
              null,
              "",
              "Colourful sprinkles (optional)"
            ]
          ]
        }
      ],
      "method": [
        "Add the butter and mini marshmallows to a large saucepan and melt together over a low heat, stirring until lovely and smooth.",
        "Remove from the heat and stir through the vanilla extract.",
        "Add the Rice Krispies and give everything a really good mix until completely coated in the marshmallow mixture.",
        "Transfer into a lined baking tin and gently press down using a spatula to create an even layer.",
        "Scatter over some colourful sprinkles and leave to set at room temperature.",
        "Once set, cut into squares and enjoy! FREEZER TIP: Once set, cut into individual squares and wrap or separate with baking parchment before popping into a freezer-safe container or bag. Freeze for up to 3 months and simply defrost at room temperature when needed!"
      ],
      "timers": {},
      "tips": [
        [
          "Tip",
          "Press gently rather than compacting the cereal too firmly."
        ]
      ],
      "video": null,
      "keywords": "rice krispie squares store cupboard ingredients",
      "article": "<h2>Ingredient substitutions &amp; variations</h2><p>Leave out the sprinkles or use different colours.</p><h2>Serving suggestions</h2><p>Pack individual squares for a sweet treat.</p><h2>Make ahead</h2><p>Make ahead and allow to cool or set fully before storing in an airtight container.</p><h2>Leftovers</h2><p>Store in an airtight container in a cool, dry place; refrigerate if topped with perishable frosting. Enjoy within 3 days.</p><h2>Freezing</h2><p>Freeze individual portions in an airtight container if needed; texture or decoration may change. Defrost in the fridge if perishable, otherwise at room temperature. No reheating needed for cold treats.</p><h2>Frequently asked questions</h2><details><summary>What should I keep in mind when making this?</summary><p>Press gently rather than compacting the cereal too firmly.</p></details><h2>Watch me make it</h2><p>Watch the full recipe video on Instagram: <a href=\"https://www.instagram.com/reel/Dewa6G4Cgth/\" target=\"_blank\" rel=\"noopener\">Rice Krispie Squares on Instagram ↗</a></p>"
    },
    {
      "slug": "greggs-style-chicken-bakes",
      "title": "Greggs-Style Chicken Bakes",
      "categories": [
        "fakeaways",
        "baking",
        "dinners"
      ],
      "isNew": false,
      "image": null,
      "imagePos": "50% 50%",
      "summary": "And this week we’re taking on the iconic Greggs Chicken Bake! The Greggs version costs £2.20, whereas mine worked out at just £1 each! That’s a saving of £1.20 PER bake, and mine were actually bigger and packed with a…",
      "intro": [
        "And this week we’re taking on the iconic Greggs Chicken Bake! The Greggs version costs £2.20, whereas mine worked out at just £1 each! That’s a saving of £1.20 PER bake, and mine were actually bigger and packed with a lot more chicken."
      ],
      "prep": 0,
      "cook": 45,
      "serves": 8,
      "prepLabel": "–",
      "servesUnit": "bakes",
      "cookLabel": "About 30–45 mins (estimated)",
      "totalLabel": "About 30–45 mins (estimated)",
      "facts": [
        [
          "Main ingredient",
          "Chicken"
        ],
        [
          "Meal type",
          "Dinner"
        ],
        [
          "Cooking method",
          "Oven"
        ],
        [
          "Cuisine",
          "British"
        ],
        [
          "Difficulty",
          "Easy"
        ],
        [
          "Equipment",
          "Freezer bags"
        ]
      ],
      "tags": [
        "Freezer-friendly",
        "Make-ahead",
        "Budget-friendly",
        "Batch cooking"
      ],
      "ingredients": [
        {
          "group": "",
          "items": [
            [
              300,
              "g",
              "chicken breast"
            ],
            [
              1,
              "",
              "onion"
            ],
            [
              1,
              "",
              "garlic clove"
            ],
            [
              0.5,
              "tsp",
              "mixed herbs"
            ],
            [
              null,
              "",
              "Knorr chicken stock pot"
            ],
            [
              300,
              "ml",
              "water"
            ],
            [
              2,
              "tbsp",
              "cornflour"
            ],
            [
              75,
              "ml",
              "double cream"
            ],
            [
              2,
              "",
              "ready-rolled puff pastry sheets"
            ],
            [
              1,
              "",
              "egg"
            ],
            [
              10,
              "g",
              "butter"
            ]
          ]
        }
      ],
      "method": [
        "Start by melting the butter in a pan and softening the diced onion.",
        "Add the garlic and mixed herbs, followed by the diced chicken, and cook until the chicken is cooked through.",
        "Dissolve the chicken stock pot in 300ml hot water and add to the pan, followed by the cornflour mixed with a little cold water. Stir until the sauce starts to thicken.",
        "Stir through the double cream until you’ve got a lovely thick, creamy filling. Leave to cool.",
        "Cut the puff pastry into 8 bases and 8 tops, dividing the chicken filling evenly between them.",
        "Seal the edges using a fork and brush the tops with beaten egg.",
        "Bake at 180°C fan for 20 minutes or until golden and cooked through.",
        "You can freeze these before baking! Assemble the chicken bakes, then freeze until solid before transferring to a freezer bag or airtight container. Defrost fully in the fridge before baking.",
        "Alternatively, bake them first, leave to cool completely and freeze in individual portions. Defrost in the fridge and reheat in the oven until piping hot throughout."
      ],
      "timers": {},
      "tips": [
        [
          "Tip",
          "Cool the filling before assembling to keep the pastry crisp."
        ]
      ],
      "video": null,
      "keywords": "greggs style chicken bakes",
      "article": "<h2>Ingredient substitutions &amp; variations</h2><p>Try cooked turkey instead of chicken.</p><h2>Serving suggestions</h2><p>Serve with salad or baked beans.</p><h2>Make ahead</h2><p>Prepare the ingredients in advance and keep perishable ingredients covered in the fridge until needed.</p><h2>Leftovers</h2><p>Cool promptly, refrigerate and eat within 48 hours. Reheat only once until steaming hot throughout.</p><h2>Freezing</h2><p>Cool cooked portions promptly and freeze in airtight containers if suitable. Defrost in the fridge and reheat until steaming hot.</p><h2>Frequently asked questions</h2><details><summary>What should I keep in mind when making this?</summary><p>Cool the filling before assembling to keep the pastry crisp.</p></details><h2>Watch me make it</h2><p>Watch the full recipe video on Instagram: <a href=\"https://www.instagram.com/reel/DerQJxhClzq/\" target=\"_blank\" rel=\"noopener\">Greggs-Style Chicken Bakes on Instagram ↗</a></p>"
    },
    {
      "slug": "slow-cooker-bbq-chicken",
      "title": "Slow Cooker BBQ Chicken",
      "categories": [
        "slow",
        "dinners"
      ],
      "isNew": false,
      "image": null,
      "imagePos": "50% 50%",
      "summary": "I love having a dinner like this ready in the freezer for busy days. Prep it ahead, freeze flat and pop it into the slow cooker once fully defrosted. Serve with rice.",
      "intro": [
        "I love having a dinner like this ready in the freezer for busy days. Prep it ahead, freeze flat and pop it into the slow cooker once fully defrosted. Serve with rice."
      ],
      "prep": 0,
      "cook": 300,
      "serves": 4,
      "prepLabel": "–",
      "cookLabel": "4–5 hrs on LOW (plus defrosting)",
      "totalLabel": "4–5 hrs on LOW (plus defrosting)",
      "facts": [
        [
          "Main ingredient",
          "Chicken"
        ],
        [
          "Meal type",
          "Dinner"
        ],
        [
          "Cooking method",
          "Slow cooker"
        ],
        [
          "Cuisine",
          "British"
        ],
        [
          "Difficulty",
          "Easy"
        ],
        [
          "Equipment",
          "Slow cooker, freezer bags"
        ]
      ],
      "tags": [
        "Freezer-friendly",
        "Make-ahead",
        "Batch cooking"
      ],
      "ingredients": [
        {
          "group": "",
          "items": [
            [
              650,
              "g",
              "chicken mini fillets"
            ],
            [
              1,
              "",
              "red onion"
            ],
            [
              5,
              "tbsp",
              "Worcestershire sauce"
            ],
            [
              1,
              "tsp",
              "lemon juice"
            ],
            [
              1,
              "tsp",
              "mustard"
            ],
            [
              4,
              "tbsp",
              "dark brown sugar"
            ],
            [
              1,
              "",
              "whole tube tomato purée"
            ],
            [
              1,
              "",
              "beef stock cube"
            ],
            [
              0.5,
              "tsp",
              "salt"
            ],
            [
              0.25,
              "tsp",
              "black pepper"
            ]
          ]
        },
        {
          "group": "To add on cooking day",
          "items": [
            [
              300,
              "ml",
              "water"
            ],
            [
              null,
              "",
              "Cornflour, if needed to thicken"
            ],
            [
              null,
              "",
              "Rice, to serve"
            ]
          ]
        }
      ],
      "method": [
        "Add all the ingredients to a freezer bag.",
        "Seal, label and freeze flat.",
        "Defrost fully in the fridge before cooking.",
        "Tip everything into the slow cooker and add 300ml water.",
        "Cook on LOW for 4–5 hours or HIGH for 2–3 hours, until the chicken is thoroughly cooked.",
        "Shred the chicken if you prefer and thicken the sauce with a little cornflour mixed with cold water if needed.",
        "Serve with rice.",
        "Freezer bag label: BBQ Chicken — Date: ____ LOW 4–5 hrs / HIGH 2–3 hrs. Add: 300ml water. Finish: cornflour if needed. Serve: rice. Defrost fully in the fridge before cooking."
      ],
      "timers": {},
      "tips": [
        [
          "Tip",
          "Prep all your vegetables first, label every bag with the cooking instructions and anything that needs adding, and freeze flat to save space."
        ]
      ],
      "video": null,
      "keywords": "slow cooker bbq chicken",
      "article": "<h2>Ingredient substitutions &amp; variations</h2><p>Chicken breast or thigh can be used instead of mini fillets; adjust cooking time until thoroughly cooked. Swap vegetables for whatever needs using up.</p><h2>Serving suggestions</h2><p>Serve with rice.</p><h2>Make ahead</h2><p>Assemble the freezer-bag ingredients, label and freeze flat. Keep cooking-day ingredients separate. Defrost fully in the fridge before cooking.</p><h2>Leftovers</h2><p>Cool promptly and refrigerate for up to 48 hours. Reheat only once until steaming hot. If serving with rice, cool rice within one hour and refrigerate for up to 24 hours.</p><h2>Freezing</h2><p>Freeze the uncooked prepared bag for up to 3 months. Defrost fully in the fridge before slow cooking. Cool cooked leftovers promptly before freezing separately.</p><h2>Frequently asked questions</h2><details><summary>Can I make this ahead?</summary><p>Yes — see Make Ahead and Freezing above. Always defrost thoroughly in the fridge and make sure food is piping hot throughout before serving.</p></details><h2>Watch me make it</h2><p>Watch the full recipe video on Instagram: <a href=\"https://www.instagram.com/reel/DeSFuZPiqR2/\" target=\"_blank\" rel=\"noopener\">Slow Cooker BBQ Chicken on Instagram ↗</a></p>"
    },
    {
      "slug": "slow-cooker-beef-casserole",
      "title": "Slow Cooker Beef Casserole",
      "categories": [
        "slow",
        "dinners"
      ],
      "isNew": false,
      "image": null,
      "imagePos": "50% 50%",
      "summary": "I love having a dinner like this ready in the freezer for busy days. Prep it ahead, freeze flat and pop it into the slow cooker once fully defrosted. Serve with crusty rolls, mashed potatoes or vegetables.",
      "intro": [
        "I love having a dinner like this ready in the freezer for busy days. Prep it ahead, freeze flat and pop it into the slow cooker once fully defrosted. Serve with crusty rolls, mashed potatoes or vegetables."
      ],
      "prep": 0,
      "cook": 480,
      "serves": 4,
      "prepLabel": "–",
      "cookLabel": "7–8 hrs on LOW (plus defrosting)",
      "totalLabel": "7–8 hrs on LOW (plus defrosting)",
      "facts": [
        [
          "Main ingredient",
          "Beef"
        ],
        [
          "Meal type",
          "Dinner"
        ],
        [
          "Cooking method",
          "Slow cooker"
        ],
        [
          "Cuisine",
          "British"
        ],
        [
          "Difficulty",
          "Easy"
        ],
        [
          "Equipment",
          "Slow cooker, freezer bags"
        ]
      ],
      "tags": [
        "Freezer-friendly",
        "Make-ahead",
        "Batch cooking"
      ],
      "ingredients": [
        {
          "group": "",
          "items": [
            [
              650,
              "g",
              "diced casserole beef"
            ],
            [
              1,
              "",
              "onion"
            ],
            [
              1,
              "",
              "pepper"
            ],
            [
              3,
              "",
              "carrots"
            ],
            [
              2,
              "",
              "celery sticks"
            ],
            [
              3,
              "",
              "garlic cloves"
            ],
            [
              2,
              "tbsp",
              "tomato purée"
            ],
            [
              1,
              "",
              "beef stock cube"
            ],
            [
              [
                3,
                4
              ],
              "sprigs",
              "fresh thyme"
            ],
            [
              1,
              "tsp",
              "dried thyme"
            ],
            [
              null,
              "",
              "Salt and pepper"
            ]
          ]
        },
        {
          "group": "To add on cooking day",
          "items": [
            [
              [
                300,
                350
              ],
              "ml",
              "water"
            ],
            [
              null,
              "",
              "Gravy granules, if needed"
            ],
            [
              null,
              "",
              "Crusty rolls, to serve"
            ]
          ]
        }
      ],
      "method": [
        "Add all the ingredients to a freezer bag.",
        "Seal, label and freeze flat.",
        "Defrost fully in the fridge before cooking.",
        "Tip everything into the slow cooker and add 300–350ml water.",
        "Cook on LOW for 7–8 hours or HIGH for 4–5 hours, until the beef is thoroughly cooked and tender.",
        "Add gravy granules towards the end if you would like a thicker gravy.",
        "Serve with crusty rolls.",
        "Freezer bag label: Beef Casserole — Date: ____ LOW 7–8 hrs / HIGH 4–5 hrs. Add: 300–350ml water. Finish: gravy granules if needed. Serve: crusty rolls. Defrost fully in the fridge before cooking."
      ],
      "timers": {},
      "tips": [
        [
          "Tip",
          "Prep all your vegetables first, label every bag with the cooking instructions and anything that needs adding, and freeze flat to save space."
        ]
      ],
      "video": null,
      "keywords": "slow cooker beef casserole",
      "article": "<h2>Ingredient substitutions &amp; variations</h2><p>Use a different cut of beef suitable for slow cooking or mince where appropriate, adjusting cooking time until tender and thoroughly cooked.</p><h2>Serving suggestions</h2><p>Serve with crusty rolls.</p><h2>Make ahead</h2><p>Assemble the freezer-bag ingredients, label and freeze flat. Keep cooking-day ingredients separate. Defrost fully in the fridge before cooking.</p><h2>Leftovers</h2><p>Cool promptly and refrigerate for up to 48 hours. Reheat only once until steaming hot. If serving with rice, cool rice within one hour and refrigerate for up to 24 hours.</p><h2>Freezing</h2><p>Freeze the uncooked prepared bag for up to 3 months. Defrost fully in the fridge before slow cooking. Cool cooked leftovers promptly before freezing separately.</p><h2>Frequently asked questions</h2><details><summary>Can I make this ahead?</summary><p>Yes — see Make Ahead and Freezing above. Always defrost thoroughly in the fridge and make sure food is piping hot throughout before serving.</p></details><h2>Watch me make it</h2><p>Watch the full recipe video on Instagram: <a href=\"https://www.instagram.com/reel/DeSFuZPiqR2/\" target=\"_blank\" rel=\"noopener\">Slow Cooker Beef Casserole on Instagram ↗</a></p>"
    },
    {
      "slug": "slow-cooker-creamy-cajun-chicken-pasta",
      "title": "Slow Cooker Creamy Cajun Chicken Pasta",
      "categories": [
        "slow",
        "dinners"
      ],
      "isNew": false,
      "image": null,
      "imagePos": "50% 50%",
      "summary": "I love having a dinner like this ready in the freezer for busy days. Prep it ahead, freeze flat and pop it into the slow cooker once fully defrosted. Serve stirred through pasta with extra Parmesan if you like.",
      "intro": [
        "I love having a dinner like this ready in the freezer for busy days. Prep it ahead, freeze flat and pop it into the slow cooker once fully defrosted. Serve stirred through pasta with extra Parmesan if you like."
      ],
      "prep": 0,
      "cook": 300,
      "serves": 4,
      "prepLabel": "–",
      "cookLabel": "4–5 hrs on LOW (plus defrosting)",
      "totalLabel": "4–5 hrs on LOW (plus defrosting)",
      "facts": [
        [
          "Main ingredient",
          "Chicken"
        ],
        [
          "Meal type",
          "Dinner"
        ],
        [
          "Cooking method",
          "Slow cooker"
        ],
        [
          "Cuisine",
          "Cajun-inspired"
        ],
        [
          "Difficulty",
          "Easy"
        ],
        [
          "Equipment",
          "Slow cooker, freezer bags"
        ]
      ],
      "tags": [
        "Freezer-friendly",
        "Make-ahead",
        "Batch cooking"
      ],
      "ingredients": [
        {
          "group": "",
          "items": [
            [
              650,
              "g",
              "chicken mini fillets"
            ],
            [
              1,
              "",
              "onion"
            ],
            [
              3,
              "",
              "garlic cloves"
            ],
            [
              2,
              "tbsp",
              "Cajun seasoning"
            ],
            [
              1,
              "",
              "chicken stock cube"
            ]
          ]
        },
        {
          "group": "To add on cooking day",
          "items": [
            [
              150,
              "ml",
              "water"
            ],
            [
              250,
              "ml",
              "double cream"
            ],
            [
              60,
              "g",
              "grated Parmesan"
            ],
            [
              [
                300,
                350
              ],
              "g",
              "pasta"
            ]
          ]
        }
      ],
      "method": [
        "Add the chicken, onion, garlic, Cajun seasoning and crumbled stock cube to a freezer bag.",
        "Seal, label and freeze flat.",
        "Defrost fully in the fridge before cooking.",
        "Tip everything into the slow cooker and add 150ml water.",
        "Cook on LOW for 4–5 hours or HIGH for 2–3 hours, until the chicken is thoroughly cooked.",
        "Stir in the double cream and Parmesan for the final 15–20 minutes, until heated through.",
        "Cook the pasta separately according to the packet instructions, then stir it through the sauce.",
        "Freezer bag label: Creamy Cajun Chicken Pasta — Date: ____ LOW 4–5 hrs / HIGH 2–3 hrs. Add: 150ml water. Finish: 250ml double cream and 60g Parmesan (final 15–20 minutes). Serve: 300–350g cooked pasta. Defrost fully in the fridge before cooking."
      ],
      "timers": {},
      "tips": [
        [
          "Tip",
          "Prep all your vegetables first, label every bag with the cooking instructions and anything that needs adding, and freeze flat to save space."
        ]
      ],
      "video": null,
      "keywords": "slow cooker creamy cajun chicken pasta",
      "article": "<h2>Ingredient substitutions &amp; variations</h2><p>Chicken breast or thigh can be used instead of mini fillets; adjust cooking time until thoroughly cooked. Swap vegetables for whatever needs using up.</p><h2>Serving suggestions</h2><p>Serve stirred through pasta with extra Parmesan if you like.</p><h2>Make ahead</h2><p>Assemble the freezer-bag ingredients, label and freeze flat. Keep cooking-day ingredients separate. Defrost fully in the fridge before cooking.</p><h2>Leftovers</h2><p>Cool promptly and refrigerate for up to 48 hours. Reheat only once until steaming hot. If serving with rice, cool rice within one hour and refrigerate for up to 24 hours.</p><h2>Freezing</h2><p>Freeze the uncooked prepared bag for up to 3 months. Defrost fully in the fridge before slow cooking. Cool cooked leftovers promptly before freezing separately.</p><h2>Frequently asked questions</h2><details><summary>Can I make this ahead?</summary><p>Yes — see Make Ahead and Freezing above. Always defrost thoroughly in the fridge and make sure food is piping hot throughout before serving.</p></details><h2>Watch me make it</h2><p>Watch the full recipe video on Instagram: <a href=\"https://www.instagram.com/reel/DeSFuZPiqR2/\" target=\"_blank\" rel=\"noopener\">Slow Cooker Creamy Cajun Chicken Pasta on Instagram ↗</a></p>"
    },
    {
      "slug": "slow-cooker-sausage-casserole",
      "title": "Slow Cooker Sausage Casserole",
      "categories": [
        "slow",
        "dinners"
      ],
      "isNew": false,
      "image": null,
      "imagePos": "50% 50%",
      "summary": "I love having a dinner like this ready in the freezer for busy days. Prep it ahead, freeze flat and pop it into the slow cooker once fully defrosted. Serve with mash and vegetables.",
      "intro": [
        "I love having a dinner like this ready in the freezer for busy days. Prep it ahead, freeze flat and pop it into the slow cooker once fully defrosted. Serve with mash and vegetables."
      ],
      "prep": 0,
      "cook": 420,
      "serves": 4,
      "prepLabel": "–",
      "servesLabel": "4–6",
      "cookLabel": "6–7 hrs on LOW (plus defrosting)",
      "totalLabel": "6–7 hrs on LOW (plus defrosting)",
      "facts": [
        [
          "Main ingredient",
          "Pork"
        ],
        [
          "Meal type",
          "Dinner"
        ],
        [
          "Cooking method",
          "Slow cooker"
        ],
        [
          "Cuisine",
          "British"
        ],
        [
          "Difficulty",
          "Easy"
        ],
        [
          "Equipment",
          "Slow cooker, freezer bags"
        ]
      ],
      "tags": [
        "Freezer-friendly",
        "Make-ahead",
        "Batch cooking"
      ],
      "ingredients": [
        {
          "group": "",
          "items": [
            [
              10,
              "",
              "sausages (or as many as you need)"
            ],
            [
              6,
              "",
              "smoked bacon rashers"
            ],
            [
              1,
              "",
              "onion"
            ],
            [
              1,
              "",
              "pepper"
            ],
            [
              [
                2,
                3
              ],
              "",
              "garlic cloves"
            ],
            [
              1,
              "tsp",
              "smoked paprika"
            ],
            [
              1,
              "tsp",
              "mixed herbs"
            ],
            [
              1,
              "tsp",
              "dried thyme"
            ],
            [
              2,
              "tbsp",
              "tomato purée"
            ],
            [
              2,
              "",
              "chicken stock cubes"
            ],
            [
              400,
              "g",
              "passata"
            ],
            [
              1,
              "tbsp",
              "Worcestershire sauce"
            ],
            [
              1,
              "tbsp",
              "dark brown sugar"
            ],
            [
              2,
              "",
              "bay leaves"
            ]
          ]
        },
        {
          "group": "To add on cooking day",
          "items": [
            [
              150,
              "ml",
              "water"
            ],
            [
              1,
              "jar",
              "butter beans, drained"
            ],
            [
              null,
              "",
              "Gravy granules, if needed"
            ],
            [
              null,
              "",
              "Mash and vegetables, to serve"
            ]
          ]
        }
      ],
      "method": [
        "Add all the freezer-bag ingredients together.",
        "Seal, label and freeze flat.",
        "Defrost fully in the fridge before cooking.",
        "Tip everything into the slow cooker and add 150ml water.",
        "Cook on LOW for 6–7 hours or HIGH for 3–4 hours, until the sausages are thoroughly cooked.",
        "Stir in the drained butter beans for the final 30 minutes.",
        "Add gravy granules if you would like a thicker sauce, and remove the bay leaves before serving.",
        "Serve with mash and vegetables.",
        "Freezer bag label: Sausage Casserole — Date: ____ LOW 6–7 hrs / HIGH 3–4 hrs. Add: 150ml water. Finish: 1 jar drained butter beans (final 30 minutes), gravy granules optional. Serve: mash and vegetables. Defrost fully in the fridge before cooking."
      ],
      "timers": {},
      "tips": [
        [
          "Tip",
          "Prep all your vegetables first, label every bag with the cooking instructions and anything that needs adding, and freeze flat to save space."
        ]
      ],
      "video": null,
      "keywords": "slow cooker sausage casserole pork",
      "article": "<h2>Ingredient substitutions &amp; variations</h2><p>Swap vegetables, cheese or herbs for whatever you have in the fridge. Check individual ingredient labels for dietary requirements.</p><h2>Serving suggestions</h2><p>Serve with mash and vegetables.</p><h2>Make ahead</h2><p>Assemble the freezer-bag ingredients, label and freeze flat. Keep cooking-day ingredients separate. Defrost fully in the fridge before cooking.</p><h2>Leftovers</h2><p>Cool promptly and refrigerate for up to 48 hours. Reheat only once until steaming hot. If serving with rice, cool rice within one hour and refrigerate for up to 24 hours.</p><h2>Freezing</h2><p>Freeze the uncooked prepared bag for up to 3 months. Defrost fully in the fridge before slow cooking. Cool cooked leftovers promptly before freezing separately.</p><h2>Frequently asked questions</h2><details><summary>Can I make this ahead?</summary><p>Yes — see Make Ahead and Freezing above. Always defrost thoroughly in the fridge and make sure food is piping hot throughout before serving.</p></details><h2>Watch me make it</h2><p>Watch the full recipe video on Instagram: <a href=\"https://www.instagram.com/reel/DeSFuZPiqR2/\" target=\"_blank\" rel=\"noopener\">Slow Cooker Sausage Casserole on Instagram ↗</a></p>"
    },
    {
      "slug": "slow-cooker-creamy-garlic-parmesan-chicken",
      "title": "Slow Cooker Creamy Garlic Parmesan Chicken",
      "categories": [
        "slow",
        "dinners"
      ],
      "isNew": false,
      "image": null,
      "imagePos": "50% 50%",
      "summary": "I love having a dinner like this ready in the freezer for busy days. Prep it ahead, freeze flat and pop it into the slow cooker once fully defrosted. Serve with pasta or mashed potatoes.",
      "intro": [
        "I love having a dinner like this ready in the freezer for busy days. Prep it ahead, freeze flat and pop it into the slow cooker once fully defrosted. Serve with pasta or mashed potatoes."
      ],
      "prep": 0,
      "cook": 300,
      "serves": 4,
      "prepLabel": "–",
      "cookLabel": "4–5 hrs on LOW (plus defrosting)",
      "totalLabel": "4–5 hrs on LOW (plus defrosting)",
      "facts": [
        [
          "Main ingredient",
          "Chicken"
        ],
        [
          "Meal type",
          "Dinner"
        ],
        [
          "Cooking method",
          "Slow cooker"
        ],
        [
          "Cuisine",
          "Italian-inspired"
        ],
        [
          "Difficulty",
          "Easy"
        ],
        [
          "Equipment",
          "Slow cooker, freezer bags"
        ]
      ],
      "tags": [
        "Freezer-friendly",
        "Make-ahead",
        "Batch cooking"
      ],
      "ingredients": [
        {
          "group": "",
          "items": [
            [
              650,
              "g",
              "chicken mini fillets"
            ],
            [
              1,
              "",
              "onion, diced"
            ],
            [
              4,
              "cloves",
              "garlic, minced"
            ],
            [
              1,
              "",
              "chicken stock cube"
            ],
            [
              1,
              "tsp",
              "Italian herbs"
            ],
            [
              1,
              "tsp",
              "garlic granules"
            ],
            [
              1,
              "tsp",
              "Dijon mustard"
            ],
            [
              0.5,
              "tsp",
              "salt"
            ],
            [
              0.25,
              "tsp",
              "black pepper"
            ]
          ]
        },
        {
          "group": "To add on cooking day",
          "items": [
            [
              150,
              "ml",
              "water"
            ],
            [
              200,
              "ml",
              "double cream"
            ],
            [
              60,
              "g",
              "grated Parmesan"
            ],
            [
              2,
              "handfuls",
              "of spinach (optional)"
            ],
            [
              null,
              "",
              "Cornflour, if needed to thicken the sauce"
            ],
            [
              null,
              "",
              "Pasta or mashed potatoes, to serve"
            ]
          ]
        }
      ],
      "method": [
        "Add all the ingredients to a freezer bag.",
        "Seal, label and freeze flat.",
        "Defrost fully in the fridge before cooking.",
        "Tip everything into the slow cooker and add 150ml water.",
        "Cook on LOW for 4–5 hours or HIGH for 2–3 hours, until the chicken is thoroughly cooked.",
        "Stir through the double cream and Parmesan for the final 20–30 minutes, along with the spinach if using.",
        "Thicken with a little cornflour mixed with cold water if needed.",
        "Serve with pasta or mashed potatoes.",
        "Freezer bag label: Creamy Garlic Parmesan Chicken — Date: ____ LOW 4–5 hrs / HIGH 2–3 hrs. Add: 150ml water. Finish: 200ml double cream, 60g Parmesan and spinach (optional). Serve: pasta or mash. Defrost fully in the fridge before cooking."
      ],
      "timers": {},
      "tips": [
        [
          "Tip",
          "Prep all your vegetables first, label every bag with the cooking instructions and anything that needs adding, and freeze flat to save space."
        ]
      ],
      "video": null,
      "keywords": "slow cooker creamy garlic parmesan chicken",
      "article": "<h2>Ingredient substitutions &amp; variations</h2><p>Chicken breast or thigh can be used instead of mini fillets; adjust cooking time until thoroughly cooked. Swap vegetables for whatever needs using up.</p><h2>Serving suggestions</h2><p>Serve with pasta or mashed potatoes.</p><h2>Make ahead</h2><p>Assemble the freezer-bag ingredients, label and freeze flat. Keep cooking-day ingredients separate. Defrost fully in the fridge before cooking.</p><h2>Leftovers</h2><p>Cool promptly and refrigerate for up to 48 hours. Reheat only once until steaming hot. If serving with rice, cool rice within one hour and refrigerate for up to 24 hours.</p><h2>Freezing</h2><p>Freeze the uncooked prepared bag for up to 3 months. Defrost fully in the fridge before slow cooking. Cool cooked leftovers promptly before freezing separately.</p><h2>Frequently asked questions</h2><details><summary>Can I make this ahead?</summary><p>Yes — see Make Ahead and Freezing above. Always defrost thoroughly in the fridge and make sure food is piping hot throughout before serving.</p></details><h2>Watch me make it</h2><p>Watch the full recipe video on Instagram: <a href=\"https://www.instagram.com/reel/De14RfoiLrE/\" target=\"_blank\" rel=\"noopener\">Slow Cooker Creamy Garlic Parmesan Chicken on Instagram ↗</a></p>"
    },
    {
      "slug": "slow-cooker-sticky-honey-garlic-beef",
      "title": "Slow Cooker Sticky Honey Garlic Beef",
      "categories": [
        "slow",
        "dinners"
      ],
      "isNew": false,
      "image": null,
      "imagePos": "50% 50%",
      "summary": "I love having a dinner like this ready in the freezer for busy days. Prep it ahead, freeze flat and pop it into the slow cooker once fully defrosted. Serve with rice, spring onions and sesame seeds.",
      "intro": [
        "I love having a dinner like this ready in the freezer for busy days. Prep it ahead, freeze flat and pop it into the slow cooker once fully defrosted. Serve with rice, spring onions and sesame seeds."
      ],
      "prep": 0,
      "cook": 300,
      "serves": 4,
      "prepLabel": "–",
      "cookLabel": "4–5 hrs on LOW (plus defrosting)",
      "totalLabel": "4–5 hrs on LOW (plus defrosting)",
      "facts": [
        [
          "Main ingredient",
          "Beef"
        ],
        [
          "Meal type",
          "Dinner"
        ],
        [
          "Cooking method",
          "Slow cooker"
        ],
        [
          "Cuisine",
          "Asian-inspired"
        ],
        [
          "Difficulty",
          "Easy"
        ],
        [
          "Equipment",
          "Slow cooker, freezer bags"
        ]
      ],
      "tags": [
        "Freezer-friendly",
        "Make-ahead",
        "Batch cooking"
      ],
      "ingredients": [
        {
          "group": "",
          "items": [
            [
              500,
              "g",
              "beef mince"
            ],
            [
              1,
              "",
              "red onion, diced"
            ],
            [
              1,
              "",
              "red pepper, sliced"
            ],
            [
              1,
              "",
              "yellow pepper, sliced"
            ],
            [
              4,
              "cloves",
              "garlic, minced"
            ],
            [
              1,
              "tbsp",
              "lazy ginger"
            ],
            [
              5,
              "tbsp",
              "runny honey"
            ],
            [
              5,
              "tbsp",
              "dark soy sauce"
            ],
            [
              2,
              "tbsp",
              "rice wine vinegar"
            ],
            [
              1,
              "tbsp",
              "tomato purée"
            ],
            [
              1,
              "",
              "beef stock cube"
            ],
            [
              0.25,
              "tsp",
              "black pepper"
            ]
          ]
        },
        {
          "group": "To add on cooking day",
          "items": [
            [
              100,
              "ml",
              "water"
            ],
            [
              null,
              "",
              "Cornflour, if needed to thicken the sauce"
            ],
            [
              null,
              "",
              "Spring onions (optional, to serve)"
            ],
            [
              null,
              "",
              "Sesame seeds (optional, to serve)"
            ],
            [
              null,
              "",
              "Rice, to serve"
            ]
          ]
        }
      ],
      "method": [
        "Add all the ingredients to a freezer bag, breaking up the mince and mixing everything together.",
        "Seal, label and freeze flat.",
        "Defrost fully in the fridge before cooking.",
        "Brown the mince in a frying pan, then tip everything into the slow cooker and add 100ml water.",
        "Cook on LOW for 4–5 hours or HIGH for 2–3 hours, until the beef is thoroughly cooked.",
        "Stir through and thicken with a little cornflour mixed with cold water if needed.",
        "Serve with rice and top with spring onions and sesame seeds if you like.",
        "Freezer bag label: Sticky Honey Garlic Beef — Date: ____ LOW 4–5 hrs / HIGH 2–3 hrs. Add: 100ml water. Finish: cornflour if needed. Serve: rice. Defrost fully in the fridge before cooking."
      ],
      "timers": {},
      "tips": [
        [
          "Tip",
          "Prep all your vegetables first, label every bag with the cooking instructions and anything that needs adding, and freeze flat to save space."
        ]
      ],
      "video": null,
      "keywords": "slow cooker sticky honey garlic beef",
      "article": "<h2>Ingredient substitutions &amp; variations</h2><p>Use a different cut of beef suitable for slow cooking or mince where appropriate, adjusting cooking time until tender and thoroughly cooked.</p><h2>Serving suggestions</h2><p>Serve with rice and top with spring onions and sesame seeds if you like.</p><h2>Make ahead</h2><p>Assemble the freezer-bag ingredients, label and freeze flat. Keep cooking-day ingredients separate. Defrost fully in the fridge before cooking.</p><h2>Leftovers</h2><p>Cool promptly and refrigerate for up to 48 hours. Reheat only once until steaming hot. If serving with rice, cool rice within one hour and refrigerate for up to 24 hours.</p><h2>Freezing</h2><p>Freeze the uncooked prepared bag for up to 3 months. Defrost fully in the fridge before slow cooking. Cool cooked leftovers promptly before freezing separately.</p><h2>Frequently asked questions</h2><details><summary>Can I make this ahead?</summary><p>Yes — see Make Ahead and Freezing above. Always defrost thoroughly in the fridge and make sure food is piping hot throughout before serving.</p></details><h2>Watch me make it</h2><p>Watch the full recipe video on Instagram: <a href=\"https://www.instagram.com/reel/De14RfoiLrE/\" target=\"_blank\" rel=\"noopener\">Slow Cooker Sticky Honey Garlic Beef on Instagram ↗</a></p>"
    },
    {
      "slug": "slow-cooker-chicken-fajitas",
      "title": "Slow Cooker Chicken Fajitas",
      "categories": [
        "slow",
        "dinners",
        "fakeaways"
      ],
      "isNew": false,
      "image": null,
      "imagePos": "50% 50%",
      "summary": "I love having a dinner like this ready in the freezer for busy days. Prep it ahead, freeze flat and pop it into the slow cooker once fully defrosted. Serve in tortilla wraps with coriander, sour cream and grated cheese.",
      "intro": [
        "I love having a dinner like this ready in the freezer for busy days. Prep it ahead, freeze flat and pop it into the slow cooker once fully defrosted. Serve in tortilla wraps with coriander, sour cream and grated cheese."
      ],
      "prep": 0,
      "cook": 300,
      "serves": 4,
      "prepLabel": "–",
      "cookLabel": "4–5 hrs on LOW (plus defrosting)",
      "totalLabel": "4–5 hrs on LOW (plus defrosting)",
      "facts": [
        [
          "Main ingredient",
          "Chicken"
        ],
        [
          "Meal type",
          "Dinner"
        ],
        [
          "Cooking method",
          "Slow cooker"
        ],
        [
          "Cuisine",
          "Mexican-inspired"
        ],
        [
          "Difficulty",
          "Easy"
        ],
        [
          "Equipment",
          "Slow cooker, freezer bags"
        ]
      ],
      "tags": [
        "Freezer-friendly",
        "Make-ahead",
        "Batch cooking"
      ],
      "ingredients": [
        {
          "group": "",
          "items": [
            [
              650,
              "g",
              "chicken mini fillets"
            ],
            [
              1,
              "",
              "red onion, sliced"
            ],
            [
              1,
              "",
              "red pepper, sliced"
            ],
            [
              1,
              "",
              "yellow pepper, sliced"
            ],
            [
              3,
              "cloves",
              "garlic, minced"
            ],
            [
              2,
              "tbsp",
              "tomato purée"
            ],
            [
              2,
              "tsp",
              "smoked paprika"
            ],
            [
              2,
              "tsp",
              "ground cumin"
            ],
            [
              1,
              "tsp",
              "chilli powder (mild)"
            ],
            [
              1,
              "tsp",
              "garlic granules"
            ],
            [
              1,
              "tsp",
              "dried oregano"
            ],
            [
              null,
              "",
              "Juice of 1 lime"
            ],
            [
              null,
              "",
              "Salt & black pepper"
            ]
          ]
        },
        {
          "group": "To add on cooking day",
          "items": [
            [
              null,
              "",
              "Splash of water, if needed"
            ],
            [
              null,
              "",
              "Fresh coriander (optional)"
            ],
            [
              null,
              "",
              "Sour cream (optional)"
            ],
            [
              null,
              "",
              "Grated cheese (optional)"
            ],
            [
              null,
              "",
              "Tortilla wraps, to serve"
            ]
          ]
        }
      ],
      "method": [
        "Add all the ingredients to a freezer bag.",
        "Seal, label and freeze flat.",
        "Defrost fully in the fridge before cooking.",
        "Tip everything into the slow cooker. The chicken and peppers will release liquid, so only add a splash of water if needed.",
        "Cook on LOW for 4–5 hours or HIGH for 2–3 hours, until the chicken is thoroughly cooked.",
        "Shred the chicken using two forks and stir back through the peppers and sauce.",
        "Serve in tortilla wraps with your favourite toppings.",
        "Freezer bag label: Chicken Fajitas — Date: ____ LOW 4–5 hrs / HIGH 2–3 hrs. Add: splash of water if needed. Finish: shred chicken. Serve: tortilla wraps and toppings. Defrost fully in the fridge before cooking."
      ],
      "timers": {},
      "tips": [
        [
          "Tip",
          "Prep all your vegetables first, label every bag with the cooking instructions and anything that needs adding, and freeze flat to save space."
        ]
      ],
      "video": null,
      "keywords": "slow cooker chicken fajitas",
      "article": "<h2>Ingredient substitutions &amp; variations</h2><p>Chicken breast or thigh can be used instead of mini fillets; adjust cooking time until thoroughly cooked. Swap vegetables for whatever needs using up.</p><h2>Serving suggestions</h2><p>Serve in tortilla wraps with your favourite toppings.</p><h2>Make ahead</h2><p>Assemble the freezer-bag ingredients, label and freeze flat. Keep cooking-day ingredients separate. Defrost fully in the fridge before cooking.</p><h2>Leftovers</h2><p>Cool promptly and refrigerate for up to 48 hours. Reheat only once until steaming hot. If serving with rice, cool rice within one hour and refrigerate for up to 24 hours.</p><h2>Freezing</h2><p>Freeze the uncooked prepared bag for up to 3 months. Defrost fully in the fridge before slow cooking. Cool cooked leftovers promptly before freezing separately.</p><h2>Frequently asked questions</h2><details><summary>Can I make this ahead?</summary><p>Yes — see Make Ahead and Freezing above. Always defrost thoroughly in the fridge and make sure food is piping hot throughout before serving.</p></details><h2>Watch me make it</h2><p>Watch the full recipe video on Instagram: <a href=\"https://www.instagram.com/reel/De14RfoiLrE/\" target=\"_blank\" rel=\"noopener\">Slow Cooker Chicken Fajitas on Instagram ↗</a></p>"
    },
    {
      "slug": "slow-cooker-bbq-pulled-pork",
      "title": "Slow Cooker BBQ Pulled Pork",
      "categories": [
        "slow",
        "dinners"
      ],
      "isNew": false,
      "image": null,
      "imagePos": "50% 50%",
      "summary": "I love having a dinner like this ready in the freezer for busy days. Prep it ahead, freeze flat and pop it into the slow cooker once fully defrosted. Serve in brioche buns with chips and coleslaw.",
      "intro": [
        "I love having a dinner like this ready in the freezer for busy days. Prep it ahead, freeze flat and pop it into the slow cooker once fully defrosted. Serve in brioche buns with chips and coleslaw."
      ],
      "prep": 0,
      "cook": 600,
      "serves": 4,
      "prepLabel": "–",
      "servesLabel": "4–6",
      "cookLabel": "8–10 hrs on LOW (plus defrosting)",
      "totalLabel": "8–10 hrs on LOW (plus defrosting)",
      "facts": [
        [
          "Main ingredient",
          "Pork"
        ],
        [
          "Meal type",
          "Dinner"
        ],
        [
          "Cooking method",
          "Slow cooker"
        ],
        [
          "Cuisine",
          "American-inspired"
        ],
        [
          "Difficulty",
          "Easy"
        ],
        [
          "Equipment",
          "Slow cooker, freezer bags"
        ]
      ],
      "tags": [
        "Freezer-friendly",
        "Make-ahead",
        "Batch cooking"
      ],
      "ingredients": [
        {
          "group": "",
          "items": [
            [
              1,
              "kg",
              "pork shoulder (trim as much visible fat as possible)"
            ],
            [
              1,
              "",
              "red onion, sliced"
            ],
            [
              3,
              "cloves",
              "garlic, minced"
            ],
            [
              150,
              "g",
              "BBQ sauce"
            ],
            [
              2,
              "tbsp",
              "dark brown sugar"
            ],
            [
              2,
              "tbsp",
              "apple cider vinegar"
            ],
            [
              1,
              "tbsp",
              "Worcestershire sauce"
            ],
            [
              2,
              "tsp",
              "smoked paprika"
            ],
            [
              1,
              "tsp",
              "garlic granules"
            ],
            [
              1,
              "tsp",
              "mustard"
            ],
            [
              0.5,
              "tsp",
              "salt"
            ],
            [
              0.5,
              "tsp",
              "black pepper"
            ]
          ]
        },
        {
          "group": "To add on cooking day",
          "items": [
            [
              null,
              "",
              "Up to 100ml water, if needed"
            ],
            [
              null,
              "",
              "Brioche buns, chips and coleslaw, to serve"
            ]
          ]
        }
      ],
      "method": [
        "Trim off as much of the visible fat from the pork shoulder as possible and cut into 3–4 large pieces.",
        "Add all the ingredients to a freezer bag.",
        "Seal, label and freeze flat.",
        "Defrost fully in the fridge before cooking.",
        "Tip everything into the slow cooker and add up to 100ml water if needed.",
        "Cook on LOW for 8–10 hours or HIGH for 5–6 hours, until the pork is tender and easily shreds.",
        "Remove the pork and shred using two forks, discarding any remaining pieces of fat, then stir back into the sauce.",
        "Serve in brioche buns with chips and coleslaw.",
        "Freezer bag label: BBQ Pulled Pork — Date: ____ LOW 8–10 hrs / HIGH 5–6 hrs. Add: up to 100ml water if needed. Finish: shred pork and remove any remaining fat. Serve: brioche buns, chips and coleslaw. Defrost fully in the fridge before cooking."
      ],
      "timers": {},
      "tips": [
        [
          "Tip",
          "Prep all your vegetables first, label every bag with the cooking instructions and anything that needs adding, and freeze flat to save space."
        ]
      ],
      "video": null,
      "keywords": "slow cooker bbq pulled pork",
      "article": "<h2>Ingredient substitutions &amp; variations</h2><p>Swap vegetables, cheese or herbs for whatever you have in the fridge. Check individual ingredient labels for dietary requirements.</p><h2>Serving suggestions</h2><p>Serve in brioche buns with chips and coleslaw.</p><h2>Make ahead</h2><p>Assemble the freezer-bag ingredients, label and freeze flat. Keep cooking-day ingredients separate. Defrost fully in the fridge before cooking.</p><h2>Leftovers</h2><p>Cool promptly and refrigerate for up to 48 hours. Reheat only once until steaming hot. If serving with rice, cool rice within one hour and refrigerate for up to 24 hours.</p><h2>Freezing</h2><p>Freeze the uncooked prepared bag for up to 3 months. Defrost fully in the fridge before slow cooking. Cool cooked leftovers promptly before freezing separately.</p><h2>Frequently asked questions</h2><details><summary>Can I make this ahead?</summary><p>Yes — see Make Ahead and Freezing above. Always defrost thoroughly in the fridge and make sure food is piping hot throughout before serving.</p></details><h2>Watch me make it</h2><p>Watch the full recipe video on Instagram: <a href=\"https://www.instagram.com/reel/De14RfoiLrE/\" target=\"_blank\" rel=\"noopener\">Slow Cooker BBQ Pulled Pork on Instagram ↗</a></p>"
    },
    {
      "slug": "slow-cooker-mild-peanut-butter-chicken-curry",
      "title": "Slow Cooker Mild Peanut Butter Chicken Curry",
      "categories": [
        "slow",
        "dinners"
      ],
      "isNew": false,
      "image": null,
      "imagePos": "50% 50%",
      "summary": "I love having a dinner like this ready in the freezer for busy days. Prep it ahead, freeze flat and pop it into the slow cooker once fully defrosted. Serve with rice and naan bread, with coriander and lime if you like.",
      "intro": [
        "I love having a dinner like this ready in the freezer for busy days. Prep it ahead, freeze flat and pop it into the slow cooker once fully defrosted. Serve with rice and naan bread, with coriander and lime if you like."
      ],
      "prep": 0,
      "cook": 300,
      "serves": 4,
      "prepLabel": "–",
      "cookLabel": "4–5 hrs on LOW (plus defrosting)",
      "totalLabel": "4–5 hrs on LOW (plus defrosting)",
      "facts": [
        [
          "Main ingredient",
          "Chicken"
        ],
        [
          "Meal type",
          "Dinner"
        ],
        [
          "Cooking method",
          "Slow cooker"
        ],
        [
          "Cuisine",
          "Indian-inspired"
        ],
        [
          "Difficulty",
          "Easy"
        ],
        [
          "Equipment",
          "Slow cooker, freezer bags"
        ]
      ],
      "tags": [
        "Freezer-friendly",
        "Make-ahead",
        "Batch cooking"
      ],
      "ingredients": [
        {
          "group": "",
          "items": [
            [
              650,
              "g",
              "chicken mini fillets"
            ],
            [
              1,
              "",
              "onion, diced"
            ],
            [
              1,
              "",
              "red pepper, sliced"
            ],
            [
              3,
              "cloves",
              "garlic, minced"
            ],
            [
              1,
              "tbsp",
              "lazy ginger"
            ],
            [
              4,
              "tbsp",
              "smooth peanut butter"
            ],
            [
              1,
              "tin",
              "(400ml) coconut milk"
            ],
            [
              1,
              "tbsp",
              "tomato purée"
            ],
            [
              1,
              "tbsp",
              "curry powder (mild)"
            ],
            [
              1,
              "tsp",
              "turmeric"
            ],
            [
              1,
              "tsp",
              "ground cumin"
            ],
            [
              1,
              "tsp",
              "garlic granules"
            ],
            [
              1,
              "",
              "chicken stock cube"
            ],
            [
              1,
              "tbsp",
              "soy sauce"
            ],
            [
              1,
              "tbsp",
              "honey"
            ],
            [
              null,
              "",
              "Salt & black pepper"
            ]
          ]
        },
        {
          "group": "To add on cooking day",
          "items": [
            [
              200,
              "ml",
              "water"
            ],
            [
              400,
              "ml",
              "coconut milk (if not using in freezer bag)"
            ],
            [
              null,
              "",
              "Cornflour, if needed to thicken the sauce"
            ],
            [
              null,
              "",
              "Extra vegetables (optional)"
            ],
            [
              null,
              "",
              "Fresh coriander (optional)"
            ],
            [
              null,
              "",
              "Lime juice, to taste (optional)"
            ],
            [
              null,
              "",
              "Rice and naan bread, to serve"
            ]
          ]
        }
      ],
      "method": [
        "Add all the ingredients (except the water and extra coconut milk) to a freezer bag.",
        "Seal, label and freeze flat.",
        "Defrost fully in the fridge before cooking.",
        "Tip everything into the slow cooker and add 200ml water and 400ml coconut milk. Stir well.",
        "Cook on LOW for 4–5 hours or HIGH for 2–3 hours, until the chicken is thoroughly cooked.",
        "Stir through and shred or slice the chicken.",
        "If the sauce is too thick, add a little extra water. If it is too thin, thicken with a little cornflour mixed with cold water.",
        "Serve with rice and naan bread.",
        "Freezer bag label: Mild Peanut Butter Chicken Curry — Date: ____ LOW 4–5 hrs / HIGH 2–3 hrs. Add: 200ml water and 400ml coconut milk. Finish: shred chicken and thicken sauce if needed. Serve: rice and naan bread. Defrost fully in the fridge before cooking."
      ],
      "timers": {},
      "tips": [
        [
          "Tip",
          "Prep all your vegetables first, label every bag with the cooking instructions and anything that needs adding, and freeze flat to save space."
        ]
      ],
      "video": null,
      "keywords": "slow cooker mild peanut butter chicken curry",
      "article": "<h2>Ingredient substitutions &amp; variations</h2><p>Chicken breast or thigh can be used instead of mini fillets; adjust cooking time until thoroughly cooked. Swap vegetables for whatever needs using up.</p><h2>Serving suggestions</h2><p>Serve with rice and naan bread.</p><h2>Make ahead</h2><p>Assemble the freezer-bag ingredients, label and freeze flat. Keep cooking-day ingredients separate. Defrost fully in the fridge before cooking.</p><h2>Leftovers</h2><p>Cool promptly and refrigerate for up to 48 hours. Reheat only once until steaming hot. If serving with rice, cool rice within one hour and refrigerate for up to 24 hours.</p><h2>Freezing</h2><p>Freeze the uncooked prepared bag for up to 3 months. Defrost fully in the fridge before slow cooking. Cool cooked leftovers promptly before freezing separately.</p><h2>Frequently asked questions</h2><details><summary>Can I make this ahead?</summary><p>Yes — see Make Ahead and Freezing above. Always defrost thoroughly in the fridge and make sure food is piping hot throughout before serving.</p></details><h2>Watch me make it</h2><p>Watch the full recipe video on Instagram: <a href=\"https://www.instagram.com/reel/De14RfoiLrE/\" target=\"_blank\" rel=\"noopener\">Slow Cooker Mild Peanut Butter Chicken Curry on Instagram ↗</a></p>"
    },
    {
      "slug": "slow-cooker-italian-beef-ragu",
      "title": "Slow Cooker Italian Beef Ragu",
      "categories": [
        "slow",
        "dinners"
      ],
      "isNew": false,
      "image": null,
      "imagePos": "50% 50%",
      "summary": "I love having a dinner like this ready in the freezer for busy days. Prep it ahead, freeze flat and pop it into the slow cooker once fully defrosted. Serve with pasta and grated Parmesan.",
      "intro": [
        "I love having a dinner like this ready in the freezer for busy days. Prep it ahead, freeze flat and pop it into the slow cooker once fully defrosted. Serve with pasta and grated Parmesan."
      ],
      "prep": 0,
      "cook": 480,
      "serves": 4,
      "prepLabel": "–",
      "cookLabel": "7–8 hrs on LOW (plus defrosting)",
      "totalLabel": "7–8 hrs on LOW (plus defrosting)",
      "facts": [
        [
          "Main ingredient",
          "Beef"
        ],
        [
          "Meal type",
          "Dinner"
        ],
        [
          "Cooking method",
          "Slow cooker"
        ],
        [
          "Cuisine",
          "Italian-inspired"
        ],
        [
          "Difficulty",
          "Easy"
        ],
        [
          "Equipment",
          "Slow cooker, freezer bags"
        ]
      ],
      "tags": [
        "Freezer-friendly",
        "Make-ahead",
        "Batch cooking"
      ],
      "ingredients": [
        {
          "group": "",
          "items": [
            [
              800,
              "g",
              "diced beef (or 600g to reduce the cost)"
            ],
            [
              1,
              "",
              "onion, diced"
            ],
            [
              1,
              "",
              "red pepper, diced"
            ],
            [
              3,
              "cloves",
              "garlic, minced"
            ],
            [
              700,
              "g",
              "passata"
            ],
            [
              2,
              "tbsp",
              "tomato purée"
            ],
            [
              1,
              "",
              "beef stock cube"
            ],
            [
              2,
              "tsp",
              "Italian mixed herbs"
            ],
            [
              null,
              "",
              "Salt & black pepper"
            ]
          ]
        },
        {
          "group": "To add on cooking day",
          "items": [
            [
              null,
              "",
              "A little water, if needed"
            ],
            [
              null,
              "",
              "Cornflour, if needed to thicken the sauce"
            ],
            [
              null,
              "",
              "Grated Parmesan, to serve"
            ],
            [
              null,
              "",
              "Pasta, to serve"
            ]
          ]
        }
      ],
      "method": [
        "Add all the ingredients to a freezer bag. Swill the passata jar with a little water and add this too.",
        "Seal, label and freeze flat.",
        "Defrost fully in the fridge before cooking.",
        "Tip everything into the slow cooker.",
        "Cook on LOW for 7–8 hours or HIGH for 4–5 hours, until the beef is beautifully tender.",
        "Shred the beef with two forks and stir it through the rich tomato sauce.",
        "Serve with pasta and a generous sprinkle of Parmesan.",
        "Freezer bag label: Italian Beef Ragu — Date: ____ LOW 7–8 hrs / HIGH 4–5 hrs. Add: a little water if needed. Finish: shred beef, thicken if needed. Serve: pasta and Parmesan. Defrost fully in the fridge before cooking."
      ],
      "timers": {},
      "tips": [
        [
          "Tip",
          "Prep all your vegetables first, label every bag with the cooking instructions and anything that needs adding, and freeze flat to save space."
        ]
      ],
      "video": null,
      "keywords": "slow cooker italian beef ragu",
      "article": "<h2>Ingredient substitutions &amp; variations</h2><p>Use a different cut of beef suitable for slow cooking or mince where appropriate, adjusting cooking time until tender and thoroughly cooked.</p><h2>Serving suggestions</h2><p>Serve with pasta and a generous sprinkle of Parmesan.</p><h2>Make ahead</h2><p>Assemble the freezer-bag ingredients, label and freeze flat. Keep cooking-day ingredients separate. Defrost fully in the fridge before cooking.</p><h2>Leftovers</h2><p>Cool promptly and refrigerate for up to 48 hours. Reheat only once until steaming hot. If serving with rice, cool rice within one hour and refrigerate for up to 24 hours.</p><h2>Freezing</h2><p>Freeze the uncooked prepared bag for up to 3 months. Defrost fully in the fridge before slow cooking. Cool cooked leftovers promptly before freezing separately.</p><h2>Frequently asked questions</h2><details><summary>Can I make this ahead?</summary><p>Yes — see Make Ahead and Freezing above. Always defrost thoroughly in the fridge and make sure food is piping hot throughout before serving.</p></details><h2>Watch me make it</h2><p>Watch the full recipe video on Instagram: <a href=\"https://www.instagram.com/reel/DfkCxtoCVjI/\" target=\"_blank\" rel=\"noopener\">Slow Cooker Italian Beef Ragu on Instagram ↗</a></p>"
    },
    {
      "slug": "slow-cooker-creamy-tuscan-chicken",
      "title": "Slow Cooker Creamy Tuscan Chicken",
      "categories": [
        "slow",
        "dinners"
      ],
      "isNew": false,
      "image": null,
      "imagePos": "50% 50%",
      "summary": "I love having a dinner like this ready in the freezer for busy days. Prep it ahead, freeze flat and pop it into the slow cooker once fully defrosted. Serve with pasta, rice or mashed potatoes and Parmesan.",
      "intro": [
        "I love having a dinner like this ready in the freezer for busy days. Prep it ahead, freeze flat and pop it into the slow cooker once fully defrosted. Serve with pasta, rice or mashed potatoes and Parmesan."
      ],
      "prep": 0,
      "cook": 300,
      "serves": 4,
      "prepLabel": "–",
      "cookLabel": "4–5 hrs on LOW (plus defrosting)",
      "totalLabel": "4–5 hrs on LOW (plus defrosting)",
      "facts": [
        [
          "Main ingredient",
          "Chicken"
        ],
        [
          "Meal type",
          "Dinner"
        ],
        [
          "Cooking method",
          "Slow cooker"
        ],
        [
          "Cuisine",
          "Italian-inspired"
        ],
        [
          "Difficulty",
          "Easy"
        ],
        [
          "Equipment",
          "Slow cooker, freezer bags"
        ]
      ],
      "tags": [
        "Freezer-friendly",
        "Make-ahead",
        "Batch cooking"
      ],
      "ingredients": [
        {
          "group": "",
          "items": [
            [
              650,
              "g",
              "chicken mini fillets"
            ],
            [
              1,
              "",
              "onion, diced"
            ],
            [
              3,
              "cloves",
              "garlic, minced"
            ],
            [
              200,
              "g",
              "sun-dried tomatoes (in oil), drained and chopped"
            ],
            [
              1,
              "tsp",
              "Italian mixed herbs"
            ],
            [
              1,
              "tsp",
              "garlic granules"
            ],
            [
              500,
              "ml",
              "chicken stock (1 stock cube)"
            ],
            [
              100,
              "g",
              "cream cheese"
            ],
            [
              null,
              "",
              "Salt & black pepper"
            ]
          ]
        },
        {
          "group": "To add on cooking day",
          "items": [
            [
              150,
              "ml",
              "double cream"
            ],
            [
              null,
              "",
              "A handful of fresh spinach (optional)"
            ],
            [
              null,
              "",
              "Grated Parmesan, to serve"
            ],
            [
              null,
              "",
              "Pasta, rice or mashed potatoes, to serve"
            ]
          ]
        }
      ],
      "method": [
        "Add all the ingredients (except the cream and spinach) to a freezer bag.",
        "Seal, label and freeze flat.",
        "Defrost fully in the fridge before cooking.",
        "Tip everything into the slow cooker.",
        "Cook on LOW for 4–5 hours or HIGH for 2–3 hours, until the chicken is tender.",
        "Shred the chicken using two forks and stir through the cream and spinach (if using).",
        "Serve with pasta, rice or mashed potatoes and a sprinkle of Parmesan.",
        "Freezer bag label: Creamy Tuscan Chicken — Date: ____ LOW 4–5 hrs / HIGH 2–3 hrs. Add: 150ml double cream and spinach (optional). Finish: shred chicken and stir through. Serve: pasta, rice or mash and Parmesan. Defrost fully in the fridge before cooking."
      ],
      "timers": {},
      "tips": [
        [
          "Tip",
          "Prep all your vegetables first, label every bag with the cooking instructions and anything that needs adding, and freeze flat to save space."
        ]
      ],
      "video": null,
      "keywords": "slow cooker creamy tuscan chicken",
      "article": "<h2>Ingredient substitutions &amp; variations</h2><p>Chicken breast or thigh can be used instead of mini fillets; adjust cooking time until thoroughly cooked. Swap vegetables for whatever needs using up.</p><h2>Serving suggestions</h2><p>Serve with pasta, rice or mashed potatoes and a sprinkle of Parmesan.</p><h2>Make ahead</h2><p>Assemble the freezer-bag ingredients, label and freeze flat. Keep cooking-day ingredients separate. Defrost fully in the fridge before cooking.</p><h2>Leftovers</h2><p>Cool promptly and refrigerate for up to 48 hours. Reheat only once until steaming hot. If serving with rice, cool rice within one hour and refrigerate for up to 24 hours.</p><h2>Freezing</h2><p>Freeze the uncooked prepared bag for up to 3 months. Defrost fully in the fridge before slow cooking. Cool cooked leftovers promptly before freezing separately.</p><h2>Frequently asked questions</h2><details><summary>Can I make this ahead?</summary><p>Yes — see Make Ahead and Freezing above. Always defrost thoroughly in the fridge and make sure food is piping hot throughout before serving.</p></details><h2>Watch me make it</h2><p>Watch the full recipe video on Instagram: <a href=\"https://www.instagram.com/reel/DfkCxtoCVjI/\" target=\"_blank\" rel=\"noopener\">Slow Cooker Creamy Tuscan Chicken on Instagram ↗</a></p>"
    },
    {
      "slug": "slow-cooker-sticky-teriyaki-chicken",
      "title": "Slow Cooker Sticky Teriyaki Chicken",
      "categories": [
        "slow",
        "dinners"
      ],
      "isNew": false,
      "image": null,
      "imagePos": "50% 50%",
      "summary": "I love having a dinner like this ready in the freezer for busy days. Prep it ahead, freeze flat and pop it into the slow cooker once fully defrosted. Serve with rice or noodles, sesame seeds and spring onions.",
      "intro": [
        "I love having a dinner like this ready in the freezer for busy days. Prep it ahead, freeze flat and pop it into the slow cooker once fully defrosted. Serve with rice or noodles, sesame seeds and spring onions."
      ],
      "prep": 0,
      "cook": 300,
      "serves": 4,
      "prepLabel": "–",
      "cookLabel": "4–5 hrs on LOW (plus defrosting)",
      "totalLabel": "4–5 hrs on LOW (plus defrosting)",
      "facts": [
        [
          "Main ingredient",
          "Chicken"
        ],
        [
          "Meal type",
          "Dinner"
        ],
        [
          "Cooking method",
          "Slow cooker"
        ],
        [
          "Cuisine",
          "Asian-inspired"
        ],
        [
          "Difficulty",
          "Easy"
        ],
        [
          "Equipment",
          "Slow cooker, freezer bags"
        ]
      ],
      "tags": [
        "Freezer-friendly",
        "Make-ahead",
        "Batch cooking"
      ],
      "ingredients": [
        {
          "group": "",
          "items": [
            [
              650,
              "g",
              "chicken mini fillets"
            ],
            [
              1,
              "",
              "onion, diced"
            ],
            [
              1,
              "",
              "red pepper, sliced"
            ],
            [
              3,
              "cloves",
              "garlic, minced"
            ],
            [
              120,
              "ml",
              "soy sauce"
            ],
            [
              4,
              "tbsp",
              "honey"
            ],
            [
              2,
              "tbsp",
              "light brown sugar"
            ],
            [
              1,
              "tbsp",
              "ginger paste (or 2 tsp ground ginger)"
            ],
            [
              1,
              "tbsp",
              "rice vinegar"
            ],
            [
              1,
              "tbsp",
              "sesame oil (optional)"
            ]
          ]
        },
        {
          "group": "To add on cooking day",
          "items": [
            [
              null,
              "",
              "Cornflour, to thicken the sauce if needed"
            ],
            [
              null,
              "",
              "Sesame seeds, to serve"
            ],
            [
              null,
              "",
              "Spring onions, to serve"
            ],
            [
              null,
              "",
              "Rice or noodles, to serve"
            ]
          ]
        }
      ],
      "method": [
        "Add all the ingredients to a freezer bag.",
        "Seal, label and freeze flat.",
        "Defrost fully in the fridge before cooking.",
        "Tip everything into the slow cooker.",
        "Cook on LOW for 4–5 hours or HIGH for 2–3 hours, until the chicken is tender.",
        "Shred the chicken using two forks and stir through the sticky teriyaki sauce.",
        "Serve with rice or noodles, then top with sesame seeds and spring onions.",
        "Freezer bag label: Sticky Teriyaki Chicken — Date: ____ LOW 4–5 hrs / HIGH 2–3 hrs. Add: cornflour if needed to thicken. Finish: shred chicken and stir through. Serve: rice or noodles, sesame seeds and spring onions. Defrost fully in the fridge before cooking."
      ],
      "timers": {},
      "tips": [
        [
          "Tip",
          "Prep all your vegetables first, label every bag with the cooking instructions and anything that needs adding, and freeze flat to save space."
        ]
      ],
      "video": null,
      "keywords": "slow cooker sticky teriyaki chicken",
      "article": "<h2>Ingredient substitutions &amp; variations</h2><p>Chicken breast or thigh can be used instead of mini fillets; adjust cooking time until thoroughly cooked. Swap vegetables for whatever needs using up.</p><h2>Serving suggestions</h2><p>Serve with rice or noodles, then top with sesame seeds and spring onions.</p><h2>Make ahead</h2><p>Assemble the freezer-bag ingredients, label and freeze flat. Keep cooking-day ingredients separate. Defrost fully in the fridge before cooking.</p><h2>Leftovers</h2><p>Cool promptly and refrigerate for up to 48 hours. Reheat only once until steaming hot. If serving with rice, cool rice within one hour and refrigerate for up to 24 hours.</p><h2>Freezing</h2><p>Freeze the uncooked prepared bag for up to 3 months. Defrost fully in the fridge before slow cooking. Cool cooked leftovers promptly before freezing separately.</p><h2>Frequently asked questions</h2><details><summary>Can I make this ahead?</summary><p>Yes — see Make Ahead and Freezing above. Always defrost thoroughly in the fridge and make sure food is piping hot throughout before serving.</p></details><h2>Watch me make it</h2><p>Watch the full recipe video on Instagram: <a href=\"https://www.instagram.com/reel/DfkCxtoCVjI/\" target=\"_blank\" rel=\"noopener\">Slow Cooker Sticky Teriyaki Chicken on Instagram ↗</a></p>"
    },
    {
      "slug": "slow-cooker-spanish-chicken-chorizo",
      "title": "Slow Cooker Spanish Chicken & Chorizo",
      "categories": [
        "slow",
        "dinners"
      ],
      "isNew": false,
      "image": null,
      "imagePos": "50% 50%",
      "summary": "I love having a dinner like this ready in the freezer for busy days. Prep it ahead, freeze flat and pop it into the slow cooker once fully defrosted. Serve with rice or crusty bread and fresh parsley.",
      "intro": [
        "I love having a dinner like this ready in the freezer for busy days. Prep it ahead, freeze flat and pop it into the slow cooker once fully defrosted. Serve with rice or crusty bread and fresh parsley."
      ],
      "prep": 0,
      "cook": 420,
      "serves": 4,
      "prepLabel": "–",
      "cookLabel": "6–7 hrs on LOW (plus defrosting)",
      "totalLabel": "6–7 hrs on LOW (plus defrosting)",
      "facts": [
        [
          "Main ingredient",
          "Chicken & chorizo"
        ],
        [
          "Meal type",
          "Dinner"
        ],
        [
          "Cooking method",
          "Slow cooker"
        ],
        [
          "Cuisine",
          "Spanish-inspired"
        ],
        [
          "Difficulty",
          "Easy"
        ],
        [
          "Equipment",
          "Slow cooker, freezer bags"
        ]
      ],
      "tags": [
        "Freezer-friendly",
        "Make-ahead",
        "Batch cooking"
      ],
      "ingredients": [
        {
          "group": "",
          "items": [
            [
              650,
              "g",
              "chicken mini fillets"
            ],
            [
              225,
              "g",
              "chorizo, sliced"
            ],
            [
              1,
              "",
              "onion, diced"
            ],
            [
              1,
              "",
              "red pepper, diced"
            ],
            [
              1,
              "",
              "yellow pepper, diced"
            ],
            [
              3,
              "cloves",
              "garlic, minced"
            ],
            [
              700,
              "g",
              "passata"
            ],
            [
              1,
              "tbsp",
              "tomato purée"
            ],
            [
              1,
              "",
              "chicken stock cube"
            ],
            [
              1,
              "tsp",
              "smoked paprika"
            ],
            [
              1,
              "tsp",
              "dried oregano"
            ],
            [
              null,
              "",
              "Salt & black pepper"
            ]
          ]
        },
        {
          "group": "To add on cooking day",
          "items": [
            [
              150,
              "g",
              "baby potatoes, halved or quartered (optional)"
            ],
            [
              null,
              "",
              "A handful of fresh parsley, to serve"
            ],
            [
              null,
              "",
              "Rice or crusty bread, to serve"
            ]
          ]
        }
      ],
      "method": [
        "Add all the ingredients (except the potatoes) to a freezer bag. Swill the passata jar with a little water and add this too.",
        "Seal, label and freeze flat.",
        "Defrost fully in the fridge before cooking.",
        "Tip everything into the slow cooker. Add the potatoes (if using) and give it a good mix.",
        "Cook on LOW for 6–7 hours or HIGH for 3–4 hours, until the chicken is tender.",
        "Shred the chicken using two forks and stir it through the sauce.",
        "Serve with rice or crusty bread and a sprinkle of fresh parsley.",
        "Freezer bag label: Spanish Chicken & Chorizo — Date: ____ LOW 6–7 hrs / HIGH 3–4 hrs. Add: baby potatoes (optional). Finish: shred chicken and stir through. Serve: rice or crusty bread and parsley. Defrost fully in the fridge before cooking."
      ],
      "timers": {},
      "tips": [
        [
          "Tip",
          "Prep all your vegetables first, label every bag with the cooking instructions and anything that needs adding, and freeze flat to save space."
        ]
      ],
      "video": null,
      "keywords": "slow cooker spanish chicken chorizo",
      "article": "<h2>Ingredient substitutions &amp; variations</h2><p>Chicken breast or thigh can be used instead of mini fillets; adjust cooking time until thoroughly cooked. Swap vegetables for whatever needs using up.</p><h2>Serving suggestions</h2><p>Serve with rice or crusty bread and a sprinkle of fresh parsley.</p><h2>Make ahead</h2><p>Assemble the freezer-bag ingredients, label and freeze flat. Keep cooking-day ingredients separate. Defrost fully in the fridge before cooking.</p><h2>Leftovers</h2><p>Cool promptly and refrigerate for up to 48 hours. Reheat only once until steaming hot. If serving with rice, cool rice within one hour and refrigerate for up to 24 hours.</p><h2>Freezing</h2><p>Freeze the uncooked prepared bag for up to 3 months. Defrost fully in the fridge before slow cooking. Cool cooked leftovers promptly before freezing separately.</p><h2>Frequently asked questions</h2><details><summary>Can I make this ahead?</summary><p>Yes — see Make Ahead and Freezing above. Always defrost thoroughly in the fridge and make sure food is piping hot throughout before serving.</p></details><h2>Watch me make it</h2><p>Watch the full recipe video on Instagram: <a href=\"https://www.instagram.com/reel/DfkCxtoCVjI/\" target=\"_blank\" rel=\"noopener\">Slow Cooker Spanish Chicken & Chorizo on Instagram ↗</a></p>"
    },
    {
      "slug": "slow-cooker-sausages-in-a-rich-onion-gravy",
      "title": "Slow Cooker Sausages in a Rich Onion Gravy",
      "categories": [
        "slow",
        "dinners"
      ],
      "isNew": false,
      "image": null,
      "imagePos": "50% 50%",
      "summary": "I love having a dinner like this ready in the freezer for busy days. Prep it ahead, freeze flat and pop it into the slow cooker once fully defrosted. Serve with mashed potatoes, roast potatoes or crusty bread and…",
      "intro": [
        "I love having a dinner like this ready in the freezer for busy days. Prep it ahead, freeze flat and pop it into the slow cooker once fully defrosted. Serve with mashed potatoes, roast potatoes or crusty bread and parsley."
      ],
      "prep": 0,
      "cook": 420,
      "serves": 4,
      "prepLabel": "–",
      "cookLabel": "6–7 hrs on LOW (plus defrosting)",
      "totalLabel": "6–7 hrs on LOW (plus defrosting)",
      "facts": [
        [
          "Main ingredient",
          "Pork"
        ],
        [
          "Meal type",
          "Dinner"
        ],
        [
          "Cooking method",
          "Slow cooker"
        ],
        [
          "Cuisine",
          "British"
        ],
        [
          "Difficulty",
          "Easy"
        ],
        [
          "Equipment",
          "Slow cooker, freezer bags"
        ]
      ],
      "tags": [
        "Freezer-friendly",
        "Make-ahead",
        "Batch cooking"
      ],
      "ingredients": [
        {
          "group": "",
          "items": [
            [
              8,
              "",
              "sausages"
            ],
            [
              2,
              "",
              "large onions, sliced"
            ],
            [
              3,
              "cloves",
              "garlic, minced"
            ],
            [
              2,
              "tbsp",
              "tomato purée"
            ],
            [
              2,
              "tbsp",
              "Worcestershire sauce"
            ],
            [
              1,
              "",
              "beef stock cube"
            ],
            [
              300,
              "ml",
              "boiling water"
            ],
            [
              1,
              "tsp",
              "dried thyme"
            ],
            [
              1,
              "tsp",
              "dried rosemary"
            ],
            [
              null,
              "",
              "Salt & black pepper"
            ]
          ]
        },
        {
          "group": "To add on cooking day",
          "items": [
            [
              null,
              "",
              "Cornflour, to thicken the gravy if needed"
            ],
            [
              null,
              "",
              "Fresh parsley, to serve"
            ],
            [
              null,
              "",
              "Mashed potatoes, roast potatoes or crusty bread, to serve"
            ]
          ]
        }
      ],
      "method": [
        "Add all the ingredients to a freezer bag.",
        "Seal, label and freeze flat.",
        "Defrost fully in the fridge before cooking.",
        "Tip everything into the slow cooker.",
        "Cook on LOW for 6–7 hours or HIGH for 3–4 hours, until the sausages are cooked through and the onions are soft and jammy.",
        "If you would like a thicker gravy, mix 1–2 tbsp cornflour with a splash of cold water, stir into the slow cooker and cook for a further 10–15 minutes.",
        "Serve with mashed potatoes, roast potatoes or crusty bread and a sprinkle of fresh parsley.",
        "Freezer bag label: Sausages in a Rich Onion Gravy — Date: ____ LOW 6–7 hrs / HIGH 3–4 hrs. Add: cornflour if needed to thicken. Finish: thicken gravy if needed. Serve: mashed potatoes, roast potatoes or crusty bread and parsley. Defrost fully in the fridge before cooking."
      ],
      "timers": {},
      "tips": [
        [
          "Tip",
          "Prep all your vegetables first, label every bag with the cooking instructions and anything that needs adding, and freeze flat to save space."
        ]
      ],
      "video": null,
      "keywords": "slow cooker sausages in a rich onion gravy pork",
      "article": "<h2>Ingredient substitutions &amp; variations</h2><p>Swap vegetables, cheese or herbs for whatever you have in the fridge. Check individual ingredient labels for dietary requirements.</p><h2>Serving suggestions</h2><p>Serve with mashed potatoes, roast potatoes or crusty bread and a sprinkle of fresh parsley.</p><h2>Make ahead</h2><p>Assemble the freezer-bag ingredients, label and freeze flat. Keep cooking-day ingredients separate. Defrost fully in the fridge before cooking.</p><h2>Leftovers</h2><p>Cool promptly and refrigerate for up to 48 hours. Reheat only once until steaming hot. If serving with rice, cool rice within one hour and refrigerate for up to 24 hours.</p><h2>Freezing</h2><p>Freeze the uncooked prepared bag for up to 3 months. Defrost fully in the fridge before slow cooking. Cool cooked leftovers promptly before freezing separately.</p><h2>Frequently asked questions</h2><details><summary>Can I make this ahead?</summary><p>Yes — see Make Ahead and Freezing above. Always defrost thoroughly in the fridge and make sure food is piping hot throughout before serving.</p></details><h2>Watch me make it</h2><p>Watch the full recipe video on Instagram: <a href=\"https://www.instagram.com/reel/DfkCxtoCVjI/\" target=\"_blank\" rel=\"noopener\">Slow Cooker Sausages in a Rich Onion Gravy on Instagram ↗</a></p>"
    },
    {
      "slug": "chicken-poppers",
      "title": "Chicken Poppers",
      "categories": [
        "lunch"
      ],
      "isNew": false,
      "image": null,
      "imagePos": "50% 50%",
      "summary": "These chicken poppers are so easy and you only need 4 ingredients! They’re perfect for popping into lunchboxes, and another really easy one to batch make and keep in the freezer",
      "intro": [
        "These chicken poppers are so easy and you only need 4 ingredients! They’re perfect for popping into lunchboxes, and another really easy one to batch make and keep in the freezer"
      ],
      "prep": 0,
      "cook": 45,
      "serves": 17,
      "prepLabel": "–",
      "servesUnit": "poppers",
      "cookLabel": "About 30–45 mins (estimated)",
      "totalLabel": "About 30–45 mins (estimated)",
      "facts": [
        [
          "Main ingredient",
          "Chicken"
        ],
        [
          "Meal type",
          "Lunchbox & Snack"
        ],
        [
          "Cooking method",
          "Air fryer"
        ],
        [
          "Cuisine",
          "British"
        ],
        [
          "Difficulty",
          "Easy"
        ],
        [
          "Equipment",
          "Air fryer"
        ]
      ],
      "tags": [
        "Freezer-friendly",
        "Make-ahead",
        "Batch cooking",
        "Lunchbox-friendly"
      ],
      "ingredients": [
        {
          "group": "",
          "items": [
            [
              400,
              "g",
              "chicken sausages"
            ],
            [
              40,
              "g",
              "breadcrumbs"
            ],
            [
              1,
              "",
              "carrot (or you can use courgette)"
            ],
            [
              40,
              "g",
              "cheddar"
            ]
          ]
        }
      ],
      "method": [
        "Remove the chicken sausage meat from the skins and add to a bowl.",
        "Add the breadcrumbs, grated carrot and cheddar and mix everything together really well.",
        "Roll the mixture into little bite-sized balls.",
        "Pop into the air fryer at 180°C for around 10–12 minutes, turning halfway, until golden and cooked all the way through.",
        "Leave to cool completely before adding to lunchboxes. FREEZER TIP: Once cooled, pop them into a freezer-safe bag or container and freeze. Take out what you need and defrost ready for lunchboxes!"
      ],
      "timers": {},
      "tips": [
        [
          "Tip",
          "Keep the pieces similar in size for even cooking."
        ]
      ],
      "video": null,
      "keywords": "chicken poppers",
      "article": "<h2>Ingredient substitutions &amp; variations</h2><p>Adjust the seasoning to taste.</p><h2>Serving suggestions</h2><p>Serve with a dip or pack cold with an ice pack.</p><h2>Make ahead</h2><p>Prepare the ingredients in advance and keep perishable ingredients covered in the fridge until needed.</p><h2>Leftovers</h2><p>Cool promptly, refrigerate and eat within 48 hours. Reheat only once until steaming hot throughout.</p><h2>Freezing</h2><p>Cool cooked portions promptly and freeze in airtight containers if suitable. Defrost in the fridge and reheat until steaming hot.</p><h2>Frequently asked questions</h2><details><summary>What should I keep in mind when making this?</summary><p>Keep the pieces similar in size for even cooking.</p></details><h2>Watch me make it</h2><p>Watch the full recipe video on Instagram: <a href=\"https://www.instagram.com/reel/DeEbSi0iTi9/\" target=\"_blank\" rel=\"noopener\">Chicken Poppers on Instagram ↗</a></p>"
    },
    {
      "slug": "butternut-squash-soup",
      "title": "Butternut Squash Soup",
      "categories": [
        "dinners"
      ],
      "isNew": false,
      "image": null,
      "imagePos": "50% 50%",
      "summary": "Soup season is officially here and this one is up there with my absolute favourites! It’s ridiculously easy, full of flavour and just feels good for the soul!",
      "intro": [
        "Soup season is officially here and this one is up there with my absolute favourites! It’s ridiculously easy, full of flavour and just feels good for the soul!"
      ],
      "prep": 0,
      "cook": 45,
      "serves": 4,
      "prepLabel": "–",
      "servesLabel": "4–6",
      "cookLabel": "About 35–45 mins (estimated)",
      "totalLabel": "About 35–45 mins (estimated)",
      "facts": [
        [
          "Main ingredient",
          "Butternut squash"
        ],
        [
          "Meal type",
          "Dinner"
        ],
        [
          "Cooking method",
          "Oven"
        ],
        [
          "Cuisine",
          "British"
        ],
        [
          "Difficulty",
          "Easy"
        ],
        [
          "Equipment",
          "Large pan, Chopping board"
        ]
      ],
      "tags": [],
      "ingredients": [
        {
          "group": "",
          "items": [
            [
              1,
              "",
              "butternut squash"
            ],
            [
              1,
              "",
              "red onion"
            ],
            [
              1,
              "",
              "red pepper"
            ],
            [
              4,
              "",
              "garlic cloves"
            ],
            [
              1,
              "",
              "thumb-sized piece of fresh ginger (don’t use as much as I did as it may blow your head off)"
            ],
            [
              null,
              "",
              "Chilli flakes, to taste"
            ],
            [
              null,
              "",
              "Olive oil"
            ],
            [
              1,
              "tin",
              "coconut milk"
            ],
            [
              1,
              "",
              "chicken or vegetable stock cube"
            ],
            [
              null,
              "",
              "Juice of half a lime"
            ],
            [
              null,
              "",
              "Water, as needed"
            ],
            [
              null,
              "",
              "Salt & pepper"
            ],
            [
              null,
              "",
              "Roasted squash seeds, to serve"
            ],
            [
              null,
              "",
              "Extra virgin olive oil, to serve"
            ]
          ]
        }
      ],
      "method": [
        "Cut the butternut squash into chunks (no need to peel) and add to a roasting tray with the onion, pepper, garlic and ginger.",
        "Sprinkle over some chilli flakes, season with salt and pepper and drizzle generously with olive oil. Roast at 200°C fan for 20–25 minutes.",
        "Pour in the coconut milk and add the stock cube, lime & then return to the oven for another 20 minutes.",
        "Blend everything until completely smooth. Add a little water until you reach your preferred consistency - I personally LOVE a thick soup!",
        "Pour into bowls, sprinkle over some roasted squash seeds and finish with a drizzle of olive oil. Serve with toasted sourdough and plenty of butter"
      ],
      "timers": {},
      "tips": [
        [
          "Tip",
          "Blend carefully in batches if using a jug blender."
        ]
      ],
      "video": null,
      "keywords": "butternut squash soup",
      "article": "<h2>Ingredient substitutions &amp; variations</h2><p>Try vegetable stock instead of chicken stock where applicable.</p><h2>Serving suggestions</h2><p>Serve with crusty bread.</p><h2>Make ahead</h2><p>Prepare the ingredients in advance and keep perishable ingredients covered in the fridge until needed.</p><h2>Leftovers</h2><p>Cool promptly, refrigerate and eat within 48 hours. Reheat only once until steaming hot throughout.</p><h2>Freezing</h2><p>Cool cooked portions promptly and freeze in airtight containers if suitable. Defrost in the fridge and reheat until steaming hot.</p><h2>Frequently asked questions</h2><details><summary>What should I keep in mind when making this?</summary><p>Blend carefully in batches if using a jug blender.</p></details><h2>Watch me make it</h2><p>Watch the full recipe video on Instagram: <a href=\"https://www.instagram.com/reel/Dd1_ouBi_jY/\" target=\"_blank\" rel=\"noopener\">Butternut Squash Soup on Instagram ↗</a></p>"
    },
    {
      "slug": "beef-brisket-3-ways",
      "title": "Beef Brisket 3 Ways",
      "categories": [
        "slow",
        "dinners"
      ],
      "isNew": false,
      "image": null,
      "imagePos": "50% 50%",
      "summary": "When I say this takes about 5 minutes to throw together, I’m not exaggerating. I personally like to brown the beef first but you can skip that step and make it even easier! And here I am showing you 3 different ways to…",
      "intro": [
        "When I say this takes about 5 minutes to throw together, I’m not exaggerating. I personally like to brown the beef first but you can skip that step and make it even easier! And here I am showing you 3 different ways to serve it - with mash & veg, as mini pot pies or piled into a warm ciabatta roll"
      ],
      "prep": 0,
      "cook": 45,
      "serves": 4,
      "prepLabel": "–",
      "servesLabel": "4–6",
      "cookLabel": "About 30–45 mins (estimated)",
      "totalLabel": "About 30–45 mins (estimated)",
      "facts": [
        [
          "Main ingredient",
          "Beef"
        ],
        [
          "Meal type",
          "Dinner"
        ],
        [
          "Cooking method",
          "Slow cooker"
        ],
        [
          "Cuisine",
          "British"
        ],
        [
          "Difficulty",
          "Easy"
        ],
        [
          "Equipment",
          "Slow cooker"
        ]
      ],
      "tags": [
        "Freezer-friendly",
        "Batch cooking"
      ],
      "ingredients": [
        {
          "group": "",
          "items": [
            [
              1,
              "",
              "beef brisket joint"
            ],
            [
              2,
              "",
              "onions (I used 1 white & 1 red)"
            ],
            [
              1,
              "",
              "red pepper"
            ],
            [
              3,
              "",
              "garlic cloves or a good squeeze of garlic purée"
            ],
            [
              1,
              "tsp",
              "dried thyme"
            ],
            [
              1,
              "tsp",
              "dried oregano"
            ],
            [
              1,
              "tbsp",
              "Worcestershire sauce"
            ],
            [
              1,
              "tbsp",
              "brown sugar"
            ],
            [
              2,
              "",
              "bay leaves"
            ],
            [
              null,
              "",
              "Salt & pepper"
            ]
          ]
        }
      ],
      "method": [
        "Pat the brisket dry, season generously with salt and pepper and brown really well on all sides in a hot pan. You can skip the browning if you’re short on time!",
        "Roughly chop the onions and pepper and add them to the slow cooker with the garlic, thyme, oregano, Worcestershire sauce, brown sugar and bay leaves.",
        "Add the brisket, pop the lid on and cook low and slow until the beef is super tender and falling apart.",
        "Remove the bay leaves, shred the beef (thicken the gravy if needed) and mix it back through all those lovely juices. TO SERVE 3 WAYS: - Mash & veg: Serve the shredded brisket over creamy mashed potato with your favourite veggies. - Mini pot pies: Spoon the brisket into individual pie dishes, top with puff pastry lids and brush with beaten egg or milk. Cook at 180°C fan for around 20 minutes until puffed and golden. - Ciabatta rolls: Load the brisket into warm ciabatta rolls with plenty of those lovely juices. I think mash is the winner for me but those ciabatta rolls are PERFECT for when you simply CBA Which way are you choosing?!"
      ],
      "timers": {},
      "tips": [
        [
          "Tip",
          "Slice or shred the brisket once tender."
        ]
      ],
      "video": null,
      "keywords": "beef brisket 3 ways",
      "article": "<h2>Ingredient substitutions &amp; variations</h2><p>Use the serving variations in the method.</p><h2>Serving suggestions</h2><p>Serve using any of the three ideas below.</p><h2>Make ahead</h2><p>Prepare the ingredients in advance and keep perishable ingredients covered in the fridge until needed.</p><h2>Leftovers</h2><p>Cool promptly, refrigerate and eat within 48 hours. Reheat only once until steaming hot throughout.</p><h2>Freezing</h2><p>Cool cooked portions promptly and freeze in airtight containers if suitable. Defrost in the fridge and reheat until steaming hot.</p><h2>Frequently asked questions</h2><details><summary>What should I keep in mind when making this?</summary><p>Slice or shred the brisket once tender.</p></details><h2>Watch me make it</h2><p>Watch the full recipe video on Instagram: <a href=\"https://www.instagram.com/reel/DdtE_ioCNep/\" target=\"_blank\" rel=\"noopener\">Beef Brisket 3 Ways on Instagram ↗</a></p>"
    },
    {
      "slug": "beef-short-rib-ragu",
      "title": "Beef Short Rib Ragu",
      "categories": [
        "dinners"
      ],
      "isNew": false,
      "image": "img/short-rib-ragu.jpg",
      "imagePos": "50% 50%",
      "summary": "Staying in is officially the new going out (especially when the food is this good hehe) I made this beef short rib ragu for our girls weekend away and it was UNREAL. The beef literally melts in your mouth!",
      "intro": [
        "Staying in is officially the new going out (especially when the food is this good hehe) I made this beef short rib ragu for our girls weekend away and it was UNREAL. The beef literally melts in your mouth!"
      ],
      "prep": 0,
      "cook": 45,
      "serves": 4,
      "prepLabel": "–",
      "servesLabel": "4–6",
      "cookLabel": "About 30–45 mins (estimated)",
      "totalLabel": "About 30–45 mins (estimated)",
      "facts": [
        [
          "Main ingredient",
          "Beef"
        ],
        [
          "Meal type",
          "Dinner"
        ],
        [
          "Cooking method",
          "Hob"
        ],
        [
          "Cuisine",
          "Italian-inspired"
        ],
        [
          "Difficulty",
          "Easy"
        ],
        [
          "Equipment",
          "Large pan, Chopping board"
        ]
      ],
      "tags": [
        "Make-ahead",
        "Batch cooking"
      ],
      "ingredients": [
        {
          "group": "",
          "items": [
            [
              3,
              "",
              "large beef short ribs (mine were from Costco and were pretty big!)"
            ],
            [
              1,
              "",
              "large carrot"
            ],
            [
              1,
              "",
              "large stick of celery"
            ],
            [
              1,
              "",
              "white onion"
            ],
            [
              4,
              "",
              "large garlic cloves"
            ],
            [
              2,
              "tbsp",
              "tomato purée"
            ],
            [
              1,
              "",
              "x 185ml bottle red wine"
            ],
            [
              [
                400,
                500
              ],
              "g",
              "passata"
            ],
            [
              500,
              "ml",
              "beef stock or beef bone broth"
            ],
            [
              null,
              "",
              "A handful of fresh basil"
            ],
            [
              2,
              "",
              "bay leaves"
            ],
            [
              null,
              "",
              "Salt & pepper"
            ],
            [
              null,
              "",
              "Olive oil"
            ],
            [
              null,
              "",
              "Fresh pasta, to serve"
            ]
          ]
        }
      ],
      "method": [
        "Season the short ribs generously with salt and pepper and rub with a little olive oil. Add to a hot pan in batches and brown really well on all sides, then remove and set aside.",
        "Roughly chop the carrot, celery and onion and add them to the same pan. Cook until they begin to soften.",
        "Add the garlic and tomato purée and cook for another minute or two.",
        "Pour in the red wine, scraping all those lovely bits from the bottom of the pan, and allow it to reduce down.",
        "Add the passata and beef stock/bone broth, then return the short ribs to the pan. Add the fresh basil and bay leaves.",
        "Pop the lid on and cook low and slow for around 4 hours, until the beef is incredibly tender and falling away from the bone.",
        "Remove the short ribs and pull all the meat from the bones, discarding any excess fat.",
        "Remove the bay leaves, then blitz the sauce until smooth. I like to keep a little sauce to one side to stir through the pasta before serving.",
        "Add the shredded beef back into the sauce and stir everything together. I made this the day before we travelled, kept it in the fridge and reheated it with some fresh pasta when we were ready to eat - perfect for our weekend away!"
      ],
      "timers": {},
      "tips": [
        [
          "Tip",
          "Cook until the beef pulls away easily from the bone."
        ]
      ],
      "video": null,
      "keywords": "beef short rib ragu",
      "article": "<h2>Ingredient substitutions &amp; variations</h2><p>Use another slow-cooking cut of beef.</p><h2>Serving suggestions</h2><p>Serve with pasta and grated cheese.</p><h2>Make ahead</h2><p>Prepare the ingredients in advance and keep perishable ingredients covered in the fridge until needed.</p><h2>Leftovers</h2><p>Cool promptly, refrigerate and eat within 48 hours. Reheat only once until steaming hot throughout.</p><h2>Freezing</h2><p>Cool cooked portions promptly and freeze in airtight containers if suitable. Defrost in the fridge and reheat until steaming hot.</p><h2>Frequently asked questions</h2><details><summary>What should I keep in mind when making this?</summary><p>Cook until the beef pulls away easily from the bone.</p></details><h2>Watch me make it</h2><p>Watch the full recipe video on Instagram: <a href=\"https://www.instagram.com/reel/DdrZlapqB1l/\" target=\"_blank\" rel=\"noopener\">Beef Short Rib Ragu on Instagram ↗</a></p>"
    },
    {
      "slug": "cheesy-bagels",
      "title": "Cheesy Bagels",
      "categories": [
        "lunch",
        "baking"
      ],
      "isNew": false,
      "image": "img/cheesy-bagels.jpg",
      "imagePos": "50% 50%",
      "summary": "These have to be one of the easiest recipes yet and the kids were BUZZING with them because they are bagel obsessed! They’re so simple to make and perfect for popping in the freezer ready for lunchboxes.",
      "intro": [
        "These have to be one of the easiest recipes yet and the kids were BUZZING with them because they are bagel obsessed! They’re so simple to make and perfect for popping in the freezer ready for lunchboxes."
      ],
      "prep": 0,
      "cook": 45,
      "serves": 8,
      "prepLabel": "–",
      "servesUnit": "bagels",
      "cookLabel": "About 30–45 mins (estimated)",
      "totalLabel": "About 30–45 mins (estimated)",
      "facts": [
        [
          "Main ingredient",
          "Cheese"
        ],
        [
          "Meal type",
          "Lunchbox & Snack"
        ],
        [
          "Cooking method",
          "Oven"
        ],
        [
          "Cuisine",
          "British"
        ],
        [
          "Difficulty",
          "Easy"
        ],
        [
          "Equipment",
          "Baking tray"
        ]
      ],
      "tags": [
        "Freezer-friendly",
        "Make-ahead",
        "Batch cooking",
        "Lunchbox-friendly"
      ],
      "ingredients": [
        {
          "group": "",
          "items": [
            [
              400,
              "g",
              "self-raising flour"
            ],
            [
              400,
              "g",
              "full-fat Greek yoghurt"
            ],
            [
              1,
              "tsp",
              "garlic granules"
            ],
            [
              null,
              "",
              "Handful of cheddar"
            ],
            [
              null,
              "",
              "Handful of mozzarella"
            ],
            [
              1,
              "",
              "egg (or milk) for brushing"
            ]
          ]
        }
      ],
      "method": [
        "Add the flour, Greek yoghurt, garlic granules, cheddar and mozzarella to a bowl and mix until a dough forms.",
        "Split the dough into 8 equal pieces. Roll each piece into a sausage shape, then bring the ends together and press to form a bagel.",
        "Place onto a lined baking tray and brush with beaten egg. You can sprinkle with extra cheese here if you fancy!",
        "Bake at 180°C fan for approximately 20 minutes until golden.",
        "Allow to cool slightly before cutting in half. If you’re freezing them, I’d definitely recommend cutting them in half first - it makes them SO much easier to grab straight from the freezer"
      ],
      "timers": {},
      "tips": [
        [
          "Tip",
          "Keep the dough lightly floured when shaping."
        ]
      ],
      "video": null,
      "keywords": "cheesy bagels cheese",
      "article": "<h2>Ingredient substitutions &amp; variations</h2><p>Try a different grated cheese.</p><h2>Serving suggestions</h2><p>Serve with lunchbox fillings or soup.</p><h2>Make ahead</h2><p>Make ahead and allow to cool or set fully before storing in an airtight container.</p><h2>Leftovers</h2><p>Store in an airtight container in a cool, dry place; refrigerate if topped with perishable frosting. Enjoy within 3 days.</p><h2>Freezing</h2><p>Freeze individual portions in an airtight container if needed; texture or decoration may change. Defrost in the fridge if perishable, otherwise at room temperature. No reheating needed for cold treats.</p><h2>Frequently asked questions</h2><details><summary>What should I keep in mind when making this?</summary><p>Keep the dough lightly floured when shaping.</p></details><h2>Watch me make it</h2><p>Watch the full recipe video on Instagram: <a href=\"https://www.instagram.com/reel/DdmFA2viwhP/\" target=\"_blank\" rel=\"noopener\">Cheesy Bagels on Instagram ↗</a></p>"
    },
    {
      "slug": "custard-cream-buns",
      "title": "Custard Cream Buns",
      "categories": [
        "baking"
      ],
      "isNew": false,
      "image": "img/custard-cream-buns.jpg",
      "imagePos": "40% 40%",
      "summary": "I got my hands on the viral Custard Cream Spread and I have created something VERY special with it I’m absolutely LOVING getting more creative with my recipes at the minute. I definitely feel like I’m getting braver…",
      "intro": [
        "I got my hands on the viral Custard Cream Spread and I have created something VERY special with it I’m absolutely LOVING getting more creative with my recipes at the minute. I definitely feel like I’m getting braver with what I make and these might just be one of my favourites yet!"
      ],
      "prep": 0,
      "cook": 180,
      "serves": 12,
      "prepLabel": "–",
      "servesUnit": "buns",
      "cookLabel": "About 2–3 hrs incl. proving (estimated)",
      "totalLabel": "About 2–3 hrs incl. proving (estimated)",
      "facts": [
        [
          "Main ingredient",
          "Store-cupboard ingredients"
        ],
        [
          "Meal type",
          "Dessert & Snack"
        ],
        [
          "Cooking method",
          "Oven"
        ],
        [
          "Cuisine",
          "British"
        ],
        [
          "Difficulty",
          "Easy"
        ],
        [
          "Equipment",
          "Mixing bowl, Baking tray"
        ],
        [
          "Dietary",
          "Vegetarian (check individual ingredient labels)"
        ]
      ],
      "tags": [
        "Vegetarian"
      ],
      "ingredients": [
        {
          "group": "",
          "items": [
            [
              null,
              "",
              "For the flour paste"
            ],
            [
              30,
              "g",
              "bread flour"
            ],
            [
              180,
              "ml",
              "water"
            ],
            [
              null,
              "",
              "For the dough"
            ],
            [
              500,
              "g",
              "bread flour"
            ],
            [
              65,
              "g",
              "caster sugar"
            ],
            [
              7,
              "g",
              "fast-action yeast"
            ],
            [
              0.75,
              "tsp",
              "salt"
            ],
            [
              80,
              "ml",
              "warm milk"
            ],
            [
              80,
              "ml",
              "double cream"
            ],
            [
              1,
              "",
              "egg"
            ],
            [
              1,
              "tsp",
              "vanilla paste or vanilla essence"
            ],
            [
              100,
              "g",
              "unsalted soft butter"
            ],
            [
              null,
              "",
              "For the filling"
            ],
            [
              120,
              "g",
              "salted butter, softened"
            ],
            [
              200,
              "g",
              "M&S Custard Cream Spread"
            ],
            [
              25,
              "g",
              "light brown sugar"
            ],
            [
              null,
              "",
              "For the frosting"
            ],
            [
              140,
              "g",
              "soft cheese"
            ],
            [
              60,
              "g",
              "unsalted butter, softened"
            ],
            [
              60,
              "g",
              "icing sugar"
            ],
            [
              100,
              "g",
              "M&S Custard Cream Spread"
            ],
            [
              null,
              "",
              "Custard Cream biscuits, to finish"
            ]
          ]
        }
      ],
      "method": [
        "Add the flour and water for the flour paste to a small pan and cook over a medium heat, stirring until it becomes a thick paste. Leave to cool.",
        "In a large bowl, mix together the bread flour, sugar and yeast. Add the warm milk, double cream, egg, vanilla and cooled flour paste then mix until a dough forms.",
        "Knead for a few minutes, then add the salt and softened butter a little at a time until combined and the dough is soft. Cover and leave to rise for around 1 hour, or until lovely and puffy.",
        "Mix together the softened salted butter, Custard Cream Spread and light brown sugar until you have a spreadable filling.",
        "Roll the dough into a rectangle (around 45cm in length), spread the filling evenly over the top, then roll it up tightly and cut into 12 buns.",
        "Place the buns into a lined baking dish, cover and leave to rise for another hour until nice and puffy.",
        "Drizzle over some cream (optional) and bake at 160°C fan for 30–35 minutes until risen and golden.",
        "Mix together the soft cheese, butter, icing sugar and Custard Cream Spread until smooth, then spread over the buns while they’re still slightly warm.",
        "Finish each bun with a whole Custard Cream biscuit.",
        "And there you have it… CUSTARD CREAM BUNS You saw them here first!",
        "#"
      ],
      "timers": {},
      "tips": [
        [
          "Tip",
          "Allow the buns to cool before adding any topping."
        ]
      ],
      "video": null,
      "keywords": "custard cream buns store cupboard ingredients",
      "article": "<h2>Ingredient substitutions &amp; variations</h2><p>Try vanilla or a little lemon zest.</p><h2>Serving suggestions</h2><p>Serve as a sweet snack.</p><h2>Make ahead</h2><p>Make ahead and allow to cool or set fully before storing in an airtight container.</p><h2>Leftovers</h2><p>Store in an airtight container in the fridge. Enjoy within 3 days.</p><h2>Freezing</h2><p>Freeze individual portions in an airtight container if needed; texture or decoration may change. Defrost in the fridge if perishable, otherwise at room temperature. No reheating needed for cold treats.</p><h2>Frequently asked questions</h2><details><summary>What should I keep in mind when making this?</summary><p>Allow the buns to cool before adding any topping.</p></details><h2>Watch me make it</h2><p>Watch the full recipe video on Instagram: <a href=\"https://www.instagram.com/reel/DdbS71eKULT/\" target=\"_blank\" rel=\"noopener\">Custard Cream Buns on Instagram ↗</a></p>"
    },
    {
      "slug": "no-bake-jammy-oat-bars",
      "title": "No-Bake Jammy Oat Bars",
      "categories": [
        "lunch",
        "baking"
      ],
      "isNew": false,
      "image": null,
      "imagePos": "50% 50%",
      "summary": "I can’t quite believe we’re already on EPISODE 10! These no-bake jammy oat bars are probably one of the easiest recipes we’ve made so far - just 5 ingredients, no baking and perfect for making ahead for lunchboxes!",
      "intro": [
        "I can’t quite believe we’re already on EPISODE 10! These no-bake jammy oat bars are probably one of the easiest recipes we’ve made so far - just 5 ingredients, no baking and perfect for making ahead for lunchboxes!"
      ],
      "prep": 0,
      "cook": 45,
      "serves": 8,
      "prepLabel": "–",
      "servesUnit": "bars",
      "cookLabel": "About 30–45 mins + chilling/setting (estimated)",
      "totalLabel": "About 30–45 mins + chilling/setting (estimated)",
      "facts": [
        [
          "Main ingredient",
          "Store-cupboard ingredients"
        ],
        [
          "Meal type",
          "Lunchbox & Snack"
        ],
        [
          "Cooking method",
          "No-bake"
        ],
        [
          "Cuisine",
          "British"
        ],
        [
          "Difficulty",
          "Easy"
        ],
        [
          "Equipment",
          "Large pan, Chopping board"
        ],
        [
          "Dietary",
          "Vegetarian (check individual ingredient labels)"
        ]
      ],
      "tags": [
        "Freezer-friendly",
        "Make-ahead",
        "Batch cooking",
        "Lunchbox-friendly",
        "Vegetarian"
      ],
      "ingredients": [
        {
          "group": "",
          "items": [
            [
              200,
              "g",
              "rolled oats"
            ],
            [
              70,
              "g",
              "unsalted butter, melted"
            ],
            [
              70,
              "g",
              "maple syrup"
            ],
            [
              0.5,
              "tsp",
              "vanilla extract"
            ],
            [
              [
                100,
                120
              ],
              "g",
              "raspberry jam"
            ]
          ]
        }
      ],
      "method": [
        "Add the oats, melted butter, maple syrup and vanilla to a bowl and mix until everything is really well combined and all the oats are coated.",
        "Add half of the oat mixture to a lined loaf tin and press down really firmly into an even layer.",
        "Spread over the raspberry jam, leaving a small gap around the edges.",
        "Add the remaining oat mixture on top and press down firmly again so the jam is completely covered.",
        "Pop into the fridge for at least 4 hours, or ideally overnight, until nice and firm.",
        "Remove from the tin, slice into bars and enjoy! You can obviously switch up the jam for whatever flavour you fancy too!"
      ],
      "timers": {},
      "tips": [
        [
          "Tip",
          "Press the oat mixture firmly so the bars hold together."
        ]
      ],
      "video": null,
      "keywords": "no bake jammy oat bars store cupboard ingredients",
      "article": "<h2>Ingredient substitutions &amp; variations</h2><p>Try a different jam.</p><h2>Serving suggestions</h2><p>Pack chilled with an ice pack if needed.</p><h2>Make ahead</h2><p>Make ahead and allow to cool or set fully before storing in an airtight container.</p><h2>Leftovers</h2><p>Store in an airtight container in the fridge. Enjoy within 3 days.</p><h2>Freezing</h2><p>Freeze individual portions in an airtight container if needed; texture or decoration may change. Defrost in the fridge if perishable, otherwise at room temperature. No reheating needed for cold treats.</p><h2>Frequently asked questions</h2><details><summary>What should I keep in mind when making this?</summary><p>Press the oat mixture firmly so the bars hold together.</p></details><h2>Watch me make it</h2><p>Watch the full recipe video on Instagram: <a href=\"https://www.instagram.com/reel/DdY58-6CWDd/\" target=\"_blank\" rel=\"noopener\">No-Bake Jammy Oat Bars on Instagram ↗</a></p>"
    },
    {
      "slug": "cottage-pie-boats",
      "title": "Cottage Pie Boats",
      "categories": [
        "dinners"
      ],
      "isNew": false,
      "image": "img/cottage-pie-boats.jpg",
      "imagePos": "50% 55%",
      "summary": "Cottage pie is definitely one of our family favourites but this time I turned it into crispy loaded potato boats to make it a bit more fun for the kids! I also had leftover meat so I’ve got a dinner in the freezer ready…",
      "intro": [
        "Cottage pie is definitely one of our family favourites but this time I turned it into crispy loaded potato boats to make it a bit more fun for the kids! I also had leftover meat so I’ve got a dinner in the freezer ready for a night when I cannot be bothered"
      ],
      "prep": 0,
      "cook": 45,
      "serves": 4,
      "prepLabel": "–",
      "cookLabel": "About 30–45 mins (estimated)",
      "totalLabel": "About 30–45 mins (estimated)",
      "facts": [
        [
          "Main ingredient",
          "Store-cupboard ingredients"
        ],
        [
          "Meal type",
          "Dessert & Snack"
        ],
        [
          "Cooking method",
          "Oven & Hob"
        ],
        [
          "Cuisine",
          "British"
        ],
        [
          "Difficulty",
          "Easy"
        ],
        [
          "Equipment",
          "Large pan, Chopping board"
        ]
      ],
      "tags": [
        "Freezer-friendly",
        "Make-ahead"
      ],
      "ingredients": [
        {
          "group": "",
          "items": [
            [
              4,
              "",
              "baking potatoes"
            ],
            [
              750,
              "g",
              "beef mince"
            ],
            [
              1,
              "",
              "onion"
            ],
            [
              1,
              "",
              "pepper"
            ],
            [
              1,
              "",
              "carrot"
            ],
            [
              [
                2,
                3
              ],
              "",
              "garlic cloves (or garlic purée)"
            ],
            [
              1,
              "tsp",
              "dried thyme"
            ],
            [
              2,
              "tbsp",
              "plain flour"
            ],
            [
              2,
              "tbsp",
              "tomato purée"
            ],
            [
              700,
              "ml",
              "beef stock or broth"
            ],
            [
              1,
              "tbsp",
              "Worcestershire sauce"
            ],
            [
              null,
              "",
              "Gravy granules (if you need to speed it up)"
            ],
            [
              null,
              "",
              "Butter"
            ],
            [
              null,
              "",
              "Grated cheese"
            ]
          ]
        }
      ],
      "method": [
        "Spray the potatoes with a little oil and bake until cooked through (timing depends on potato size) with lovely crispy skins. If you’re also making a bigger cottage pie also get your potatoes boiling for some mash!",
        "Meanwhile soften the onion, pepper and carrot in a little oil.",
        "Add the mince and brown, then add the garlic and thyme.",
        "Stir through the flour and tomato purée and cook for a minute.",
        "Gradually add the beef stock or broth, followed by a generous splash (or multiple ) of Worcestershire sauce.",
        "Leave to simmer until thick and rich. If you’re short on time add some gravy granules to help thicken it.",
        "Cut the baked potatoes in half and scoop out most of the middle.",
        "Fill each potato skin with the cottage pie mixture.",
        "Mash the potato you’ve scooped out with a little butter and grated cheese, then spoon it back on top.",
        "Pop back into the oven at 180°C fan for 10 minutes or until the cheese is golden and melted, then serve! Family dinner SORTED"
      ],
      "timers": {},
      "tips": [
        [
          "Tip",
          "Choose similarly sized potatoes so they cook evenly."
        ]
      ],
      "video": null,
      "keywords": "cottage pie boats store cupboard ingredients",
      "article": "<h2>Ingredient substitutions &amp; variations</h2><p>Use a different melting cheese.</p><h2>Serving suggestions</h2><p>Serve with peas or greens.</p><h2>Make ahead</h2><p>Prepare the ingredients in advance and keep perishable ingredients covered in the fridge until needed.</p><h2>Leftovers</h2><p>Cool promptly, refrigerate and eat within 48 hours. Reheat only once until steaming hot throughout.</p><h2>Freezing</h2><p>Cool cooked portions promptly and freeze in airtight containers if suitable. Defrost in the fridge and reheat until steaming hot.</p><h2>Frequently asked questions</h2><details><summary>What should I keep in mind when making this?</summary><p>Choose similarly sized potatoes so they cook evenly.</p></details><h2>Watch me make it</h2><p>Watch the full recipe video on Instagram: <a href=\"https://www.instagram.com/reel/DdYj7w_igvX/\" target=\"_blank\" rel=\"noopener\">Cottage Pie Boats on Instagram ↗</a></p>"
    },
    {
      "slug": "roasted-tomato-soup",
      "title": "Roasted Tomato Soup",
      "categories": [
        "dinners"
      ],
      "isNew": false,
      "image": null,
      "imagePos": "50% 50%",
      "summary": "Soup season is officially here and we’re starting with an absolute classic This is one of those recipes that makes you wonder why you ever bought tomato soup because it’s so easy to make, tastes absolutely delicious and…",
      "intro": [
        "Soup season is officially here and we’re starting with an absolute classic This is one of those recipes that makes you wonder why you ever bought tomato soup because it’s so easy to make, tastes absolutely delicious and paired with a crispy cheese toastie… perfection"
      ],
      "prep": 0,
      "cook": 45,
      "serves": 4,
      "prepLabel": "–",
      "servesLabel": "4–6",
      "cookLabel": "About 35–45 mins (estimated)",
      "totalLabel": "About 35–45 mins (estimated)",
      "facts": [
        [
          "Main ingredient",
          "Tomato"
        ],
        [
          "Meal type",
          "Dinner"
        ],
        [
          "Cooking method",
          "Oven"
        ],
        [
          "Cuisine",
          "British"
        ],
        [
          "Difficulty",
          "Easy"
        ],
        [
          "Equipment",
          "Blender"
        ],
        [
          "Dietary",
          "Vegetarian (check individual ingredient labels)"
        ]
      ],
      "tags": [
        "Vegetarian"
      ],
      "ingredients": [
        {
          "group": "",
          "items": [
            [
              null,
              "",
              "A mix of tomatoes & baby tomatoes"
            ],
            [
              1,
              "",
              "red onion"
            ],
            [
              1,
              "",
              "white onion"
            ],
            [
              2,
              "",
              "red peppers"
            ],
            [
              1,
              "",
              "whole bulb of garlic"
            ],
            [
              1,
              "tsp",
              "mixed herbs"
            ],
            [
              null,
              "",
              "A good glug of olive oil"
            ],
            [
              150,
              "ml",
              "vegetable stock/broth",
              "Approx"
            ],
            [
              null,
              "",
              "A handful of fresh basil"
            ],
            [
              100,
              "ml",
              "double cream",
              "Approx"
            ],
            [
              null,
              "",
              "Black pepper, to serve"
            ]
          ]
        }
      ],
      "method": [
        "Add the tomatoes, onions and peppers to a large roasting tin. Add the whole bulb of garlic, sprinkle over the mixed herbs and drizzle everything generously with olive oil.",
        "Roast at 180°C fan for around 30 minutes, until everything is lovely and soft and starting to caramelise.",
        "Squeeze the roasted garlic from the bulb and add it to a blender along with all of the roasted vegetables and a handful of fresh basil.",
        "Blend until smooth, gradually adding the vegetable stock/broth until the soup reaches your preferred consistency. I used around 150ml but add more or less depending on how thick you like it.",
        "Pour into a pan and stir through around 100ml double cream. Warm gently if needed.",
        "Serve with an extra drizzle of cream and plenty of black pepper. And I’m sorry but it’s criminal to have tomato soup without a cheese toastie on the side"
      ],
      "timers": {},
      "tips": [
        [
          "Tip",
          "Roast the vegetables until soft before blending."
        ]
      ],
      "video": null,
      "keywords": "roasted tomato soup",
      "article": "<h2>Ingredient substitutions &amp; variations</h2><p>Add extra stock for a thinner soup.</p><h2>Serving suggestions</h2><p>Serve with a cheese toastie.</p><h2>Make ahead</h2><p>Prepare the ingredients in advance and keep perishable ingredients covered in the fridge until needed.</p><h2>Leftovers</h2><p>Cool promptly, refrigerate and eat within 48 hours. Reheat only once until steaming hot throughout.</p><h2>Freezing</h2><p>Cool cooked portions promptly and freeze in airtight containers if suitable. Defrost in the fridge and reheat until steaming hot.</p><h2>Frequently asked questions</h2><details><summary>What should I keep in mind when making this?</summary><p>Roast the vegetables until soft before blending.</p></details><h2>Watch me make it</h2><p>Watch the full recipe video on Instagram: <a href=\"https://www.instagram.com/reel/DdWWP2vi-BH/\" target=\"_blank\" rel=\"noopener\">Roasted Tomato Soup on Instagram ↗</a></p>"
    },
    {
      "slug": "chicken-bacon-gravy-plait",
      "title": "Chicken & Bacon Gravy Plait",
      "categories": [
        "dinners"
      ],
      "isNew": false,
      "image": "img/chicken-bacon-plait.jpg",
      "imagePos": "45% 35%",
      "summary": "You know those recipes you make once and instantly know they’re going to become a family favourite? Well, this chicken & bacon gravy plait is definitely one of those! Crispy golden puff pastry filled with chicken…",
      "intro": [
        "You know those recipes you make once and instantly know they’re going to become a family favourite? Well, this chicken & bacon gravy plait is definitely one of those! Crispy golden puff pastry filled with chicken, bacon, veggies and the most delicious thick gravy… to say this is to die for is an understatement"
      ],
      "prep": 0,
      "cook": 45,
      "serves": 4,
      "prepLabel": "–",
      "cookLabel": "About 30–45 mins (estimated)",
      "totalLabel": "About 30–45 mins (estimated)",
      "facts": [
        [
          "Main ingredient",
          "Chicken & bacon"
        ],
        [
          "Meal type",
          "Dinner"
        ],
        [
          "Cooking method",
          "Oven"
        ],
        [
          "Cuisine",
          "British"
        ],
        [
          "Difficulty",
          "Easy"
        ],
        [
          "Equipment",
          "Large pan, Chopping board"
        ]
      ],
      "tags": [],
      "ingredients": [
        {
          "group": "",
          "items": [
            [
              1,
              "",
              "roll ready-rolled puff pastry"
            ],
            [
              2,
              "",
              "large chicken breasts"
            ],
            [
              3,
              "",
              "smoked back bacon rashers, fat trimmed"
            ],
            [
              1,
              "",
              "white onion"
            ],
            [
              1,
              "",
              "carrot"
            ],
            [
              null,
              "",
              "Garlic (cloves or purée)"
            ],
            [
              1,
              "tsp",
              "thyme"
            ],
            [
              1,
              "tbsp",
              "lain flour"
            ],
            [
              null,
              "",
              "Chicken broth/stock"
            ],
            [
              null,
              "",
              "A little thick gravy"
            ],
            [
              1,
              "",
              "egg, for brushing"
            ]
          ]
        }
      ],
      "method": [
        "Finely dice the onion and carrot and add to a pan with a little oil. Cook for around 5–6 minutes until they start to soften.",
        "Add the bacon and cook until it starts to colour.",
        "Add the garlic and thyme, followed by the chicken, which I chopped into really small pieces so you get a bit of everything in every slice.",
        "Once the chicken is cooked sprinkle over the plain flour and stir everything together for 1–2 minutes.",
        "Gradually pour in the chicken broth, stirring as you go, and let it bubble away until you have a really thick gravy.",
        "Add a little dribble of thick gravy into the pie mixture, give it a stir and then leave the filling to cool completely.",
        "Unroll the puff pastry and spoon the filling in a line down the middle. Cut diagonal strips down either side and alternate folding them over the filling to create the plait.",
        "Brush with beaten egg and bake at 200°C fan for around 25 minutes, or until puffed and beautifully golden.",
        "Leave to rest for 5 minutes before slicing. Proper comfort food and one I already know we’ll be making on repeat"
      ],
      "timers": {},
      "tips": [
        [
          "Tip",
          "Cool the filling before adding it to the pastry."
        ]
      ],
      "video": null,
      "keywords": "chicken bacon gravy plait",
      "article": "<h2>Ingredient substitutions &amp; variations</h2><p>Try leftover cooked chicken where suitable.</p><h2>Serving suggestions</h2><p>Serve with mash and vegetables.</p><h2>Make ahead</h2><p>Prepare the ingredients in advance and keep perishable ingredients covered in the fridge until needed.</p><h2>Leftovers</h2><p>Cool promptly, refrigerate and eat within 48 hours. Reheat only once until steaming hot throughout.</p><h2>Freezing</h2><p>Cool cooked portions promptly and freeze in airtight containers if suitable. Defrost in the fridge and reheat until steaming hot.</p><h2>Frequently asked questions</h2><details><summary>What should I keep in mind when making this?</summary><p>Cool the filling before adding it to the pastry.</p></details><h2>Watch me make it</h2><p>Watch the full recipe video on Instagram: <a href=\"https://www.instagram.com/reel/DdUzbDjC63g/\" target=\"_blank\" rel=\"noopener\">Chicken & Bacon Gravy Plait on Instagram ↗</a></p>"
    },
    {
      "slug": "sausage-casserole",
      "title": "Sausage Casserole",
      "categories": [
        "dinners"
      ],
      "isNew": false,
      "image": null,
      "imagePos": "50% 50%",
      "summary": "You know those recipes you make on repeat, everyone enjoys and you KNOW you can rely on when you’re stuck on what to make for dinner? Well, this sausage casserole is definitely one of ours! It’s perfect now the…",
      "intro": [
        "You know those recipes you make on repeat, everyone enjoys and you KNOW you can rely on when you’re stuck on what to make for dinner? Well, this sausage casserole is definitely one of ours! It’s perfect now the weather’s getting a little colder & we’re heading into the autumn."
      ],
      "prep": 0,
      "cook": 45,
      "serves": 4,
      "prepLabel": "–",
      "servesLabel": "4–6",
      "cookLabel": "About 30–45 mins (estimated)",
      "totalLabel": "About 30–45 mins (estimated)",
      "facts": [
        [
          "Main ingredient",
          "Pork"
        ],
        [
          "Meal type",
          "Dinner"
        ],
        [
          "Cooking method",
          "Air fryer & Hob"
        ],
        [
          "Cuisine",
          "British"
        ],
        [
          "Difficulty",
          "Easy"
        ],
        [
          "Equipment",
          "Air fryer"
        ]
      ],
      "tags": [],
      "ingredients": [
        {
          "group": "",
          "items": [
            [
              8,
              "",
              "sausages"
            ],
            [
              6,
              "",
              "smoked bacon rashers or pancetta"
            ],
            [
              1,
              "",
              "onion"
            ],
            [
              1,
              "",
              "pepper"
            ],
            [
              [
                2,
                3
              ],
              "",
              "garlic cloves (or garlic purée)"
            ],
            [
              1,
              "tsp",
              "smoked paprika"
            ],
            [
              1,
              "tsp",
              "mixed herbs"
            ],
            [
              1,
              "tsp",
              "dried thyme (or a few fresh thyme sprigs)"
            ],
            [
              2,
              "tbsp",
              "tomato purée"
            ],
            [
              null,
              "",
              "Chicken stock (I used 2 bone broth cubes just because I like to be extra)"
            ],
            [
              400,
              "g",
              "passata"
            ],
            [
              300,
              "ml",
              "water",
              "Approx."
            ],
            [
              1,
              "tbsp",
              "Worcestershire sauce"
            ],
            [
              1,
              "tbsp",
              "dark brown sugar"
            ],
            [
              2,
              "",
              "bay leaves"
            ],
            [
              1,
              "jar",
              "/can butter beans"
            ],
            [
              null,
              "",
              "Gravy granules (optional, to thicken)"
            ]
          ]
        }
      ],
      "method": [
        "Cook the sausages in the air fryer until nicely browned.",
        "Meanwhile, add the onion and pepper to a large pan and cook until they start to soften, then add the bacon and cook through.",
        "Add the garlic, smoked paprika, mixed herbs and thyme, followed by the tomato purée, and give everything a good stir.",
        "Pour in the chicken stock and passata. Fill the empty passata jar with approx. 300ml water, give it a good shake to get every last bit out and add that too.",
        "Add the Worcestershire sauce, brown sugar and bay leaves, then add the cooked sausages and drained butter beans.",
        "Pop the lid on and simmer for around 20 minutes, giving it a stir every now and then. You can leave it longer if you have the time!",
        "Remove the lid and cook for another 5–10 minutes to let the sauce reduce and thicken. If you’re short on time, a little sprinkle of gravy granules will do the job. We LOVE ours with creamy mash and veggies but it also works really well with rice or some crusty bread"
      ],
      "timers": {},
      "tips": [
        [
          "Tip",
          "Simmer until the sauce is rich and the sausages are cooked through."
        ]
      ],
      "video": null,
      "keywords": "sausage casserole pork",
      "article": "<h2>Ingredient substitutions &amp; variations</h2><p>Use your favourite sausages.</p><h2>Serving suggestions</h2><p>Serve with mash or crusty bread.</p><h2>Make ahead</h2><p>Prepare the ingredients in advance and keep perishable ingredients covered in the fridge until needed.</p><h2>Leftovers</h2><p>Cool promptly, refrigerate and eat within 48 hours. Reheat only once until steaming hot throughout.</p><h2>Freezing</h2><p>Cool cooked portions promptly and freeze in airtight containers if suitable. Defrost in the fridge and reheat until steaming hot.</p><h2>Frequently asked questions</h2><details><summary>What should I keep in mind when making this?</summary><p>Simmer until the sauce is rich and the sausages are cooked through.</p></details><h2>Watch me make it</h2><p>Watch the full recipe video on Instagram: <a href=\"https://www.instagram.com/reel/DdQlUOMqeEd/\" target=\"_blank\" rel=\"noopener\">Sausage Casserole on Instagram ↗</a></p>"
    },
    {
      "slug": "gingerbread-white-chocolate-cookies",
      "title": "Gingerbread & White Chocolate Cookies (M&S-Inspired)",
      "categories": [
        "festive",
        "baking"
      ],
      "isNew": false,
      "image": "img/gingerbread-cookies.jpg",
      "imagePos": "50% 50%",
      "summary": "M&S Gingerbread & White Chocolate Cookies… but homemade If you love the M&S ones, you NEED to try making these at home. Soft and chewy in the middle, packed with white chocolate, little chunks of fudge and that perfect…",
      "intro": [
        "M&S Gingerbread & White Chocolate Cookies… but homemade If you love the M&S ones, you NEED to try making these at home. Soft and chewy in the middle, packed with white chocolate, little chunks of fudge and that perfect gingerbread flavour"
      ],
      "prep": 0,
      "cook": 45,
      "serves": 10,
      "prepLabel": "–",
      "servesUnit": "cookies",
      "cookLabel": "About 30–45 mins + chilling/setting (estimated)",
      "totalLabel": "About 30–45 mins + chilling/setting (estimated)",
      "facts": [
        [
          "Main ingredient",
          "Chocolate"
        ],
        [
          "Meal type",
          "Dessert & Snack"
        ],
        [
          "Cooking method",
          "Oven"
        ],
        [
          "Cuisine",
          "British"
        ],
        [
          "Difficulty",
          "Easy"
        ],
        [
          "Equipment",
          "Mixing bowl, Baking tray"
        ],
        [
          "Dietary",
          "Vegetarian (check individual ingredient labels)"
        ]
      ],
      "tags": [
        "Vegetarian"
      ],
      "ingredients": [
        {
          "group": "",
          "items": [
            [
              125,
              "g",
              "salted butter"
            ],
            [
              100,
              "g",
              "dark brown sugar"
            ],
            [
              75,
              "g",
              "caster sugar"
            ],
            [
              1,
              "tbsp",
              "black treacle"
            ],
            [
              2,
              "",
              "egg yolks"
            ],
            [
              230,
              "g",
              "plain flour"
            ],
            [
              20,
              "g",
              "cornflour"
            ],
            [
              0.5,
              "tsp",
              "baking powder"
            ],
            [
              0.5,
              "tsp",
              "bicarbonate of soda"
            ],
            [
              2,
              "tsp",
              "ground ginger"
            ],
            [
              150,
              "g",
              "white chocolate"
            ],
            [
              75,
              "g",
              "soft salted caramel fudge"
            ]
          ]
        }
      ],
      "method": [
        "Cream together the butter, dark brown sugar and caster sugar until combined.",
        "Add the egg yolks and black treacle and beat again.",
        "Add the plain flour, cornflour, baking powder, bicarbonate of soda and ground ginger and mix until a cookie dough forms.",
        "Fold through around 125g of the white chocolate and 60g of the fudge, keeping the rest back for the tops.",
        "Divide into 10 cookie dough balls, keeping them nice and tall rather than flattening them, then chill for at least 1 hour.",
        "Bake at 170°C fan for 10–12 minutes. They’ll still look soft when they come out — that’s exactly what you want!",
        "Give the tray a little tap/drop on the worktop, then press the remaining white chocolate and fudge into the tops while they’re still warm.",
        "Leave them on the tray for around 10 minutes to firm up before moving them."
      ],
      "timers": {},
      "tips": [
        [
          "Tip",
          "Leave space between cookies on the tray."
        ]
      ],
      "video": null,
      "keywords": "gingerbread white chocolate cookies m s inspired",
      "article": "<h2>Ingredient substitutions &amp; variations</h2><p>Try dark chocolate instead of white chocolate.</p><h2>Serving suggestions</h2><p>Serve with a cup of tea.</p><h2>Make ahead</h2><p>Make ahead and allow to cool or set fully before storing in an airtight container.</p><h2>Leftovers</h2><p>Store in an airtight container in a cool, dry place; refrigerate if topped with perishable frosting. Enjoy within 3 days.</p><h2>Freezing</h2><p>Freeze individual portions in an airtight container if needed; texture or decoration may change. Defrost in the fridge if perishable, otherwise at room temperature. No reheating needed for cold treats.</p><h2>Frequently asked questions</h2><details><summary>What should I keep in mind when making this?</summary><p>Leave space between cookies on the tray.</p></details><h2>Watch me make it</h2><p>Watch the full recipe video on Instagram: <a href=\"https://www.instagram.com/reel/DdLWaMBCKbG/\" target=\"_blank\" rel=\"noopener\">Gingerbread & White Chocolate Cookies (M&S-Inspired) on Instagram ↗</a></p>"
    },
    {
      "slug": "easy-homemade-focaccia",
      "title": "Easy Homemade Focaccia",
      "categories": [
        "baking",
        "dinners"
      ],
      "isNew": false,
      "image": "img/focaccia.jpg",
      "imagePos": "50% 50%",
      "summary": "This focaccia is one of the easiest breads to make. It’s delicious dipped in olive oil & balsamic vinegar, with soups, made into a sandwich or just eaten straight away (which is what mostly happens in our house ).",
      "intro": [
        "This focaccia is one of the easiest breads to make. It’s delicious dipped in olive oil & balsamic vinegar, with soups, made into a sandwich or just eaten straight away (which is what mostly happens in our house )."
      ],
      "prep": 0,
      "cook": 180,
      "serves": 4,
      "prepLabel": "–",
      "cookLabel": "About 2–3 hrs incl. proving (estimated)",
      "totalLabel": "About 2–3 hrs incl. proving (estimated)",
      "facts": [
        [
          "Main ingredient",
          "Flour"
        ],
        [
          "Meal type",
          "Dessert & Snack"
        ],
        [
          "Cooking method",
          "Oven"
        ],
        [
          "Cuisine",
          "Italian-inspired"
        ],
        [
          "Difficulty",
          "Easy"
        ],
        [
          "Equipment",
          "Baking tray"
        ],
        [
          "Dietary",
          "Vegetarian (check individual ingredient labels)"
        ]
      ],
      "tags": [
        "Vegetarian"
      ],
      "ingredients": [
        {
          "group": "",
          "items": [
            [
              500,
              "g",
              "white bread flour"
            ],
            [
              400,
              "ml",
              "warm water"
            ],
            [
              1,
              "tbsp",
              "olive oil"
            ],
            [
              7,
              "g",
              "instant yeast"
            ],
            [
              1,
              "tsp",
              "sugar"
            ],
            [
              2,
              "tsp",
              "salt"
            ],
            [
              null,
              "",
              "Extra olive oil (for the tray & drizzling)"
            ],
            [
              null,
              "",
              "Your choice of toppings…"
            ],
            [
              null,
              "",
              "I did one with sea salt & rosemary and another with jalapeños, cheddar and mozzarella"
            ],
            [
              null,
              "",
              "Other toppings you can use: olives, peppers, onions, pizza sauce, garlic butter etc"
            ]
          ]
        }
      ],
      "method": [
        "In a bowl whisk together the warm water, olive oil, sugar and yeast. Add the flour and salt and mix until a sticky dough forms. Cover and rest for 15 minutes.",
        "Do your first stretch and fold (like I show in the video) about around the bowl about 8-10 times. Cover and rest again for 15 minutes.",
        "Repeat the stretch and folds and then cover and this time leave to prove for 1–1.5 hours.",
        "Line a baking tray with parchment paper and drizzle over a generous amount of olive oil.",
        "Tip the dough into the tray and gently fold it like in the video (fold the ends into the middle and then flip over). Cover and leave to prove again for 1–1.5 hours.",
        "Preheat your oven to 220°C fan and place the rack in the lowest position.",
        "Spread the dough to the edges, dimple with your fingers, drizzle over more olive oil and add your toppings. Finish with sea salt.",
        "Bake for 20-25 minutes on the lowest rack until golden with a crispy base.",
        "Leave to cool for about 15 minutes & then slice and enjoy."
      ],
      "timers": {},
      "tips": [
        [
          "Tip",
          "Allow the dough to rise until visibly puffy."
        ]
      ],
      "video": null,
      "keywords": "easy homemade focaccia flour",
      "article": "<h2>Ingredient substitutions &amp; variations</h2><p>Try rosemary or other toppings.</p><h2>Serving suggestions</h2><p>Serve with soup or use for sandwiches.</p><h2>Make ahead</h2><p>Make ahead and allow to cool or set fully before storing in an airtight container.</p><h2>Leftovers</h2><p>Store in an airtight container in a cool, dry place; refrigerate if topped with perishable frosting. Enjoy within 3 days.</p><h2>Freezing</h2><p>Freeze individual portions in an airtight container if needed; texture or decoration may change. Defrost in the fridge if perishable, otherwise at room temperature. No reheating needed for cold treats.</p><h2>Frequently asked questions</h2><details><summary>What should I keep in mind when making this?</summary><p>Allow the dough to rise until visibly puffy.</p></details><h2>Watch me make it</h2><p>Watch the full recipe video on Instagram: <a href=\"https://www.instagram.com/reel/DdKTTTciV14/\" target=\"_blank\" rel=\"noopener\">Easy Homemade Focaccia on Instagram ↗</a></p>"
    },
    {
      "slug": "homemade-baked-chicken-nuggets",
      "title": "Homemade Baked Chicken Nuggets",
      "categories": [
        "lunch",
        "baking"
      ],
      "isNew": false,
      "image": "img/amy-chicken-nuggets.jpg",
      "imagePos": "50% 30%",
      "summary": "Today we’re making homemade baked chicken nuggets and these are so simple but so good! Crispy on the outside, juicy in the middle and no frying needed Make a big batch and pop some in the freezer for another day!",
      "intro": [
        "Today we’re making homemade baked chicken nuggets and these are so simple but so good! Crispy on the outside, juicy in the middle and no frying needed Make a big batch and pop some in the freezer for another day!"
      ],
      "prep": 0,
      "cook": 45,
      "serves": 18,
      "prepLabel": "–",
      "servesUnit": "nuggets",
      "cookLabel": "About 30–45 mins (estimated)",
      "totalLabel": "About 30–45 mins (estimated)",
      "facts": [
        [
          "Main ingredient",
          "Chicken"
        ],
        [
          "Meal type",
          "Lunchbox & Snack"
        ],
        [
          "Cooking method",
          "Oven & Hob"
        ],
        [
          "Cuisine",
          "British"
        ],
        [
          "Difficulty",
          "Easy"
        ],
        [
          "Equipment",
          "Baking tray, Frying pan"
        ]
      ],
      "tags": [
        "Freezer-friendly",
        "Make-ahead",
        "Batch cooking",
        "Lunchbox-friendly"
      ],
      "ingredients": [
        {
          "group": "",
          "items": [
            [
              2,
              "",
              "chicken breasts"
            ],
            [
              1,
              "",
              "egg"
            ],
            [
              null,
              "",
              "Panko breadcrumbs"
            ],
            [
              1,
              "tsp",
              "paprika"
            ],
            [
              1,
              "tsp",
              "garlic granules"
            ],
            [
              null,
              "",
              "A little oil for toasting"
            ],
            [
              null,
              "",
              "Spray oil"
            ],
            [
              null,
              "",
              "Salt & pepper"
            ]
          ]
        }
      ],
      "method": [
        "Take your chicken out of the fridge around 15 minutes before you start to take the chill off (this helps to make them nice and juicy when you cook them).",
        "Add the panko breadcrumbs to a frying pan with a little oil and toast until lovely and golden.",
        "Season the breadcrumbs with paprika, garlic granules, salt and pepper.",
        "Cut the chicken into strips or nugget-sized pieces.",
        "Dip each piece into beaten egg, then into the seasoned panko, pressing the breadcrumbs on so they’re well coated.",
        "Place onto a baking tray or rack and lightly spray with oil.",
        "Bake at 200°C fan for 12–14 minutes, turning halfway, until golden and the chicken is cooked through. Perfect for lunchboxes, easy dinners or straight into the freezer for another day"
      ],
      "timers": {},
      "tips": [
        [
          "Tip",
          "Make the nuggets a similar size for even cooking."
        ]
      ],
      "video": null,
      "keywords": "homemade baked chicken nuggets",
      "article": "<h2>Ingredient substitutions &amp; variations</h2><p>Try a different mild seasoning.</p><h2>Serving suggestions</h2><p>Serve with a dip and vegetables.</p><h2>Make ahead</h2><p>Prepare the ingredients in advance and keep perishable ingredients covered in the fridge until needed.</p><h2>Leftovers</h2><p>Cool promptly, refrigerate and eat within 48 hours. Reheat only once until steaming hot throughout.</p><h2>Freezing</h2><p>Cool cooked portions promptly and freeze in airtight containers if suitable. Defrost in the fridge and reheat until steaming hot.</p><h2>Frequently asked questions</h2><details><summary>What should I keep in mind when making this?</summary><p>Make the nuggets a similar size for even cooking.</p></details><h2>Watch me make it</h2><p>Watch the full recipe video on Instagram: <a href=\"https://www.instagram.com/reel/DdJjwWUiRgr/\" target=\"_blank\" rel=\"noopener\">Homemade Baked Chicken Nuggets on Instagram ↗</a></p>"
    },
    {
      "slug": "lemon-blueberry-mini-muffins",
      "title": "Lemon & Blueberry Mini Muffins",
      "categories": [
        "lunch",
        "baking"
      ],
      "isNew": false,
      "image": "img/blueberry-muffins.jpg",
      "imagePos": "50% 50%",
      "summary": "Today we’re making these easy lemon & blueberry mini muffins! They’re soft, fluffy, freezer-friendly and don’t contain any refined sugar!",
      "intro": [
        "Today we’re making these easy lemon & blueberry mini muffins! They’re soft, fluffy, freezer-friendly and don’t contain any refined sugar!"
      ],
      "prep": 0,
      "cook": 45,
      "serves": 24,
      "prepLabel": "–",
      "servesUnit": "mini muffins",
      "cookLabel": "About 30–45 mins + chilling/setting (estimated)",
      "totalLabel": "About 30–45 mins + chilling/setting (estimated)",
      "facts": [
        [
          "Main ingredient",
          "Lemon & blueberry"
        ],
        [
          "Meal type",
          "Lunchbox & Snack"
        ],
        [
          "Cooking method",
          "Oven"
        ],
        [
          "Cuisine",
          "British"
        ],
        [
          "Difficulty",
          "Easy"
        ],
        [
          "Equipment",
          "Muffin tin"
        ],
        [
          "Dietary",
          "Vegetarian (check individual ingredient labels)"
        ]
      ],
      "tags": [
        "Freezer-friendly",
        "Make-ahead",
        "Batch cooking",
        "Lunchbox-friendly",
        "Vegetarian"
      ],
      "ingredients": [
        {
          "group": "",
          "items": [
            [
              2,
              "",
              "ripe bananas"
            ],
            [
              2,
              "",
              "eggs"
            ],
            [
              60,
              "ml",
              "maple syrup"
            ],
            [
              120,
              "g",
              "Greek yoghurt"
            ],
            [
              20,
              "ml",
              "olive oil"
            ],
            [
              1,
              "tsp",
              "vanilla extract"
            ],
            [
              null,
              "",
              "Zest of 1 lemon"
            ],
            [
              100,
              "g",
              "oats"
            ],
            [
              120,
              "g",
              "plain flour"
            ],
            [
              1,
              "tsp",
              "baking powder"
            ],
            [
              0.5,
              "tsp",
              "bicarbonate of soda"
            ],
            [
              120,
              "g",
              "blueberries"
            ]
          ]
        }
      ],
      "method": [
        "Preheat the oven to 200°C fan and line a mini muffin tin with mini muffin cases.",
        "Mash the bananas in a large bowl, then add the eggs, maple syrup, Greek yoghurt, olive oil and vanilla and mix until combined.",
        "Add the oats, flour, baking powder and bicarbonate of soda and fold everything together until just combined (don’t over mix)",
        "Add the lemon zest, then gently fold through most of the blueberries, saving enough to top each muffin.",
        "Leave the batter to rest for around 15 minutes.",
        "Spoon the mixture into your mini muffin cases and pop a blueberry on top of each.",
        "Bake at 200°C fan for 5 minutes then without opening the oven, reduce the temperature to 180°C fan and bake for another 7-10 minutes, until risen and lightly golden.",
        "Leave to cool for a few minutes before transferring to a wire rack to cool completely. Perfect for popping into lunchboxes and they’re freezer-friendly too Just freeze once completely cool and take them out as and when you need them!"
      ],
      "timers": {},
      "tips": [
        [
          "Tip",
          "Avoid overmixing the muffin batter."
        ]
      ],
      "video": null,
      "keywords": "lemon blueberry mini muffins",
      "article": "<h2>Ingredient substitutions &amp; variations</h2><p>Try raspberries instead of blueberries.</p><h2>Serving suggestions</h2><p>Pack in lunchboxes or serve as a snack.</p><h2>Make ahead</h2><p>Make ahead and allow to cool or set fully before storing in an airtight container.</p><h2>Leftovers</h2><p>Store in an airtight container in a cool, dry place; refrigerate if topped with perishable frosting. Enjoy within 3 days.</p><h2>Freezing</h2><p>Freeze individual portions in an airtight container if needed; texture or decoration may change. Defrost in the fridge if perishable, otherwise at room temperature. No reheating needed for cold treats.</p><h2>Frequently asked questions</h2><details><summary>What should I keep in mind when making this?</summary><p>Avoid overmixing the muffin batter.</p></details><h2>Watch me make it</h2><p>Watch the full recipe video on Instagram: <a href=\"https://www.instagram.com/reel/Dc8DaXvKDon/\" target=\"_blank\" rel=\"noopener\">Lemon & Blueberry Mini Muffins on Instagram ↗</a></p>"
    },
    {
      "slug": "honey-glazed-ham",
      "title": "Honey Glazed Ham",
      "categories": [
        "lunch"
      ],
      "isNew": false,
      "image": "img/honey-glazed-ham.jpg",
      "imagePos": "50% 50%",
      "summary": "Today we’re making our own honey glazed ham and this one is SUCH a good little money-saving hack because have you SEEN the price of those little packets of ham lately?! It’s so easy to make, tastes delicious and you get…",
      "intro": [
        "Today we’re making our own honey glazed ham and this one is SUCH a good little money-saving hack because have you SEEN the price of those little packets of ham lately?! It’s so easy to make, tastes delicious and you get loads from one joint! My kids love it in sandwiches or just sliced up on the side of their lunch to pick at"
      ],
      "prep": 0,
      "cook": 45,
      "serves": 4,
      "prepLabel": "–",
      "servesLabel": "4–6",
      "cookLabel": "About 30–45 mins (estimated)",
      "totalLabel": "About 30–45 mins (estimated)",
      "facts": [
        [
          "Main ingredient",
          "Pork"
        ],
        [
          "Meal type",
          "Lunchbox & Snack"
        ],
        [
          "Cooking method",
          "Air fryer & Hob"
        ],
        [
          "Cuisine",
          "British"
        ],
        [
          "Difficulty",
          "Easy"
        ],
        [
          "Equipment",
          "Air fryer, Saucepan"
        ]
      ],
      "tags": [
        "Freezer-friendly",
        "Make-ahead",
        "Budget-friendly",
        "Batch cooking",
        "Lunchbox-friendly"
      ],
      "ingredients": [
        {
          "group": "For the ham",
          "items": [
            [
              1,
              "",
              "unsmoked gammon joint"
            ],
            [
              1,
              "",
              "onion"
            ],
            [
              2,
              "",
              "carrots"
            ],
            [
              1,
              "",
              "celery stick"
            ],
            [
              2,
              "",
              "bay leaves"
            ],
            [
              null,
              "",
              "Handful of peppercorns"
            ]
          ]
        },
        {
          "group": "For the honey glaze",
          "items": [
            [
              4,
              "tbsp",
              "runny honey"
            ],
            [
              1,
              "tbsp",
              "soy sauce"
            ],
            [
              1.5,
              "tbsp",
              "brown sugar"
            ],
            [
              1,
              "tsp",
              "white wine vinegar"
            ],
            [
              null,
              "",
              "Squeeze of garlic purée or garlic granules"
            ]
          ]
        }
      ],
      "method": [
        "Add the gammon joint to a large saucepan with the onion, carrots, celery, bay leaves and peppercorns.",
        "Cover with water, bring to the boil, then reduce to a simmer and cook for around 20 minutes per 500g.",
        "Meanwhile, mix together the honey, soy sauce, brown sugar, white wine vinegar and garlic to make the glaze.",
        "Once the gammon is cooked, remove it from the pan and brush generously all over with the glaze.",
        "Pop into the air fryer at 180°C for 10-15 minutes until sticky and caramelised, brushing with another layer of glaze halfway through.",
        "Leave to cool completely before slicing nice and thin (or butcher it pretty terribly like me lol).",
        "Store in the fridge ready for sandwiches, toasties or to add straight into lunchboxes. Such an easy swap if you’re making packed lunches every week and those little savings soon add up!"
      ],
      "timers": {},
      "tips": [
        [
          "Tip",
          "Keep an eye on the glaze so it does not burn."
        ]
      ],
      "video": null,
      "keywords": "honey glazed ham pork",
      "article": "<h2>Ingredient substitutions &amp; variations</h2><p>Adjust the glaze sweetness to taste.</p><h2>Serving suggestions</h2><p>Serve with roast vegetables or in sandwiches.</p><h2>Make ahead</h2><p>Prepare the ingredients in advance and keep perishable ingredients covered in the fridge until needed.</p><h2>Leftovers</h2><p>Cool promptly, refrigerate and eat within 48 hours. Reheat only once until steaming hot throughout.</p><h2>Freezing</h2><p>Cool cooked portions promptly and freeze in airtight containers if suitable. Defrost in the fridge and reheat until steaming hot.</p><h2>Frequently asked questions</h2><details><summary>What should I keep in mind when making this?</summary><p>Keep an eye on the glaze so it does not burn.</p></details><h2>Watch me make it</h2><p>Watch the full recipe video on Instagram: <a href=\"https://www.instagram.com/reel/Dc0QMBgi9AB/\" target=\"_blank\" rel=\"noopener\">Honey Glazed Ham on Instagram ↗</a></p>"
    },
    {
      "slug": "two-ingredient-pretzel-bites-two-ways",
      "title": "Two-Ingredient Pretzel Bites Two Ways",
      "categories": [
        "lunch",
        "baking"
      ],
      "isNew": false,
      "image": null,
      "imagePos": "50% 50%",
      "summary": "Today we’re making these so easy 2 ingredient pretzel bites and I couldn’t decide between sweet or savoury… so ofc I made both The kids absolutely LOVED both!",
      "intro": [
        "Today we’re making these so easy 2 ingredient pretzel bites and I couldn’t decide between sweet or savoury… so ofc I made both The kids absolutely LOVED both!"
      ],
      "prep": 0,
      "cook": 45,
      "serves": 40,
      "prepLabel": "–",
      "servesUnit": "bites",
      "cookLabel": "About 30–45 mins (estimated)",
      "totalLabel": "About 30–45 mins (estimated)",
      "facts": [
        [
          "Main ingredient",
          "Store-cupboard ingredients"
        ],
        [
          "Meal type",
          "Lunchbox & Snack"
        ],
        [
          "Cooking method",
          "Oven"
        ],
        [
          "Cuisine",
          "British"
        ],
        [
          "Difficulty",
          "Easy"
        ],
        [
          "Equipment",
          "Baking tray"
        ]
      ],
      "tags": [
        "Freezer-friendly",
        "Make-ahead",
        "Batch cooking",
        "Lunchbox-friendly"
      ],
      "ingredients": [
        {
          "group": "For the dough",
          "items": [
            [
              180,
              "g",
              "Greek yoghurt"
            ],
            [
              150,
              "g",
              "self-raising flour"
            ],
            [
              1,
              "",
              "egg to brush before baking"
            ]
          ]
        },
        {
          "group": "For the bicarbonate of soda bath",
          "items": [
            [
              300,
              "ml",
              "boiling water",
              "Approx"
            ],
            [
              1,
              "tbsp",
              "Bicarbonate of soda"
            ]
          ]
        },
        {
          "group": "For the cinnamon-sugar bites",
          "items": [
            [
              30,
              "g",
              "melted butter"
            ],
            [
              50,
              "g",
              "granulated sugar"
            ],
            [
              1,
              "tsp",
              "ground cinnamon"
            ]
          ]
        }
      ],
      "method": [
        "Preheat the oven to 180°C fan and line a large baking tray with baking paper.",
        "Mix the Greek yoghurt and self-raising flour together until a dough forms.",
        "Knead the dough for a few minutes until smooth, then roll it into long sausage shapes and cut into bite-sized pieces.",
        "Mix the boiling water and bicarbonate of soda together in a bowl, then carefully dip each piece of dough into the mixture for 20-30 seconds.",
        "Transfer the bites to your lined baking tray.",
        "For the savoury ones, brush with beaten egg and sprinkle generously with grated cheese.",
        "Bake until puffed up and golden approx 15-20 mins.",
        "For the sweet ones, leave them plain before baking. As soon as they come out of the oven, dip them in melted butter before tossing them in cinnamon sugar. Two completely different lunchbox snacks from one ridiculously easy dough"
      ],
      "timers": {},
      "tips": [
        [
          "Tip",
          "Cut the dough into evenly sized bites."
        ]
      ],
      "video": null,
      "keywords": "two ingredient pretzel bites ways store cupboard ingredients",
      "article": "<h2>Ingredient substitutions &amp; variations</h2><p>Try either of the toppings in the recipe.</p><h2>Serving suggestions</h2><p>Serve as a snack or lunchbox filler.</p><h2>Make ahead</h2><p>Make ahead and allow to cool or set fully before storing in an airtight container.</p><h2>Leftovers</h2><p>Store in an airtight container in a cool, dry place; refrigerate if topped with perishable frosting. Enjoy within 3 days.</p><h2>Freezing</h2><p>Freeze individual portions in an airtight container if needed; texture or decoration may change. Defrost in the fridge if perishable, otherwise at room temperature. No reheating needed for cold treats.</p><h2>Frequently asked questions</h2><details><summary>What should I keep in mind when making this?</summary><p>Cut the dough into evenly sized bites.</p></details><h2>Watch me make it</h2><p>Watch the full recipe video on Instagram: <a href=\"https://www.instagram.com/reel/DcttYIrCJNR/\" target=\"_blank\" rel=\"noopener\">Two-Ingredient Pretzel Bites Two Ways on Instagram ↗</a></p>"
    },
    {
      "slug": "one-pan-cheesy-beef-pasta",
      "title": "One Pan Cheesy Beef Pasta",
      "categories": [
        "dinners",
        "onepan"
      ],
      "isNew": false,
      "image": null,
      "imagePos": "50% 50%",
      "summary": "An easy, creamy, cheesy dinner all made in one pan This was our new dinner of the week and while it wasn’t a 10/10 all round Adalie absolutely loved it and Colby still ate some, so I’m taking that as a win!",
      "intro": [
        "An easy, creamy, cheesy dinner all made in one pan This was our new dinner of the week and while it wasn’t a 10/10 all round Adalie absolutely loved it and Colby still ate some, so I’m taking that as a win!"
      ],
      "prep": 0,
      "cook": 45,
      "serves": 4,
      "prepLabel": "–",
      "servesLabel": "4–6",
      "cookLabel": "About 30–45 mins (estimated)",
      "totalLabel": "About 30–45 mins (estimated)",
      "facts": [
        [
          "Main ingredient",
          "Beef"
        ],
        [
          "Meal type",
          "Dinner"
        ],
        [
          "Cooking method",
          "Hob"
        ],
        [
          "Cuisine",
          "Italian-inspired"
        ],
        [
          "Difficulty",
          "Easy"
        ],
        [
          "Equipment",
          "Frying pan"
        ]
      ],
      "tags": [],
      "ingredients": [
        {
          "group": "",
          "items": [
            [
              500,
              "g",
              "5% beef mince"
            ],
            [
              1,
              "",
              "onion"
            ],
            [
              1,
              "",
              "red pepper"
            ],
            [
              3,
              "",
              "garlic cloves"
            ],
            [
              3,
              "tbsp",
              "tomato purée"
            ],
            [
              1.5,
              "tsp",
              "paprika"
            ],
            [
              1,
              "tsp",
              "dried oregano"
            ],
            [
              1,
              "tsp",
              "dried basil"
            ],
            [
              0.5,
              "tsp",
              "dried thyme"
            ],
            [
              500,
              "ml",
              "beef stock (I tipped my bone broth up with a water)"
            ],
            [
              200,
              "ml",
              "double cream"
            ],
            [
              250,
              "g",
              "pasta"
            ],
            [
              50,
              "g",
              "extra mature cheddar"
            ],
            [
              50,
              "g",
              "Red Leicester"
            ]
          ]
        }
      ],
      "method": [
        "Heat the spray oil in a large, deep frying pan over a medium heat. Add the onion and red pepper and cook for 5–6 minutes until softened.",
        "Add the beef mince, turn the heat up slightly and cook for another 5–7 minutes, breaking it up as it cooks, until nicely browned.",
        "Add the garlic and tomato purée and cook for another 2 minutes.",
        "Add the oregano, basil, thyme, paprika, salt and black pepper and stir everything together.",
        "Pour in the beef stock and double cream, stir well and bring to a gentle simmer.",
        "Add the dried farfalle straight into the pan. Reduce the heat and simmer for around 15 minutes, stirring regularly, until the pasta is cooked. If the sauce becomes too thick before the pasta is tender, add more water as needed.",
        "Once the pasta is cooked and the sauce is lovely and creamy, scatter over the cheddar and Red Leicester. Allow it to start melting, then stir it all through until cheesy and delicious. Who else has kids who ate EVERYTHING as babies and then gradually became little fuss pots?!"
      ],
      "timers": {},
      "tips": [
        [
          "Tip",
          "Stir regularly so the pasta does not catch."
        ]
      ],
      "video": null,
      "keywords": "one pan cheesy beef pasta",
      "article": "<h2>Ingredient substitutions &amp; variations</h2><p>Try another short pasta shape.</p><h2>Serving suggestions</h2><p>Serve with a green salad.</p><h2>Make ahead</h2><p>Prepare the ingredients in advance and keep perishable ingredients covered in the fridge until needed.</p><h2>Leftovers</h2><p>Cool promptly, refrigerate and eat within 48 hours. Reheat only once until steaming hot throughout.</p><h2>Freezing</h2><p>Cool cooked portions promptly and freeze in airtight containers if suitable. Defrost in the fridge and reheat until steaming hot.</p><h2>Frequently asked questions</h2><details><summary>What should I keep in mind when making this?</summary><p>Stir regularly so the pasta does not catch.</p></details><h2>Watch me make it</h2><p>Watch the full recipe video on Instagram: <a href=\"https://www.instagram.com/reel/DctsfYCqn8a/\" target=\"_blank\" rel=\"noopener\">One Pan Cheesy Beef Pasta on Instagram ↗</a></p>"
    },
    {
      "slug": "sneaky-veggie-sausage-rolls",
      "title": "Sneaky Veggie Sausage Rolls",
      "categories": [
        "lunch"
      ],
      "isNew": false,
      "image": null,
      "imagePos": "50% 50%",
      "summary": "Next up are these easy homemade sausage rolls with some sneaky veggies thrown in They’ve got grated carrot and courgette mixed straight into the sausage meat and they’re perfect for lunchboxes, snacks and batch making…",
      "intro": [
        "Next up are these easy homemade sausage rolls with some sneaky veggies thrown in They’ve got grated carrot and courgette mixed straight into the sausage meat and they’re perfect for lunchboxes, snacks and batch making for the freezer"
      ],
      "prep": 0,
      "cook": 45,
      "serves": 18,
      "prepLabel": "–",
      "servesUnit": "rolls",
      "cookLabel": "About 30–45 mins (estimated)",
      "totalLabel": "About 30–45 mins (estimated)",
      "facts": [
        [
          "Main ingredient",
          "Pork"
        ],
        [
          "Meal type",
          "Lunchbox & Snack"
        ],
        [
          "Cooking method",
          "Oven"
        ],
        [
          "Cuisine",
          "British"
        ],
        [
          "Difficulty",
          "Easy"
        ],
        [
          "Equipment",
          "Freezer bags"
        ]
      ],
      "tags": [
        "Freezer-friendly",
        "Make-ahead",
        "Batch cooking",
        "Lunchbox-friendly"
      ],
      "ingredients": [
        {
          "group": "",
          "items": [
            [
              400,
              "g",
              "sausage meat (or sausages with the skins removed)"
            ],
            [
              1,
              "",
              "small carrot"
            ],
            [
              1,
              "",
              "small courgette (or half a big one, take your pick)"
            ],
            [
              1,
              "sheet",
              "ready-rolled puff pastry"
            ],
            [
              1,
              "",
              "egg"
            ]
          ]
        }
      ],
      "method": [
        "Grate the carrot and courgette, then squeeze out as much excess moisture as you can. You can pop it in some kitchen towel and squeeze (this is what I did).",
        "Add the grated veggies to a bowl with the sausage meat and mix everything together.",
        "Cut the pastry in half lengthways and divide the sausage mixture between the two pieces, running it down the middle.",
        "Fold the pastry over the filling and squeeze the edges together covering the sausage mixture.",
        "You can pop the rolls into the fridge or blast freeze them for a little while at this point to make them easier to cut... although we all know I’m far too impatient for that",
        "Cut into individual sausage rolls and make a small slit in the top of each one with a knife.",
        "Brush with beaten egg and bake at 180°C fan for about 20 minutes until golden and cooked through. FREEZER TIP: Once completely cooled, freeze in an airtight container or freezer bag. Get one out of the freezer in the morning and they’ll be perfect by lunchtime"
      ],
      "timers": {},
      "tips": [
        [
          "Tip",
          "Squeeze excess moisture from the grated vegetables."
        ]
      ],
      "video": null,
      "keywords": "sneaky veggie sausage rolls pork",
      "article": "<h2>Ingredient substitutions &amp; variations</h2><p>Try another mild sausage meat.</p><h2>Serving suggestions</h2><p>Pack cold with an ice pack or serve warm.</p><h2>Make ahead</h2><p>Prepare the ingredients in advance and keep perishable ingredients covered in the fridge until needed.</p><h2>Leftovers</h2><p>Cool promptly, refrigerate and eat within 48 hours. Reheat only once until steaming hot throughout.</p><h2>Freezing</h2><p>Cool cooked portions promptly and freeze in airtight containers if suitable. Defrost in the fridge and reheat until steaming hot.</p><h2>Frequently asked questions</h2><details><summary>What should I keep in mind when making this?</summary><p>Squeeze excess moisture from the grated vegetables.</p></details><h2>Watch me make it</h2><p>Watch the full recipe video on Instagram: <a href=\"https://www.instagram.com/reel/DcqHhw9CWm0/\" target=\"_blank\" rel=\"noopener\">Sneaky Veggie Sausage Rolls on Instagram ↗</a></p>"
    },
    {
      "slug": "mini-shortbread-biscuits",
      "title": "Mini Shortbread Biscuits",
      "categories": [
        "lunch",
        "baking"
      ],
      "isNew": false,
      "image": "img/mini-shortbread.jpg",
      "imagePos": "50% 50%",
      "summary": "Next up are these 3 ingredient mini shortbread biscuits I added some hundreds & thousands to ours too because apparently sprinkles make everything better They’re completely optional though! Plus they freeze really well…",
      "intro": [
        "Next up are these 3 ingredient mini shortbread biscuits I added some hundreds & thousands to ours too because apparently sprinkles make everything better They’re completely optional though! Plus they freeze really well, so they’re perfect for making a batch and popping into lunchboxes whenever you need them"
      ],
      "prep": 0,
      "cook": 45,
      "serves": 24,
      "prepLabel": "–",
      "servesUnit": "biscuits",
      "cookLabel": "About 30–45 mins + chilling/setting (estimated)",
      "totalLabel": "About 30–45 mins + chilling/setting (estimated)",
      "facts": [
        [
          "Main ingredient",
          "Store-cupboard ingredients"
        ],
        [
          "Meal type",
          "Lunchbox & Snack"
        ],
        [
          "Cooking method",
          "Oven"
        ],
        [
          "Cuisine",
          "British"
        ],
        [
          "Difficulty",
          "Easy"
        ],
        [
          "Equipment",
          "Baking tray, Freezer bags"
        ],
        [
          "Dietary",
          "Vegetarian (check individual ingredient labels)"
        ]
      ],
      "tags": [
        "Freezer-friendly",
        "Make-ahead",
        "Batch cooking",
        "Lunchbox-friendly",
        "Vegetarian"
      ],
      "ingredients": [
        {
          "group": "",
          "items": [
            [
              125,
              "g",
              "unsalted butter, softened"
            ],
            [
              55,
              "g",
              "caster sugar, plus extra for sprinkling"
            ],
            [
              180,
              "g",
              "plain flour"
            ],
            [
              null,
              "",
              "Hundreds & thousands (optional)"
            ]
          ]
        }
      ],
      "method": [
        "Preheat the oven to 170°C fan and line a large baking tray with baking paper.",
        "Beat the butter and caster sugar together until smooth.",
        "Add the flour and mix until everything comes together into a dough. Be careful not to overmix as this can make the biscuits tough.",
        "If using, add in your hundreds & thousands and gently mix through the dough.",
        "Lightly flour your worktop and gently roll out the dough.",
        "Cut into mini biscuits using your chosen cutter and place onto the lined baking tray.",
        "Sprinkle with a little extra caster sugar and bake for 15–20 minutes until lightly golden around the edges.",
        "Leave to cool on the tray before transferring to a wire rack. FREEZER TIP: Once completely cooled, pop the shortbread into an airtight container or freezer bag and freeze. You can take one out in the morning, pop it straight into the lunchbox and it’ll be defrosted by the time they’re ready to eat it You can also freeze the unbaked shortbread dough, so you’ve always got some ready to bake when you need them!"
      ],
      "timers": {},
      "tips": [
        [
          "Tip",
          "Avoid overworking the dough for tender biscuits."
        ]
      ],
      "video": null,
      "keywords": "mini shortbread biscuits store cupboard ingredients",
      "article": "<h2>Ingredient substitutions &amp; variations</h2><p>Leave out the sprinkles if preferred.</p><h2>Serving suggestions</h2><p>Serve with a cup of tea or pack in lunchboxes.</p><h2>Make ahead</h2><p>Make ahead and allow to cool or set fully before storing in an airtight container.</p><h2>Leftovers</h2><p>Store in an airtight container in a cool, dry place; refrigerate if topped with perishable frosting. Enjoy within 3 days.</p><h2>Freezing</h2><p>Freeze individual portions in an airtight container if needed; texture or decoration may change. Defrost in the fridge if perishable, otherwise at room temperature. No reheating needed for cold treats.</p><h2>Frequently asked questions</h2><details><summary>What should I keep in mind when making this?</summary><p>Avoid overworking the dough for tender biscuits.</p></details><h2>Watch me make it</h2><p>Watch the full recipe video on Instagram: <a href=\"https://www.instagram.com/reel/DclXYj8iB3s/\" target=\"_blank\" rel=\"noopener\">Mini Shortbread Biscuits on Instagram ↗</a></p>"
    },
    {
      "slug": "easy-lunchbox-rolls",
      "title": "Easy Lunchbox Rolls",
      "categories": [
        "lunch",
        "baking"
      ],
      "isNew": false,
      "image": "img/lunchbox-rolls.jpg",
      "imagePos": "50% 55%",
      "summary": "Next up are our go-to soft & fluffy homemade lunchbox rolls I’ve been making these forever and they’re perfect for sandwiches, snacks and batch making for the freezer This recipe makes 8 larger rolls, but you can make…",
      "intro": [
        "Next up are our go-to soft & fluffy homemade lunchbox rolls I’ve been making these forever and they’re perfect for sandwiches, snacks and batch making for the freezer This recipe makes 8 larger rolls, but you can make 10 smaller ones if you prefer!"
      ],
      "prep": 0,
      "cook": 45,
      "serves": 8,
      "prepLabel": "–",
      "servesUnit": "rolls",
      "cookLabel": "About 30–45 mins (estimated)",
      "totalLabel": "About 30–45 mins (estimated)",
      "facts": [
        [
          "Main ingredient",
          "Store-cupboard ingredients"
        ],
        [
          "Meal type",
          "Lunchbox & Snack"
        ],
        [
          "Cooking method",
          "Oven"
        ],
        [
          "Cuisine",
          "British"
        ],
        [
          "Difficulty",
          "Easy"
        ],
        [
          "Equipment",
          "Baking tray"
        ],
        [
          "Dietary",
          "Vegetarian (check individual ingredient labels)"
        ]
      ],
      "tags": [
        "Freezer-friendly",
        "Make-ahead",
        "Batch cooking",
        "Lunchbox-friendly",
        "Vegetarian"
      ],
      "ingredients": [
        {
          "group": "",
          "items": [
            [
              500,
              "g",
              "strong white bread flour"
            ],
            [
              1,
              "",
              "sachet fast action yeast (7g)"
            ],
            [
              1,
              "tbsp",
              "sugar"
            ],
            [
              1,
              "tsp",
              "salt"
            ],
            [
              300,
              "ml",
              "warm milk"
            ],
            [
              3,
              "tbsp",
              "olive oil"
            ],
            [
              null,
              "",
              "Milk, for brushing"
            ],
            [
              null,
              "",
              "Melted butter, for brushing after baking"
            ]
          ]
        }
      ],
      "method": [
        "Add the flour, yeast, sugar and salt to a large bowl and mix.",
        "Pour in the warm milk and olive oil and mix until you have a soft dough.",
        "Knead until smooth and stretchy - around 5–6 minutes in a mixer or 8–10 minutes by hand.",
        "Place in a bowl, cover and leave somewhere warm for around 30 minutes until slightly puffed.",
        "Gently knock the air out, divide into 8 pieces and roll into smooth balls. Place on a lined baking tray.",
        "Cover loosely and leave to prove again for around 30 minutes until lovely and puffy - they’ll probably be touching by this point!",
        "Brush with milk and bake at 170°C fan for 15–18 minutes until lightly golden.",
        "As soon as they come out of the oven, brush with melted butter and cover loosely with a clean tea towel for 10 minutes. This is my little trick for keeping them extra soft",
        "Leave to cool completely before slicing - painful when they smell this good but definitely worth waiting FREEZER TIP: Freeze them as soon as they’ve completely cooled and once defrosted they’ll be fresh as ever! Perfect for getting out in the morning ready for lunchboxes Also, apparently they’re so good that when I went back to finish filming, my husband had already pinched one… if you remember my annoyance on Stories, you’ll know"
      ],
      "timers": {},
      "tips": [
        [
          "Tip",
          "Let the rolls cool before slicing or packing."
        ]
      ],
      "video": null,
      "keywords": "easy lunchbox rolls store cupboard ingredients",
      "article": "<h2>Ingredient substitutions &amp; variations</h2><p>Try different sandwich fillings.</p><h2>Serving suggestions</h2><p>Serve in lunchboxes with fruit and vegetables.</p><h2>Make ahead</h2><p>Make ahead and allow to cool or set fully before storing in an airtight container.</p><h2>Leftovers</h2><p>Store in an airtight container in a cool, dry place; refrigerate if topped with perishable frosting. Enjoy within 3 days.</p><h2>Freezing</h2><p>Freeze individual portions in an airtight container if needed; texture or decoration may change. Defrost in the fridge if perishable, otherwise at room temperature. No reheating needed for cold treats.</p><h2>Frequently asked questions</h2><details><summary>What should I keep in mind when making this?</summary><p>Let the rolls cool before slicing or packing.</p></details><h2>Watch me make it</h2><p>Watch the full recipe video on Instagram: <a href=\"https://www.instagram.com/reel/DcdViqlCAK2/\" target=\"_blank\" rel=\"noopener\">Easy Lunchbox Rolls on Instagram ↗</a></p>"
    },
    {
      "slug": "mini-pancake-bites",
      "title": "Mini Pancake Bites",
      "categories": [
        "lunch",
        "baking"
      ],
      "isNew": false,
      "image": "img/mini-pancake-bites.jpg",
      "imagePos": "50% 50%",
      "summary": "Next up are these super cute Mini Pancake Bites They’re soft, fluffy, perfect for little lunchboxes and so easy to batch make for the freezer This recipe made me around 35 mini pancakes, so plenty to get ahead for those…",
      "intro": [
        "Next up are these super cute Mini Pancake Bites They’re soft, fluffy, perfect for little lunchboxes and so easy to batch make for the freezer This recipe made me around 35 mini pancakes, so plenty to get ahead for those busy school mornings!"
      ],
      "prep": 0,
      "cook": 45,
      "serves": 30,
      "prepLabel": "–",
      "servesUnit": "bites",
      "cookLabel": "About 30–45 mins + chilling/setting (estimated)",
      "totalLabel": "About 30–45 mins + chilling/setting (estimated)",
      "facts": [
        [
          "Main ingredient",
          "Store-cupboard ingredients"
        ],
        [
          "Meal type",
          "Lunchbox & Snack"
        ],
        [
          "Cooking method",
          "Hob"
        ],
        [
          "Cuisine",
          "British"
        ],
        [
          "Difficulty",
          "Easy"
        ],
        [
          "Equipment",
          "Frying pan, Freezer bags"
        ],
        [
          "Dietary",
          "Vegetarian (check individual ingredient labels)"
        ]
      ],
      "tags": [
        "Freezer-friendly",
        "Make-ahead",
        "Batch cooking",
        "Lunchbox-friendly",
        "Vegetarian"
      ],
      "ingredients": [
        {
          "group": "",
          "items": [
            [
              210,
              "g",
              "self-raising flour"
            ],
            [
              1,
              "tbsp",
              "caster sugar"
            ],
            [
              1.5,
              "tsp",
              "baking powder"
            ],
            [
              3,
              "",
              "large eggs"
            ],
            [
              25,
              "g",
              "salted butter (or add a pinch of salt if using unsalted)"
            ],
            [
              170,
              "ml",
              "milk"
            ]
          ]
        }
      ],
      "method": [
        "Add the self-raising flour, caster sugar and baking powder to a bowl and mix together.",
        "Add the eggs, melted butter and milk, then whisk until you have a smooth batter.",
        "Pour the pancake batter into a zip-lock bag and snip a small corner off - this makes it SO much easier to pipe little circles rather than ending up with random pancake blobs",
        "Heat a non-stick frying pan over a low-medium heat, then pipe small circles of batter into the pan.",
        "Cook for around 1 minute, or until little bubbles start to appear on the surface.",
        "Flip and cook for around another minute on the other side until lightly golden and cooked through.",
        "Leave to cool completely before popping into lunchboxes or freezing for another day. FREEZER TIP: Once completely cooled, freeze in an airtight container or freezer bag. You can get them out as and when you need them and let them defrost ready for lunch"
      ],
      "timers": {},
      "tips": [
        [
          "Tip",
          "Keep the bites small and evenly sized."
        ]
      ],
      "video": null,
      "keywords": "mini pancake bites store cupboard ingredients",
      "article": "<h2>Ingredient substitutions &amp; variations</h2><p>Try different fruit or toppings.</p><h2>Serving suggestions</h2><p>Serve for breakfast or in lunchboxes.</p><h2>Make ahead</h2><p>Prepare the ingredients in advance and keep perishable ingredients covered in the fridge until needed.</p><h2>Leftovers</h2><p>Cool promptly, refrigerate and eat within 48 hours. Reheat only once until steaming hot throughout.</p><h2>Freezing</h2><p>Cool cooked portions promptly and freeze in airtight containers if suitable. Defrost in the fridge and reheat until steaming hot.</p><h2>Frequently asked questions</h2><details><summary>What should I keep in mind when making this?</summary><p>Keep the bites small and evenly sized.</p></details><h2>Watch me make it</h2><p>Watch the full recipe video on Instagram: <a href=\"https://www.instagram.com/reel/DcbLLqoCwKc/\" target=\"_blank\" rel=\"noopener\">Mini Pancake Bites on Instagram ↗</a></p>"
    },
    {
      "slug": "mini-pizza-croissants",
      "title": "Mini Pizza Croissants",
      "categories": [
        "lunch",
        "baking"
      ],
      "isNew": false,
      "image": null,
      "imagePos": "50% 50%",
      "summary": "First up are these Mini Pizza Croissants. They’re so easy to make, perfect for batch cooking and can be frozen once cooled, ready to grab out whenever you need something for the lunchboxes",
      "intro": [
        "First up are these Mini Pizza Croissants. They’re so easy to make, perfect for batch cooking and can be frozen once cooled, ready to grab out whenever you need something for the lunchboxes"
      ],
      "prep": 0,
      "cook": 45,
      "serves": 12,
      "prepLabel": "–",
      "servesUnit": "croissants",
      "cookLabel": "About 30–45 mins (estimated)",
      "totalLabel": "About 30–45 mins (estimated)",
      "facts": [
        [
          "Main ingredient",
          "Store-cupboard ingredients"
        ],
        [
          "Meal type",
          "Lunchbox & Snack"
        ],
        [
          "Cooking method",
          "Oven"
        ],
        [
          "Cuisine",
          "Italian-inspired"
        ],
        [
          "Difficulty",
          "Easy"
        ],
        [
          "Equipment",
          "Baking tray, Freezer bags"
        ]
      ],
      "tags": [
        "Freezer-friendly",
        "Make-ahead",
        "Batch cooking",
        "Lunchbox-friendly"
      ],
      "ingredients": [
        {
          "group": "",
          "items": [
            [
              2,
              "sheets",
              "ready-rolled puff pastry"
            ],
            [
              null,
              "",
              "Pizza sauce (or leftover pasta sauce for us today)"
            ],
            [
              null,
              "",
              "Grated mozzarella"
            ],
            [
              null,
              "",
              "Ham"
            ],
            [
              1,
              "",
              "egg"
            ]
          ]
        }
      ],
      "method": [
        "Preheat the oven to 180°C fan.",
        "Lay out one sheet of puff pastry and spread over a thin layer of pizza sauce, leaving a small border around the edge.",
        "Add the ham if using and scatter over your cheese, then place the second sheet of puff pastry on top and gently press down. Use a fork around the edges to seal.",
        "Cut the pastry into triangles, then roll each one from the wider end towards the point to create your mini croissant shape.",
        "Place onto a lined baking tray and brush with beaten egg.",
        "Bake for around 18–20 minutes, or until puffed and golden.",
        "Once cooled, pop into lunchboxes or freeze for another day. FREEZER TIP: Once completely cooled, freeze in an airtight container or freezer bag. Get one out of the freezer in the morning and it’ll be perfect by lunchtime"
      ],
      "timers": {},
      "tips": [
        [
          "Tip",
          "Avoid overfilling the pastry so it seals neatly."
        ]
      ],
      "video": null,
      "keywords": "mini pizza croissants store cupboard ingredients",
      "article": "<h2>Ingredient substitutions &amp; variations</h2><p>Try different pizza toppings.</p><h2>Serving suggestions</h2><p>Serve warm or cold with salad.</p><h2>Make ahead</h2><p>Prepare the ingredients in advance and keep perishable ingredients covered in the fridge until needed.</p><h2>Leftovers</h2><p>Cool promptly, refrigerate and eat within 48 hours. Reheat only once until steaming hot throughout.</p><h2>Freezing</h2><p>Cool cooked portions promptly and freeze in airtight containers if suitable. Defrost in the fridge and reheat until steaming hot.</p><h2>Frequently asked questions</h2><details><summary>What should I keep in mind when making this?</summary><p>Avoid overfilling the pastry so it seals neatly.</p></details><h2>Watch me make it</h2><p>Watch the full recipe video on Instagram: <a href=\"https://www.instagram.com/reel/DcRO6-ECFIi/\" target=\"_blank\" rel=\"noopener\">Mini Pizza Croissants on Instagram ↗</a></p>"
    },
    {
      "slug": "one-pan-chorizo-orzo",
      "title": "One Pan Chorizo Orzo",
      "categories": [
        "dinners",
        "onepan",
        "quick"
      ],
      "isNew": false,
      "image": "img/chorizo-orzo.jpg",
      "imagePos": "50% 50%",
      "summary": "20 minutes, one pan, minimal mess & minimal clean up… exactly my kind of dinner Creamy, packed with flavour and on the table in 20 minutes!",
      "intro": [
        "20 minutes, one pan, minimal mess & minimal clean up… exactly my kind of dinner Creamy, packed with flavour and on the table in 20 minutes!"
      ],
      "prep": 0,
      "cook": 45,
      "serves": 4,
      "prepLabel": "–",
      "servesLabel": "4–6",
      "cookLabel": "About 30–45 mins (estimated)",
      "totalLabel": "About 30–45 mins (estimated)",
      "facts": [
        [
          "Main ingredient",
          "Pork"
        ],
        [
          "Meal type",
          "Dinner"
        ],
        [
          "Cooking method",
          "Hob"
        ],
        [
          "Cuisine",
          "Italian-inspired"
        ],
        [
          "Difficulty",
          "Easy"
        ],
        [
          "Equipment",
          "Frying pan"
        ]
      ],
      "tags": [
        "Ready in 30 minutes"
      ],
      "ingredients": [
        {
          "group": "",
          "items": [
            [
              150,
              "g",
              "chorizo"
            ],
            [
              1,
              "",
              "red onion"
            ],
            [
              1,
              "",
              "red pepper"
            ],
            [
              2,
              "",
              "garlic cloves"
            ],
            [
              1,
              "tsp",
              "paprika"
            ],
            [
              1,
              "tsp",
              "dried oregano"
            ],
            [
              1,
              "tbsp",
              "tomato purée"
            ],
            [
              250,
              "g",
              "orzo"
            ],
            [
              600,
              "ml",
              "chicken broth (chicken stock works too)",
              "Approx"
            ],
            [
              100,
              "ml",
              "single cream"
            ],
            [
              40,
              "g",
              "parmesan"
            ],
            [
              null,
              "",
              "Black pepper"
            ]
          ]
        }
      ],
      "method": [
        "Add the chorizo to a large frying pan over a medium heat and cook for 3–4 minutes until golden and crispy. Remove around a quarter of the crispy chorizo and set aside for topping later, leaving all that lovely chorizo oil in the pan.",
        "Add the red onion and red pepper and cook for 4–5 minutes until softened.",
        "Add the garlic, paprika and oregano and stir through.",
        "Add the tomato purée and cook it off for around a minute before stirring in the orzo.",
        "Pour in the chicken broth, stir well and bring to a gentle simmer. Cook uncovered for around 8–10 minutes, stirring regularly so the orzo doesn’t stick. Add an extra splash of broth if needed.",
        "When the orzo is almost cooked, stir through the cream and cook for another 2–3 minutes until beautifully creamy.",
        "Take off the heat and stir through the Parmesan and a good crack of black pepper.",
        "Finish with the reserved crispy chorizo and obvs a little extra Parmesan And that’s it! A ridiculously easy family dinner with only one pan to wash up. You can thank me later"
      ],
      "timers": {},
      "tips": [
        [
          "Tip",
          "Stir the orzo regularly and add liquid if needed."
        ]
      ],
      "video": null,
      "keywords": "one pan chorizo orzo pork",
      "article": "<h2>Ingredient substitutions &amp; variations</h2><p>Try mild chorizo.</p><h2>Serving suggestions</h2><p>Serve with a green salad.</p><h2>Make ahead</h2><p>Prepare the ingredients in advance and keep perishable ingredients covered in the fridge until needed.</p><h2>Leftovers</h2><p>Cool promptly, refrigerate and eat within 48 hours. Reheat only once until steaming hot throughout.</p><h2>Freezing</h2><p>Cool cooked portions promptly and freeze in airtight containers if suitable. Defrost in the fridge and reheat until steaming hot.</p><h2>Frequently asked questions</h2><details><summary>What should I keep in mind when making this?</summary><p>Stir the orzo regularly and add liquid if needed.</p></details><h2>Watch me make it</h2><p>Watch the full recipe video on Instagram: <a href=\"https://www.instagram.com/reel/DcMIdNAicXw/\" target=\"_blank\" rel=\"noopener\">One Pan Chorizo Orzo on Instagram ↗</a></p>"
    },
    {
      "slug": "one-pan-creamy-sausage-sun-dried-tomato-pasta",
      "title": "One Pan Creamy Sausage & Sun-Dried Tomato Pasta",
      "categories": [
        "dinners",
        "onepan",
        "quick"
      ],
      "isNew": false,
      "image": null,
      "imagePos": "50% 50%",
      "summary": "This tastes WAY too good for the little effort it took… It’s all made in one pan, on the table in less than 30 minutes and it goes without saying… it’s tasty!",
      "intro": [
        "This tastes WAY too good for the little effort it took… It’s all made in one pan, on the table in less than 30 minutes and it goes without saying… it’s tasty!"
      ],
      "prep": 0,
      "cook": 45,
      "serves": 4,
      "prepLabel": "–",
      "servesLabel": "4–6",
      "cookLabel": "About 30–45 mins (estimated)",
      "totalLabel": "About 30–45 mins (estimated)",
      "facts": [
        [
          "Main ingredient",
          "Pork"
        ],
        [
          "Meal type",
          "Dinner"
        ],
        [
          "Cooking method",
          "Hob"
        ],
        [
          "Cuisine",
          "Italian-inspired"
        ],
        [
          "Difficulty",
          "Easy"
        ],
        [
          "Equipment",
          "Large pan, Chopping board"
        ]
      ],
      "tags": [
        "Ready in 30 minutes"
      ],
      "ingredients": [
        {
          "group": "",
          "items": [
            [
              6,
              "",
              "sausages, skins removed"
            ],
            [
              null,
              "",
              "A little sun-dried tomato oil"
            ],
            [
              2,
              "",
              "shallots"
            ],
            [
              3,
              "",
              "garlic cloves"
            ],
            [
              null,
              "",
              "Chopped sun-dried tomatoes"
            ],
            [
              2,
              "tbsp",
              "tomato purée"
            ],
            [
              1,
              "tsp",
              "dried basil"
            ],
            [
              1,
              "tsp",
              "dried oregano"
            ],
            [
              300,
              "g",
              "penne"
            ],
            [
              324,
              "g",
              "beef bone broth (or 330ish ml stock)"
            ],
            [
              300,
              "ml",
              "milk"
            ],
            [
              200,
              "ml",
              "boiling water (this is only if you’re using the broth)"
            ],
            [
              null,
              "",
              "Parmesan"
            ],
            [
              null,
              "",
              "Black pepper"
            ]
          ]
        }
      ],
      "method": [
        "Remove the skins from the sausages and brown the sausage meat in a little oil from the sun-dried tomato jar, breaking it up as it cooks.",
        "Add the shallots and cook for 1 minute, then add the garlic, sun-dried tomatoes, basil and oregano and cook for another minute.",
        "Stir through the tomato purée, then add in the pasta, pour in the beef bone broth, milk and 200ml boiling water.",
        "Give everything a good stir and simmer uncovered for around 12–15 minutes, stirring regularly. Add a little more boiling water as needed until the pasta is cooked and the sauce has thickened.",
        "Take off the heat and stir through the Parmesan until creamy and glossy.",
        "Finish with black pepper and obviously some extra Parmesan on top"
      ],
      "timers": {},
      "tips": [
        [
          "Tip",
          "Stir regularly to stop the pasta sticking."
        ]
      ],
      "video": null,
      "keywords": "one pan creamy sausage sun dried tomato pasta pork",
      "article": "<h2>Ingredient substitutions &amp; variations</h2><p>Try a different short pasta shape.</p><h2>Serving suggestions</h2><p>Serve with greens.</p><h2>Make ahead</h2><p>Prepare the ingredients in advance and keep perishable ingredients covered in the fridge until needed.</p><h2>Leftovers</h2><p>Cool promptly, refrigerate and eat within 48 hours. Reheat only once until steaming hot throughout.</p><h2>Freezing</h2><p>Cool cooked portions promptly and freeze in airtight containers if suitable. Defrost in the fridge and reheat until steaming hot.</p><h2>Frequently asked questions</h2><details><summary>What should I keep in mind when making this?</summary><p>Stir regularly to stop the pasta sticking.</p></details><h2>Watch me make it</h2><p>Watch the full recipe video on Instagram: <a href=\"https://www.instagram.com/reel/DboGchJiHX6/\" target=\"_blank\" rel=\"noopener\">One Pan Creamy Sausage & Sun-Dried Tomato Pasta on Instagram ↗</a></p>"
    },
    {
      "slug": "biscoff-cinnamon-rolls",
      "title": "Biscoff Cinnamon Rolls",
      "categories": [
        "baking"
      ],
      "isNew": false,
      "image": "img/biscoff-cinnamon-rolls.jpg",
      "imagePos": "50% 50%",
      "summary": "Homemade Biscoff Cinnamon Rolls Think pillowy-soft dough, a gooey Biscoff filling, creamy Biscoff frosting and plenty of crushed Lotus biscuits on top. Honestly, if you’re a Biscoff lover, you NEED to make these (and…",
      "intro": [
        "Homemade Biscoff Cinnamon Rolls Think pillowy-soft dough, a gooey Biscoff filling, creamy Biscoff frosting and plenty of crushed Lotus biscuits on top. Honestly, if you’re a Biscoff lover, you NEED to make these (and don’t be put off by the amount of ingredients)."
      ],
      "prep": 0,
      "cook": 180,
      "serves": 12,
      "prepLabel": "–",
      "servesUnit": "rolls",
      "cookLabel": "About 2–3 hrs incl. proving (estimated)",
      "totalLabel": "About 2–3 hrs incl. proving (estimated)",
      "facts": [
        [
          "Main ingredient",
          "Cinnamon"
        ],
        [
          "Meal type",
          "Dessert & Snack"
        ],
        [
          "Cooking method",
          "Oven & Hob"
        ],
        [
          "Cuisine",
          "British"
        ],
        [
          "Difficulty",
          "Easy"
        ],
        [
          "Equipment",
          "Saucepan"
        ],
        [
          "Dietary",
          "Vegetarian (check individual ingredient labels)"
        ]
      ],
      "tags": [
        "Vegetarian"
      ],
      "ingredients": [
        {
          "group": "",
          "items": [
            [
              null,
              "",
              "Flour paste"
            ],
            [
              30,
              "g",
              "bread flour"
            ],
            [
              180,
              "ml",
              "water"
            ],
            [
              null,
              "",
              "Dough"
            ],
            [
              500,
              "g",
              "bread flour"
            ],
            [
              65,
              "g",
              "caster sugar"
            ],
            [
              7,
              "g",
              "fast-action dried yeast"
            ],
            [
              80,
              "ml",
              "warm milk"
            ],
            [
              80,
              "ml",
              "double cream"
            ],
            [
              1,
              "",
              "egg"
            ],
            [
              1,
              "tsp",
              "vanilla paste"
            ],
            [
              0.75,
              "tsp",
              "salt"
            ],
            [
              100,
              "g",
              "unsalted butter"
            ],
            [
              null,
              "",
              "Biscoff filling"
            ],
            [
              120,
              "g",
              "unsalted butter"
            ],
            [
              200,
              "g",
              "Biscoff spread"
            ],
            [
              50,
              "g",
              "light brown sugar"
            ],
            [
              null,
              "",
              "Biscoff frosting"
            ],
            [
              140,
              "g",
              "full-fat cream cheese"
            ],
            [
              60,
              "g",
              "unsalted butter, softened"
            ],
            [
              60,
              "g",
              "icing sugar"
            ],
            [
              100,
              "g",
              "smooth Biscoff spread"
            ],
            [
              0.5,
              "tsp",
              "vanilla extract"
            ],
            [
              null,
              "",
              "To finish"
            ],
            [
              null,
              "",
              "Crushed Lotus Biscoff biscuits or whole biscuits for the top"
            ]
          ]
        }
      ],
      "method": [
        "Add the bread flour and water for the tangzhong to a small saucepan. Cook over a medium heat, stirring constantly, until it forms a thick paste. Transfer to a bowl and leave to cool.",
        "In a large bowl, mix the bread flour, caster sugar and yeast. Add the cooled tangzhong, warm milk, double cream, egg and vanilla paste, then mix until a rough dough forms.",
        "Knead for around 5 minutes, then gradually knead in the salt and softened butter. Continue kneading for another 8–10 minutes until smooth, soft and elastic. Cover and leave to rise until doubled in size, around 1 hour.",
        "Meanwhile, mix the softened butter, Biscoff spread and light brown sugar together until smooth.",
        "Roll the dough into a rectangle, roughly 35 x 45cm. Spread the Biscoff filling evenly over the dough, roll up tightly and cut into 12 equal buns.",
        "Place into a greased or lined baking dish, cover and leave to rise again until beautifully puffy, around 45–60 minutes.",
        "For extra-soft, bakery-style buns, you can pour 2–3 tbsp of lukewarm double cream over the buns before baking. Bake at 160°C fan for 30–35 minutes, until golden.",
        "Beat together the cream cheese, butter, icing sugar, Biscoff spread and vanilla until smooth. Spread generously over the warm buns and finish with biscuits. #"
      ],
      "timers": {},
      "tips": [
        [
          "Tip",
          "Roll the dough tightly for neat swirls."
        ]
      ],
      "video": null,
      "keywords": "biscoff cinnamon rolls",
      "article": "<h2>Ingredient substitutions &amp; variations</h2><p>Try a different biscuit spread.</p><h2>Serving suggestions</h2><p>Serve slightly warm.</p><h2>Make ahead</h2><p>Make ahead and allow to cool or set fully before storing in an airtight container.</p><h2>Leftovers</h2><p>Store in an airtight container in the fridge. Enjoy within 3 days.</p><h2>Freezing</h2><p>Freeze individual portions in an airtight container if needed; texture or decoration may change. Defrost in the fridge if perishable, otherwise at room temperature. No reheating needed for cold treats.</p><h2>Frequently asked questions</h2><details><summary>What should I keep in mind when making this?</summary><p>Roll the dough tightly for neat swirls.</p></details><h2>Watch me make it</h2><p>Watch the full recipe video on Instagram: <a href=\"https://www.instagram.com/reel/DblxpUFClJb/\" target=\"_blank\" rel=\"noopener\">Biscoff Cinnamon Rolls on Instagram ↗</a></p>"
    },
    {
      "slug": "homemade-fish-fingers",
      "title": "Homemade Fish Fingers",
      "categories": [
        "fakeaways",
        "dinners"
      ],
      "isNew": false,
      "image": null,
      "imagePos": "50% 50%",
      "summary": "These homemade fish fingers are so crispy on the outside, flaky in the middle and so much tastier than shop bought. They’re surprisingly easy to make and are a great way to use up the ends of a loaf by turning them into…",
      "intro": [
        "These homemade fish fingers are so crispy on the outside, flaky in the middle and so much tastier than shop bought. They’re surprisingly easy to make and are a great way to use up the ends of a loaf by turning them into homemade breadcrumbs (although shop bought breadcrumbs work just as well!). Perfect for an easy family dinner and freezer-friendly too!"
      ],
      "prep": 0,
      "cook": 45,
      "serves": 4,
      "prepLabel": "–",
      "cookLabel": "About 30–45 mins (estimated)",
      "totalLabel": "About 30–45 mins (estimated)",
      "facts": [
        [
          "Main ingredient",
          "Fish"
        ],
        [
          "Meal type",
          "Dinner"
        ],
        [
          "Cooking method",
          "Oven"
        ],
        [
          "Cuisine",
          "British"
        ],
        [
          "Difficulty",
          "Easy"
        ],
        [
          "Equipment",
          "Baking tray, Freezer bags"
        ]
      ],
      "tags": [
        "Freezer-friendly",
        "Make-ahead"
      ],
      "ingredients": [
        {
          "group": "",
          "items": [
            [
              2,
              "",
              "cod fillets"
            ],
            [
              50,
              "g",
              "plain flour"
            ],
            [
              1,
              "",
              "egg (may need another)"
            ],
            [
              2,
              "slices",
              "of bread (4 was an overkill lol) toasted and blitzed into breadcrumbs (or 120g shop-bought breadcrumbs)"
            ],
            [
              1,
              "tsp",
              "paprika"
            ],
            [
              1,
              "tsp",
              "garlic granules"
            ],
            [
              null,
              "",
              "Oil spray"
            ]
          ]
        }
      ],
      "method": [
        "Toast the bread until crisp, then blitz into fine breadcrumbs. Stir through the paprika, garlic granules, salt and pepper. (Or just use shop bought)",
        "Pat the cod dry with kitchen paper and cut into finger sized strips.",
        "Coat each piece of fish in the flour, then dip into the beaten egg before coating well in the breadcrumbs.",
        "Place onto a wire rack set over a baking tray and spray generously with oil.",
        "Bake at 200°C fan for 12-15 minutes, turning halfway through, until golden, crispy and cooked through.",
        "Serve with chips, peas and plenty of ketchup These can also be frozen before cooking. Simply freeze on a tray until solid, then transfer to a freezer bag for up to 3 months. Cook straight from frozen, adding an extra 5–10 minutes to the cooking time."
      ],
      "timers": {},
      "tips": [
        [
          "Tip",
          "Keep the fish pieces similar in size."
        ]
      ],
      "video": null,
      "keywords": "homemade fish fingers",
      "article": "<h2>Ingredient substitutions &amp; variations</h2><p>Try another firm white fish.</p><h2>Serving suggestions</h2><p>Serve with chips and peas.</p><h2>Make ahead</h2><p>Prepare the ingredients in advance and keep perishable ingredients covered in the fridge until needed.</p><h2>Leftovers</h2><p>Cool promptly, refrigerate and eat within 48 hours. Reheat only once until steaming hot throughout.</p><h2>Freezing</h2><p>Cool cooked portions promptly and freeze in airtight containers if suitable. Defrost in the fridge and reheat until steaming hot.</p><h2>Frequently asked questions</h2><details><summary>What should I keep in mind when making this?</summary><p>Keep the fish pieces similar in size.</p></details><h2>Watch me make it</h2><p>Watch the full recipe video on Instagram: <a href=\"https://www.instagram.com/reel/DbbHopZClPm/\" target=\"_blank\" rel=\"noopener\">Homemade Fish Fingers on Instagram ↗</a></p>"
    },
    {
      "slug": "mango-chicken-with-spicy-mango-salsa",
      "title": "Mango Chicken with Spicy Mango Salsa",
      "categories": [
        "dinners",
        "quick"
      ],
      "isNew": false,
      "image": null,
      "imagePos": "50% 50%",
      "summary": "This Mango Chicken tastes like summer on a plate. It’s so simple to make, perfect for the whole family and served with the freshest mango salsa and fluffy bone broth rice.",
      "intro": [
        "This Mango Chicken tastes like summer on a plate. It’s so simple to make, perfect for the whole family and served with the freshest mango salsa and fluffy bone broth rice."
      ],
      "prep": 0,
      "cook": 45,
      "serves": 4,
      "prepLabel": "–",
      "cookLabel": "About 30–45 mins (estimated)",
      "totalLabel": "About 30–45 mins (estimated)",
      "facts": [
        [
          "Main ingredient",
          "Chicken"
        ],
        [
          "Meal type",
          "Dinner"
        ],
        [
          "Cooking method",
          "Grill"
        ],
        [
          "Cuisine",
          "Asian-inspired"
        ],
        [
          "Difficulty",
          "Easy"
        ],
        [
          "Equipment",
          "Blender"
        ]
      ],
      "tags": [
        "Ready in 30 minutes"
      ],
      "ingredients": [
        {
          "group": "Chicken Marinade",
          "items": [
            [
              650,
              "g",
              "chicken mini fillets"
            ],
            [
              1,
              "",
              "ripe mango"
            ],
            [
              null,
              "",
              "Juice of 1 lime"
            ],
            [
              1,
              "tbsp",
              "olive oil"
            ],
            [
              1,
              "tbsp",
              "runny honey"
            ],
            [
              1.5,
              "tsp",
              "garlic purée"
            ],
            [
              1,
              "tsp",
              "ginger purée"
            ],
            [
              1,
              "tsp",
              "salt"
            ],
            [
              0.5,
              "tsp",
              "ground cumin"
            ],
            [
              0.5,
              "tsp",
              "paprika"
            ]
          ]
        },
        {
          "group": "Mango Salsa",
          "items": [
            [
              1,
              "",
              "ripe mango"
            ],
            [
              2,
              "",
              "shallots"
            ],
            [
              1,
              "",
              "red pepper"
            ],
            [
              null,
              "",
              "A few jarred jalapeños"
            ],
            [
              null,
              "",
              "Handful of fresh coriander, chopped"
            ],
            [
              null,
              "",
              "Juice of ½ lime"
            ],
            [
              null,
              "",
              "Drizzle of runny honey"
            ],
            [
              null,
              "",
              "Big pinch of salt"
            ]
          ]
        },
        {
          "group": "Plus",
          "items": [
            [
              200,
              "g",
              "rice"
            ],
            [
              325,
              "ml",
              "Bone broth (to cook the rice)"
            ]
          ]
        }
      ],
      "method": [
        "Add the mango, lime juice, olive oil, honey, garlic purée, ginger purée, salt, cumin and paprika to a blender and blitz until completely smooth.",
        "Pour the marinade over the chicken mini fillets, mix well until everything is coated, then leave to marinate for at least 30 minutes (or longer if you have time).",
        "Meanwhile, cook your rice in bone broth instead of water for loads of extra flavour.",
        "Mix together the diced mango, shallots, red pepper, jalapeños, coriander, lime juice, honey and salt to make the salsa. If you’re making this for little ones, simply leave out the jalapeños or just leave off the salsa",
        "Spread the chicken out under a hot grill and cook for 12–15 minutes, turning halfway through, until cooked through.",
        "Serve the chicken over the bone broth rice, spoon over the fresh mango salsa and finish with a squeeze of fresh lime. This one has definitely earned a spot in our summer dinner rotation!"
      ],
      "timers": {},
      "tips": [
        [
          "Tip",
          "Taste the salsa before serving and adjust the heat."
        ]
      ],
      "video": null,
      "keywords": "mango chicken with spicy salsa",
      "article": "<h2>Ingredient substitutions &amp; variations</h2><p>Use less chilli for a milder salsa.</p><h2>Serving suggestions</h2><p>Serve with rice or salad.</p><h2>Make ahead</h2><p>Prepare the ingredients in advance and keep perishable ingredients covered in the fridge until needed.</p><h2>Leftovers</h2><p>Cool promptly, refrigerate and eat within 48 hours. Reheat only once until steaming hot throughout.</p><h2>Freezing</h2><p>Cool cooked portions promptly and freeze in airtight containers if suitable. Defrost in the fridge and reheat until steaming hot.</p><h2>Frequently asked questions</h2><details><summary>What should I keep in mind when making this?</summary><p>Taste the salsa before serving and adjust the heat.</p></details><h2>Watch me make it</h2><p>Watch the full recipe video on Instagram: <a href=\"https://www.instagram.com/reel/DbTmSeCiKvN/\" target=\"_blank\" rel=\"noopener\">Mango Chicken with Spicy Mango Salsa on Instagram ↗</a></p>"
    },
    {
      "slug": "harissa-chicken-smashed-tacos",
      "title": "Harissa Chicken Smashed Tacos",
      "categories": [
        "dinners",
        "quick"
      ],
      "isNew": false,
      "image": null,
      "imagePos": "50% 50%",
      "summary": "These Harissa Chicken Smashed Tacos are crispy, packed with flavour and so easy to make. They’re high in protein, full of fresh crunchy salad and finished with the most delicious lemon, garlic & mint yoghurt. Perfect…",
      "intro": [
        "These Harissa Chicken Smashed Tacos are crispy, packed with flavour and so easy to make. They’re high in protein, full of fresh crunchy salad and finished with the most delicious lemon, garlic & mint yoghurt. Perfect for meal prep too! Make the chicken mixture ahead of time, then simply spread it onto your wraps and cook when you’re ready to eat."
      ],
      "prep": 0,
      "cook": 45,
      "serves": 4,
      "prepLabel": "–",
      "cookLabel": "About 30–45 mins (estimated)",
      "totalLabel": "About 30–45 mins (estimated)",
      "facts": [
        [
          "Main ingredient",
          "Chicken"
        ],
        [
          "Meal type",
          "Dinner"
        ],
        [
          "Cooking method",
          "Hob"
        ],
        [
          "Cuisine",
          "Mexican-inspired"
        ],
        [
          "Difficulty",
          "Easy"
        ],
        [
          "Equipment",
          "Frying pan"
        ]
      ],
      "tags": [
        "Ready in 30 minutes",
        "Make-ahead"
      ],
      "ingredients": [
        {
          "group": "Chicken Mix",
          "items": [
            [
              500,
              "g",
              "5% chicken mince"
            ],
            [
              1,
              "jar",
              "Black Beans () (lightly mash about half)"
            ],
            [
              1,
              "tbsp",
              "Harissa Paste"
            ],
            [
              1,
              "tsp",
              "smoked paprika"
            ],
            [
              1,
              "tsp",
              "garlic granules"
            ],
            [
              null,
              "",
              "Salt & black pepper"
            ],
            [
              null,
              "",
              "Juice of ½ lime"
            ]
          ]
        },
        {
          "group": "Sauce",
          "items": [
            [
              200,
              "g",
              "0% fat greek yoghurt"
            ],
            [
              null,
              "",
              "Juice of ½ lemon"
            ],
            [
              1,
              "",
              "small garlic clove"
            ],
            [
              1,
              "tsp",
              "runny honey"
            ],
            [
              [
                8,
                10
              ],
              "",
              "fresh mint leaves, finely chopped"
            ],
            [
              null,
              "",
              "Pinch of salt"
            ],
            [
              [
                1,
                2
              ],
              "tbsp",
              "cold water"
            ]
          ]
        },
        {
          "group": "Salad",
          "items": [
            [
              0.25,
              "",
              "red cabbage"
            ],
            [
              1,
              "bag",
              "pea shoots & baby leaves"
            ],
            [
              2,
              "",
              "carrots"
            ],
            [
              0.5,
              "",
              "cucumber"
            ],
            [
              3,
              "",
              "spring onions,"
            ],
            [
              null,
              "",
              "Plus"
            ],
            [
              8,
              "",
              "mini wraps"
            ]
          ]
        }
      ],
      "method": [
        "Drain the black beans and lightly mash about half of them. Add them to a bowl with the chicken mince, harissa paste, smoked paprika, garlic granules, salt, pepper and the juice of half a lime. Mix until everything is well combined.",
        "In a separate bowl, mix together the yoghurt, lemon juice, garlic, honey, mint and a pinch of salt. Add a splash of cold water until you have a smooth, drizzly consistency.",
        "Divide the chicken mixture into 8 equal portions. Spread one portion in a thin, even layer over one side of each tortilla, pressing it right to the edges.",
        "Heat a non-stick frying pan over a medium heat and lightly spray with oil. Place the tortilla chicken-side down into the pan and immediately place a burger press or another heavy pan on top for the first 2–3 minutes. This helps the chicken stick to the tortilla and creates the perfect crispy crust.",
        "Remove the weight and continue cooking for another 2 minutes until the chicken is cooked through and nicely browned. Flip and cook for a further 1–2 minutes until the tortilla is golden and crisp.",
        "Top with the crunchy salad and finish with a generous drizzle of the lemon, garlic & mint yoghurt. Thank you for the voucher to get the ingredients"
      ],
      "timers": {},
      "tips": [
        [
          "Tip",
          "Press the chicken mixture evenly onto the tortillas."
        ]
      ],
      "video": null,
      "keywords": "harissa chicken smashed tacos",
      "article": "<h2>Ingredient substitutions &amp; variations</h2><p>Use less harissa for a milder version.</p><h2>Serving suggestions</h2><p>Serve with salad and your favourite toppings.</p><h2>Make ahead</h2><p>Prepare the ingredients in advance and keep perishable ingredients covered in the fridge until needed.</p><h2>Leftovers</h2><p>Cool promptly, refrigerate and eat within 48 hours. Reheat only once until steaming hot throughout.</p><h2>Freezing</h2><p>Cool cooked portions promptly and freeze in airtight containers if suitable. Defrost in the fridge and reheat until steaming hot.</p><h2>Frequently asked questions</h2><details><summary>What should I keep in mind when making this?</summary><p>Press the chicken mixture evenly onto the tortillas.</p></details><h2>Watch me make it</h2><p>Watch the full recipe video on Instagram: <a href=\"https://www.instagram.com/reel/DayCATziXw2/\" target=\"_blank\" rel=\"noopener\">Harissa Chicken Smashed Tacos on Instagram ↗</a></p>"
    },
    {
      "slug": "bbq-marinades-5-ways",
      "title": "BBQ Marinades (5 Ways)",
      "categories": [
        "dinners"
      ],
      "isNew": false,
      "image": null,
      "imagePos": "50% 50%",
      "summary": "Five easy homemade marinades to coat chicken before a barbecue, all freezer-friendly so you can make them ahead, freeze, then defrost in the fridge the night before. Each marinade is enough for approximately 1kg of…",
      "intro": [
        "Five easy homemade marinades to coat chicken before a barbecue, all freezer-friendly so you can make them ahead, freeze, then defrost in the fridge the night before. Each marinade is enough for approximately 1kg of chicken, or whatever meat you choose."
      ],
      "prep": 0,
      "cook": 45,
      "serves": 5,
      "prepLabel": "–",
      "servesUnit": "marinades",
      "cookLabel": "About 30–45 mins (estimated)",
      "totalLabel": "About 30–45 mins (estimated)",
      "facts": [
        [
          "Main ingredient",
          "Chicken"
        ],
        [
          "Meal type",
          "Side / Sharing"
        ],
        [
          "Cooking method",
          "Hob"
        ],
        [
          "Cuisine",
          "Middle Eastern-inspired"
        ],
        [
          "Difficulty",
          "Easy"
        ],
        [
          "Equipment",
          "Freezer bags"
        ]
      ],
      "tags": [
        "Freezer-friendly",
        "Make-ahead",
        "Budget-friendly"
      ],
      "ingredients": [
        {
          "group": "",
          "items": [
            [
              null,
              "",
              "CHINESE STICKY"
            ],
            [
              60,
              "ml",
              "light soy sauce"
            ],
            [
              60,
              "g",
              "hoisin sauce"
            ],
            [
              30,
              "g",
              "runny honey"
            ],
            [
              2,
              "",
              "garlic cloves"
            ],
            [
              20,
              "g",
              "fresh ginger"
            ],
            [
              1,
              "tbsp",
              "sesame oil"
            ],
            [
              1,
              "tsp",
              "Chinese five spice"
            ],
            [
              null,
              "",
              "Black pepper"
            ],
            [
              null,
              "",
              "Optional glaze: Mix 2 tbsp hoisin with 1 tbsp honey and brush over during the last few minutes of cooking."
            ],
            [
              null,
              "",
              "TANDOORI"
            ],
            [
              200,
              "g",
              "Greek yoghurt"
            ],
            [
              [
                2,
                3
              ],
              "tbsp",
              "tandoori seasoning"
            ],
            [
              null,
              "",
              "Juice of ½ lemon"
            ],
            [
              2,
              "",
              "garlic cloves"
            ],
            [
              1.5,
              "tbsp",
              "olive oil"
            ],
            [
              null,
              "",
              "Black pepper"
            ],
            [
              null,
              "",
              "LEMON, GARLIC & HERB"
            ],
            [
              60,
              "ml",
              "olive oil"
            ],
            [
              null,
              "",
              "Juice of 2 lemons"
            ],
            [
              null,
              "",
              "Zest of 1 lemon"
            ],
            [
              4,
              "",
              "garlic cloves"
            ],
            [
              2,
              "tsp",
              "oregano"
            ],
            [
              1,
              "tsp",
              "thyme"
            ],
            [
              1,
              "tsp",
              "rosemary"
            ],
            [
              1,
              "tsp",
              "sea salt"
            ],
            [
              null,
              "",
              "Black pepper"
            ],
            [
              null,
              "",
              "HONEY HARISSA"
            ],
            [
              90,
              "g",
              "harissa paste"
            ],
            [
              30,
              "g",
              "runny honey"
            ],
            [
              40,
              "ml",
              "olive oil"
            ],
            [
              null,
              "",
              "Juice of ½ lemon"
            ],
            [
              2,
              "",
              "garlic cloves"
            ],
            [
              1,
              "tsp",
              "paprika"
            ],
            [
              1,
              "tsp",
              "cumin"
            ],
            [
              1,
              "tsp",
              "salt"
            ],
            [
              null,
              "",
              "BBQ"
            ],
            [
              150,
              "ml",
              "BBQ sauce"
            ],
            [
              1,
              "tbsp",
              "runny honey"
            ],
            [
              1,
              "tbsp",
              "Worcestershire sauce"
            ],
            [
              1,
              "tbsp",
              "olive oil"
            ],
            [
              2,
              "",
              "garlic cloves"
            ],
            [
              1,
              "tsp",
              "onion granules"
            ],
            [
              null,
              "",
              "Black pepper"
            ]
          ]
        }
      ],
      "method": [
        "Mix each marinade separately, coat the chicken well, then pop into freezer bags and keep in the fridge or freeze.",
        "Defrost overnight in the fridge before cooking.",
        "Cook the chicken thoroughly on the barbecue, in the oven or in a pan until piping hot throughout. For the Chinese Sticky marinade, brush over the optional glaze during the last few minutes of cooking if using."
      ],
      "timers": {},
      "tips": [
        [
          "Tip",
          "Keep raw marinated chicken chilled until cooking."
        ]
      ],
      "video": null,
      "keywords": "bbq marinades 5 ways chicken",
      "article": "<h2>Ingredient substitutions &amp; variations</h2><p>Choose any of the five marinades.</p><h2>Serving suggestions</h2><p>Serve cooked chicken with salad, rice or flatbreads.</p><h2>Make ahead</h2><p>Prepare the ingredients in advance and keep perishable ingredients covered in the fridge until needed.</p><h2>Leftovers</h2><p>Cool promptly, refrigerate and eat within 48 hours. Reheat only once until steaming hot throughout.</p><h2>Freezing</h2><p>Cool cooked portions promptly and freeze in airtight containers if suitable. Defrost in the fridge and reheat until steaming hot.</p><h2>Frequently asked questions</h2><details><summary>What should I keep in mind when making this?</summary><p>Keep raw marinated chicken chilled until cooking.</p></details><h2>Watch me make it</h2><p>Watch the full recipe video on Instagram: <a href=\"https://www.instagram.com/reel/DaDRMMYqhyN/\" target=\"_blank\" rel=\"noopener\">BBQ Marinades (5 Ways) on Instagram ↗</a></p>"
    },
    {
      "slug": "mini-lunchbox-cakes",
      "title": "Mini Lunchbox Cakes",
      "categories": [
        "lunch",
        "baking"
      ],
      "isNew": false,
      "image": "img/mini-lunchbox-cakes.jpg",
      "imagePos": "50% 50%",
      "summary": "I think these may have just become my new favourite lunchbox bake! They’re so soft, fluffy and squishy, made with simple ingredients and a little less sugar than a traditional sponge. I made half plain because my eldest…",
      "intro": [
        "I think these may have just become my new favourite lunchbox bake! They’re so soft, fluffy and squishy, made with simple ingredients and a little less sugar than a traditional sponge. I made half plain because my eldest prefers them that way, and added chocolate chips to the other half. They freeze really well too so they’re perfect for getting ahead!"
      ],
      "prep": 0,
      "cook": 45,
      "serves": 14,
      "prepLabel": "–",
      "servesUnit": "mini cakes",
      "cookLabel": "About 30–45 mins + chilling/setting (estimated)",
      "totalLabel": "About 30–45 mins + chilling/setting (estimated)",
      "facts": [
        [
          "Main ingredient",
          "Store-cupboard ingredients"
        ],
        [
          "Meal type",
          "Lunchbox & Snack"
        ],
        [
          "Cooking method",
          "Oven"
        ],
        [
          "Cuisine",
          "British"
        ],
        [
          "Difficulty",
          "Easy"
        ],
        [
          "Equipment",
          "Mixing bowl, Baking tray"
        ],
        [
          "Dietary",
          "Vegetarian (check individual ingredient labels)"
        ]
      ],
      "tags": [
        "Freezer-friendly",
        "Batch cooking",
        "Lunchbox-friendly",
        "Vegetarian"
      ],
      "ingredients": [
        {
          "group": "",
          "items": [
            [
              296,
              "g",
              "eggs (weighed out of their shells)"
            ],
            [
              296,
              "g",
              "softened butter"
            ],
            [
              220,
              "g",
              "golden granulated sugar"
            ],
            [
              296,
              "g",
              "self-raising flour"
            ],
            [
              0.75,
              "tsp",
              "baking powder"
            ],
            [
              1,
              "tbsp",
              "vanilla bean paste"
            ],
            [
              3,
              "tbsp",
              "milk"
            ],
            [
              [
                100,
                120
              ],
              "g",
              "chocolate chips (optional - fold into half the mixture)"
            ]
          ]
        }
      ],
      "method": [
        "Crack your eggs into a bowl and weigh them. Use the same weight of butter and self-raising flour as your eggs. I reduced the sugar slightly, using 220g instead of matching the egg weight.",
        "Preheat your oven to 170°C fan and grease your mini loaf tins.",
        "Cream together the butter and sugar for 4-5 minutes until pale and fluffy.",
        "Gradually beat in the eggs.",
        "Fold in the self-raising flour and baking powder, then stir through the vanilla bean paste and milk until you have a smooth batter.",
        "Divide the mixture in half. Leave one half plain and fold the chocolate chips into the other half.",
        "Fill each mini loaf cavity around two-thirds full.",
        "Bake for 18-22 minutes, or until golden and a skewer inserted into the centre comes out clean.",
        "Leave in the tins for 5-10 minutes before transferring to a wire rack to cool. They’re the perfect size for lunchboxes, after-school snacks or a little treat with a cuppa."
      ],
      "timers": {},
      "tips": [
        [
          "Tip",
          "Avoid overfilling the mini cake cases."
        ]
      ],
      "video": null,
      "keywords": "mini lunchbox cakes store cupboard ingredients",
      "article": "<h2>Ingredient substitutions &amp; variations</h2><p>Try different sprinkles.</p><h2>Serving suggestions</h2><p>Pack in lunchboxes or serve as a snack.</p><h2>Make ahead</h2><p>Make ahead and allow to cool or set fully before storing in an airtight container.</p><h2>Leftovers</h2><p>Store in an airtight container in a cool, dry place; refrigerate if topped with perishable frosting. Enjoy within 3 days.</p><h2>Freezing</h2><p>Freeze individual portions in an airtight container if needed; texture or decoration may change. Defrost in the fridge if perishable, otherwise at room temperature. No reheating needed for cold treats.</p><h2>Frequently asked questions</h2><details><summary>What should I keep in mind when making this?</summary><p>Avoid overfilling the mini cake cases.</p></details><h2>Watch me make it</h2><p>Watch the full recipe video on Instagram: <a href=\"https://www.instagram.com/reel/DaBGOmeiafI/\" target=\"_blank\" rel=\"noopener\">Mini Lunchbox Cakes on Instagram ↗</a></p>"
    },
    {
      "slug": "creamy-garlic-parmesan-chicken-pasta",
      "title": "Creamy Garlic Parmesan Chicken Pasta",
      "categories": [
        "dinners",
        "quick"
      ],
      "isNew": false,
      "image": null,
      "imagePos": "50% 50%",
      "summary": "This is perfect for a quick, easy midweek dinner!",
      "intro": [
        "This is perfect for a quick, easy midweek dinner!"
      ],
      "prep": 0,
      "cook": 45,
      "serves": 4,
      "prepLabel": "–",
      "servesLabel": "4–6",
      "cookLabel": "About 30–45 mins (estimated)",
      "totalLabel": "About 30–45 mins (estimated)",
      "facts": [
        [
          "Main ingredient",
          "Chicken"
        ],
        [
          "Meal type",
          "Dinner"
        ],
        [
          "Cooking method",
          "Hob"
        ],
        [
          "Cuisine",
          "Italian-inspired"
        ],
        [
          "Difficulty",
          "Easy"
        ],
        [
          "Equipment",
          "Large pan, Chopping board"
        ]
      ],
      "tags": [
        "Ready in 30 minutes"
      ],
      "ingredients": [
        {
          "group": "",
          "items": [
            [
              2,
              "",
              "chicken breasts"
            ],
            [
              1,
              "tsp",
              "paprika"
            ],
            [
              1,
              "tsp",
              "garlic granules"
            ],
            [
              1,
              "tsp",
              "oregano"
            ],
            [
              null,
              "",
              "Drizzle of oil"
            ]
          ]
        },
        {
          "group": "Sauce",
          "items": [
            [
              null,
              "",
              "Knob of butter"
            ],
            [
              1,
              "",
              "onion"
            ],
            [
              3,
              "",
              "garlic cloves"
            ],
            [
              1,
              "tsp",
              "paprika"
            ],
            [
              1,
              "tsp",
              "thyme"
            ],
            [
              1,
              "tsp",
              "oregano"
            ],
            [
              0.5,
              "tsp",
              "basil"
            ],
            [
              1,
              "tbsp",
              "plain flour"
            ],
            [
              325,
              "g",
              "Chicken stock or broth"
            ],
            [
              100,
              "ml",
              "double cream"
            ],
            [
              null,
              "",
              "Parmesan"
            ],
            [
              null,
              "",
              "Pasta of choice"
            ]
          ]
        }
      ],
      "method": [
        "Season the chicken with the paprika, garlic granules and oregano. Drizzle with olive oil.",
        "Pan fry until golden and cooked through, then set aside.",
        "Cook your pasta according to the packet instructions.",
        "In the same pan, melt the butter and cook the onion until softened.",
        "Add the garlic, paprika, thyme, oregano and basil and cook for 1 minute.",
        "Stir through the flour and cook for another minute.",
        "Pour in the chicken broth and cook for a couple of minutes until slightly thickened.",
        "Add the cream and simmer for a couple of minutes.",
        "Grate in the Parmesan and stir until smooth and creamy.",
        "Add the cooked pasta and sliced chicken and toss everything together until coated in the sauce."
      ],
      "timers": {},
      "tips": [
        [
          "Tip",
          "Add a splash of pasta water if the sauce is too thick."
        ]
      ],
      "video": null,
      "keywords": "creamy garlic parmesan chicken pasta",
      "article": "<h2>Ingredient substitutions &amp; variations</h2><p>Try another pasta shape.</p><h2>Serving suggestions</h2><p>Serve with greens.</p><h2>Make ahead</h2><p>Prepare the ingredients in advance and keep perishable ingredients covered in the fridge until needed.</p><h2>Leftovers</h2><p>Cool promptly, refrigerate and eat within 48 hours. Reheat only once until steaming hot throughout.</p><h2>Freezing</h2><p>Cool cooked portions promptly and freeze in airtight containers if suitable. Defrost in the fridge and reheat until steaming hot.</p><h2>Frequently asked questions</h2><details><summary>What should I keep in mind when making this?</summary><p>Add a splash of pasta water if the sauce is too thick.</p></details><h2>Watch me make it</h2><p>Watch the full recipe video on Instagram: <a href=\"https://www.instagram.com/reel/DZkOyWVCOLO/\" target=\"_blank\" rel=\"noopener\">Creamy Garlic Parmesan Chicken Pasta on Instagram ↗</a></p>"
    },
    {
      "slug": "creamy-cheddar-dauphinoise-potatoes",
      "title": "Creamy Cheddar Dauphinoise Potatoes",
      "categories": [
        "dinners"
      ],
      "isNew": false,
      "image": "img/cheddar-dauphinoise.jpg",
      "imagePos": "50% 50%",
      "summary": "I think dauphinoise potatoes are one of those dishes that people assume are really difficult to make… but honestly they’re so simple and make any meal feel that little bit more special. Creamy, cheesy, garlicky layers…",
      "intro": [
        "I think dauphinoise potatoes are one of those dishes that people assume are really difficult to make… but honestly they’re so simple and make any meal feel that little bit more special. Creamy, cheesy, garlicky layers of potato with a golden bubbling topping Perfect alongside a roast dinner, steak or even just because you fancy it!"
      ],
      "prep": 0,
      "cook": 45,
      "serves": 4,
      "prepLabel": "–",
      "cookLabel": "About 30–45 mins (estimated)",
      "totalLabel": "About 30–45 mins (estimated)",
      "facts": [
        [
          "Main ingredient",
          "Potato"
        ],
        [
          "Meal type",
          "Side / Sharing"
        ],
        [
          "Cooking method",
          "Oven & Hob"
        ],
        [
          "Cuisine",
          "Italian-inspired"
        ],
        [
          "Difficulty",
          "Easy"
        ],
        [
          "Equipment",
          "Saucepan, Ovenproof dish"
        ],
        [
          "Dietary",
          "Vegetarian (check individual ingredient labels)"
        ]
      ],
      "tags": [
        "Freezer-friendly",
        "Make-ahead",
        "Vegetarian"
      ],
      "ingredients": [
        {
          "group": "",
          "items": [
            [
              800,
              "g",
              "- 1kg Maris Piper or King Edward potatoes"
            ],
            [
              300,
              "ml",
              "double cream"
            ],
            [
              300,
              "ml",
              "whole milk"
            ],
            [
              3,
              "",
              "garlic clove"
            ],
            [
              125,
              "g",
              "mature cheddar"
            ],
            [
              25,
              "g",
              "Parmesan"
            ],
            [
              0.5,
              "tsp",
              "salt"
            ],
            [
              0.25,
              "tsp",
              "black pepper"
            ],
            [
              null,
              "",
              "Pinch of nutmeg"
            ],
            [
              0.5,
              "tsp",
              "dried thyme"
            ],
            [
              null,
              "",
              "Knob of butter for greasing the dish"
            ]
          ]
        }
      ],
      "method": [
        "Preheat the oven to 170°C fan.",
        "Butter an ovenproof dish.",
        "Add the cream, milk and garlic to a saucepan and bring to a gentle simmer.",
        "Stir in the Parmesan, salt, pepper, thyme and nutmeg.",
        "Thinly slice the potatoes.",
        "Layer the potatoes into the dish, pouring some of the cream mixture between each layer. I did 3 layers for reference.",
        "Pour over any remaining cream mixture and top with the cheddar & little extra Parmesan",
        "Bake for 45 minutes until golden, bubbling and cooked through.",
        "Leave to stand for 10 minutes before serving."
      ],
      "timers": {},
      "tips": [
        [
          "Tip",
          "Slice the potatoes evenly so they cook at the same rate."
        ]
      ],
      "video": null,
      "keywords": "creamy cheddar dauphinoise potatoes potato",
      "article": "<h2>Ingredient substitutions &amp; variations</h2><p>Try another melting cheese.</p><h2>Serving suggestions</h2><p>Serve with roast chicken or beef.</p><h2>Make ahead</h2><p>Prepare the ingredients in advance and keep perishable ingredients covered in the fridge until needed.</p><h2>Leftovers</h2><p>Cool promptly, refrigerate and eat within 48 hours. Reheat only once until steaming hot throughout.</p><h2>Freezing</h2><p>Cool cooked portions promptly and freeze in airtight containers if suitable. Defrost in the fridge and reheat until steaming hot.</p><h2>Frequently asked questions</h2><details><summary>What should I keep in mind when making this?</summary><p>Slice the potatoes evenly so they cook at the same rate.</p></details><h2>Watch me make it</h2><p>Watch the full recipe video on Instagram: <a href=\"https://www.instagram.com/reel/DZfeIQ7iU_T/\" target=\"_blank\" rel=\"noopener\">Creamy Cheddar Dauphinoise Potatoes on Instagram ↗</a></p>"
    },
    {
      "slug": "soft-cinnamon-rolls",
      "title": "Soft Cinnamon Rolls",
      "categories": [
        "baking"
      ],
      "isNew": false,
      "image": "img/amy-cinnamon-roll.jpg",
      "imagePos": "50% 45%",
      "summary": "Soft Cinnamon Rolls… wow! My hubbys FAVE!",
      "intro": [
        "Soft Cinnamon Rolls… wow! My hubbys FAVE!"
      ],
      "prep": 0,
      "cook": 180,
      "serves": 12,
      "prepLabel": "–",
      "servesUnit": "rolls",
      "cookLabel": "About 2–3 hrs incl. proving (estimated)",
      "totalLabel": "About 2–3 hrs incl. proving (estimated)",
      "facts": [
        [
          "Main ingredient",
          "Cinnamon"
        ],
        [
          "Meal type",
          "Dessert & Snack"
        ],
        [
          "Cooking method",
          "Oven"
        ],
        [
          "Cuisine",
          "British"
        ],
        [
          "Difficulty",
          "Easy"
        ],
        [
          "Equipment",
          "Large pan, Chopping board"
        ],
        [
          "Dietary",
          "Vegetarian (check individual ingredient labels)"
        ]
      ],
      "tags": [
        "Vegetarian"
      ],
      "ingredients": [
        {
          "group": "",
          "items": [
            [
              null,
              "",
              "For the flour paste"
            ],
            [
              30,
              "g",
              "bread flour"
            ],
            [
              180,
              "ml",
              "water"
            ],
            [
              null,
              "",
              "For the dough"
            ],
            [
              500,
              "g",
              "bread flour"
            ],
            [
              65,
              "g",
              "caster sugar"
            ],
            [
              7,
              "g",
              "fast action yeast"
            ],
            [
              0.75,
              "tsp",
              "salt"
            ],
            [
              80,
              "ml",
              "warm milk"
            ],
            [
              80,
              "ml",
              "double cream"
            ],
            [
              1,
              "",
              "egg"
            ],
            [
              1,
              "tsp",
              "vanilla paste or vanilla essence is fine"
            ],
            [
              100,
              "g",
              "unsalted soft butter"
            ],
            [
              null,
              "",
              "For the filling"
            ],
            [
              150,
              "g",
              "unsalted soft butter"
            ],
            [
              150,
              "g",
              "light brown sugar"
            ],
            [
              2,
              "tbsp",
              "ground cinnamon"
            ],
            [
              null,
              "",
              "For the frosting"
            ],
            [
              85,
              "g",
              "unsalted soft butter"
            ],
            [
              140,
              "g",
              "cream cheese"
            ],
            [
              120,
              "g",
              "icing sugar"
            ],
            [
              0.5,
              "tsp",
              "vanilla extract or essence"
            ],
            [
              1,
              "tbsp",
              "cream"
            ]
          ]
        }
      ],
      "method": [
        "Add the flour and water for the flour paste to a small pan and cook over a medium heat, stirring until it becomes a thick paste. Leave to cool.",
        "In a large bowl, mix together the bread flour, sugar and yeast. Add the warm milk, double cream, egg, vanilla and the cooled flour paste, then mix until a dough forms.",
        "Knead for a few minutes, then add the salt & softened butter a little at a time until combined and the dough is soft. Cover and leave to rise for around 1 hour (until puffy).",
        "Mix together the soft butter, brown sugar and cinnamon until it forms a spreadable filling.",
        "Roll the dough into a rectangle, spread over the filling, then roll it up tightly and cut into 12 rolls. I actually measured my rectangle and the rolls were approx 1.75inches",
        "Place the rolls into a lined baking dish, cover and leave to rise for another hour until nice and puffy.",
        "Pour a little warm cream over the top if using, then bake at 160°C fan for 30–35 minutes until golden.",
        "Mix together the frosting ingredients until smooth, then spread over the rolls while they’re still warm."
      ],
      "timers": {},
      "tips": [
        [
          "Tip",
          "Allow the dough to rise until puffy."
        ]
      ],
      "video": null,
      "keywords": "soft cinnamon rolls",
      "article": "<h2>Ingredient substitutions &amp; variations</h2><p>Adjust the cinnamon to taste.</p><h2>Serving suggestions</h2><p>Serve slightly warm.</p><h2>Make ahead</h2><p>Make ahead and allow to cool or set fully before storing in an airtight container.</p><h2>Leftovers</h2><p>Store in an airtight container in the fridge. Enjoy within 3 days.</p><h2>Freezing</h2><p>Freeze individual portions in an airtight container if needed; texture or decoration may change. Defrost in the fridge if perishable, otherwise at room temperature. No reheating needed for cold treats.</p><h2>Frequently asked questions</h2><details><summary>What should I keep in mind when making this?</summary><p>Allow the dough to rise until puffy.</p></details><h2>Watch me make it</h2><p>Watch the full recipe video on Instagram: <a href=\"https://www.instagram.com/reel/DZYPPkPi0zN/\" target=\"_blank\" rel=\"noopener\">Soft Cinnamon Rolls on Instagram ↗</a></p>"
    },
    {
      "slug": "easy-chicken-chorizo-rice",
      "title": "Easy Chicken & Chorizo Rice",
      "categories": [
        "dinners",
        "onepan",
        "quick"
      ],
      "isNew": false,
      "image": null,
      "imagePos": "50% 50%",
      "summary": "Is there anything better than a one pan dinner?",
      "intro": [
        "Is there anything better than a one pan dinner?"
      ],
      "prep": 0,
      "cook": 45,
      "serves": 4,
      "prepLabel": "–",
      "servesLabel": "4–6",
      "cookLabel": "About 30–45 mins (estimated)",
      "totalLabel": "About 30–45 mins (estimated)",
      "facts": [
        [
          "Main ingredient",
          "Chicken"
        ],
        [
          "Meal type",
          "Dinner"
        ],
        [
          "Cooking method",
          "Hob"
        ],
        [
          "Cuisine",
          "Spanish-inspired"
        ],
        [
          "Difficulty",
          "Easy"
        ],
        [
          "Equipment",
          "Large pan, Chopping board"
        ]
      ],
      "tags": [
        "Ready in 30 minutes"
      ],
      "ingredients": [
        {
          "group": "",
          "items": [
            [
              2,
              "",
              "chicken breasts"
            ],
            [
              0.5,
              "",
              "chorizo ring"
            ],
            [
              1,
              "",
              "onion"
            ],
            [
              1,
              "",
              "red pepper"
            ],
            [
              250,
              "g",
              "rice"
            ],
            [
              324,
              "ml",
              "chicken bone broth (or substitute with chicken stock)"
            ],
            [
              400,
              "g",
              "passata"
            ],
            [
              300,
              "ml",
              "water"
            ],
            [
              1,
              "tsp",
              "smoked paprika"
            ],
            [
              1,
              "tsp",
              "oregano"
            ],
            [
              1,
              "tsp",
              "thyme"
            ],
            [
              1.5,
              "tsp",
              "garlic granules"
            ],
            [
              null,
              "",
              "Salt & pepper"
            ]
          ]
        }
      ],
      "method": [
        "Fry the chorizo until it releases its oils.",
        "Add the chicken and cook until lightly golden.",
        "Add the onion and pepper and cook for a few minutes until softened.",
        "Stir through the smoked paprika, oregano, thyme and garlic granules.",
        "Add the rice and stir well.",
        "Pour in the bone broth (or stock), passata and water.",
        "Bring to a gentle simmer, pop the lid on and cook for 20 minutes.",
        "Remove from the heat and leave with the lid on for 5 minutes.",
        "Fluff with a fork and serve. It’s quick, easy and packed with flavour - perfect for those nights when everyone’s asking what’s for dinner every 5 minutes"
      ],
      "timers": {},
      "tips": [
        [
          "Tip",
          "Check the rice is tender and add liquid if needed."
        ]
      ],
      "video": null,
      "keywords": "easy chicken chorizo rice",
      "article": "<h2>Ingredient substitutions &amp; variations</h2><p>Use mild chorizo.</p><h2>Serving suggestions</h2><p>Serve with a green salad.</p><h2>Make ahead</h2><p>Prepare the ingredients in advance and keep perishable ingredients covered in the fridge until needed.</p><h2>Leftovers</h2><p>Cool cooked rice within one hour, refrigerate and eat within 24 hours. Reheat once until steaming hot.</p><h2>Freezing</h2><p>Cool cooked rice within one hour and freeze promptly in portions. Defrost in the fridge and reheat once until steaming hot.</p><h2>Frequently asked questions</h2><details><summary>What should I keep in mind when making this?</summary><p>Check the rice is tender and add liquid if needed.</p></details><h2>Watch me make it</h2><p>Watch the full recipe video on Instagram: <a href=\"https://www.instagram.com/reel/DZQWKyICPAp/\" target=\"_blank\" rel=\"noopener\">Easy Chicken & Chorizo Rice on Instagram ↗</a></p>"
    },
    {
      "slug": "20-minute-bbq-beef-sliders",
      "title": "20 Minute BBQ Beef Sliders",
      "categories": [
        "dinners",
        "quick",
        "fakeaways"
      ],
      "isNew": false,
      "image": "img/bbq-beef-sliders.jpg",
      "imagePos": "50% 35%",
      "summary": "One of those dinners that everyone gets excited about!",
      "intro": [
        "One of those dinners that everyone gets excited about!"
      ],
      "prep": 0,
      "cook": 20,
      "serves": 4,
      "prepLabel": "–",
      "cookLabel": "About 20 mins (estimated)",
      "totalLabel": "About 20 mins (estimated)",
      "facts": [
        [
          "Main ingredient",
          "Beef"
        ],
        [
          "Meal type",
          "Dinner"
        ],
        [
          "Cooking method",
          "Oven & Hob"
        ],
        [
          "Cuisine",
          "American-inspired"
        ],
        [
          "Difficulty",
          "Easy"
        ],
        [
          "Equipment",
          "Large pan, Chopping board"
        ]
      ],
      "tags": [
        "Ready in 30 minutes"
      ],
      "ingredients": [
        {
          "group": "",
          "items": [
            [
              500,
              "g",
              "beef mince"
            ],
            [
              1,
              "",
              "onion"
            ],
            [
              3,
              "",
              "rashers bacon"
            ],
            [
              1,
              "tsp",
              "garlic granules"
            ],
            [
              1,
              "tsp",
              "paprika"
            ],
            [
              1,
              "tsp",
              "oregano"
            ],
            [
              3,
              "tbsp",
              "BBQ sauce"
            ],
            [
              1,
              "tbsp",
              "Worcestershire sauce"
            ],
            [
              null,
              "",
              "Salt & pepper"
            ],
            [
              8,
              "",
              "brioche slider buns"
            ],
            [
              null,
              "",
              "Mozzarella slices"
            ],
            [
              null,
              "",
              "Drizzle of oil with garlic granules and parsley to brush over"
            ]
          ]
        }
      ],
      "method": [
        "Fry the bacon in a large pan for a few minutes until starting to crisp.",
        "Add the onion and cook until softened.",
        "Add the beef mince and cook until browned, breaking it up as you go.",
        "Stir through the garlic granules, paprika, oregano, salt and pepper.",
        "Add the BBQ sauce, Worcestershire sauce and mix until everything is coated.",
        "Lightly toast the brioche buns to stop them going soggy.",
        "Spoon the beef mixture onto the buns and top with mozzarella slices.",
        "Place the bun tops on and brush with garlic butter.",
        "Bake at 180°C fan until golden and the cheese has melted. Cheesy, garlicky, loaded with BBQ flavour and guaranteed to disappear in minutes Perfect for those nights when everyone’s starving and you need dinner on the table"
      ],
      "timers": {},
      "tips": [
        [
          "Tip",
          "Shape the sliders evenly so they cook at the same rate."
        ]
      ],
      "video": null,
      "keywords": "20 minute bbq beef sliders",
      "article": "<h2>Ingredient substitutions &amp; variations</h2><p>Try your favourite BBQ sauce.</p><h2>Serving suggestions</h2><p>Serve with salad or potato wedges.</p><h2>Make ahead</h2><p>Prepare the ingredients in advance and keep perishable ingredients covered in the fridge until needed.</p><h2>Leftovers</h2><p>Cool promptly, refrigerate and eat within 48 hours. Reheat only once until steaming hot throughout.</p><h2>Freezing</h2><p>Cool cooked portions promptly and freeze in airtight containers if suitable. Defrost in the fridge and reheat until steaming hot.</p><h2>Frequently asked questions</h2><details><summary>What should I keep in mind when making this?</summary><p>Shape the sliders evenly so they cook at the same rate.</p></details><h2>Watch me make it</h2><p>Watch the full recipe video on Instagram: <a href=\"https://www.instagram.com/reel/DZNLX7BCe5R/\" target=\"_blank\" rel=\"noopener\">20 Minute BBQ Beef Sliders on Instagram ↗</a></p>"
    },
    {
      "slug": "maltesers-caramel-crunch",
      "title": "Maltesers Caramel Crunch",
      "categories": [
        "baking"
      ],
      "isNew": false,
      "image": "img/maltesers-caramel-crunch.jpg",
      "imagePos": "50% 50%",
      "summary": "The fact Colby actually eats these when his list of approved sweet treats is VERY limited makes this feel like a huge parenting win ngl Perfect for making with the kids too because they’re so easy and no baking required",
      "intro": [
        "The fact Colby actually eats these when his list of approved sweet treats is VERY limited makes this feel like a huge parenting win ngl Perfect for making with the kids too because they’re so easy and no baking required"
      ],
      "prep": 0,
      "cook": 45,
      "serves": 12,
      "prepLabel": "–",
      "servesUnit": "squares",
      "cookLabel": "About 30–45 mins (estimated)",
      "totalLabel": "About 30–45 mins (estimated)",
      "facts": [
        [
          "Main ingredient",
          "Store-cupboard ingredients"
        ],
        [
          "Meal type",
          "Dinner"
        ],
        [
          "Cooking method",
          "Hob"
        ],
        [
          "Cuisine",
          "British"
        ],
        [
          "Difficulty",
          "Easy"
        ],
        [
          "Equipment",
          "Large pan, Chopping board"
        ],
        [
          "Dietary",
          "Vegetarian (check individual ingredient labels)"
        ]
      ],
      "tags": [
        "Vegetarian"
      ],
      "ingredients": [
        {
          "group": "Base",
          "items": [
            [
              100,
              "g",
              "Rice Krispies"
            ],
            [
              200,
              "g",
              "milk chocolate"
            ],
            [
              50,
              "g",
              "salted butter"
            ],
            [
              160,
              "g",
              "mini marshmallows"
            ],
            [
              0.333,
              "bag",
              "Maltesers"
            ]
          ]
        },
        {
          "group": "Caramel",
          "items": [
            [
              200,
              "g",
              "butter"
            ],
            [
              40,
              "g",
              "caster sugar"
            ],
            [
              70,
              "g",
              "golden syrup"
            ],
            [
              1,
              "tin",
              "condensed milk"
            ]
          ]
        },
        {
          "group": "Topping",
          "items": [
            [
              150,
              "g",
              "chocolate of your choice"
            ],
            [
              1,
              "tsp",
              "oil"
            ],
            [
              null,
              "",
              "Whole Maltesers"
            ],
            [
              null,
              "",
              "Crushed Maltesers"
            ]
          ]
        }
      ],
      "method": [
        "Melt the butter, marshmallows and chocolate together over a low heat (or microwave in short bursts), stirring until smooth.",
        "Pour over the Rice Krispies and mix well.",
        "Leave to cool slightly, then stir through the crushed Maltesers.",
        "Press into a lined tin and flatten evenly.",
        "For the caramel, add the butter, sugar, golden syrup and condensed milk to a pan.",
        "Cook over a low-medium heat, whisking continuously until thickened and caramel coloured",
        "Pour over the base and leave to set slightly.",
        "Melt the chocolate with the oil and pour over the caramel.",
        "Top with whole and crushed Maltesers.",
        "Pop into the fridge for at least 2 hours before slicing"
      ],
      "timers": {},
      "tips": [
        [
          "Tip",
          "Let the layers set before cutting."
        ]
      ],
      "video": null,
      "keywords": "maltesers caramel crunch store cupboard ingredients",
      "article": "<h2>Ingredient substitutions &amp; variations</h2><p>Try a different chocolate topping.</p><h2>Serving suggestions</h2><p>Serve in small squares as a treat.</p><h2>Make ahead</h2><p>Make ahead and allow to cool or set fully before storing in an airtight container.</p><h2>Leftovers</h2><p>Store in an airtight container in the fridge. Enjoy within 3 days.</p><h2>Freezing</h2><p>Freeze individual portions in an airtight container if needed; texture or decoration may change. Defrost in the fridge if perishable, otherwise at room temperature. No reheating needed for cold treats.</p><h2>Frequently asked questions</h2><details><summary>What should I keep in mind when making this?</summary><p>Let the layers set before cutting.</p></details><h2>Watch me make it</h2><p>Watch the full recipe video on Instagram: <a href=\"https://www.instagram.com/reel/DYpoYn0C43B/\" target=\"_blank\" rel=\"noopener\">Maltesers Caramel Crunch on Instagram ↗</a></p>"
    },
    {
      "slug": "healthy-2-ingredient-mini-pizzas",
      "title": "Healthy 2-Ingredient Mini Pizzas",
      "categories": [
        "lunch",
        "dinners"
      ],
      "isNew": false,
      "image": "img/amy-mini-pizzas.jpg",
      "imagePos": "50% 40%",
      "summary": "Healthy 2 Ingredient Mini Pizzas The snack I make when the kids are hungry again… 10 minutes after eating These mini pizzas are one of my favourite freezer staples because they’re so easy, actually filling and the kids…",
      "intro": [
        "Healthy 2 Ingredient Mini Pizzas The snack I make when the kids are hungry again… 10 minutes after eating These mini pizzas are one of my favourite freezer staples because they’re so easy, actually filling and the kids love them. Perfect for lunchboxes, after school snacks or quick picky lunches during chaotic weeks"
      ],
      "prep": 0,
      "cook": 45,
      "serves": 12,
      "prepLabel": "–",
      "servesUnit": "pizzas",
      "cookLabel": "About 30–45 mins (estimated)",
      "totalLabel": "About 30–45 mins (estimated)",
      "facts": [
        [
          "Main ingredient",
          "Store-cupboard ingredients"
        ],
        [
          "Meal type",
          "Dinner"
        ],
        [
          "Cooking method",
          "Oven"
        ],
        [
          "Cuisine",
          "Italian-inspired"
        ],
        [
          "Difficulty",
          "Easy"
        ],
        [
          "Equipment",
          "Large pan, Chopping board"
        ],
        [
          "Dietary",
          "Vegetarian (check individual ingredient labels)"
        ]
      ],
      "tags": [
        "Freezer-friendly",
        "Make-ahead",
        "Vegetarian"
      ],
      "ingredients": [
        {
          "group": "",
          "items": [
            [
              450,
              "g",
              "Greek yoghurt"
            ],
            [
              450,
              "g",
              "self-raising flour"
            ],
            [
              null,
              "",
              "Pizza sauce (I used tomato puree with garlic and oregano and water)"
            ],
            [
              null,
              "",
              "Cheese"
            ],
            [
              null,
              "",
              "Any toppings you like"
            ]
          ]
        }
      ],
      "method": [
        "In a bowl knead together the yoghurt and flour until a soft dough forms.",
        "On a floured surface, roll out and cut into mini pizzas (any shape works but we went circles which are perfect for packed lunches).",
        "Re-roll the dough until it’s all used up.",
        "Top with pizza sauce, cheese and your chosen toppings.",
        "Bake at 180°C fan for approx 20 minutes until golden and cooked through."
      ],
      "timers": {},
      "tips": [
        [
          "Tip",
          "Keep the bases evenly sized."
        ]
      ],
      "video": null,
      "keywords": "healthy 2 ingredient mini pizzas store cupboard ingredients",
      "article": "<h2>Ingredient substitutions &amp; variations</h2><p>Try different pizza toppings.</p><h2>Serving suggestions</h2><p>Serve with salad or pack cold in lunchboxes.</p><h2>Make ahead</h2><p>Prepare the ingredients in advance and keep perishable ingredients covered in the fridge until needed.</p><h2>Leftovers</h2><p>Cool promptly, refrigerate and eat within 48 hours. Reheat only once until steaming hot throughout.</p><h2>Freezing</h2><p>Cool cooked portions promptly and freeze in airtight containers if suitable. Defrost in the fridge and reheat until steaming hot.</p><h2>Frequently asked questions</h2><details><summary>What should I keep in mind when making this?</summary><p>Keep the bases evenly sized.</p></details><h2>Watch me make it</h2><p>Watch the full recipe video on Instagram: <a href=\"https://www.instagram.com/reel/DYoXgjMi8A0/\" target=\"_blank\" rel=\"noopener\">Healthy 2-Ingredient Mini Pizzas on Instagram ↗</a></p>"
    },
    {
      "slug": "20-minute-creamy-cajun-chicken-orzo",
      "title": "20 Minute Creamy Cajun Chicken Orzo",
      "categories": [
        "dinners",
        "onepan",
        "quick"
      ],
      "isNew": false,
      "image": null,
      "imagePos": "50% 50%",
      "summary": "One of those dinners that looks like you’ve made loads of effort when actually it’s all done in one pan and takes hardly any effort",
      "intro": [
        "One of those dinners that looks like you’ve made loads of effort when actually it’s all done in one pan and takes hardly any effort"
      ],
      "prep": 0,
      "cook": 20,
      "serves": 4,
      "prepLabel": "–",
      "servesLabel": "4–6",
      "cookLabel": "About 20 mins (estimated)",
      "totalLabel": "About 20 mins (estimated)",
      "facts": [
        [
          "Main ingredient",
          "Chicken"
        ],
        [
          "Meal type",
          "Dinner"
        ],
        [
          "Cooking method",
          "Hob"
        ],
        [
          "Cuisine",
          "Italian-inspired"
        ],
        [
          "Difficulty",
          "Easy"
        ],
        [
          "Equipment",
          "Large pan, Chopping board"
        ]
      ],
      "tags": [
        "Ready in 30 minutes"
      ],
      "ingredients": [
        {
          "group": "",
          "items": [
            [
              250,
              "g",
              "orzo"
            ],
            [
              2,
              "",
              "chicken breasts"
            ],
            [
              1,
              "",
              "onion"
            ],
            [
              1,
              "",
              "pepper"
            ],
            [
              [
                2,
                3
              ],
              "",
              "garlic cloves"
            ],
            [
              700,
              "ml",
              "chicken stock"
            ],
            [
              100,
              "g",
              "soft cheese for us"
            ],
            [
              50,
              "g",
              "grated cheddar"
            ],
            [
              1,
              "tsp",
              "Cajun seasoning to start (then add more to taste) is the Cajun seasoning I like best!"
            ]
          ]
        }
      ],
      "method": [
        "Add a drizzle of oil into a large pan and cook the onions and peppers for a few mins until softened.",
        "Add the Cajun and garlic and cook for another minute.",
        "Add the chicken along and cook until the chicken is white (doesn’t need to be fully cooked).",
        "Stir through the orzo and pour in the chicken stock.",
        "Leave to simmer uncovered for around 12–15 minutes, stirring regularly, until the orzo is cooked and most of the liquid has absorbed.",
        "Stir through the soft cheese and cheddar until melted and creamy.",
        "Taste and add extra Cajun seasoning if needed before serving Honestly the perfect ‘everyone’s starving and I can’t be bothered’ dinner"
      ],
      "timers": {},
      "tips": [
        [
          "Tip",
          "Stir the orzo regularly and add liquid if needed."
        ]
      ],
      "video": null,
      "keywords": "20 minute creamy cajun chicken orzo",
      "article": "<h2>Ingredient substitutions &amp; variations</h2><p>Use a milder Cajun seasoning.</p><h2>Serving suggestions</h2><p>Serve with greens.</p><h2>Make ahead</h2><p>Prepare the ingredients in advance and keep perishable ingredients covered in the fridge until needed.</p><h2>Leftovers</h2><p>Cool promptly, refrigerate and eat within 48 hours. Reheat only once until steaming hot throughout.</p><h2>Freezing</h2><p>Cool cooked portions promptly and freeze in airtight containers if suitable. Defrost in the fridge and reheat until steaming hot.</p><h2>Frequently asked questions</h2><details><summary>What should I keep in mind when making this?</summary><p>Stir the orzo regularly and add liquid if needed.</p></details><h2>Watch me make it</h2><p>Watch the full recipe video on Instagram: <a href=\"https://www.instagram.com/reel/DYY4iOXiVDs/\" target=\"_blank\" rel=\"noopener\">20 Minute Creamy Cajun Chicken Orzo on Instagram ↗</a></p>"
    },
    {
      "slug": "greggs-style-steak-bakes",
      "title": "Greggs-Style Steak Bakes",
      "categories": [
        "fakeaways",
        "dinners"
      ],
      "isNew": false,
      "image": null,
      "imagePos": "50% 50%",
      "summary": "(Better Than) Greggs Steak Bakes",
      "intro": [
        "(Better Than) Greggs Steak Bakes"
      ],
      "prep": 0,
      "cook": 45,
      "serves": 8,
      "prepLabel": "–",
      "servesUnit": "bakes",
      "cookLabel": "About 30–45 mins (estimated)",
      "totalLabel": "About 30–45 mins (estimated)",
      "facts": [
        [
          "Main ingredient",
          "Store-cupboard ingredients"
        ],
        [
          "Meal type",
          "Dinner"
        ],
        [
          "Cooking method",
          "Oven & Hob"
        ],
        [
          "Cuisine",
          "British"
        ],
        [
          "Difficulty",
          "Easy"
        ],
        [
          "Equipment",
          "Large pan, Chopping board"
        ]
      ],
      "tags": [
        "Freezer-friendly"
      ],
      "ingredients": [
        {
          "group": "",
          "items": [
            [
              400,
              "g",
              "lean diced beef"
            ],
            [
              1,
              "",
              "onion"
            ],
            [
              1,
              "",
              "garlic clove"
            ],
            [
              1,
              "tsp",
              "thyme"
            ],
            [
              1,
              "tbsp",
              "Worcestershire sauce"
            ],
            [
              1,
              "tbsp",
              "tomato purée"
            ],
            [
              300,
              "ml",
              "beef stock"
            ],
            [
              2,
              "tbsp",
              "plain flour"
            ],
            [
              null,
              "",
              "Salt & pepper"
            ],
            [
              2,
              "",
              "rolls puff pastry"
            ],
            [
              1,
              "",
              "egg (for egg wash)"
            ]
          ]
        }
      ],
      "method": [
        "Coat the beef lightly in flour, salt & pepper.",
        "Heat a little oil in a pan and brown the beef all over until golden. Remove from the pan and set aside.",
        "In the same pan, add a little butter & soften the onion for a few minutes, then add the garlic and thyme.",
        "Stir in the tomato purée and Worcestershire sauce and cook for 1 minute.",
        "Pour in the beef stock, add the beef back in, pop the lid on and simmer on low for around 2 hours until the beef is tender.",
        "Remove the lid for the last 10–15 minutes so the sauce thickens up. You want it thick and glossy.",
        "Let the filling cool slightly.",
        "Cut your puff pastry into 8 rectangles, spoon the filling onto one side, fold over and crimp the edges with a fork.",
        "Brush with egg wash and poke a few slits in the top of each bake with a knife and bake at 200°C fan for 20–25 minutes until golden and crispy. They freeze beautifully too!"
      ],
      "timers": {},
      "tips": [
        [
          "Tip",
          "Let the filling cool before assembling."
        ]
      ],
      "video": null,
      "keywords": "greggs style steak bakes store cupboard ingredients",
      "article": "<h2>Ingredient substitutions &amp; variations</h2><p>Use another cut of beef suitable for slow cooking.</p><h2>Serving suggestions</h2><p>Serve with mash or baked beans.</p><h2>Make ahead</h2><p>Prepare the ingredients in advance and keep perishable ingredients covered in the fridge until needed.</p><h2>Leftovers</h2><p>Cool promptly, refrigerate and eat within 48 hours. Reheat only once until steaming hot throughout.</p><h2>Freezing</h2><p>Cool cooked portions promptly and freeze in airtight containers if suitable. Defrost in the fridge and reheat until steaming hot.</p><h2>Frequently asked questions</h2><details><summary>What should I keep in mind when making this?</summary><p>Let the filling cool before assembling.</p></details><h2>Watch me make it</h2><p>Watch the full recipe video on Instagram: <a href=\"https://www.instagram.com/reel/DYMdEv1CqhZ/\" target=\"_blank\" rel=\"noopener\">Greggs-Style Steak Bakes on Instagram ↗</a></p>"
    },
    {
      "slug": "school-cake",
      "title": "School Cake",
      "categories": [
        "baking"
      ],
      "isNew": false,
      "image": "img/school-cake.jpg",
      "imagePos": "50% 45%",
      "summary": "The only School Cake recipe you’ll ever need! The taste of pure nostalgia… if you know, you KNOW",
      "intro": [
        "The only School Cake recipe you’ll ever need! The taste of pure nostalgia… if you know, you KNOW"
      ],
      "prep": 0,
      "cook": 45,
      "serves": 15,
      "prepLabel": "–",
      "servesUnit": "slices",
      "cookLabel": "About 30–45 mins + chilling/setting (estimated)",
      "totalLabel": "About 30–45 mins + chilling/setting (estimated)",
      "facts": [
        [
          "Main ingredient",
          "Store-cupboard ingredients"
        ],
        [
          "Meal type",
          "Dessert & Snack"
        ],
        [
          "Cooking method",
          "Oven"
        ],
        [
          "Cuisine",
          "British"
        ],
        [
          "Difficulty",
          "Easy"
        ],
        [
          "Equipment",
          "Mixing bowl, Baking tray"
        ],
        [
          "Dietary",
          "Vegetarian (check individual ingredient labels)"
        ]
      ],
      "tags": [
        "Vegetarian"
      ],
      "ingredients": [
        {
          "group": "",
          "items": [
            [
              4,
              "",
              "eggs"
            ],
            [
              null,
              "",
              "Butter/Stork (room temp)"
            ],
            [
              null,
              "",
              "Caster sugar"
            ],
            [
              null,
              "",
              "Self raising flour"
            ],
            [
              1,
              "tsp",
              "vanilla extract"
            ],
            [
              50,
              "ml",
              "milk"
            ],
            [
              null,
              "",
              "Top tip: Weigh your 4 eggs and whatever that weighs is how much butter, sugar & flour you use."
            ],
            [
              null,
              "",
              "My eggs weighed 207g so I used 207g of each"
            ]
          ]
        }
      ],
      "method": [
        "Preheat the oven to 160°C fan.",
        "Cream together your butter and sugar until pale, fluffy and fully mixed.",
        "Add in the eggs, flour and vanilla extract then mix again until smooth.",
        "Slowly add the milk mixing gradually until the batter is perfect.",
        "Pour into a greased tin and bake for 35–40 minutes at 160°C fan.",
        "Icing",
        "400g icing sugar",
        "Approx 5 tbsp water",
        "Sprinkles & sweets (if you wanna go above and beyond )",
        "Icing Method:",
        "Gradually add the water to the icing sugar until you get the right consistency.",
        "You want it quite thick so it covers the cake nicely AND sets firm.",
        "Spread it over the cake, decorate however you like and let it set.",
        "Important… don’t cut it for at least an hour so the icing sets properly!"
      ],
      "timers": {},
      "tips": [
        [
          "Tip",
          "Cool the cake completely before icing."
        ]
      ],
      "video": null,
      "keywords": "school cake store cupboard ingredients",
      "article": "<h2>Ingredient substitutions &amp; variations</h2><p>Try different sprinkles.</p><h2>Serving suggestions</h2><p>Cut into slices and serve as a sweet treat.</p><h2>Make ahead</h2><p>Make ahead and allow to cool or set fully before storing in an airtight container.</p><h2>Leftovers</h2><p>Store in an airtight container in a cool, dry place; refrigerate if topped with perishable frosting. Enjoy within 3 days.</p><h2>Freezing</h2><p>Freeze individual portions in an airtight container if needed; texture or decoration may change. Defrost in the fridge if perishable, otherwise at room temperature. No reheating needed for cold treats.</p><h2>Frequently asked questions</h2><details><summary>What should I keep in mind when making this?</summary><p>Cool the cake completely before icing.</p></details><h2>Watch me make it</h2><p>Watch the full recipe video on Instagram: <a href=\"https://www.instagram.com/reel/DYESKbNCzcl/\" target=\"_blank\" rel=\"noopener\">School Cake on Instagram ↗</a></p>"
    },
    {
      "slug": "kinder-cookies",
      "title": "Kinder Cookies",
      "categories": [
        "baking"
      ],
      "isNew": true,
      "image": "img/amy-cookies.jpg",
      "imagePos": "50% 40%",
      "summary": "Beautifully golden on the outside with a soft, gooey middle and packed with chunks of Kinder chocolate. My go-to bakery-style cookies!",
      "intro": [
        "I don’t like to brag but these cookies are an 11/10!",
        "Beautifully golden on the outside with a soft, gooey middle and packed with delicious chunks of Kinder chocolate. If you love bakery-style cookies, you’re going to LOVE these!",
        "This is my go-to cookie dough recipe that I’ve been using for years, and you can have SO much fun switching up the chocolate and fillings depending on what you fancy.",
        "I nearly always have a few cookie dough balls stashed in the freezer too, because cookies on demand is always a good idea!"
      ],
      "prep": 15,
      "cook": 11,
      "serves": 10,
      "servesUnit": "cookies",
      "cookLabel": "11–15 mins",
      "totalLabel": "26–30 mins + cooling",
      "facts": [
        [
          "Main ingredient",
          "Chocolate"
        ],
        [
          "Meal type",
          "Dessert & Snack"
        ],
        [
          "Cooking method",
          "Oven"
        ],
        [
          "Difficulty",
          "Easy"
        ],
        [
          "Equipment",
          "Mixing bowl, baking tray and baking paper"
        ],
        [
          "Dietary",
          "Vegetarian (check individual ingredient labels)"
        ]
      ],
      "tags": [
        "Vegetarian",
        "Freezer-friendly",
        "Make-ahead",
        "Batch cooking"
      ],
      "ingredients": [
        {
          "group": "",
          "items": [
            [
              125,
              "g",
              "salted butter, softened"
            ],
            [
              100,
              "g",
              "light brown sugar"
            ],
            [
              75,
              "g",
              "caster sugar"
            ],
            [
              250,
              "g",
              "plain flour"
            ],
            [
              0.5,
              "tsp",
              "baking powder"
            ],
            [
              0.5,
              "tsp",
              "bicarbonate of soda"
            ],
            [
              2,
              "",
              "egg yolks"
            ],
            [
              200,
              "g",
              "Kinder chocolate, chopped into chunks, including extra for the tops",
              "Approx."
            ]
          ]
        }
      ],
      "method": [
        "Preheat your oven to 170°C fan (190°C conventional) and line a baking tray with baking paper.",
        "Cream together the softened butter and both sugars until combined.",
        "Add the flour, baking powder, bicarbonate of soda and egg yolks and mix until everything comes together into a cookie dough.",
        "Fold through the chopped Kinder chocolate, reserving a few chunks for the tops.",
        "Divide the dough into 10 evenly sized balls and push an extra chunk of Kinder chocolate into the top of each one.",
        "Place the cookie dough balls onto your lined baking tray, leaving plenty of space between each one to allow them to spread.",
        "Bake at 170°C fan for around 11–15 minutes. I usually find mine take around 11 minutes. You want to take them out when the edges are just beginning to crack and the centres are still soft but no longer look wet or raw.",
        "As soon as they come out of the oven, carefully drop the baking tray onto a heatproof work surface from a few centimetres up. This helps them flatten slightly and gives you that lovely bakery-style finish.",
        "Leave the cookies on the baking tray for around 10 minutes before moving them onto a wire rack. They’ll continue cooking and firming up as they cool while keeping that lovely soft, gooey middle."
      ],
      "timers": {
        "7": 11,
        "9": 10
      },
      "tips": [
        [
          "Use softened butter rather than melted butter",
          "You want it to be soft enough to cream together with the sugars but not oily or completely melted, as this can affect how much your cookies spread."
        ],
        [
          "Use both types of sugar",
          "The light brown sugar helps give the cookies that lovely soft, chewy texture, while the caster sugar helps create those slightly crisp edges."
        ],
        [
          "Use egg yolks rather than whole eggs",
          "This is one of the reasons these cookies have such a lovely rich, soft texture."
        ],
        [
          "Don’t overmix your cookie dough",
          "Mix until everything has just come together before folding through your chocolate."
        ],
        [
          "Keep your chocolate in fairly generous chunks",
          "So you get those lovely pockets of melted chocolate throughout the cookies."
        ],
        [
          "Weigh your cookie dough balls",
          "If you want them to be more uniform in size and bake evenly."
        ],
        [
          "Leave plenty of space between the cookies",
          "They’ll spread during baking. You may need to bake them in batches."
        ],
        [
          "Don’t overbake your cookies",
          "I usually find mine take around 11 minutes. They should still feel soft in the centre when you take them out of the oven, but the dough shouldn’t be raw. They’ll continue to firm up as they cool."
        ],
        [
          "Drop the baking tray",
          "Dropping it gently onto a heatproof surface as soon as the cookies come out of the oven helps them settle and gives them that lovely bakery-style appearance."
        ],
        [
          "Be patient when they come out of the oven",
          "Leaving them on the baking tray for around 10 minutes allows them to firm up enough to move without falling apart."
        ]
      ],
      "video": null,
      "keywords": "kinder chocolate cookies cookie dough bakery-style biscuits",
      "article": "<h2>Ingredient substitutions &amp; variations</h2><p>This is my signature cookie dough recipe, and one of the reasons I love it so much is how versatile it is. You can switch up the chocolate and fillings to create SO many different flavours!</p><ul><li><strong>Kinder chocolate:</strong> You can swap this for milk, white or dark chocolate chunks, or a combination of all three.</li><li><strong>Butter:</strong> If you’re using unsalted butter instead of salted butter, add a small pinch of salt to the cookie dough.</li><li><strong>Light brown sugar:</strong> Dark brown sugar could also work, although it will give the cookies a slightly deeper caramel flavour and may alter the texture.</li></ul><p>Some of my favourite cookie flavour combinations include:</p><ul><li>Kinder chocolate</li><li>Triple chocolate</li><li>Chocolate and toffee</li><li>White chocolate with a Biscoff centre</li><li>Milk chocolate and caramel</li><li>Chocolate orange</li><li>White chocolate and raspberry</li><li>Mini Eggs</li></ul><p>For filled cookies, flatten your cookie dough ball slightly, add your chosen filling to the centre and carefully wrap the dough around it, making sure the filling is completely sealed inside before baking.</p><h2>Serving suggestions</h2><p>These cookies are absolutely delicious on their own, particularly when they’re still slightly warm and the chocolate is lovely and melted! You could also enjoy them:</p><ul><li>With a glass of cold milk</li><li>With a cup of tea or coffee</li><li>Warm with a scoop of vanilla ice cream</li><li>As part of a dessert sharing platter</li><li>Sandwiched together with ice cream</li><li>As a homemade gift for friends and family</li></ul><h2>Make ahead</h2><p>This cookie dough is perfect for preparing ahead of time. You can make the dough, divide it into individual cookie dough balls and store them in an airtight container in the fridge for up to 24 hours before baking.</p><p>If you’re baking your cookies straight from the fridge, they may need an extra minute or two in the oven.</p><p>Alternatively, you can freeze your cookie dough balls and bake them whenever the cookie craving hits! I nearly always have a few cookie dough balls stashed in my freezer. It’s such an easy way to enjoy freshly baked cookies without having to make an entire batch every time.</p><h2>Leftovers</h2><p>Once completely cooled, store any leftover baked cookies in an airtight container at room temperature for up to 3–4 days. Make sure the cookies are completely cool before storing them to prevent condensation from affecting their texture.</p><p>If you want to bring back that freshly baked, gooey texture, simply pop a cookie into the microwave for around 10–15 seconds. They’re also delicious warmed slightly in the oven.</p><h2>Freezing</h2><p>These cookies are brilliant for freezing, both before and after baking.</p><h3>Freezing cookie dough</h3><p>Prepare your cookie dough as instructed and divide it into 10 individual balls. Place the dough balls onto a lined baking tray or freezer-safe plate and freeze until firm. Once frozen, transfer them into a freezer-safe bag or airtight container. Label with the date, oven temperature and cooking instructions. Freeze for up to 3 months for the best quality.</p><p>You can bake the cookie dough balls straight from frozen, so there’s no need to defrost them first. Bake at 170°C fan, allowing a few extra minutes compared with the original cooking time. Keep an eye on them and remove them once the edges are beginning to crack and the centres are set but still soft. Leave them to cool on the baking tray for around 10 minutes before moving.</p><h3>Freezing baked cookies</h3><p>Allow your baked cookies to cool completely before transferring them to a freezer-safe bag or airtight container. Separate the layers with baking paper if needed to prevent them from sticking together. Freeze for up to 3 months for the best quality.</p><p>Allow them to defrost at room temperature before serving. You can also warm them briefly in the microwave to bring back that lovely soft, gooey texture.</p><h2>Frequently asked questions</h2><details><summary>Do I need to chill the cookie dough before baking?</summary><p>No! One of the things I love about this recipe is that there’s no need to chill the cookie dough before baking. However, if your kitchen is particularly warm and the dough feels very soft, you can pop it into the fridge for 20–30 minutes.</p></details><details><summary>Why do you only use egg yolks?</summary><p>Using egg yolks rather than whole eggs helps create a richer, softer and chewier cookie without making the texture too cakey.</p></details><details><summary>Why are my cookies spreading too much?</summary><p>Your butter may have been too warm or your dough may have become too soft. Make sure you’re using softened rather than melted butter, and try chilling your dough briefly before baking if needed.</p></details><details><summary>Why are my cookies hard?</summary><p>The most likely reason is that they’ve been baked for too long. Remember that the cookies will continue to firm up as they cool, so don’t wait until they’re completely firm before taking them out of the oven.</p></details><details><summary>Can I use different chocolate?</summary><p>Absolutely! This is my go-to cookie dough recipe and you can switch up the chocolate and fillings depending on what you fancy. It’s such a versatile recipe.</p></details><details><summary>Can I bake the cookies straight from frozen?</summary><p>Yes! There’s no need to defrost your frozen cookie dough balls before baking. Simply bake them at the same oven temperature, allowing a few extra minutes of cooking time.</p></details><details><summary>Why do you drop the baking tray after baking?</summary><p>Gently dropping the baking tray onto a heatproof surface helps the cookies settle and flatten slightly, giving them that lovely bakery-style finish.</p></details><details><summary>Can I make smaller cookies?</summary><p>Yes! Simply divide your dough into smaller portions and reduce the baking time accordingly. Keep an eye on them as smaller cookies will cook more quickly.</p></details><details><summary>Can I double the recipe?</summary><p>Absolutely! This recipe is brilliant for batch baking. You can double the ingredients, bake as many cookies as you need and freeze the remaining dough balls for another day.</p></details><details><summary>What can I do with the leftover egg whites?</summary><p>Don’t throw them away! You could use them to make meringues, add them to scrambled eggs or an omelette, or freeze them for another baking day.</p></details><h2>More baking inspiration</h2><p>If you love these Kinder cookies, don’t forget to explore the rest of my <a href=\"recipes.html#baking\">baking recipes</a> for more easy, delicious homemade treats for the whole family.</p>"
    },
    {
      "slug": "creamy-lemon-salmon-risotto",
      "title": "Creamy Lemon & Salmon Risotto",
      "categories": [
        "quick",
        "dinners"
      ],
      "isNew": true,
      "image": "img/amy-salmon-risotto.jpg",
      "imagePos": "45% 40%",
      "summary": "Beautifully creamy risotto with flaky Cajun-seasoned salmon, fresh lemon, mascarpone and plenty of Parmesan. On the table in 23 minutes!",
      "intro": [
        "This is one of those dinners that feels a little bit fancy but is actually SO easy to make! Beautifully creamy risotto with flaky Cajun-seasoned salmon, fresh lemon, mascarpone and plenty of Parmesan.",
        "If you’ve always been a little intimidated by making risotto, this is your sign to give it a go! It’s made with simple ingredients, packed with flavour and is such a lovely, comforting family dinner.",
        "And it took me just 23 minutes from start to finish! Perfect for those busy evenings when you want something delicious without spending hours in the kitchen."
      ],
      "prep": 5,
      "cook": 20,
      "serves": 4,
      "cookLabel": "About 20 mins",
      "totalLabel": "About 25 mins",
      "facts": [
        [
          "Main ingredient",
          "Salmon & Rice"
        ],
        [
          "Meal type",
          "Dinner"
        ],
        [
          "Cooking method",
          "Hob"
        ],
        [
          "Cuisine",
          "Italian-inspired"
        ],
        [
          "Difficulty",
          "Easy"
        ],
        [
          "Dietary",
          "Gluten-free adaptable (check stock and seasoning ingredients)"
        ]
      ],
      "tags": [
        "Ready in 30 minutes",
        "Gluten-free adaptable",
        "Budget-friendly",
        "Freezer-friendly"
      ],
      "ingredients": [
        {
          "group": "",
          "items": [
            [
              4,
              "",
              "salmon fillets (2 would be fine if you want to reduce costs)"
            ],
            [
              300,
              "g",
              "risotto rice"
            ],
            [
              1,
              "",
              "onion, finely chopped"
            ],
            [
              2,
              "",
              "garlic cloves or 2 tsp lazy garlic"
            ],
            [
              1,
              "tsp",
              "mixed herbs"
            ],
            [
              null,
              "",
              "A little Cajun seasoning, to taste"
            ],
            [
              1,
              "",
              "chicken stock cube"
            ],
            [
              1,
              "litre",
              "boiling water",
              "Approx."
            ],
            [
              null,
              "",
              "Zest of 1 lemon"
            ],
            [
              null,
              "",
              "Juice of ½ lemon (plus extra to taste)"
            ],
            [
              80,
              "g",
              "mascarpone",
              "Approx."
            ],
            [
              30,
              "g",
              "Parmesan",
              "Approx."
            ],
            [
              null,
              "",
              "A knob of butter"
            ],
            [
              null,
              "",
              "A drizzle of oil"
            ],
            [
              null,
              "",
              "Black pepper, to taste"
            ]
          ]
        }
      ],
      "method": [
        "Heat a knob of butter and a drizzle of oil in a large frying pan over a medium heat. Add your finely chopped onion and cook for a few minutes until softened.",
        "Add your crushed garlic and cook for another minute.",
        "Meanwhile, heat a little oil in a separate frying pan, add your salmon fillets and sprinkle over a little Cajun seasoning.",
        "Add your risotto rice and mixed herbs to the pan with your onions and garlic. Give everything a good stir, making sure the rice is coated in all that lovely butter and oil.",
        "Crumble your chicken stock cube directly into the pan and gradually add your boiling water, a little at a time, stirring regularly and allowing the rice to absorb most of the liquid before adding more.",
        "Once your salmon is seared on all sides, remove any skin and check for bones before transferring it to your risotto. It doesn’t need to be fully cooked at this stage as it’ll finish cooking in the risotto. Gently break it into chunks as you stir.",
        "Add the zest of one lemon and the juice of half a lemon.",
        "Continue gradually adding your liquid and stirring until the rice is tender and creamy and the salmon is fully cooked through. You’ll need approximately 1 litre of liquid in total.",
        "Stir through your mascarpone and freshly grated Parmesan until beautifully creamy.",
        "Give everything a taste and add a little more lemon juice, Parmesan or seasoning if needed.",
        "Serve with an extra sprinkling of Parmesan and some freshly cracked black pepper if you fancy!"
      ],
      "timers": {},
      "tips": [
        [
          "Don’t add all your liquid at once",
          "Adding it gradually and stirring regularly helps release the starch from the rice, giving you that gorgeous creamy risotto consistency."
        ],
        [
          "Always use hot water or stock",
          "Adding cold liquid can lower the temperature of the pan and slow down the cooking process."
        ],
        [
          "Don’t rinse your risotto rice before cooking",
          "The natural starch on the rice is what helps create that lovely creamy texture."
        ],
        [
          "Cook your salmon alongside the risotto to save time",
          "This is how I managed to get the whole dinner on the table in just 23 minutes!"
        ],
        [
          "Don’t worry if you need slightly more or less stock",
          "The amount of liquid needed can vary depending on your rice, pan and cooking temperature."
        ],
        [
          "Keep tasting your rice towards the end of cooking",
          "You want it to be tender with a slight bite, rather than completely soft and mushy."
        ],
        [
          "Adjust the Cajun seasoning to suit your family’s tastes",
          "If you’re cooking for little ones, you might want to use a milder seasoning."
        ],
        [
          "Loosen it before serving",
          "Add an extra splash of hot water or stock if your risotto is looking a little too thick. It should be beautifully creamy and loose rather than stiff."
        ]
      ],
      "video": {
        "youtube": "LjHudYbayLw",
        "title": "Creamy Lemon & Salmon Risotto – 30 Minute Thursday"
      },
      "keywords": "salmon risotto lemon cajun mascarpone parmesan fish rice 30 minute thursday",
      "article": "<h2>Ingredient substitutions &amp; variations</h2><ul><li><strong>Salmon:</strong> If you’re looking to keep costs down, you can absolutely use two salmon fillets instead of four. Flaking the salmon throughout the risotto means you’ll still get lovely pieces of salmon in every portion.</li><li><strong>Risotto rice:</strong> Arborio or Carnaroli rice both work well. I wouldn’t recommend using standard long-grain rice as it won’t give you the same creamy consistency.</li><li><strong>Mascarpone:</strong> You could try using full-fat cream cheese or a little crème fraîche instead, although this will slightly alter the flavour.</li><li><strong>Parmesan:</strong> Grana Padano is a lovely alternative and can often be a little cheaper.</li><li><strong>Chicken stock:</strong> Vegetable or fish stock would also work well in this recipe.</li><li><strong>Cajun seasoning:</strong> If you’d prefer a milder flavour, try seasoning your salmon with a little paprika, garlic granules and black pepper instead.</li><li><strong>Vegetables:</strong> Frozen peas, baby spinach or finely chopped asparagus would all make lovely additions to this risotto.</li></ul><h2>Serving suggestions</h2><p>This creamy lemon and salmon risotto is delicious served on its own as a complete family dinner, finished with an extra sprinkling of Parmesan, freshly cracked black pepper and a little lemon zest. If you’d like to serve something alongside it, here are a few ideas:</p><ul><li>Tenderstem broccoli</li><li>Steamed green beans</li><li>Roasted asparagus</li><li>Garlic bread</li><li>A simple green salad</li><li>Garden peas</li></ul><h2>Make ahead</h2><p>Risotto is definitely at its tastiest when served freshly cooked, so I wouldn’t personally recommend making the entire dish ahead of time if you can avoid it. However, you can prepare your ingredients in advance to make cooking even quicker.</p><p>Finely chop your onion, prepare your garlic, grate your Parmesan and zest your lemon. Store everything separately in the fridge until you’re ready to cook. You can also season your salmon ahead of time and keep it covered in the fridge, following the use-by date.</p><p>Having everything ready to go makes this already quick dinner even easier to prepare on a busy evening!</p><h2>Leftovers</h2><p>Although risotto is best enjoyed fresh, you can store any leftovers in the fridge. Cool the risotto as quickly as possible, ideally within one hour of cooking, and transfer to an airtight container. Dividing it into smaller portions will help it cool more quickly. Store in the fridge and consume within 24 hours.</p><p>To reheat, add a splash of water or stock to help loosen the risotto and bring back some of that creamy consistency. Reheat gently in a saucepan or in the microwave, stirring regularly, until piping hot throughout. Only reheat once.</p><h2>Freezing</h2><p>You can freeze this creamy lemon and salmon risotto, although the texture of the rice and creamy sauce may change slightly once defrosted. I personally think risotto is much tastier when enjoyed fresh.</p><p>If you do have leftovers that you’d like to freeze, cool them quickly, ideally within one hour of cooking, and transfer to individual freezer-safe containers. Freeze for up to one month for the best quality.</p><p>Defrost thoroughly overnight in the fridge and use within 24 hours of fully defrosting. Reheat with a splash of water or stock, stirring regularly until piping hot throughout. Only reheat once and do not refreeze.</p><h2>Frequently asked questions</h2><details><summary>Do I need to stir risotto constantly?</summary><p>No! You don’t need to stand over the pan stirring every single second, but stirring regularly helps release the starch from the rice and creates that beautifully creamy texture.</p></details><details><summary>Can I use normal rice instead of risotto rice?</summary><p>I wouldn’t recommend it for this particular recipe. Risotto rice contains the type of starch needed to create that lovely creamy consistency. Arborio or Carnaroli rice are both great options.</p></details><details><summary>Can I use frozen salmon?</summary><p>Absolutely! Just make sure your salmon is fully defrosted in the fridge before cooking and follow the packet instructions.</p></details><details><summary>Can I make this recipe cheaper?</summary><p>Yes! You can reduce the salmon from four fillets to two and flake it throughout the risotto. You could also swap the Parmesan for Grana Padano and use supermarket own-brand mascarpone.</p></details><details><summary>Can I make this without mascarpone?</summary><p>Yes! Risotto naturally becomes creamy as the rice releases its starch. You could leave the mascarpone out altogether or try replacing it with a little cream cheese, crème fraîche or an extra knob of butter.</p></details><details><summary>Why is my risotto too thick?</summary><p>Risotto continues to absorb liquid as it sits. Simply stir through a little extra hot water or stock until you reach your desired consistency.</p></details><details><summary>Is this recipe suitable for children?</summary><p>Absolutely! It’s a lovely family-friendly dinner. You can reduce or omit the Cajun seasoning if your children prefer milder flavours. Always check the salmon carefully for any bones before serving.</p></details><h2>Watch &amp; cook along</h2><p>This recipe is part of my <strong>30 Minute Thursday</strong> series, where every Thursday I’m attempting to make an easy, delicious family dinner in 30 minutes or less! Watch the full Creamy Lemon & Salmon Risotto episode in the <em>Video</em> tab above, or <a href=\"https://youtu.be/LjHudYbayLw\">on YouTube</a>.</p>"
    },
    {
      "slug": "slow-cooker-chilli-con-carne",
      "title": "Slow Cooker Chilli Con Carne",
      "categories": [
        "slow",
        "dinners"
      ],
      "isNew": true,
      "image": "img/amy-chilli.jpg",
      "imagePos": "50% 45%",
      "summary": "Tender beef mince, peppers and kidney beans in a rich, gently spiced tomato sauce, all cooked in the slow cooker. A freezer-bag favourite!",
      "intro": [
        "A delicious, comforting family favourite that’s packed with flavour and couldn’t be easier to prepare! Tender beef mince, peppers and kidney beans in a rich, gently spiced tomato sauce, all cooked in the slow cooker.",
        "This recipe is part of my Slow Cooker Stash series, where I show you how to prepare easy, freezer-friendly family dinners ahead of time to make those busy weekdays that little bit easier.",
        "Simply prepare your ingredients, pop them into a freezer bag and store in the freezer until you’re ready to cook. Minimal effort on cooking day and a delicious homemade dinner that the whole family can enjoy!"
      ],
      "prep": 10,
      "cook": 360,
      "serves": 4,
      "cookLabel": "6–7 hrs LOW or 3–4 hrs HIGH",
      "totalLabel": "About 6¼–7¼ hrs",
      "facts": [
        [
          "Main ingredient",
          "Beef mince"
        ],
        [
          "Meal type",
          "Dinner"
        ],
        [
          "Cooking method",
          "Slow cooker"
        ],
        [
          "Cuisine",
          "Tex-Mex-inspired"
        ],
        [
          "Difficulty",
          "Easy"
        ],
        [
          "Equipment",
          "Slow cooker, freezer-safe bag or container, frying pan (optional)"
        ],
        [
          "Dietary",
          "Dairy-free and gluten-free adaptable (check stock and seasoning ingredients)"
        ]
      ],
      "tags": [
        "Freezer-friendly",
        "Make-ahead",
        "Budget-friendly",
        "Batch cooking",
        "Dairy-free adaptable",
        "Gluten-free adaptable"
      ],
      "ingredients": [
        {
          "group": "",
          "items": [
            [
              500,
              "g",
              "beef mince"
            ],
            [
              1,
              "",
              "onion, diced"
            ],
            [
              1,
              "",
              "pepper, diced"
            ],
            [
              3,
              "",
              "garlic cloves, crushed"
            ],
            [
              500,
              "g",
              "passata"
            ],
            [
              1,
              "",
              "beef stock cube"
            ],
            [
              2,
              "tsp",
              "ground cumin"
            ],
            [
              2,
              "tsp",
              "paprika"
            ],
            [
              1,
              "tsp",
              "chilli powder"
            ],
            [
              null,
              "",
              "Salt & pepper, to taste"
            ]
          ]
        },
        {
          "group": "To add on cooking day",
          "items": [
            [
              100,
              "ml",
              "water"
            ],
            [
              1,
              "tin",
              "kidney beans, drained"
            ]
          ]
        }
      ],
      "method": [
        "Add your raw beef mince, diced onion, pepper, crushed garlic, passata, crumbled beef stock cube, cumin, paprika, chilli powder and seasoning to a large freezer-safe bag. If you prefer to brown your mince beforehand, make sure it’s fully cooked and cooled promptly before adding it to your freezer bag.",
        "Seal your freezer bag, removing as much excess air as possible. Label with the recipe name, preparation date, cooking instructions and any ingredients that need to be added on cooking day. Freeze flat.",
        "When you’re ready to cook, defrost fully in the fridge before transferring the contents to your slow cooker.",
        "Add 100ml water and give everything a good stir, breaking up the mince.",
        "Cook on LOW for 6–7 hours or HIGH for 3–4 hours, until the mince is thoroughly cooked and piping hot throughout.",
        "Add your drained kidney beans for the final 30 minutes of cooking, allowing them to heat through thoroughly.",
        "Give everything a taste and adjust the seasoning if needed.",
        "Serve with nachos, avocado and grated cheese, or your choice of sides, and enjoy!"
      ],
      "timers": {
        "5": 360,
        "6": 30
      },
      "tips": [
        [
          "You don’t need to brown your mince",
          "I personally skip this step to make preparation even quicker and easier! Browning the mince beforehand can add a little extra depth of flavour and give it a slightly firmer, more separated texture, but it’s entirely down to personal preference."
        ],
        [
          "Break up raw mince well",
          "If you’re using raw mince, break it up well when adding it to the slow cooker. Give it a good stir when adding your kidney beans if needed to break up any larger clumps."
        ],
        [
          "Adjust the chilli powder",
          "I like to keep this recipe family-friendly, but you can always add extra chilli if you prefer a little more heat."
        ],
        [
          "Don’t be tempted to add too much water",
          "Very little liquid evaporates during slow cooking, so you don’t need as much as you would when cooking on the hob."
        ],
        [
          "Too watery?",
          "Remove the lid and cook on HIGH for the final 20–30 minutes to help the sauce reduce and thicken."
        ],
        [
          "Add your kidney beans towards the end",
          "This helps them retain their texture and prevents them from becoming too soft."
        ],
        [
          "Use ready-cooked tinned kidney beans",
          "Dried kidney beans require specific preparation and should not be cooked from raw in a slow cooker."
        ],
        [
          "Freeze your bags flat",
          "It saves space in your freezer and helps them defrost more evenly."
        ],
        [
          "Label your freezer bags",
          "Add the cooking instructions and any additional ingredients you’ll need on cooking day. It makes everything SO much easier when you’re ready to cook!"
        ]
      ],
      "video": null,
      "keywords": "chilli con carne mince beef kidney beans slow cooker stash freezer bag tex-mex",
      "article": "<h2>Ingredient substitutions &amp; variations</h2><ul><li><strong>Beef mince:</strong> You could swap the beef mince for turkey, chicken or pork mince if you prefer.</li><li><strong>Passata:</strong> Tinned chopped tomatoes can be used instead, although the sauce will have a slightly chunkier texture.</li><li><strong>Kidney beans:</strong> Black beans, pinto beans or mixed beans would all work well in this recipe. Use ready-cooked tinned beans.</li><li><strong>Vegetables:</strong> You could add extra peppers, finely grated carrot, courgette or mushrooms to bulk out the chilli and add more vegetables.</li><li><strong>Chilli powder:</strong> Reduce the amount or use mild chilli powder if you’re cooking for children who prefer milder flavours.</li><li><strong>Paprika:</strong> Smoked paprika would give the chilli a lovely smoky flavour.</li><li><strong>Budget-friendly option:</strong> Reduce the beef mince and add an extra tin of beans or some tinned lentils to bulk out the meal and make it go further.</li></ul><h2>Serving suggestions</h2><p>One of the things I love about chilli con carne is how many different ways you can serve it!</p><ul><li>Fluffy rice</li><li>Tortilla chips or nachos</li><li>Jacket potatoes</li><li>Sweet jacket potatoes</li><li>Tortilla wraps</li><li>Potato wedges</li><li>Loaded fries</li></ul><p>Finish with your favourite toppings:</p><ul><li>Grated cheddar</li><li>Sour cream</li><li>Greek yoghurt</li><li>Sliced avocado</li><li>Guacamole</li><li>Fresh coriander</li><li>Sliced spring onions</li><li>Jalapeños</li></ul><h2>Make ahead</h2><p>This recipe has been specifically designed to be prepared ahead of time as part of my Slow Cooker Stash series. Simply prepare your ingredients and add everything to a freezer-safe bag, apart from the water and kidney beans. Seal, label and freeze flat.</p><p>If you’re planning to cook the chilli the following day rather than freezing it, you can store the prepared ingredients in a sealed container in the fridge, following the use-by date and storage instructions on your mince. Keep it on the bottom shelf of your fridge.</p><p>You can also skip the freezer preparation altogether and cook this recipe straight away. Simply add your ingredients to the slow cooker with 100ml water, remembering to add your kidney beans for the final 30 minutes.</p><h2>Leftovers</h2><p>Allow any leftover chilli to cool promptly before transferring to an airtight container. Refrigerate within 2 hours of cooking and consume within 2 days.</p><p>Reheat in a saucepan or microwave, stirring regularly, until piping hot throughout. Add a splash of water if needed to loosen the sauce. Leftover chilli is also delicious served over jacket potatoes, loaded nachos or in tortilla wraps the following day!</p><p>Only reheat once. If you chose to fully cook and cool your mince before slow cooking, the slow cooking stage counts as reheating, so avoid reheating those leftovers again.</p><h2>Freezing</h2><p>This recipe is perfect for freezer preparation and is a brilliant addition to your Slow Cooker Stash.</p><h3>Freezing before slow cooking</h3><p>Add your raw beef mince and remaining ingredients to a freezer-safe bag, excluding the water and kidney beans. Use fresh mince suitable for home freezing that hasn’t previously been frozen and defrosted. Always follow the storage instructions on the packaging. Seal, label and freeze flat. Store in the freezer for up to 3 months for the best quality.</p><p>Transfer to the fridge the day before you plan to cook and allow the contents to defrost fully. Larger freezer bags may need a little longer to defrost. Once fully defrosted, use within 24 hours. Transfer to your slow cooker, add 100ml water and cook according to the recipe instructions. <strong>Never place the frozen contents directly into your slow cooker.</strong></p><h3>Freezing cooked chilli</h3><p>You can also freeze the finished chilli, even if the raw ingredients were previously frozen. Allow the chilli to cool promptly before transferring to individual freezer-safe containers. Freeze within 2 hours of cooking. Store in the freezer for up to 3 months for the best quality.</p><p>Defrost thoroughly in the fridge and use within 24 hours of fully defrosting. Reheat until piping hot throughout and only reheat once. If you chose to fully cook and cool your mince before slow cooking, avoid freezing the finished chilli for another reheating.</p><h2>Freezer bag label</h2><div class=\"freezer-label\"><p>CHILLI CON CARNE</p><p>Date prepared: ________</p><p>Serves: 4</p><p>Defrost fully in the fridge before cooking.</p><p>LOW: 6–7 hours · HIGH: 3–4 hours</p><p>Add on cooking day: 100ml water</p><p>Add for the final 30 minutes: 1 tin kidney beans, drained</p></div><h2>Frequently asked questions</h2><details><summary>Do I need to brown the mince first?</summary><p>No! I personally don’t brown my mince when preparing my Slow Cooker Stash recipes. It saves time, reduces washing up and makes the whole preparation process even easier. Browning the mince beforehand can add a little extra depth of flavour and give it a slightly firmer, more separated texture, but it’s entirely down to personal preference. If you’re using raw mince, make sure you break it up well when adding it to the slow cooker to prevent any large clumps from forming.</p></details><details><summary>Do I have to freeze this recipe before cooking?</summary><p>Not at all! You can prepare the ingredients and cook the chilli straight away. The freezer bag method is simply a convenient way to get ahead with family dinners.</p></details><details><summary>Is this chilli suitable for children?</summary><p>Yes! You can easily adjust the amount of chilli powder depending on your family’s preferences. Use a mild chilli powder or reduce the quantity for a gentler flavour.</p></details><details><summary>Can I make this chilli without kidney beans?</summary><p>Absolutely! You can leave them out or swap them for another variety of tinned beans.</p></details><details><summary>Can I double the recipe?</summary><p>Yes, this is a brilliant recipe for batch preparation. I’d recommend dividing the ingredients between two freezer bags so you have two separate family dinners ready to go. If cooking a double batch at once, make sure your slow cooker has sufficient capacity, follow the manufacturer’s filling guidelines and check everything is thoroughly cooked before serving.</p></details><details><summary>Can I cook this on the hob instead?</summary><p>Yes! Brown your mince, soften your onion and pepper, then add the garlic, spices, passata, stock cube and water. Allow everything to gently simmer for approximately 30–40 minutes, adding your drained kidney beans towards the end. Add extra water if needed and make sure everything is thoroughly cooked and piping hot before serving.</p></details><details><summary>Why is my slow cooker chilli watery?</summary><p>Slow cookers retain a lot of moisture, so you don’t need as much liquid as you would when cooking on the hob. If your chilli is too watery, remove the lid and cook on HIGH towards the end of cooking to allow some of the excess liquid to evaporate.</p></details><details><summary>Can I freeze the chilli again once it’s been cooked?</summary><p>Yes! If you’ve prepared your freezer bag using raw mince, you can freeze the finished chilli once it’s been thoroughly cooked and cooled promptly. This is because the raw ingredients have now been cooked.</p></details><h2>More slow cooker inspiration</h2><p>This recipe is part of my Slow Cooker Stash series, where I show you how to prepare five easy, freezer-friendly family dinners in around 30 minutes! The aim is to take the stress out of those busy weekdays by having delicious homemade dinners prepped and ready to go.</p><p>Explore the rest of my <a href=\"recipes.html#slow\">Slow Cooker Stash recipes</a> for even more easy, comforting family dinner inspiration.</p>"
    },
    {
      "slug": "carrot-cake-bars",
      "title": "Carrot Cake Bars",
      "categories": [
        "lunch",
        "baking"
      ],
      "isNew": true,
      "image": "img/amy-carrot-cake-bars.jpg",
      "imagePos": "50% 50%",
      "summary": "SO soft and bouncy, packed with grated carrot, juicy raisins and a hint of cinnamon and ginger. Perfect for school lunchboxes!",
      "intro": [
        "These carrot cake bars are SO soft and bouncy, packed with grated carrot, juicy raisins and a little hint of cinnamon and ginger!",
        "They’re made with simple ingredients and are perfect for popping into school lunchboxes, enjoying as an afternoon snack or taking out and about.",
        "You can make a batch ahead and pop them in the freezer for another day too, making those busy school mornings that little bit easier!"
      ],
      "prep": 10,
      "cook": 25,
      "serves": 12,
      "servesLabel": "12–16",
      "servesUnit": "bars",
      "cookLabel": "25–30 mins",
      "totalLabel": "35–40 mins + cooling",
      "facts": [
        [
          "Main ingredient",
          "Carrots & oats"
        ],
        [
          "Meal type",
          "Snack"
        ],
        [
          "Cooking method",
          "Oven"
        ],
        [
          "Difficulty",
          "Easy"
        ],
        [
          "Equipment",
          "32 × 20cm baking tray"
        ],
        [
          "Dietary",
          "Vegetarian, nut-free (check individual ingredient labels)"
        ]
      ],
      "tags": [
        "Lunchbox-friendly",
        "Vegetarian",
        "Nut-free",
        "Freezer-friendly",
        "Make-ahead"
      ],
      "ingredients": [
        {
          "group": "",
          "items": [
            [
              210,
              "g",
              "self-raising flour"
            ],
            [
              50,
              "g",
              "rolled oats"
            ],
            [
              140,
              "g",
              "grated carrot (1 large carrot)"
            ],
            [
              200,
              "g",
              "Greek yoghurt"
            ],
            [
              2,
              "",
              "large eggs"
            ],
            [
              60,
              "g",
              "butter, melted"
            ],
            [
              80,
              "g",
              "maple syrup"
            ],
            [
              60,
              "g",
              "raisins"
            ],
            [
              1,
              "tsp",
              "vanilla extract"
            ],
            [
              1.5,
              "tsp",
              "ground cinnamon"
            ],
            [
              0.5,
              "tsp",
              "ground ginger"
            ],
            [
              0.5,
              "tsp",
              "bicarbonate of soda"
            ],
            [
              null,
              "",
              "Optional: 1 tbsp light brown sugar for sprinkling"
            ]
          ]
        }
      ],
      "method": [
        "Preheat your oven to 180°C fan (200°C conventional) and line a 32 × 20cm baking tray with baking paper.",
        "Finely grate your carrot and melt the butter, allowing it to cool slightly.",
        "In a large mixing bowl, whisk together the eggs, Greek yoghurt, melted butter, maple syrup and vanilla extract.",
        "Stir through the grated carrot and raisins.",
        "Add the self-raising flour, oats, cinnamon, ginger and bicarbonate of soda. Gently fold everything together until just combined.",
        "Transfer the mixture into your lined baking tray and spread evenly.",
        "If you fancy, sprinkle a little brown sugar over the top for a lovely caramelised finish!",
        "Bake for around 25–30 minutes until golden and a skewer inserted into the centre comes out clean.",
        "Leave to cool completely before slicing into bars. Mine were quite generous in size, so feel free to cut yours a little smaller!"
      ],
      "timers": {
        "8": 25
      },
      "tips": [
        [
          "Finely grate your carrot",
          "So it distributes evenly throughout the mixture, giving the bars a lovely soft texture."
        ],
        [
          "Don’t squeeze the moisture out of your grated carrot",
          "This helps keep the bars beautifully soft and moist."
        ],
        [
          "Let the butter cool",
          "Allow your melted butter to cool slightly before adding it to the wet ingredients."
        ],
        [
          "Don’t overmix your batter",
          "Once you’ve added the dry ingredients, gently fold everything together until just combined to keep the bars soft and bouncy."
        ],
        [
          "Use the correct-sized baking tray where possible",
          "A smaller tray will give you thicker bars that may need longer in the oven, whereas a larger tray will give you thinner bars that cook more quickly."
        ],
        [
          "Cool before slicing",
          "Allow the bars to cool completely before slicing to help them hold their shape."
        ]
      ],
      "video": null,
      "keywords": "carrot cake bars traybake lunchbox snack oats raisins cinnamon kids school",
      "article": "<h2>Ingredient substitutions &amp; variations</h2><ul><li><strong>Maple syrup:</strong> You could try replacing the maple syrup with the same quantity of honey. Honey isn’t suitable for children under 12 months.</li><li><strong>Raisins:</strong> Swap the raisins for sultanas, dried cranberries or finely chopped dried apricots. You could also leave them out altogether.</li><li><strong>Butter:</strong> You could try replacing the melted butter with 50ml of a neutral oil, such as sunflower or vegetable oil.</li><li><strong>Greek yoghurt:</strong> Plain natural yoghurt could also work, although a thinner yoghurt may slightly alter the texture.</li><li><strong>Spices:</strong> Feel free to adjust the cinnamon and ginger to suit your family’s tastes. A little mixed spice would also be delicious.</li><li><strong>Optional extras:</strong> Try adding a little orange zest for extra flavour or some white chocolate chips for a sweeter treat.</li><li><strong>Brown sugar topping:</strong> This is completely optional. The bars are delicious without it, but it gives them a lovely caramelised finish.</li></ul><h2>Serving suggestions</h2><p>These carrot cake bars are delicious on their own and are perfect for school lunchboxes, after-school snacks, picnics and family days out.</p><p>You could also enjoy them alongside some Greek yoghurt and fresh fruit for breakfast or with a cup of tea or coffee as an afternoon treat.</p><h2>Make ahead</h2><p>These carrot cake bars are perfect for batch baking and getting ahead with school lunches. You can bake a batch at the weekend, allow them to cool completely and slice them into individual portions before storing them in the fridge or freezer.</p><p>I love having a selection of homemade lunchbox snacks in the freezer. It makes those busy school mornings SO much easier and means you don’t have to bake something fresh every few days.</p><h2>Leftovers</h2><p>Once completely cooled, transfer any leftover carrot cake bars to an airtight container and store in the fridge for up to 3 days. You can place a sheet of baking paper between the layers to prevent them from sticking together.</p><p>They’re delicious served chilled or brought to room temperature shortly before eating. There’s no need to reheat them. If packing them into a school lunchbox, use an insulated lunch bag with an ice pack to keep them cool.</p><h2>Freezing</h2><p>These carrot cake bars are freezer-friendly and can be frozen for up to 3 months. Once completely cooled, slice into individual bars and transfer to an airtight freezer-safe container or freezer bag, separating the layers with baking paper if needed.</p><p>Simply take out however many bars you need and allow them to defrost overnight in the fridge, ready to pop into lunchboxes the following morning. Use within 24 hours of fully defrosting.</p><p>Freezing them in individual portions means you can take out exactly what you need without having to defrost the entire batch!</p><h2>Frequently asked questions</h2><details><summary>Can I make these without raisins?</summary><p>Absolutely! If your children aren’t fans of raisins, you can simply leave them out or swap them for another dried fruit.</p></details><details><summary>Can I make these without refined sugar?</summary><p>The bars are sweetened with maple syrup. If you’d prefer to avoid adding refined sugar, simply leave out the optional brown sugar topping and check the labels on your other ingredients. Maple syrup is still a source of sugar.</p></details><details><summary>Can I use a different-sized baking tray?</summary><p>Yes, but you may need to adjust the cooking time. A smaller tray will result in thicker bars that take longer to cook, while a larger tray will give you thinner bars that may cook more quickly.</p></details><details><summary>Can I make these into muffins instead?</summary><p>You could try dividing the mixture between lined muffin tins. Start checking standard-sized muffins after around 18–20 minutes, or mini muffins after 12–15 minutes. They’re ready when a skewer inserted into the centre comes out clean.</p></details><details><summary>Are these suitable for school lunchboxes?</summary><p>Yes! They’re easy to portion, freezer-friendly and don’t contain any nuts in the original recipe. Always check individual ingredient labels and your school’s allergy policy.</p></details><details><summary>Why are my carrot cake bars dense?</summary><p>Overmixing the batter can result in a denser texture. Gently fold the dry ingredients into the wet ingredients until just combined, and make sure your self-raising flour and bicarbonate of soda are in date.</p></details><h2>More lunchbox inspiration</h2><p>This recipe is part of my Lunchbox Line-Up series, where I share easy, freezer-friendly recipes to make school lunches that little bit easier! If you’re looking for more homemade lunchbox inspiration, don’t forget to explore the rest of my <a href=\"recipes.html#lunch\">Lunchbox Line-Up recipes</a>.</p>"
    },
    {
      "slug": "homemade-steak-onion-pie",
      "title": "Homemade Steak & Onion Pie",
      "categories": [
        "dinners"
      ],
      "isNew": true,
      "image": "img/amy-steak-pie.jpg",
      "imagePos": "50% 55%",
      "summary": "Beautifully tender, slow-cooked beef in a rich onion gravy, topped with golden, flaky puff pastry. The ultimate comforting family dinner!",
      "intro": [
        "Beautifully tender, slow-cooked beef in a rich onion gravy, topped with golden, flaky puff pastry. This homemade steak and onion pie is a proper family favourite and the ultimate comforting family dinner!",
        "It’s surprisingly easy to make, uses simple ingredients and is perfect for preparing ahead of time. It’s one of those dinners that everyone in our house gets excited about!"
      ],
      "prep": 15,
      "cook": 210,
      "serves": 4,
      "servesLabel": "4–6",
      "cookLabel": "3½–4 hrs",
      "totalLabel": "About 3¾–4¼ hrs",
      "facts": [
        [
          "Main ingredient",
          "Beef"
        ],
        [
          "Meal type",
          "Dinner"
        ],
        [
          "Cooking method",
          "Hob & oven"
        ],
        [
          "Cuisine",
          "British"
        ],
        [
          "Difficulty",
          "Easy"
        ],
        [
          "Dietary",
          "Dairy-free adaptable (depending on pastry, stock and Worcestershire sauce)"
        ]
      ],
      "tags": [
        "Freezer-friendly",
        "Make-ahead",
        "Dairy-free adaptable"
      ],
      "ingredients": [
        {
          "group": "",
          "items": [
            [
              [
                600,
                800
              ],
              "g",
              "stewing beef"
            ],
            [
              2,
              "tbsp",
              "plain flour"
            ],
            [
              1,
              "",
              "large onion, finely chopped"
            ],
            [
              2,
              "",
              "carrots, finely chopped"
            ],
            [
              3,
              "",
              "garlic cloves or 2 tsp garlic granules"
            ],
            [
              2,
              "tsp",
              "dried thyme"
            ],
            [
              1,
              "tbsp",
              "tomato purée"
            ],
            [
              400,
              "ml",
              "beef stock (plus extra if needed)"
            ],
            [
              2,
              "tbsp",
              "Worcestershire sauce"
            ],
            [
              1,
              "tbsp",
              "olive oil"
            ],
            [
              null,
              "",
              "Salt & pepper, to taste"
            ],
            [
              1,
              "sheet",
              "ready-rolled puff pastry"
            ],
            [
              1,
              "",
              "egg, beaten"
            ]
          ]
        }
      ],
      "method": [
        "Coat your diced beef in the flour and season with salt and pepper. Heat the olive oil in a large pan and brown the beef all over, then remove from the pan and set aside.",
        "In the same pan, add your finely chopped onion and carrots and cook for around 5 minutes until starting to soften.",
        "Stir through the garlic, thyme and tomato purée and cook for another minute.",
        "Return the beef to the pan and pour in the beef stock, scraping all that lovely flavour from the bottom of the pan. Add the Worcestershire sauce and give everything a good stir.",
        "Pop the lid on and leave to gently simmer over a low heat for around 3–3½ hours, stirring occasionally, until the beef is beautifully tender and melt-in-the-mouth delicious! Add a splash of extra stock if needed, or remove the lid towards the end to allow the gravy to thicken.",
        "Allow the filling to cool slightly before transferring to your pie dish. Ideally, allow it to cool further before adding the pastry.",
        "Top with the puff pastry, trimming or cutting it to fit your dish. Brush with beaten egg and make a small slit in the centre to allow steam to escape.",
        "Bake at 200°C fan (220°C conventional) for approximately 20–25 minutes, or until the pastry is beautifully golden, puffed up and crispy and the filling is piping hot throughout."
      ],
      "timers": {
        "2": 5,
        "3": 1,
        "5": 180,
        "8": 20
      },
      "tips": [
        [
          "Brown your beef in batches",
          "Overcrowding the pan can cause the beef to steam rather than brown. Taking the time to brown it properly adds so much flavour to the finished pie."
        ],
        [
          "Don’t rush the beef",
          "Cooking it low and slow is the secret to getting that beautifully tender, melt-in-the-mouth texture. If your beef is still a little tough, it probably just needs longer."
        ],
        [
          "Get the gravy consistency right",
          "You want a lovely, rich, thick gravy rather than a watery filling. If it’s looking a little thin, remove the lid towards the end of cooking and allow it to reduce. If it’s too thick, simply add a splash of extra beef stock."
        ],
        [
          "Allow the filling to cool before adding the pastry",
          "Adding puff pastry to a very hot filling can cause the butter in the pastry to melt before it goes into the oven, resulting in a less crispy topping."
        ],
        [
          "Keep your puff pastry chilled",
          "Take it out of the fridge shortly before you’re ready to use it, following the packet instructions, for a beautifully flaky finish."
        ]
      ],
      "video": null,
      "keywords": "steak onion pie beef puff pastry gravy british comfort food",
      "article": "<h2>Ingredient substitutions &amp; variations</h2><ul><li><strong>Beef:</strong> Diced stewing beef, braising steak or beef chuck all work well in this recipe.</li><li><strong>Vegetables:</strong> You could add some finely chopped mushrooms or extra carrots to bulk out the filling.</li><li><strong>Pastry:</strong> I love using ready-rolled puff pastry for convenience, but you could also use shortcrust pastry if you prefer.</li><li><strong>Herbs:</strong> If you don’t have dried thyme, dried mixed herbs would also work nicely.</li><li><strong>Dairy-free:</strong> This recipe can easily be adapted by using dairy-free puff pastry and checking the ingredients in your stock and Worcestershire sauce.</li></ul><h2>What to serve with steak &amp; onion pie</h2><p>I served ours with honey-roasted carrots and butternut squash, creamy mashed potatoes and plenty of extra gravy, and it was the ULTIMATE comforting family dinner! Other delicious serving suggestions include:</p><ul><li>Buttery peas</li><li>Green beans</li><li>Roasted broccoli</li><li>Crispy roast potatoes</li><li>Creamy mashed potatoes</li><li>Steamed seasonal vegetables</li></ul><h2>Make ahead</h2><p>Absolutely! This is a brilliant recipe for getting ahead, particularly if you’ve got a busy week or you’re cooking for guests.</p><p>You can prepare the beef filling up to 2 days in advance. Allow it to cool, transfer to an airtight container and refrigerate within 2 hours of cooking. When you’re ready to cook, transfer the filling to your pie dish, top with fresh puff pastry, brush with beaten egg and bake.</p><p>You may need to allow a little extra cooking time if your filling is coming straight from the fridge. Make sure the filling is piping hot throughout before serving. If the pastry is browning too quickly, loosely cover it with foil.</p><h2>Leftovers</h2><p>Allow any leftover pie to cool and transfer to an airtight container. Refrigerate within 2 hours of cooking and enjoy within 2 days.</p><p>To reheat, I recommend using the oven at 180°C fan until piping hot throughout, as this will help crisp the pastry back up. You can also reheat individual portions in the microwave, although the pastry will be softer.</p><p>Only reheat leftovers once. If you’ve already reheated the filling when baking your pie, don’t reheat it again.</p><h2>Freezing</h2><p>Yes! This recipe is perfect for freezer preparation.</p><h3>Freezing the filling</h3><p>My preferred method is to freeze the beef filling separately before adding the pastry, as this gives you the freshest, crispiest pastry when you’re ready to enjoy it. Allow the cooked filling to cool, transfer to a freezer-safe container and freeze within 2 hours of cooking. Store for up to 3 months for the best quality.</p><p>Defrost overnight in the fridge and use within 24 hours of fully defrosting. Transfer to your pie dish, top with fresh puff pastry, brush with beaten egg and bake until golden and piping hot throughout.</p><h3>Freezing the cooked pie</h3><p>You can also freeze individual portions of the fully cooked pie, provided they haven’t already been reheated. Allow the portions to cool, transfer to freezer-safe containers and freeze within 2 hours. Store for up to 3 months for the best quality. Defrost in the fridge and reheat in the oven until piping hot throughout.</p><h2>Frequently asked questions</h2><details><summary>Why is my beef still tough?</summary><p>Stewing beef needs plenty of time to become tender. If it’s still tough after the suggested cooking time, continue cooking over a low heat until it becomes beautifully tender.</p></details><details><summary>How do I stop my puff pastry from going soggy?</summary><p>Make sure your filling isn’t too watery and allow it to cool before adding the pastry. Keeping your pastry chilled before baking will also help achieve a lovely, flaky topping.</p></details><details><summary>Can I make the filling in the slow cooker?</summary><p>Yes! Brown your beef and soften your vegetables as instructed before transferring everything to your slow cooker. Reduce the beef stock to around 250–300ml, as less liquid evaporates during slow cooking. Cook on low for approximately 7–8 hours or high for 4–5 hours, until the beef is tender. Thicken the gravy if needed before allowing the filling to cool and assembling your pie.</p></details><details><summary>Can I use ready-rolled pastry?</summary><p>Absolutely! I use ready-rolled puff pastry to keep this recipe as simple and convenient as possible. There’s no need to make your own pastry from scratch to create a delicious homemade pie.</p></details>"
    },
    {
      "slug": "creamy-chicken-pesto-pasta",
      "title": "Creamy Chicken Pesto Pasta",
      "categories": [
        "dinners",
        "quick"
      ],
      "isNew": false,
      "image": "img/pasta.jpg",
      "imagePos": "35% 50%",
      "summary": "One of those easy family dinners you’ll find yourself making again and again! Packed with flavour, wonderfully creamy and perfect for busy weeknights.",
      "intro": [
        "This creamy chicken pesto pasta is one of those easy family dinners you’ll find yourself making again and again! Ready in just 20 minutes, it’s packed with flavour, wonderfully creamy and perfect for busy weeknights when you need something quick that the whole family will enjoy."
      ],
      "prep": 5,
      "cook": 15,
      "serves": 4,
      "facts": [
        [
          "Main ingredient",
          "Chicken & pasta"
        ],
        [
          "Meal type",
          "Dinner"
        ],
        [
          "Cooking method",
          "Hob"
        ],
        [
          "Cuisine",
          "Italian-inspired"
        ],
        [
          "Difficulty",
          "Easy"
        ],
        [
          "Equipment",
          "Large frying pan, saucepan, colander"
        ]
      ],
      "tags": [
        "Ready in 30 minutes"
      ],
      "ingredients": [
        {
          "group": "Pasta & Chicken",
          "items": [
            [
              300,
              "g",
              "dried pasta"
            ],
            [
              1,
              "tbsp",
              "olive oil"
            ],
            [
              500,
              "g",
              "chicken breasts, diced"
            ],
            [
              1,
              "",
              "white onion, chopped"
            ],
            [
              150,
              "g",
              "mushrooms, sliced"
            ]
          ]
        },
        {
          "group": "Creamy Pesto Sauce",
          "items": [
            [
              50,
              "g",
              "butter"
            ],
            [
              50,
              "g",
              "plain flour"
            ],
            [
              500,
              "ml",
              "milk"
            ],
            [
              0.5,
              "jar",
              "green pesto"
            ],
            [
              50,
              "g",
              "mozzarella"
            ],
            [
              30,
              "g",
              "Parmesan"
            ],
            [
              null,
              "",
              "Extra mozzarella and Parmesan, to top (optional)"
            ]
          ]
        }
      ],
      "method": [
        "Bring a large saucepan of salted water to the boil. Cook the pasta according to the packet instructions, then drain, reserving a little pasta water.",
        "Heat the olive oil in a large frying pan. Add the diced chicken and cook until lightly golden.",
        "Add the chopped onion and sliced mushrooms to the pan. Continue cooking until the vegetables have softened and the chicken is cooked all the way through.",
        "Add the butter and allow it to melt, then stir in the flour. Cook for around 1 minute before gradually pouring in the milk, stirring continuously until you have a smooth, thickened sauce.",
        "Stir through the green pesto, mozzarella and Parmesan over a low heat until the cheese has melted and everything is combined.",
        "Add the drained pasta and stir everything together until well coated in the creamy pesto sauce. Add a splash of reserved pasta water if needed to loosen the sauce.",
        "Optional: top with extra mozzarella and Parmesan, then pop under the grill until golden and bubbling."
      ],
      "timers": {
        "4": 1
      },
      "tips": [
        [
          "Recipe tips",
          "For a thinner sauce, add a splash of reserved pasta water or extra milk. You can also swap the mushrooms for spinach or leave them out entirely."
        ],
        [
          "Make ahead",
          "Chop the chicken, onion and mushrooms in advance and keep them covered in the fridge. Keep raw chicken separate from the vegetables."
        ],
        [
          "Leftovers",
          "Cool quickly, then refrigerate in an airtight container within 2 hours. Eat within 48 hours. Reheat until piping hot with a splash of milk. Only reheat once."
        ],
        [
          "Freezing",
          "Best enjoyed fresh, as creamy sauces can change texture. If freezing, portion, freeze promptly and defrost fully in the fridge before reheating thoroughly."
        ]
      ],
      "video": {
        "youtube": "FvktW_5l0nY",
        "title": "Can I Make Creamy Chicken Pesto Pasta in 30 Minutes?"
      },
      "keywords": "pesto pasta bake chicken mushrooms",
      "article": ""
    }
  ]
};
