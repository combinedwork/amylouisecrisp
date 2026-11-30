# Amy Louise Crisp website

**Family recipes you’ll actually make**

This repository has two things:

1. **The WordPress website** (in the `wordpress` folder). This is the real site. Once it’s installed, Amy can
   change everything herself from her WordPress dashboard: no code, no help needed.
2. **The online mock-up** (the `.html` files at the top). The preview at
   https://combinedwork.github.io/amylouisecrisp/ that shows how the site looks and works.

---

## Contents

- [Installing on WordPress](#installing-on-wordpress) (once, by whoever sets the site up)
- [Your dashboard at a glance](#your-dashboard-at-a-glance)
- [Adding a recipe](#adding-a-recipe)
- [Editing or removing a recipe](#editing-or-removing-a-recipe)
- [Changing photos](#changing-photos)
- [Collections (recipe categories)](#collections-recipe-categories)
- [Festive Favourites through the year](#festive-favourites-through-the-year)
- [“What are you in the mood for?” buttons](#what-are-you-in-the-mood-for-buttons)
- [Changing words on the homepage](#changing-words-on-the-homepage)
- [Editing the About Me page](#editing-the-about-me-page)
- [Menus](#menus)
- [Newsletter sign-up (MailerLite)](#newsletter-sign-up-mailerlite)
- [Logo, site name, The Seasons font and social links](#logo-site-name-the-seasons-font-and-social-links)
- [Tagline, “Made this?” box, business enquiries and Amazon](#tagline-made-this-box-business-enquiries-and-amazon)
- [Advertising (for later)](#advertising-for-later)
- [Privacy policy and cookie banner](#privacy-policy-and-cookie-banner)
- [Going live: Google checklist](#going-live-google-checklist)
- [If something goes wrong](#if-something-goes-wrong)
- [For developers](#for-developers)

---

## Installing on WordPress

You need two files from the `wordpress/dist` folder:

| File | What it is |
|---|---|
| `amy-recipes-plugin.zip` | **Amy’s Recipes** plugin: recipes, collections, Cook Mode, festive season, the Website Guide |
| `amy-louise-crisp-theme.zip` | **Amy Louise Crisp** theme: the design |

To download them from GitHub, open each file in the `wordpress/dist` folder and click **Download raw file**.

**Before you start:** back up the current site (most hosts have a one-click backup, or use a plugin such as
UpdraftPlus). If the host offers a *staging* copy, try it there first.

1. In WordPress go to **Plugins → Add New Plugin → Upload Plugin**, choose `amy-recipes-plugin.zip`,
   click **Install Now**, then **Activate Plugin**.
   *This creates the eight collections with photos and adds the Creamy Chicken Pesto Pasta recipe.*
2. Go to **Appearance → Themes → Add New Theme → Upload Theme**, choose `amy-louise-crisp-theme.zip`,
   click **Install Now**, then **Activate**.
3. Visit the dashboard once (**Dashboard → Home**). The theme finishes its setup: it creates the
   **About Me** page, the **Main menu** and **Footer menu**, and sets the tagline.
4. Go to **Settings → Permalinks** and click **Save Changes** (this refreshes web addresses).
5. View the site. Done!

Install the **plugin first**, then the theme, so the menus link to the right places.

**Moving from the current site:** the current site uses the Kadence theme and the WP Recipe Maker plugin.
The new plugin keeps its own recipes, so once you’re happy, you can deactivate WP Recipe Maker and
Kadence. Any other existing recipes need adding with the new recipe form (copy and paste works well).

---

## Your dashboard at a glance

After logging in you’ll see:

- **Your website** box on the Dashboard: one-click buttons for everything below.
- **Website Guide** (left menu, with a heart): a full help page inside WordPress, with buttons to each place.
- **Recipes** (left menu): *All Recipes*, *Add New Recipe*, *Collections*, *Tags*, *Festive Season & Moods*.
- **Settings → Newsletter (MailerLite)**: connects the sign-up boxes to your MailerLite list.
- **Appearance → Customise**: all homepage words and photos, newsletter wording, tagline, social links
  (including your Amazon Storefront), business enquiries, logo and font, with a live preview before you
  publish.

---

## Adding a recipe

1. Go to **Recipes → Add New Recipe**.
2. Type the **recipe name** in the big box at the top.
3. **Your notes** (the big editor under the name): this is the writing that appears *below* the recipe card:
   substitutions, serving suggestions, make ahead, leftovers, freezing, FAQs and so on. The headings are
   already there to get you started; type under each one, delete the ones you don’t need, and use the **+**
   button to add more. For FAQs, use the **Details** block: the question goes in the top line and the
   answer underneath (visitors tap the question to open it).
4. Scroll down and fill in **Recipe details**:

   | Box | What to type | Example |
   |---|---|---|
   | Introduction | a few friendly paragraphs, each on a new line. Shown under the recipe name, before **Jump to recipe** | *I don’t like to brag but these cookies are an 11/10!* |
   | Short description | 1–2 sentences for recipe cards, search and the recipe card | *Beautifully golden with a soft, gooey middle.* |
   | Prep time / Cook time | minutes (your best single number) | `15` and `11` |
   | Serves / makes | a number, plus what it makes for bakes (leave blank for people) | `4`, or `10` `cookies` |
   | *Show times as words* (optional) | how times read on the page | `11–15 mins`, `26–30 mins + cooling`, serves `4–6` |
   | Ingredients | **one per line, amount first** | `300g dried pasta`, `600–800g stewing beef` |
   | Method | **one step per line**, in order | `Heat the oil in a large frying pan.` |
   | Recipe tips | one per line, `Heading: tip`. Shown in the card’s **Tips** tab | `Don’t overmix: Fold until just combined.` |
   | *Recipe at a glance* (optional) | main ingredient, meal type, cooking method, cuisine, difficulty, equipment, dietary | `Slow cooker`, `Tex-Mex-inspired` |
   | YouTube video link | paste the link from YouTube’s **Share** button | `https://youtu.be/LjHudYbayLw` |
   | Extra search words | anything people might search for | `kids, school` |
   | “New” badge | tick to show a pink **New** label | |

5. In the sidebar on the right:
   - tick the **Collections** it belongs to (as many as you like), e.g. *Slow Cooker Stash* and
     *Easy Family Dinners*
   - add **Tags**: handy filters like `Freezer-friendly`, `Vegetarian`, `Make-ahead`, `Budget-friendly`,
     `Lunchbox-friendly`, `Ready in 30 minutes`. Start typing and pick ones you’ve used before, so they
     group together. Tags appear as chips under the recipe name and as **Handy filters** on the Recipes page.
   - **Recipe photo** → **Upload files** (or pick one from the library) → **Set recipe photo**.
6. Click **Publish**.

That’s it. Automatically:

- it gets its own page, e.g. `yoursite.co.uk/recipe/kinder-cookies/`, with your introduction, a
  **Jump to recipe** button, the recipe card, a *Recipe at a glance* box, your notes and FAQs, a
  *Made this recipe?* box and a newsletter sign-up
- it appears on the **Recipes** page, in **search**, in its **collections**, under its **tags** and in the
  **mood picker**
- the newest recipe shows on the **homepage** (slideshow, recipe card and Latest Recipes)
- **Cook Mode**, the **servings changer**, the **ingredient checklist**, the **Video** tab and the details
  Google uses for recipe search results are all created from what you typed

### Ingredient tips

- Start each line with the amount: `300g pasta`, `2 tbsp olive oil`, `½ jar pesto`, `1 1/2 tsp paprika`,
  `3 eggs`. These amounts change when visitors change the servings.
- **Ranges** scale too: `600–800g stewing beef` becomes `750–1000g` for five people.
- **Approximate amounts:** start with `Approx.` (or *About*): `Approx. 200g Kinder chocolate` keeps the
  word and still scales the amount.
- Lines without an amount are fine (e.g. `Salt and pepper`). They just don’t change with servings.
- **Groups:** a line ending with a colon starts a new group, e.g. `For the sauce:`

  ```
  Pasta & Chicken:
  300g dried pasta
  1 tbsp olive oil
  500g chicken breasts, diced

  Creamy Pesto Sauce:
  50g butter
  ½ jar green pesto
  ```

### Method and Cook Mode tips

- Each line becomes one big, easy-to-read screen in **Cook Mode**. There’s no need to number them.
- **Timers:** put the time in square brackets at the end of a step, and Cook Mode has that timer ready on
  that step: `Simmer until thickened. [10 min]` or `Cook on low. [6 hr]`
- Cook Mode also shows **“You’ll need”** with the ingredients that step mentions, scaled to the servings.

### Check before you publish

After clicking **Save Draft** (or **Update**), the box **“How your recipe will look in Cook Mode”** shows
exactly how the recipe was read: each ingredient with its amount in bold, and each step with any timers.
If something looks wrong, it’s usually a line missing its amount at the start. Use **Preview** to see the
page before publishing.

---

## Editing or removing a recipe

- **Edit:** **Recipes → All Recipes**, click the recipe name, change anything, click **Update**.
- **Hide it for a while:** set *Status* to **Draft** (in the Publish box) and click **Update**.
- **Delete:** hover the recipe in the list and click **Trash**. (It stays in Trash for 30 days in case
  you change your mind.)
- **Remove the “New” badge:** untick it and click **Update**.

---

## Changing photos

All photos live in **Media** (left menu). You can upload straight from your phone or computer; WordPress
resizes them for you. Landscape photos about **1600 × 1100 pixels** work best for recipes and the
slideshow; square photos for collections and the About photo.

| Photo | Where to change it |
|---|---|
| A recipe’s photo | **Recipes → All Recipes** → open the recipe → click the photo on the right → choose a new one → **Update** |
| Collection tiles (*Baking*, *Fakeaways*…) | **Recipes → Collections** → hover the collection → **Edit** → **Change photo** → **Update** |
| Homepage slideshow (4 photos) | **Appearance → Customise → 🏠 Homepage → Slideshow** → **Change image** under each slide |
| Homepage “About Me” photo | **Appearance → Customise → 🏠 Homepage → Top of the page & About Me** → *About Me photo* |
| “Watch & Cook Along” video thumbnail | **Appearance → Customise → 🏠 Homepage → Watch & Cook Along video** → *Thumbnail photo* |
| About Me page photos | **Pages → About Me** → click a photo → **Replace** (top toolbar) → **Update** |
| Logo | **Appearance → Customise → ✨ Logo, site name & font** ([see below](#logo-site-name-the-seasons-font-and-social-links)) |

A recipe without a photo yet shows a soft sage **“Photo coming soon”** tile with your spoon-and-fork logo,
so the site never looks broken. In **Recipes → All Recipes** those recipes say *No photo yet* in red.

---

## Collections (recipe categories)

Go to **Recipes → Collections**. Each collection has:

- **Name**, e.g. *Fakeaways*
- **Description**: the short line shown under its name on the website
- **Collection photo**
- **Where it appears**:
  - **Main**: one of the four *Find Something Delicious* tiles on the homepage
  - **Extra**: the *Something a little different* cards (like *Fakeaways*, *One Pan Wonders*)
  - **Seasonal**: *Festive Favourites*, which uses the festive season settings
  - **Filter only**: just a filter on the Recipes page (like *30 Minute Meals*)
- **Position**: lower numbers appear first

To **add a new collection** (e.g. *Air Fryer*), fill in the form on the left of the Collections page and
click **Add New Collection**. It appears on the Recipes page, the footer and search straight away. To add it
to the top menu, see [Menus](#menus).

---

## Festive Favourites through the year

Go to **Recipes → Festive Season & Moods**.

1. Click a season button (🎄 Christmas, 💕 Valentine’s Day, 🐣 Easter, ☀️ Summer, 🎒 Back to School,
   🎃 Halloween, 🎆 Bonfire Night). The boxes fill in for you.
2. Change any of the wording you like.
3. Click **Save changes**.

The homepage card, the Festive Favourites page and the mood picker all update. Then tick the
**Festive Favourites** collection on the recipes you want to include, and untick old ones when the
season ends.

---

## “What are you in the mood for?” buttons

On the same page (**Recipes → Festive Season & Moods**), one button per line: the wording, an equals sign,
then the collection(s) it should suggest recipes from:

```
Something quick = 30 Minute Meals
Comfort food = Easy Family Dinners, Slow Cooker Stash
Fakeaway night = Fakeaways
```

When someone taps a button, the site suggests one of your recipes from those collections (a different one
each tap), or says “coming soon” if there aren’t any yet. The question above the buttons is changed in
**Customise → 🏠 Homepage → Top of the page & About Me**.

---

## Changing words on the homepage

Go to **Appearance → Customise → 🏠 Homepage**. You’ll see the site on the right and change it live.

- **Top of the page & About Me**: welcome headings and paragraphs, button wording, section headings, and
  the About Me box (photo, heading, text, sign-off).
  The big newsletter box sits in the middle of the homepage (words in **💌 Newsletter sign-up**).
  Put a word between `*stars*` in the big heading to give it the pink highlight:
  `Family recipes you’ll *actually* make`.
- **Slideshow**: four photos, each with a label title, a label line and a link. Leave slide 1’s wording
  blank to always show your newest recipe. You can also set the seconds per slide.
- **Watch & Cook Along video**: show or hide it, paste a new YouTube link, change the heading, text,
  quick facts (`20 | Minutes from start to finish`, one per line) and which recipe the
  **Get the Recipe** button opens.

Click **Publish** to make changes live (or close the Customiser to cancel).

The newest recipe and the Latest Recipes section update by themselves whenever you publish a recipe.

---

## Editing the About Me page

Go to **Pages → About Me**. It’s built with normal WordPress blocks:

- click any text to change it
- click a photo → **Replace** to swap it
- click the **+** to add a new block (paragraph, heading, image, gallery, FAQ “Details” block…)
- the six-dots handle moves a block up or down

Click **Update** when you’re done.

**The “Get to know me” cards** are the bulleted list under *A few things about me*. Each line becomes one
card: the **bold** words are the question on the front (start with an emoji, e.g. **🍪 My signature bake?**),
and the rest of the line is the answer on the back. Add, remove or reorder lines like any list.

**“What are you in the mood for?”**, **“Follow along”** and the **contact form** are small *Custom HTML*
blocks that fill themselves in: the picker shows your collections and recipes, the social cards use your
social links (Customise → Social media links). Leave those blocks as they are, though you can move them.

### Messages from the “Say hello!” form

When someone fills in the contact form on your About Me page:

- you get an **email** (to the address in **Settings → General → Administration Email Address**), and
  pressing **Reply** answers them directly
- it’s also saved in your dashboard under **Messages**, so nothing gets lost. Click a message to read it,
  or **Reply by email**

The form has built-in spam protection and limits how many messages one person can send in a few minutes.
If you notice messages in **Messages** but no emails arriving, your web host may be blocking emails sent by
WordPress: install the free *WP Mail SMTP* plugin and connect it to your email account (it takes about
five minutes), and the Messages screen will tell you if any emails failed.

The **Work with me** box (with Ellie’s email for brand partnerships) is near the bottom of the page: click
its text to change it. The footer menu’s *Work with me* link jumps straight to it.

---

## Menus

Go to **Appearance → Menus**.

- **Main menu**: the menu at the top of every page (and in the mobile menu).
- **Footer menu**: the “More” links at the bottom.

To add a page, tick it on the left and click **Add to Menu**. To add a collection, use **Custom Links**
with the address of the Recipes page plus `#` and the collection’s slug, e.g.
`https://yoursite.co.uk/recipes/#fakeaways`. Drag items to reorder, then click **Save Menu**.

The **Recipes** column in the footer lists your collections automatically.

---

## Newsletter sign-up (MailerLite)

Sign-up boxes appear in three places: a big box in the middle of the **homepage**, a box under **every
recipe**, and a slim one in the **footer** of every page. They all add people straight to your
**MailerLite** list.

**Connect MailerLite (once):**

1. In MailerLite, go to **Integrations → API** → **Generate new token**. Call it “Website” and copy it.
2. In WordPress, go to **Settings → Newsletter (MailerLite)**, paste the token and click **Save**.
3. Choose the **group** new subscribers should join (create one in MailerLite first under
   **Subscribers → Groups**, e.g. *Website sign-ups*) and click **Save**.
4. Recommended: in MailerLite, **Account settings → Subscribe settings**, turn on **double opt-in for API
   and integrations**, so new subscribers confirm their email first.

The token is like a password for your list: it’s kept safely in WordPress and never shown on the website.
Until MailerLite is connected, the boxes politely say sign-ups aren’t switched on yet. If MailerLite ever
refuses sign-ups, the settings page shows the last problem so you know to paste a fresh token.

**Change the words** in **Appearance → Customise → 💌 Newsletter sign-up** (homepage box, recipe pages and
footer). You can still paste MailerLite’s own form code into *Homepage box: MailerLite form code* if you’d
rather use their form there, but you don’t need to.

---

## Logo, site name, The Seasons font and social links

**Your logo is already built in**: the wide version (name and tagline) at the top of every page, the
full version (with the spoon and fork) in the footer, and the spoon and fork as the little icon in the
browser tab.

**Appearance → Customise → ✨ Logo, site name & font**

- **Logo (top of the page):** to use a different one, click **Select logo** and upload it. A wide
  version with a transparent background works best.
- **Footer logo:** the larger logo at the bottom of every page. Click **Change image** to swap it.
- **Site Icon:** the little picture in the browser tab. The spoon and fork are used until you choose one.
- **Site title / Tagline:** used for Google and screen readers (*Family recipes you’ll actually make*).
- **The Seasons font:** upload the licensed **.woff2** web font file and it’s used for all headings.
  Until then, the similar *Playfair Display* is used. (The Seasons is a paid font, so the web licence is
  needed to use it on a website.)

**Appearance → Customise → 📱 Social media links**: Instagram, TikTok, Facebook, YouTube and your **Amazon
Storefront** are already filled in. Change or clear any of them, or add Pinterest. Icons only show for the
ones filled in. They appear in the footer, the phone menu, the About page and the *Made this recipe?* box
under every recipe.
The YouTube channel link is also used for the **Visit my YouTube channel** button in the video section.

---

## Tagline, “Made this?” box, business enquiries and Amazon

**Appearance → Customise → 🍪 Tagline, recipes & work with me**

- **Tagline band:** *FAMILY RECIPES YOU’LL ACTUALLY MAKE* in Josefin Sans capitals, in a sage band above
  the footer on every page. Change the wording, or clear it to hide the band.
- **“Made this?” box:** the pink box under every recipe asking people to tag you, with your social icons.
- **Business enquiries email:** shown in the footer with *Please contact my manager, Ellie:*
  (`ellie@ballmgmt.co.uk`). Clear it to hide it.
- **Amazon button wording** and **Amazon disclosure:** the *Shop my kitchen favourites* button in the
  footer, and the sentence *As an Amazon Associate I earn from qualifying purchases.* which Amazon requires
  wherever your Storefront link appears. The Storefront address itself is in **📱 Social media links**.

---

## Advertising (for later)

The site is ready for adverts whenever you are. **Nothing shows until you switch it on**, and you
won’t need any changes to the website itself.

**When you’re ready:**

1. Apply to an ad network. Popular choices for food bloggers are **Mediavine** (including its
   *Journey* programme for growing sites), **Raptive**, or **Google AdSense** (no minimum traffic).
   Each network has its own traffic requirements, so check their current criteria.
2. Go to **Appearance → Customise → 💷 Advertising (for later)**.
3. Paste the code they give you into **Code for the &lt;head&gt;**.
4. Paste their **ads.txt** lines into the **ads.txt** box. They appear at `yoursite.co.uk/ads.txt`
   (networks check this during approval, so you can add it before turning adverts on).
5. Tick **Turn on adverts** and click **Publish**.

**Ad spaces:** most networks (Mediavine, Raptive, AdSense *Auto ads*) place adverts automatically, so
you may only need step 3. If your network gives you code for fixed spots, there are six ready-made
ad spaces you can paste it into:

- Homepage – after *Something a little different*
- Homepage – after *Latest Recipes*
- Recipe page – after the recipe
- Recipe page – after *You might also like*
- Recipes page – below the recipe list
- Every page – above the newsletter sign-up

**See where they are:** while logged in, add `?ads=preview` to the end of any page address
(e.g. `yoursite.co.uk/?ads=preview`) to see dashed “Advert space” boxes.

**Built with adverts in mind:**

- Each recipe page includes the full recipe in the page itself, so ad networks and Google can read it.
- **Cook Mode never shows adverts**, so cooking along stays clean and easy.
- Turning adverts off again is one untick.

**Before going live with adverts:** UK law requires visitors to agree to advertising cookies. Most ad
networks provide a cookie consent banner. Otherwise use a consent plugin such as *Complianz*. Also
update your **Privacy Policy** page (**Settings → Privacy**).

---

## Privacy policy and cookie banner

The site follows UK rules (UK GDPR and the ICO’s cookie guidance):

- **Cookie banner:** first-time visitors see a small banner with equally easy **Accept all** and
  **Reject all** buttons, plus **Choose** to pick categories (visitor statistics, advertising,
  videos). Nothing optional loads until they agree, and their choice is remembered.
- **Cookie settings** link in the footer lets visitors change their mind any time.
- **YouTube videos** ask “Allow and play?” first if the visitor hasn’t allowed videos.
- Saved recipes and view settings stay on the visitor’s own device and are never sent anywhere.

**Changing the banner, adding Google Analytics:** **Appearance → Customise → 🍪 Privacy & cookies**.
Paste your Google Analytics code into *Visitor statistics code* and it only runs for visitors who
allow statistics. If your ad network shows its own consent banner, tick
*My ad network shows its own consent banner*.

**Privacy & Cookie Policy page:** created automatically when the theme is set up (it becomes your
official WordPress privacy page, linked in the footer). It’s a normal page in **Pages**, with your
site name and admin email filled in. **Please read it through** and keep it up to date, for example:

- name your newsletter provider (e.g. MailerLite) once you choose one
- name your ad partner when adverts start
- add anything new you start using (e.g. a contact form plugin or comments)

This policy is a sensible starting point written for this site, but it isn’t legal advice. If in
doubt, the ICO website (ico.org.uk) has free guidance for small businesses.

---

## Going live: Google checklist

The site already gives Google what it needs: a description and share picture for every page (recipes use
their short description and photo), recipe details for Google’s recipe results, tidy web addresses, and a
sitemap of your recipes and pages at `yoursite.co.uk/wp-sitemap.xml`. When you launch:

1. **Settings → Reading:** untick *“Discourage search engines from indexing this site”* (the dashboard
   reminds you while it’s ticked).
2. **Settings → General → Site Language:** choose **English (UK)**.
3. Add the site to **Google Search Console** (free) and submit `wp-sitemap.xml`.
4. The homepage description Google shows is in **Appearance → Customise → 🍪 Tagline, recipes & work with
   me → Google description of your website**.

If you ever install an SEO plugin such as Yoast, the theme steps aside and lets the plugin do this.

**Old web addresses** from the previous version of the site (for example `/about-me/`, `/slow-cooker-stash/`
or the old blog post for the pesto pasta) automatically send visitors and Google to the new pages, so old
links in your social bios keep working. The old, empty pages are kept as **drafts** in Pages and Posts.

**robots.txt:** if your web host has put an empty `robots.txt` file on the site, delete it (in your host’s
File Manager, in the main website folder) so WordPress can show its own, which points Google to your sitemap.

---

## If something goes wrong

- **Undo a change to a recipe or page:** open it and click **Revisions** on the right to go back to an
  earlier version.
- **Customiser:** nothing goes live until you click **Publish**. Close it to cancel.
- **A recipe looks odd:** check the *“How your recipe will look in Cook Mode”* box. Usually a line just
  needs its amount at the start, or a step needs to be on its own line.
- **A page says “not found” after installing:** go to **Settings → Permalinks** and click **Save Changes**.
- **Recipes and Cook Mode don’t show:** make sure the **Amy’s Recipes** plugin is active (**Plugins**).

---

## For developers

```
data.js, *.html          The static mock-up (GitHub Pages). Recipes live in data.js.
styles.css               Shared design (used by the mock-up and the WordPress theme)
site.js                  Header, menu, search, saved recipes, newsletter, category lists
recipe-card.js           Recipe card, servings scaler, Cook Mode, video players
home.js                  Homepage: categories, collections, mood picker, latest grid, carousel
recipes-page.js          Recipes page: filters, search, sort, list/grid
recipe-page.js           Single recipe page
about.js                 Mock-up About page (gallery lightbox, contact form)
consent.js               Cookie banner; holds back <template data-consent> code until allowed
privacy.html             Mock-up Privacy & Cookie Policy (built by wordpress/privacy-source.py)
wordpress/amy-recipes/        The plugin (recipe post type, collections, form, parser, settings, guide)
wordpress/amy-louise-crisp/   The theme (templates, Customiser, first-run setup)
wordpress/recipes_content.py  Amy's recipes in plain text (one source for the mock-up and WordPress)
wordpress/recipes-source.py   Builds data.js recipes + the plugin's starter recipes from it
wordpress/build.sh            Builds recipes, copies shared files + photos into the theme, makes wordpress/dist/*.zip
img/logo/                     Logo files (wordmark, full, icon, favicons) made from Amy's logo
```

The front-end scripts read `window.ALC_DATA`. In the mock-up that comes from `data.js`; in WordPress the
plugin builds the same structure from recipes, collections and settings (`alc_site_data()`), so both
share one set of scripts. After changing a shared file, run `bash wordpress/build.sh` and commit the
new zips.

Ad spaces: `alc_ad( 'slot' )` in the theme templates (`inc/ads.php`); the mock-up shows them with `?ads=preview`.

**Recipes in one place:** Amy’s recipes are written once, in the same plain text she uses in the
WordPress form, in `wordpress/recipes_content.py`. `python3 wordpress/recipes-source.py` (run by
`build.sh`) parses them with the same rules as the plugin’s `parse.php` and writes both the mock-up’s
`data.js` recipe list and the plugin’s `includes/starter-recipes.php` (added once on install, or on
update when `ALC_STARTER_VERSION` goes up; recipes Amy deleted are never brought back). Change the
festive season with `season` at the top of `data.js`.

**Newsletter:** `includes/newsletter.php` adds **Settings → Newsletter (MailerLite)** and the public
endpoint `POST /wp-json/alc/v1/subscribe` (`{email, website, source, t}`), which calls MailerLite’s
`POST https://connect.mailerlite.com/api/subscribers` with the saved group. Protection: hidden
honeypot field, a minimum time on the page, and 10 sign-ups per 10 minutes per IP address. If the site
sits behind a proxy or CDN that hides visitors’ addresses, make sure `REMOTE_ADDR` is the visitor’s.
The token can also be set in `wp-config.php` with `define( 'ALC_MAILERLITE_TOKEN', '…' );`. The filter
`alc_mailerlite_subscriber` can add MailerLite fields. Every `form.news-form` on a page is handled by
`site.js`; the mock-up just shows the thank-you message.
