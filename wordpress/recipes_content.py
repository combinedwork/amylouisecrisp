# -*- coding: utf-8 -*-
"""
Amy's recipes, written once in the same plain-text style she uses in the WordPress recipe form.
wordpress/recipes-source.py turns this into:
  - data.js (the online mock-up)
  - wordpress/amy-recipes/includes/starter-recipes.php (added to WordPress on install)

Ingredients: one per line, amount first. "Heading:" lines start a group.
Method: one step per line. [20 min] / [3 hr] at the end gives that step a Cook Mode timer.
Tips: one per line as "Heading: text".
Sections (shown below the recipe card): ('h3', text) ('p', text) ('ul', [..]) ('faq', [(q, a), ..]) ('label', [lines])
"""

TAGS = ['Ready in 30 minutes', 'Freezer-friendly', 'Make-ahead', 'Budget-friendly', 'Batch cooking',
        'Lunchbox-friendly', 'Vegetarian', 'Nut-free', 'Dairy-free adaptable', 'Gluten-free adaptable']

RECIPES = [
# ---------------------------------------------------------------------------------------------
dict(
 slug='kinder-cookies', title='Kinder Cookies', collections=['baking'], is_new=True,
 image='img/amy-cookies.jpg', image_pos='50% 40%',
 summary='Beautifully golden on the outside with a soft, gooey middle and packed with chunks of Kinder chocolate. My go-to bakery-style cookies!',
 intro=[
  'I don’t like to brag but these cookies are an 11/10!',
  'Beautifully golden on the outside with a soft, gooey middle and packed with delicious chunks of Kinder chocolate. If you love bakery-style cookies, you’re going to LOVE these!',
  'This is my go-to cookie dough recipe that I’ve been using for years, and you can have SO much fun switching up the chocolate and fillings depending on what you fancy.',
  'I nearly always have a few cookie dough balls stashed in the freezer too, because cookies on demand is always a good idea!'],
 prep=15, cook=11, serves=10, serves_unit='cookies', cook_label='11–15 mins', total_label='26–30 mins + cooling',
 difficulty='Easy', main_ingredient='Chocolate', meal_type='Dessert & Snack', cook_method='Oven', cuisine='',
 equipment='Mixing bowl, baking tray and baking paper', dietary='Vegetarian (check individual ingredient labels)',
 tags=['Vegetarian', 'Freezer-friendly', 'Make-ahead', 'Batch cooking'],
 ingredients='''125g salted butter, softened
100g light brown sugar
75g caster sugar
250g plain flour
½ tsp baking powder
½ tsp bicarbonate of soda
2 egg yolks
Approx. 200g Kinder chocolate, chopped into chunks, including extra for the tops''',
 method='''Preheat your oven to 170°C fan (190°C conventional) and line a baking tray with baking paper.
Cream together the softened butter and both sugars until combined.
Add the flour, baking powder, bicarbonate of soda and egg yolks and mix until everything comes together into a cookie dough.
Fold through the chopped Kinder chocolate, reserving a few chunks for the tops.
Divide the dough into 10 evenly sized balls and push an extra chunk of Kinder chocolate into the top of each one.
Place the cookie dough balls onto your lined baking tray, leaving plenty of space between each one to allow them to spread.
Bake at 170°C fan for around 11–15 minutes. I usually find mine take around 11 minutes. You want to take them out when the edges are just beginning to crack and the centres are still soft but no longer look wet or raw. [11 min]
As soon as they come out of the oven, carefully drop the baking tray onto a heatproof work surface from a few centimetres up. This helps them flatten slightly and gives you that lovely bakery-style finish.
Leave the cookies on the baking tray for around 10 minutes before moving them onto a wire rack. They’ll continue cooking and firming up as they cool while keeping that lovely soft, gooey middle. [10 min]''',
 tips='''Use softened butter rather than melted butter: You want it to be soft enough to cream together with the sugars but not oily or completely melted, as this can affect how much your cookies spread.
Use both types of sugar: The light brown sugar helps give the cookies that lovely soft, chewy texture, while the caster sugar helps create those slightly crisp edges.
Use egg yolks rather than whole eggs: This is one of the reasons these cookies have such a lovely rich, soft texture.
Don’t overmix your cookie dough: Mix until everything has just come together before folding through your chocolate.
Keep your chocolate in fairly generous chunks: So you get those lovely pockets of melted chocolate throughout the cookies.
Weigh your cookie dough balls: If you want them to be more uniform in size and bake evenly.
Leave plenty of space between the cookies: They’ll spread during baking. You may need to bake them in batches.
Don’t overbake your cookies: I usually find mine take around 11 minutes. They should still feel soft in the centre when you take them out of the oven, but the dough shouldn’t be raw. They’ll continue to firm up as they cool.
Drop the baking tray: Dropping it gently onto a heatproof surface as soon as the cookies come out of the oven helps them settle and gives them that lovely bakery-style appearance.
Be patient when they come out of the oven: Leaving them on the baking tray for around 10 minutes allows them to firm up enough to move without falling apart.''',
 video=None,
 sections=[
  ('h2', 'Ingredient substitutions & variations'),
  ('p', 'This is my signature cookie dough recipe, and one of the reasons I love it so much is how versatile it is. You can switch up the chocolate and fillings to create SO many different flavours!'),
  ('ul', ['<strong>Kinder chocolate:</strong> You can swap this for milk, white or dark chocolate chunks, or a combination of all three.',
          '<strong>Butter:</strong> If you’re using unsalted butter instead of salted butter, add a small pinch of salt to the cookie dough.',
          '<strong>Light brown sugar:</strong> Dark brown sugar could also work, although it will give the cookies a slightly deeper caramel flavour and may alter the texture.']),
  ('p', 'Some of my favourite cookie flavour combinations include:'),
  ('ul', ['Kinder chocolate', 'Triple chocolate', 'Chocolate and toffee', 'White chocolate with a Biscoff centre', 'Milk chocolate and caramel', 'Chocolate orange', 'White chocolate and raspberry', 'Mini Eggs']),
  ('p', 'For filled cookies, flatten your cookie dough ball slightly, add your chosen filling to the centre and carefully wrap the dough around it, making sure the filling is completely sealed inside before baking.'),
  ('h2', 'Serving suggestions'),
  ('p', 'These cookies are absolutely delicious on their own, particularly when they’re still slightly warm and the chocolate is lovely and melted! You could also enjoy them:'),
  ('ul', ['With a glass of cold milk', 'With a cup of tea or coffee', 'Warm with a scoop of vanilla ice cream', 'As part of a dessert sharing platter', 'Sandwiched together with ice cream', 'As a homemade gift for friends and family']),
  ('h2', 'Make ahead'),
  ('p', 'This cookie dough is perfect for preparing ahead of time. You can make the dough, divide it into individual cookie dough balls and store them in an airtight container in the fridge for up to 24 hours before baking.'),
  ('p', 'If you’re baking your cookies straight from the fridge, they may need an extra minute or two in the oven.'),
  ('p', 'Alternatively, you can freeze your cookie dough balls and bake them whenever the cookie craving hits! I nearly always have a few cookie dough balls stashed in my freezer. It’s such an easy way to enjoy freshly baked cookies without having to make an entire batch every time.'),
  ('h2', 'Leftovers'),
  ('p', 'Once completely cooled, store any leftover baked cookies in an airtight container at room temperature for up to 3–4 days. Make sure the cookies are completely cool before storing them to prevent condensation from affecting their texture.'),
  ('p', 'If you want to bring back that freshly baked, gooey texture, simply pop a cookie into the microwave for around 10–15 seconds. They’re also delicious warmed slightly in the oven.'),
  ('h2', 'Freezing'),
  ('p', 'These cookies are brilliant for freezing, both before and after baking.'),
  ('h3', 'Freezing cookie dough'),
  ('p', 'Prepare your cookie dough as instructed and divide it into 10 individual balls. Place the dough balls onto a lined baking tray or freezer-safe plate and freeze until firm. Once frozen, transfer them into a freezer-safe bag or airtight container. Label with the date, oven temperature and cooking instructions. Freeze for up to 3 months for the best quality.'),
  ('p', 'You can bake the cookie dough balls straight from frozen, so there’s no need to defrost them first. Bake at 170°C fan, allowing a few extra minutes compared with the original cooking time. Keep an eye on them and remove them once the edges are beginning to crack and the centres are set but still soft. Leave them to cool on the baking tray for around 10 minutes before moving.'),
  ('h3', 'Freezing baked cookies'),
  ('p', 'Allow your baked cookies to cool completely before transferring them to a freezer-safe bag or airtight container. Separate the layers with baking paper if needed to prevent them from sticking together. Freeze for up to 3 months for the best quality.'),
  ('p', 'Allow them to defrost at room temperature before serving. You can also warm them briefly in the microwave to bring back that lovely soft, gooey texture.'),
  ('h2', 'Frequently asked questions'),
  ('faq', [
   ('Do I need to chill the cookie dough before baking?', 'No! One of the things I love about this recipe is that there’s no need to chill the cookie dough before baking. However, if your kitchen is particularly warm and the dough feels very soft, you can pop it into the fridge for 20–30 minutes.'),
   ('Why do you only use egg yolks?', 'Using egg yolks rather than whole eggs helps create a richer, softer and chewier cookie without making the texture too cakey.'),
   ('Why are my cookies spreading too much?', 'Your butter may have been too warm or your dough may have become too soft. Make sure you’re using softened rather than melted butter, and try chilling your dough briefly before baking if needed.'),
   ('Why are my cookies hard?', 'The most likely reason is that they’ve been baked for too long. Remember that the cookies will continue to firm up as they cool, so don’t wait until they’re completely firm before taking them out of the oven.'),
   ('Can I use different chocolate?', 'Absolutely! This is my go-to cookie dough recipe and you can switch up the chocolate and fillings depending on what you fancy. It’s such a versatile recipe.'),
   ('Can I bake the cookies straight from frozen?', 'Yes! There’s no need to defrost your frozen cookie dough balls before baking. Simply bake them at the same oven temperature, allowing a few extra minutes of cooking time.'),
   ('Why do you drop the baking tray after baking?', 'Gently dropping the baking tray onto a heatproof surface helps the cookies settle and flatten slightly, giving them that lovely bakery-style finish.'),
   ('Can I make smaller cookies?', 'Yes! Simply divide your dough into smaller portions and reduce the baking time accordingly. Keep an eye on them as smaller cookies will cook more quickly.'),
   ('Can I double the recipe?', 'Absolutely! This recipe is brilliant for batch baking. You can double the ingredients, bake as many cookies as you need and freeze the remaining dough balls for another day.'),
   ('What can I do with the leftover egg whites?', 'Don’t throw them away! You could use them to make meringues, add them to scrambled eggs or an omelette, or freeze them for another baking day.')]),
  ('h2', 'More baking inspiration'),
  ('p', 'If you love these Kinder cookies, don’t forget to explore the rest of my <a href="{RECIPES}#baking">baking recipes</a> for more easy, delicious homemade treats for the whole family.')],
 keywords='kinder chocolate cookies cookie dough bakery-style biscuits'),
# ---------------------------------------------------------------------------------------------
dict(
 slug='creamy-lemon-salmon-risotto', title='Creamy Lemon & Salmon Risotto', collections=['quick', 'dinners'], is_new=True,
 image='img/amy-salmon-risotto.jpg', image_pos='45% 40%',
 summary='Beautifully creamy risotto with flaky Cajun-seasoned salmon, fresh lemon, mascarpone and plenty of Parmesan. On the table in 23 minutes!',
 intro=[
  'This is one of those dinners that feels a little bit fancy but is actually SO easy to make! Beautifully creamy risotto with flaky Cajun-seasoned salmon, fresh lemon, mascarpone and plenty of Parmesan.',
  'If you’ve always been a little intimidated by making risotto, this is your sign to give it a go! It’s made with simple ingredients, packed with flavour and is such a lovely, comforting family dinner.',
  'And it took me just 23 minutes from start to finish! Perfect for those busy evenings when you want something delicious without spending hours in the kitchen.'],
 prep=5, cook=20, serves=4, serves_unit='', cook_label='About 20 mins', total_label='About 25 mins',
 difficulty='Easy', main_ingredient='Salmon & Rice', meal_type='Dinner', cook_method='Hob', cuisine='Italian-inspired',
 equipment='', dietary='Gluten-free adaptable (check stock and seasoning ingredients)',
 tags=['Ready in 30 minutes', 'Gluten-free adaptable', 'Budget-friendly', 'Freezer-friendly'],
 ingredients='''4 salmon fillets (2 would be fine if you want to reduce costs)
300g risotto rice
1 onion, finely chopped
2 garlic cloves or 2 tsp lazy garlic
1 tsp mixed herbs
A little Cajun seasoning, to taste
1 chicken stock cube
Approx. 1 litre boiling water
Zest of 1 lemon
Juice of ½ lemon (plus extra to taste)
Approx. 80g mascarpone
Approx. 30g Parmesan
A knob of butter
A drizzle of oil
Black pepper, to taste''',
 method='''Heat a knob of butter and a drizzle of oil in a large frying pan over a medium heat. Add your finely chopped onion and cook for a few minutes until softened.
Add your crushed garlic and cook for another minute.
Meanwhile, heat a little oil in a separate frying pan, add your salmon fillets and sprinkle over a little Cajun seasoning.
Add your risotto rice and mixed herbs to the pan with your onions and garlic. Give everything a good stir, making sure the rice is coated in all that lovely butter and oil.
Crumble your chicken stock cube directly into the pan and gradually add your boiling water, a little at a time, stirring regularly and allowing the rice to absorb most of the liquid before adding more.
Once your salmon is seared on all sides, remove any skin and check for bones before transferring it to your risotto. It doesn’t need to be fully cooked at this stage as it’ll finish cooking in the risotto. Gently break it into chunks as you stir.
Add the zest of one lemon and the juice of half a lemon.
Continue gradually adding your liquid and stirring until the rice is tender and creamy and the salmon is fully cooked through. You’ll need approximately 1 litre of liquid in total.
Stir through your mascarpone and freshly grated Parmesan until beautifully creamy.
Give everything a taste and add a little more lemon juice, Parmesan or seasoning if needed.
Serve with an extra sprinkling of Parmesan and some freshly cracked black pepper if you fancy!''',
 tips='''Don’t add all your liquid at once: Adding it gradually and stirring regularly helps release the starch from the rice, giving you that gorgeous creamy risotto consistency.
Always use hot water or stock: Adding cold liquid can lower the temperature of the pan and slow down the cooking process.
Don’t rinse your risotto rice before cooking: The natural starch on the rice is what helps create that lovely creamy texture.
Cook your salmon alongside the risotto to save time: This is how I managed to get the whole dinner on the table in just 23 minutes!
Don’t worry if you need slightly more or less stock: The amount of liquid needed can vary depending on your rice, pan and cooking temperature.
Keep tasting your rice towards the end of cooking: You want it to be tender with a slight bite, rather than completely soft and mushy.
Adjust the Cajun seasoning to suit your family’s tastes: If you’re cooking for little ones, you might want to use a milder seasoning.
Loosen it before serving: Add an extra splash of hot water or stock if your risotto is looking a little too thick. It should be beautifully creamy and loose rather than stiff.''',
 video=('LjHudYbayLw', 'Creamy Lemon & Salmon Risotto – 30 Minute Thursday'),
 sections=[
  ('h2', 'Ingredient substitutions & variations'),
  ('ul', ['<strong>Salmon:</strong> If you’re looking to keep costs down, you can absolutely use two salmon fillets instead of four. Flaking the salmon throughout the risotto means you’ll still get lovely pieces of salmon in every portion.',
          '<strong>Risotto rice:</strong> Arborio or Carnaroli rice both work well. I wouldn’t recommend using standard long-grain rice as it won’t give you the same creamy consistency.',
          '<strong>Mascarpone:</strong> You could try using full-fat cream cheese or a little crème fraîche instead, although this will slightly alter the flavour.',
          '<strong>Parmesan:</strong> Grana Padano is a lovely alternative and can often be a little cheaper.',
          '<strong>Chicken stock:</strong> Vegetable or fish stock would also work well in this recipe.',
          '<strong>Cajun seasoning:</strong> If you’d prefer a milder flavour, try seasoning your salmon with a little paprika, garlic granules and black pepper instead.',
          '<strong>Vegetables:</strong> Frozen peas, baby spinach or finely chopped asparagus would all make lovely additions to this risotto.']),
  ('h2', 'Serving suggestions'),
  ('p', 'This creamy lemon and salmon risotto is delicious served on its own as a complete family dinner, finished with an extra sprinkling of Parmesan, freshly cracked black pepper and a little lemon zest. If you’d like to serve something alongside it, here are a few ideas:'),
  ('ul', ['Tenderstem broccoli', 'Steamed green beans', 'Roasted asparagus', 'Garlic bread', 'A simple green salad', 'Garden peas']),
  ('h2', 'Make ahead'),
  ('p', 'Risotto is definitely at its tastiest when served freshly cooked, so I wouldn’t personally recommend making the entire dish ahead of time if you can avoid it. However, you can prepare your ingredients in advance to make cooking even quicker.'),
  ('p', 'Finely chop your onion, prepare your garlic, grate your Parmesan and zest your lemon. Store everything separately in the fridge until you’re ready to cook. You can also season your salmon ahead of time and keep it covered in the fridge, following the use-by date.'),
  ('p', 'Having everything ready to go makes this already quick dinner even easier to prepare on a busy evening!'),
  ('h2', 'Leftovers'),
  ('p', 'Although risotto is best enjoyed fresh, you can store any leftovers in the fridge. Cool the risotto as quickly as possible, ideally within one hour of cooking, and transfer to an airtight container. Dividing it into smaller portions will help it cool more quickly. Store in the fridge and consume within 24 hours.'),
  ('p', 'To reheat, add a splash of water or stock to help loosen the risotto and bring back some of that creamy consistency. Reheat gently in a saucepan or in the microwave, stirring regularly, until piping hot throughout. Only reheat once.'),
  ('h2', 'Freezing'),
  ('p', 'You can freeze this creamy lemon and salmon risotto, although the texture of the rice and creamy sauce may change slightly once defrosted. I personally think risotto is much tastier when enjoyed fresh.'),
  ('p', 'If you do have leftovers that you’d like to freeze, cool them quickly, ideally within one hour of cooking, and transfer to individual freezer-safe containers. Freeze for up to one month for the best quality.'),
  ('p', 'Defrost thoroughly overnight in the fridge and use within 24 hours of fully defrosting. Reheat with a splash of water or stock, stirring regularly until piping hot throughout. Only reheat once and do not refreeze.'),
  ('h2', 'Frequently asked questions'),
  ('faq', [
   ('Do I need to stir risotto constantly?', 'No! You don’t need to stand over the pan stirring every single second, but stirring regularly helps release the starch from the rice and creates that beautifully creamy texture.'),
   ('Can I use normal rice instead of risotto rice?', 'I wouldn’t recommend it for this particular recipe. Risotto rice contains the type of starch needed to create that lovely creamy consistency. Arborio or Carnaroli rice are both great options.'),
   ('Can I use frozen salmon?', 'Absolutely! Just make sure your salmon is fully defrosted in the fridge before cooking and follow the packet instructions.'),
   ('Can I make this recipe cheaper?', 'Yes! You can reduce the salmon from four fillets to two and flake it throughout the risotto. You could also swap the Parmesan for Grana Padano and use supermarket own-brand mascarpone.'),
   ('Can I make this without mascarpone?', 'Yes! Risotto naturally becomes creamy as the rice releases its starch. You could leave the mascarpone out altogether or try replacing it with a little cream cheese, crème fraîche or an extra knob of butter.'),
   ('Why is my risotto too thick?', 'Risotto continues to absorb liquid as it sits. Simply stir through a little extra hot water or stock until you reach your desired consistency.'),
   ('Is this recipe suitable for children?', 'Absolutely! It’s a lovely family-friendly dinner. You can reduce or omit the Cajun seasoning if your children prefer milder flavours. Always check the salmon carefully for any bones before serving.')]),
  ('h2', 'Watch & cook along'),
  ('p', 'This recipe is part of my <strong>30 Minute Thursday</strong> series, where every Thursday I’m attempting to make an easy, delicious family dinner in 30 minutes or less! Watch the full Creamy Lemon & Salmon Risotto episode in the <em>Video</em> tab above, or <a href="https://youtu.be/LjHudYbayLw">on YouTube</a>.')],
 keywords='salmon risotto lemon cajun mascarpone parmesan fish rice 30 minute thursday'),
# ---------------------------------------------------------------------------------------------
dict(
 slug='slow-cooker-chilli-con-carne', title='Slow Cooker Chilli Con Carne', collections=['slow', 'dinners'], is_new=True,
 image='img/amy-chilli.jpg', image_pos='50% 45%',
 summary='Tender beef mince, peppers and kidney beans in a rich, gently spiced tomato sauce, all cooked in the slow cooker. A freezer-bag favourite!',
 intro=[
  'A delicious, comforting family favourite that’s packed with flavour and couldn’t be easier to prepare! Tender beef mince, peppers and kidney beans in a rich, gently spiced tomato sauce, all cooked in the slow cooker.',
  'This recipe is part of my Slow Cooker Stash series, where I show you how to prepare easy, freezer-friendly family dinners ahead of time to make those busy weekdays that little bit easier.',
  'Simply prepare your ingredients, pop them into a freezer bag and store in the freezer until you’re ready to cook. Minimal effort on cooking day and a delicious homemade dinner that the whole family can enjoy!'],
 prep=10, cook=360, serves=4, serves_unit='', cook_label='6–7 hrs LOW or 3–4 hrs HIGH', total_label='About 6¼–7¼ hrs',
 difficulty='Easy', main_ingredient='Beef mince', meal_type='Dinner', cook_method='Slow cooker', cuisine='Tex-Mex-inspired',
 equipment='Slow cooker, freezer-safe bag or container, frying pan (optional)', dietary='Dairy-free and gluten-free adaptable (check stock and seasoning ingredients)',
 tags=['Freezer-friendly', 'Make-ahead', 'Budget-friendly', 'Batch cooking', 'Dairy-free adaptable', 'Gluten-free adaptable'],
 ingredients='''500g beef mince
1 onion, diced
1 pepper, diced
3 garlic cloves, crushed
500g passata
1 beef stock cube
2 tsp ground cumin
2 tsp paprika
1 tsp chilli powder
Salt & pepper, to taste

To add on cooking day:
100ml water
1 tin kidney beans, drained''',
 method='''Add your raw beef mince, diced onion, pepper, crushed garlic, passata, crumbled beef stock cube, cumin, paprika, chilli powder and seasoning to a large freezer-safe bag. If you prefer to brown your mince beforehand, make sure it’s fully cooked and cooled promptly before adding it to your freezer bag.
Seal your freezer bag, removing as much excess air as possible. Label with the recipe name, preparation date, cooking instructions and any ingredients that need to be added on cooking day. Freeze flat.
When you’re ready to cook, defrost fully in the fridge before transferring the contents to your slow cooker.
Add 100ml water and give everything a good stir, breaking up the mince.
Cook on LOW for 6–7 hours or HIGH for 3–4 hours, until the mince is thoroughly cooked and piping hot throughout. [6 hr]
Add your drained kidney beans for the final 30 minutes of cooking, allowing them to heat through thoroughly. [30 min]
Give everything a taste and adjust the seasoning if needed.
Serve with nachos, avocado and grated cheese, or your choice of sides, and enjoy!''',
 tips='''You don’t need to brown your mince: I personally skip this step to make preparation even quicker and easier! Browning the mince beforehand can add a little extra depth of flavour and give it a slightly firmer, more separated texture, but it’s entirely down to personal preference.
Break up raw mince well: If you’re using raw mince, break it up well when adding it to the slow cooker. Give it a good stir when adding your kidney beans if needed to break up any larger clumps.
Adjust the chilli powder: I like to keep this recipe family-friendly, but you can always add extra chilli if you prefer a little more heat.
Don’t be tempted to add too much water: Very little liquid evaporates during slow cooking, so you don’t need as much as you would when cooking on the hob.
Too watery?: Remove the lid and cook on HIGH for the final 20–30 minutes to help the sauce reduce and thicken.
Add your kidney beans towards the end: This helps them retain their texture and prevents them from becoming too soft.
Use ready-cooked tinned kidney beans: Dried kidney beans require specific preparation and should not be cooked from raw in a slow cooker.
Freeze your bags flat: It saves space in your freezer and helps them defrost more evenly.
Label your freezer bags: Add the cooking instructions and any additional ingredients you’ll need on cooking day. It makes everything SO much easier when you’re ready to cook!''',
 video=None,
 sections=[
  ('h2', 'Ingredient substitutions & variations'),
  ('ul', ['<strong>Beef mince:</strong> You could swap the beef mince for turkey, chicken or pork mince if you prefer.',
          '<strong>Passata:</strong> Tinned chopped tomatoes can be used instead, although the sauce will have a slightly chunkier texture.',
          '<strong>Kidney beans:</strong> Black beans, pinto beans or mixed beans would all work well in this recipe. Use ready-cooked tinned beans.',
          '<strong>Vegetables:</strong> You could add extra peppers, finely grated carrot, courgette or mushrooms to bulk out the chilli and add more vegetables.',
          '<strong>Chilli powder:</strong> Reduce the amount or use mild chilli powder if you’re cooking for children who prefer milder flavours.',
          '<strong>Paprika:</strong> Smoked paprika would give the chilli a lovely smoky flavour.',
          '<strong>Budget-friendly option:</strong> Reduce the beef mince and add an extra tin of beans or some tinned lentils to bulk out the meal and make it go further.']),
  ('h2', 'Serving suggestions'),
  ('p', 'One of the things I love about chilli con carne is how many different ways you can serve it!'),
  ('ul', ['Fluffy rice', 'Tortilla chips or nachos', 'Jacket potatoes', 'Sweet jacket potatoes', 'Tortilla wraps', 'Potato wedges', 'Loaded fries']),
  ('p', 'Finish with your favourite toppings:'),
  ('ul', ['Grated cheddar', 'Sour cream', 'Greek yoghurt', 'Sliced avocado', 'Guacamole', 'Fresh coriander', 'Sliced spring onions', 'Jalapeños']),
  ('h2', 'Make ahead'),
  ('p', 'This recipe has been specifically designed to be prepared ahead of time as part of my Slow Cooker Stash series. Simply prepare your ingredients and add everything to a freezer-safe bag, apart from the water and kidney beans. Seal, label and freeze flat.'),
  ('p', 'If you’re planning to cook the chilli the following day rather than freezing it, you can store the prepared ingredients in a sealed container in the fridge, following the use-by date and storage instructions on your mince. Keep it on the bottom shelf of your fridge.'),
  ('p', 'You can also skip the freezer preparation altogether and cook this recipe straight away. Simply add your ingredients to the slow cooker with 100ml water, remembering to add your kidney beans for the final 30 minutes.'),
  ('h2', 'Leftovers'),
  ('p', 'Allow any leftover chilli to cool promptly before transferring to an airtight container. Refrigerate within 2 hours of cooking and consume within 2 days.'),
  ('p', 'Reheat in a saucepan or microwave, stirring regularly, until piping hot throughout. Add a splash of water if needed to loosen the sauce. Leftover chilli is also delicious served over jacket potatoes, loaded nachos or in tortilla wraps the following day!'),
  ('p', 'Only reheat once. If you chose to fully cook and cool your mince before slow cooking, the slow cooking stage counts as reheating, so avoid reheating those leftovers again.'),
  ('h2', 'Freezing'),
  ('p', 'This recipe is perfect for freezer preparation and is a brilliant addition to your Slow Cooker Stash.'),
  ('h3', 'Freezing before slow cooking'),
  ('p', 'Add your raw beef mince and remaining ingredients to a freezer-safe bag, excluding the water and kidney beans. Use fresh mince suitable for home freezing that hasn’t previously been frozen and defrosted. Always follow the storage instructions on the packaging. Seal, label and freeze flat. Store in the freezer for up to 3 months for the best quality.'),
  ('p', 'Transfer to the fridge the day before you plan to cook and allow the contents to defrost fully. Larger freezer bags may need a little longer to defrost. Once fully defrosted, use within 24 hours. Transfer to your slow cooker, add 100ml water and cook according to the recipe instructions. <strong>Never place the frozen contents directly into your slow cooker.</strong>'),
  ('h3', 'Freezing cooked chilli'),
  ('p', 'You can also freeze the finished chilli, even if the raw ingredients were previously frozen. Allow the chilli to cool promptly before transferring to individual freezer-safe containers. Freeze within 2 hours of cooking. Store in the freezer for up to 3 months for the best quality.'),
  ('p', 'Defrost thoroughly in the fridge and use within 24 hours of fully defrosting. Reheat until piping hot throughout and only reheat once. If you chose to fully cook and cool your mince before slow cooking, avoid freezing the finished chilli for another reheating.'),
  ('h2', 'Freezer bag label'),
  ('label', ['CHILLI CON CARNE', 'Date prepared: ________', 'Serves: 4', 'Defrost fully in the fridge before cooking.', 'LOW: 6–7 hours · HIGH: 3–4 hours', 'Add on cooking day: 100ml water', 'Add for the final 30 minutes: 1 tin kidney beans, drained']),
  ('h2', 'Frequently asked questions'),
  ('faq', [
   ('Do I need to brown the mince first?', 'No! I personally don’t brown my mince when preparing my Slow Cooker Stash recipes. It saves time, reduces washing up and makes the whole preparation process even easier. Browning the mince beforehand can add a little extra depth of flavour and give it a slightly firmer, more separated texture, but it’s entirely down to personal preference. If you’re using raw mince, make sure you break it up well when adding it to the slow cooker to prevent any large clumps from forming.'),
   ('Do I have to freeze this recipe before cooking?', 'Not at all! You can prepare the ingredients and cook the chilli straight away. The freezer bag method is simply a convenient way to get ahead with family dinners.'),
   ('Is this chilli suitable for children?', 'Yes! You can easily adjust the amount of chilli powder depending on your family’s preferences. Use a mild chilli powder or reduce the quantity for a gentler flavour.'),
   ('Can I make this chilli without kidney beans?', 'Absolutely! You can leave them out or swap them for another variety of tinned beans.'),
   ('Can I double the recipe?', 'Yes, this is a brilliant recipe for batch preparation. I’d recommend dividing the ingredients between two freezer bags so you have two separate family dinners ready to go. If cooking a double batch at once, make sure your slow cooker has sufficient capacity, follow the manufacturer’s filling guidelines and check everything is thoroughly cooked before serving.'),
   ('Can I cook this on the hob instead?', 'Yes! Brown your mince, soften your onion and pepper, then add the garlic, spices, passata, stock cube and water. Allow everything to gently simmer for approximately 30–40 minutes, adding your drained kidney beans towards the end. Add extra water if needed and make sure everything is thoroughly cooked and piping hot before serving.'),
   ('Why is my slow cooker chilli watery?', 'Slow cookers retain a lot of moisture, so you don’t need as much liquid as you would when cooking on the hob. If your chilli is too watery, remove the lid and cook on HIGH towards the end of cooking to allow some of the excess liquid to evaporate.'),
   ('Can I freeze the chilli again once it’s been cooked?', 'Yes! If you’ve prepared your freezer bag using raw mince, you can freeze the finished chilli once it’s been thoroughly cooked and cooled promptly. This is because the raw ingredients have now been cooked.')]),
  ('h2', 'More slow cooker inspiration'),
  ('p', 'This recipe is part of my Slow Cooker Stash series, where I show you how to prepare five easy, freezer-friendly family dinners in around 30 minutes! The aim is to take the stress out of those busy weekdays by having delicious homemade dinners prepped and ready to go.'),
  ('p', 'Explore the rest of my <a href="{RECIPES}#slow">Slow Cooker Stash recipes</a> for even more easy, comforting family dinner inspiration.')],
 keywords='chilli con carne mince beef kidney beans slow cooker stash freezer bag tex-mex'),
# ---------------------------------------------------------------------------------------------
dict(
 slug='carrot-cake-bars', title='Carrot Cake Bars', collections=['lunch', 'baking'], is_new=True,
 image='img/amy-carrot-cake-bars.jpg', image_pos='50% 50%',
 summary='SO soft and bouncy, packed with grated carrot, juicy raisins and a hint of cinnamon and ginger. Perfect for school lunchboxes!',
 intro=[
  'These carrot cake bars are SO soft and bouncy, packed with grated carrot, juicy raisins and a little hint of cinnamon and ginger!',
  'They’re made with simple ingredients and are perfect for popping into school lunchboxes, enjoying as an afternoon snack or taking out and about.',
  'You can make a batch ahead and pop them in the freezer for another day too, making those busy school mornings that little bit easier!'],
 prep=10, cook=25, serves=12, serves_unit='bars', serves_label='12–16', cook_label='25–30 mins', total_label='35–40 mins + cooling',
 difficulty='Easy', main_ingredient='Carrots & oats', meal_type='Snack', cook_method='Oven', cuisine='',
 equipment='32 × 20cm baking tray', dietary='Vegetarian, nut-free (check individual ingredient labels)',
 tags=['Lunchbox-friendly', 'Vegetarian', 'Nut-free', 'Freezer-friendly', 'Make-ahead'],
 ingredients='''210g self-raising flour
50g rolled oats
140g grated carrot (1 large carrot)
200g Greek yoghurt
2 large eggs
60g butter, melted
80g maple syrup
60g raisins
1 tsp vanilla extract
1½ tsp ground cinnamon
½ tsp ground ginger
½ tsp bicarbonate of soda
Optional: 1 tbsp light brown sugar for sprinkling''',
 method='''Preheat your oven to 180°C fan (200°C conventional) and line a 32 × 20cm baking tray with baking paper.
Finely grate your carrot and melt the butter, allowing it to cool slightly.
In a large mixing bowl, whisk together the eggs, Greek yoghurt, melted butter, maple syrup and vanilla extract.
Stir through the grated carrot and raisins.
Add the self-raising flour, oats, cinnamon, ginger and bicarbonate of soda. Gently fold everything together until just combined.
Transfer the mixture into your lined baking tray and spread evenly.
If you fancy, sprinkle a little brown sugar over the top for a lovely caramelised finish!
Bake for around 25–30 minutes until golden and a skewer inserted into the centre comes out clean. [25 min]
Leave to cool completely before slicing into bars. Mine were quite generous in size, so feel free to cut yours a little smaller!''',
 tips='''Finely grate your carrot: So it distributes evenly throughout the mixture, giving the bars a lovely soft texture.
Don’t squeeze the moisture out of your grated carrot: This helps keep the bars beautifully soft and moist.
Let the butter cool: Allow your melted butter to cool slightly before adding it to the wet ingredients.
Don’t overmix your batter: Once you’ve added the dry ingredients, gently fold everything together until just combined to keep the bars soft and bouncy.
Use the correct-sized baking tray where possible: A smaller tray will give you thicker bars that may need longer in the oven, whereas a larger tray will give you thinner bars that cook more quickly.
Cool before slicing: Allow the bars to cool completely before slicing to help them hold their shape.''',
 video=None,
 sections=[
  ('h2', 'Ingredient substitutions & variations'),
  ('ul', ['<strong>Maple syrup:</strong> You could try replacing the maple syrup with the same quantity of honey. Honey isn’t suitable for children under 12 months.',
          '<strong>Raisins:</strong> Swap the raisins for sultanas, dried cranberries or finely chopped dried apricots. You could also leave them out altogether.',
          '<strong>Butter:</strong> You could try replacing the melted butter with 50ml of a neutral oil, such as sunflower or vegetable oil.',
          '<strong>Greek yoghurt:</strong> Plain natural yoghurt could also work, although a thinner yoghurt may slightly alter the texture.',
          '<strong>Spices:</strong> Feel free to adjust the cinnamon and ginger to suit your family’s tastes. A little mixed spice would also be delicious.',
          '<strong>Optional extras:</strong> Try adding a little orange zest for extra flavour or some white chocolate chips for a sweeter treat.',
          '<strong>Brown sugar topping:</strong> This is completely optional. The bars are delicious without it, but it gives them a lovely caramelised finish.']),
  ('h2', 'Serving suggestions'),
  ('p', 'These carrot cake bars are delicious on their own and are perfect for school lunchboxes, after-school snacks, picnics and family days out.'),
  ('p', 'You could also enjoy them alongside some Greek yoghurt and fresh fruit for breakfast or with a cup of tea or coffee as an afternoon treat.'),
  ('h2', 'Make ahead'),
  ('p', 'These carrot cake bars are perfect for batch baking and getting ahead with school lunches. You can bake a batch at the weekend, allow them to cool completely and slice them into individual portions before storing them in the fridge or freezer.'),
  ('p', 'I love having a selection of homemade lunchbox snacks in the freezer. It makes those busy school mornings SO much easier and means you don’t have to bake something fresh every few days.'),
  ('h2', 'Leftovers'),
  ('p', 'Once completely cooled, transfer any leftover carrot cake bars to an airtight container and store in the fridge for up to 3 days. You can place a sheet of baking paper between the layers to prevent them from sticking together.'),
  ('p', 'They’re delicious served chilled or brought to room temperature shortly before eating. There’s no need to reheat them. If packing them into a school lunchbox, use an insulated lunch bag with an ice pack to keep them cool.'),
  ('h2', 'Freezing'),
  ('p', 'These carrot cake bars are freezer-friendly and can be frozen for up to 3 months. Once completely cooled, slice into individual bars and transfer to an airtight freezer-safe container or freezer bag, separating the layers with baking paper if needed.'),
  ('p', 'Simply take out however many bars you need and allow them to defrost overnight in the fridge, ready to pop into lunchboxes the following morning. Use within 24 hours of fully defrosting.'),
  ('p', 'Freezing them in individual portions means you can take out exactly what you need without having to defrost the entire batch!'),
  ('h2', 'Frequently asked questions'),
  ('faq', [
   ('Can I make these without raisins?', 'Absolutely! If your children aren’t fans of raisins, you can simply leave them out or swap them for another dried fruit.'),
   ('Can I make these without refined sugar?', 'The bars are sweetened with maple syrup. If you’d prefer to avoid adding refined sugar, simply leave out the optional brown sugar topping and check the labels on your other ingredients. Maple syrup is still a source of sugar.'),
   ('Can I use a different-sized baking tray?', 'Yes, but you may need to adjust the cooking time. A smaller tray will result in thicker bars that take longer to cook, while a larger tray will give you thinner bars that may cook more quickly.'),
   ('Can I make these into muffins instead?', 'You could try dividing the mixture between lined muffin tins. Start checking standard-sized muffins after around 18–20 minutes, or mini muffins after 12–15 minutes. They’re ready when a skewer inserted into the centre comes out clean.'),
   ('Are these suitable for school lunchboxes?', 'Yes! They’re easy to portion, freezer-friendly and don’t contain any nuts in the original recipe. Always check individual ingredient labels and your school’s allergy policy.'),
   ('Why are my carrot cake bars dense?', 'Overmixing the batter can result in a denser texture. Gently fold the dry ingredients into the wet ingredients until just combined, and make sure your self-raising flour and bicarbonate of soda are in date.')]),
  ('h2', 'More lunchbox inspiration'),
  ('p', 'This recipe is part of my Lunchbox Line-Up series, where I share easy, freezer-friendly recipes to make school lunches that little bit easier! If you’re looking for more homemade lunchbox inspiration, don’t forget to explore the rest of my <a href="{RECIPES}#lunch">Lunchbox Line-Up recipes</a>.')],
 keywords='carrot cake bars traybake lunchbox snack oats raisins cinnamon kids school'),
# ---------------------------------------------------------------------------------------------
dict(
 slug='homemade-steak-onion-pie', title='Homemade Steak & Onion Pie', collections=['dinners'], is_new=True,
 image='img/amy-steak-pie.jpg', image_pos='50% 55%',
 summary='Beautifully tender, slow-cooked beef in a rich onion gravy, topped with golden, flaky puff pastry. The ultimate comforting family dinner!',
 intro=[
  'Beautifully tender, slow-cooked beef in a rich onion gravy, topped with golden, flaky puff pastry. This homemade steak and onion pie is a proper family favourite and the ultimate comforting family dinner!',
  'It’s surprisingly easy to make, uses simple ingredients and is perfect for preparing ahead of time. It’s one of those dinners that everyone in our house gets excited about!'],
 prep=15, cook=210, serves=4, serves_unit='', serves_label='4–6', cook_label='3½–4 hrs', total_label='About 3¾–4¼ hrs',
 difficulty='Easy', main_ingredient='Beef', meal_type='Dinner', cook_method='Hob & oven', cuisine='British',
 equipment='', dietary='Dairy-free adaptable (depending on pastry, stock and Worcestershire sauce)',
 tags=['Freezer-friendly', 'Make-ahead', 'Dairy-free adaptable'],
 ingredients='''600–800g stewing beef
2 tbsp plain flour
1 large onion, finely chopped
2 carrots, finely chopped
3 garlic cloves or 2 tsp garlic granules
2 tsp dried thyme
1 tbsp tomato purée
400ml beef stock (plus extra if needed)
2 tbsp Worcestershire sauce
1 tbsp olive oil
Salt & pepper, to taste
1 sheet ready-rolled puff pastry
1 egg, beaten''',
 method='''Coat your diced beef in the flour and season with salt and pepper. Heat the olive oil in a large pan and brown the beef all over, then remove from the pan and set aside.
In the same pan, add your finely chopped onion and carrots and cook for around 5 minutes until starting to soften. [5 min]
Stir through the garlic, thyme and tomato purée and cook for another minute. [1 min]
Return the beef to the pan and pour in the beef stock, scraping all that lovely flavour from the bottom of the pan. Add the Worcestershire sauce and give everything a good stir.
Pop the lid on and leave to gently simmer over a low heat for around 3–3½ hours, stirring occasionally, until the beef is beautifully tender and melt-in-the-mouth delicious! Add a splash of extra stock if needed, or remove the lid towards the end to allow the gravy to thicken. [3 hr]
Allow the filling to cool slightly before transferring to your pie dish. Ideally, allow it to cool further before adding the pastry.
Top with the puff pastry, trimming or cutting it to fit your dish. Brush with beaten egg and make a small slit in the centre to allow steam to escape.
Bake at 200°C fan (220°C conventional) for approximately 20–25 minutes, or until the pastry is beautifully golden, puffed up and crispy and the filling is piping hot throughout. [20 min]''',
 tips='''Brown your beef in batches: Overcrowding the pan can cause the beef to steam rather than brown. Taking the time to brown it properly adds so much flavour to the finished pie.
Don’t rush the beef: Cooking it low and slow is the secret to getting that beautifully tender, melt-in-the-mouth texture. If your beef is still a little tough, it probably just needs longer.
Get the gravy consistency right: You want a lovely, rich, thick gravy rather than a watery filling. If it’s looking a little thin, remove the lid towards the end of cooking and allow it to reduce. If it’s too thick, simply add a splash of extra beef stock.
Allow the filling to cool before adding the pastry: Adding puff pastry to a very hot filling can cause the butter in the pastry to melt before it goes into the oven, resulting in a less crispy topping.
Keep your puff pastry chilled: Take it out of the fridge shortly before you’re ready to use it, following the packet instructions, for a beautifully flaky finish.''',
 video=None,
 sections=[
  ('h2', 'Ingredient substitutions & variations'),
  ('ul', ['<strong>Beef:</strong> Diced stewing beef, braising steak or beef chuck all work well in this recipe.',
          '<strong>Vegetables:</strong> You could add some finely chopped mushrooms or extra carrots to bulk out the filling.',
          '<strong>Pastry:</strong> I love using ready-rolled puff pastry for convenience, but you could also use shortcrust pastry if you prefer.',
          '<strong>Herbs:</strong> If you don’t have dried thyme, dried mixed herbs would also work nicely.',
          '<strong>Dairy-free:</strong> This recipe can easily be adapted by using dairy-free puff pastry and checking the ingredients in your stock and Worcestershire sauce.']),
  ('h2', 'What to serve with steak & onion pie'),
  ('p', 'I served ours with honey-roasted carrots and butternut squash, creamy mashed potatoes and plenty of extra gravy, and it was the ULTIMATE comforting family dinner! Other delicious serving suggestions include:'),
  ('ul', ['Buttery peas', 'Green beans', 'Roasted broccoli', 'Crispy roast potatoes', 'Creamy mashed potatoes', 'Steamed seasonal vegetables']),
  ('h2', 'Make ahead'),
  ('p', 'Absolutely! This is a brilliant recipe for getting ahead, particularly if you’ve got a busy week or you’re cooking for guests.'),
  ('p', 'You can prepare the beef filling up to 2 days in advance. Allow it to cool, transfer to an airtight container and refrigerate within 2 hours of cooking. When you’re ready to cook, transfer the filling to your pie dish, top with fresh puff pastry, brush with beaten egg and bake.'),
  ('p', 'You may need to allow a little extra cooking time if your filling is coming straight from the fridge. Make sure the filling is piping hot throughout before serving. If the pastry is browning too quickly, loosely cover it with foil.'),
  ('h2', 'Leftovers'),
  ('p', 'Allow any leftover pie to cool and transfer to an airtight container. Refrigerate within 2 hours of cooking and enjoy within 2 days.'),
  ('p', 'To reheat, I recommend using the oven at 180°C fan until piping hot throughout, as this will help crisp the pastry back up. You can also reheat individual portions in the microwave, although the pastry will be softer.'),
  ('p', 'Only reheat leftovers once. If you’ve already reheated the filling when baking your pie, don’t reheat it again.'),
  ('h2', 'Freezing'),
  ('p', 'Yes! This recipe is perfect for freezer preparation.'),
  ('h3', 'Freezing the filling'),
  ('p', 'My preferred method is to freeze the beef filling separately before adding the pastry, as this gives you the freshest, crispiest pastry when you’re ready to enjoy it. Allow the cooked filling to cool, transfer to a freezer-safe container and freeze within 2 hours of cooking. Store for up to 3 months for the best quality.'),
  ('p', 'Defrost overnight in the fridge and use within 24 hours of fully defrosting. Transfer to your pie dish, top with fresh puff pastry, brush with beaten egg and bake until golden and piping hot throughout.'),
  ('h3', 'Freezing the cooked pie'),
  ('p', 'You can also freeze individual portions of the fully cooked pie, provided they haven’t already been reheated. Allow the portions to cool, transfer to freezer-safe containers and freeze within 2 hours. Store for up to 3 months for the best quality. Defrost in the fridge and reheat in the oven until piping hot throughout.'),
  ('h2', 'Frequently asked questions'),
  ('faq', [
   ('Why is my beef still tough?', 'Stewing beef needs plenty of time to become tender. If it’s still tough after the suggested cooking time, continue cooking over a low heat until it becomes beautifully tender.'),
   ('How do I stop my puff pastry from going soggy?', 'Make sure your filling isn’t too watery and allow it to cool before adding the pastry. Keeping your pastry chilled before baking will also help achieve a lovely, flaky topping.'),
   ('Can I make the filling in the slow cooker?', 'Yes! Brown your beef and soften your vegetables as instructed before transferring everything to your slow cooker. Reduce the beef stock to around 250–300ml, as less liquid evaporates during slow cooking. Cook on low for approximately 7–8 hours or high for 4–5 hours, until the beef is tender. Thicken the gravy if needed before allowing the filling to cool and assembling your pie.'),
   ('Can I use ready-rolled pastry?', 'Absolutely! I use ready-rolled puff pastry to keep this recipe as simple and convenient as possible. There’s no need to make your own pastry from scratch to create a delicious homemade pie.')])],
 keywords='steak onion pie beef puff pastry gravy british comfort food'),
# ---------------------------------------------------------------------------------------------
dict(
 slug='creamy-chicken-pesto-pasta', title='Creamy Chicken Pesto Pasta', collections=['dinners', 'quick'], is_new=False,
 image='img/pasta.jpg', image_pos='35% 50%',
 summary='One of those easy family dinners you’ll find yourself making again and again! Packed with flavour, wonderfully creamy and perfect for busy weeknights.',
 intro=[
  'This creamy chicken pesto pasta is one of those easy family dinners you’ll find yourself making again and again! Ready in just 20 minutes, it’s packed with flavour, wonderfully creamy and perfect for busy weeknights when you need something quick that the whole family will enjoy.'],
 prep=5, cook=15, serves=4, serves_unit='', cook_label='', total_label='',
 difficulty='Easy', main_ingredient='Chicken & pasta', meal_type='Dinner', cook_method='Hob', cuisine='Italian-inspired',
 equipment='Large frying pan, saucepan, colander', dietary='',
 tags=['Ready in 30 minutes'],
 ingredients='''Pasta & Chicken:
300g dried pasta
1 tbsp olive oil
500g chicken breasts, diced
1 white onion, chopped
150g mushrooms, sliced

Creamy Pesto Sauce:
50g butter
50g plain flour
500ml milk
½ jar green pesto
50g mozzarella
30g Parmesan
Extra mozzarella and Parmesan, to top (optional)''',
 method='''Bring a large saucepan of salted water to the boil. Cook the pasta according to the packet instructions, then drain, reserving a little pasta water.
Heat the olive oil in a large frying pan. Add the diced chicken and cook until lightly golden.
Add the chopped onion and sliced mushrooms to the pan. Continue cooking until the vegetables have softened and the chicken is cooked all the way through.
Add the butter and allow it to melt, then stir in the flour. Cook for around 1 minute before gradually pouring in the milk, stirring continuously until you have a smooth, thickened sauce. [1 min]
Stir through the green pesto, mozzarella and Parmesan over a low heat until the cheese has melted and everything is combined.
Add the drained pasta and stir everything together until well coated in the creamy pesto sauce. Add a splash of reserved pasta water if needed to loosen the sauce.
Optional: top with extra mozzarella and Parmesan, then pop under the grill until golden and bubbling.''',
 tips='''Recipe tips: For a thinner sauce, add a splash of reserved pasta water or extra milk. You can also swap the mushrooms for spinach or leave them out entirely.
Make ahead: Chop the chicken, onion and mushrooms in advance and keep them covered in the fridge. Keep raw chicken separate from the vegetables.
Leftovers: Cool quickly, then refrigerate in an airtight container within 2 hours. Eat within 48 hours. Reheat until piping hot with a splash of milk. Only reheat once.
Freezing: Best enjoyed fresh, as creamy sauces can change texture. If freezing, portion, freeze promptly and defrost fully in the fridge before reheating thoroughly.''',
 video=('FvktW_5l0nY', 'Can I Make Creamy Chicken Pesto Pasta in 30 Minutes?'),
 sections=[],
 keywords='pesto pasta bake chicken mushrooms'),
]
