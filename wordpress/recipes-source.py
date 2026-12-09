#!/usr/bin/env python3
"""
Builds the recipes from wordpress/recipes_content.py into:
  1. data.js                                         (the online mock-up)
  2. wordpress/amy-recipes/includes/starter-recipes.php (added to WordPress when the plugin is installed)

Run from the repository root:  python3 wordpress/recipes-source.py

The ingredient / method / tips parsing below mirrors wordpress/amy-recipes/includes/parse.php,
so the mock-up and WordPress read Amy's plain-text recipes in exactly the same way.
"""
import html
import json
import os
import re
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, os.path.join(ROOT, 'wordpress'))
from recipes_content import RECIPES as _OWN  # noqa: E402
from recipes_handover import HANDOVER  # noqa: E402

RECIPES = HANDOVER + _OWN  # newest first

# Mock-up collection slugs → WordPress collection slugs
WP_SLUG = {'dinners': 'easy-family-dinners', 'slow': 'slow-cooker-stash', 'lunch': 'lunchbox-line-up', 'baking': 'baking',
           'festive': 'festive-favourites', 'fakeaways': 'fakeaways', 'onepan': 'one-pan-wonders', 'quick': '30-minute-meals'}

# ---------------------------------------------------------------- parsing (same rules as parse.php)
UNITS = r'kg|g|mg|ml|l|litres?|liters?|tbsp|tsp|tablespoons?|teaspoons?|cups?|jars?|tins?|cans?|packs?|packets?|bags?|pinch(?:es)?|handfuls?|cloves?|slices?|sprigs?|sheets?|oz|lb|lbs'
NUM = r'(?:\d+\s+\d+\s*/\s*\d+|\d+\s*/\s*\d+|\d+(?:[.,]\d+)?\s*[½¼¾⅓⅔⅛]?|[½¼¾⅓⅔⅛])'
FRACS = {'½': 0.5, '¼': 0.25, '¾': 0.75, '⅓': 1 / 3, '⅔': 2 / 3, '⅛': 0.125}
PREFIX = re.compile(r'^(approx\.?|approximately|about|around|roughly)\s+(?=\d|[½¼¾⅓⅔⅛])', re.I)


def parse_number(raw):
    raw = raw.replace(',', '.').strip()
    total = 0.0
    for sym, val in FRACS.items():
        if sym in raw:
            total += val
            raw = raw.replace(sym, '').strip()
    m = re.match(r'^(\d+)\s+(\d+)\s*/\s*(\d+)$', raw)
    if m:
        return float(m[1]) + (int(m[2]) / int(m[3]) if int(m[3]) else 0)
    m = re.match(r'^(\d+)\s*/\s*(\d+)$', raw)
    if m:
        return int(m[1]) / int(m[2]) if int(m[2]) else None
    if raw == '':
        return total or None
    try:
        return float(raw) + total
    except ValueError:
        return None


def tidy(n):
    n = round(n, 3)
    return int(n) if n == int(n) else n


def parse_ingredients(text):
    groups, cur = [], {'group': '', 'items': []}
    for line in re.split(r'\r\n|\r|\n', text or ''):
        line = re.sub(r'^[\-\*•]\s*', '', line.strip()).strip()
        if not line:
            continue
        if line.endswith(':'):
            if cur['items'] or cur['group']:
                groups.append(cur)
            cur = {'group': line[:-1].strip(), 'items': []}
            continue
        pre = ''
        pm = PREFIX.match(line)
        body = line
        if pm:
            pre, body = pm[1], line[pm.end():]
        m = re.match(r'^(' + NUM + r')\s*(?:-|–|to)\s*(' + NUM + r')\s*(?:(' + UNITS + r')\b\.?)?\s*(.+)$', body, re.I)
        if m:
            a, b = parse_number(m[1]), parse_number(m[2])
            if a is not None and b is not None and m[4].strip():
                cur['items'].append([[tidy(a), tidy(b)], (m[3] or '').lower(), m[4].strip()] + ([pre] if pre else []))
                continue
        m = re.match(r'^(' + NUM + r')\s*(?:(' + UNITS + r')\b\.?)?\s*(.+)$', body, re.I)
        if m:
            a = parse_number(m[1])
            if a is not None and m[3].strip():
                cur['items'].append([tidy(a), (m[2] or '').lower(), m[3].strip()] + ([pre] if pre else []))
                continue
        cur['items'].append([None, '', line])
    if cur['items']:
        groups.append(cur)
    return groups


def parse_method(text):
    steps, timers = [], {}
    for line in re.split(r'\r\n|\r|\n', text or ''):
        line = re.sub(r'^(?:step\s*)?\d+\s*(?:[.)]|:(?!\d))\s*', '', line.strip(), flags=re.I)
        if not line:
            continue
        m = re.search(r'\[\s*(\d+(?:[.,]\d+)?)\s*(m|min|mins|minutes?|h|hr|hrs|hours?)\s*\]\s*$', line, re.I)
        if m:
            mins = float(m[1].replace(',', '.'))
            if m[2][0].lower() == 'h':
                mins *= 60
            line = re.sub(r'\[[^\]]*\]\s*$', '', line).strip()
            timers[str(len(steps) + 1)] = tidy(mins)
        steps.append(line)
    return steps, timers


def parse_tips(text):
    out = []
    for line in re.split(r'\r\n|\r|\n', text or ''):
        line = line.strip()
        if not line:
            continue
        parts = line.split(':', 1)
        if len(parts) == 2 and len(parts[0]) <= 60 and not parts[1].startswith('//'):
            out.append([parts[0].strip(), parts[1].strip()])
        else:
            out.append(['Tip', line])
    return out


FACTS = [('main_ingredient', 'Main ingredient'), ('meal_type', 'Meal type'), ('cook_method', 'Cooking method'),
         ('cuisine', 'Cuisine'), ('difficulty', 'Difficulty'), ('equipment', 'Equipment'), ('dietary', 'Dietary')]


# ---------------------------------------------------------------- article sections → HTML / blocks
def section_html(sections, recipes_url, wp=False):
    out = []
    for kind, val in sections:
        if kind in ('h2', 'h3'):
            t = html.escape(val, quote=False)
            att = '' if kind == 'h2' else ' {"level":3}'
            out.append(f'<!-- wp:heading{att} --><{kind} class="wp-block-heading">{t}</{kind}><!-- /wp:heading -->' if wp else f'<{kind}>{t}</{kind}>')
        elif kind == 'p':
            t = link(val, recipes_url, wp)
            out.append(f'<p>{t}</p>' if not wp else f'<!-- wp:paragraph --><p>{t}</p><!-- /wp:paragraph -->')
        elif kind == 'ul':
            if wp:
                items = ''.join(f'<!-- wp:list-item --><li>{i}</li><!-- /wp:list-item -->' for i in val)
                out.append(f'<!-- wp:list --><ul>{items}</ul><!-- /wp:list -->')
            else:
                out.append('<ul>' + ''.join(f'<li>{i}</li>' for i in val) + '</ul>')
        elif kind == 'faq':
            for q, a in val:
                q, a = html.escape(q, quote=False), link(a, recipes_url, wp)
                out.append(f'<!-- wp:details --><details class="wp-block-details"><summary>{q}</summary><!-- wp:paragraph --><p>{a}</p><!-- /wp:paragraph --></details><!-- /wp:details -->'
                           if wp else f'<details><summary>{q}</summary><p>{a}</p></details>')
        elif kind == 'label':
            lines = ''.join((f'<!-- wp:paragraph --><p>{html.escape(x, quote=False)}</p><!-- /wp:paragraph -->' if wp else f'<p>{html.escape(x, quote=False)}</p>') for x in val)
            out.append(f'<!-- wp:group {{"className":"freezer-label"}} --><div class="wp-block-group freezer-label">{lines}</div><!-- /wp:group -->'
                       if wp else f'<div class="freezer-label">{lines}</div>')
    return '\n\n'.join(out) if wp else ''.join(out)


def link(text, recipes_url, wp):
    def repl(m):
        slug = m[1]
        return recipes_url + '#' + (WP_SLUG.get(slug, slug) if wp else slug)
    return re.sub(r'\{RECIPES\}#([a-z0-9-]+)', repl, text)


# ---------------------------------------------------------------- outputs
def js_recipe(r):
    steps, timers = parse_method(r['method'])
    d = {
        'slug': r['slug'], 'title': r['title'], 'categories': r['collections'], 'isNew': r['is_new'],
        'image': r['image'], 'imagePos': r['image_pos'], 'summary': r['summary'], 'intro': r['intro'],
        'prep': r['prep'], 'cook': r['cook'], 'serves': r['serves'],
    }
    for k, jk in (('prep_label', 'prepLabel'), ('serves_label', 'servesLabel'), ('serves_unit', 'servesUnit'), ('cook_label', 'cookLabel'), ('total_label', 'totalLabel')):
        if r.get(k):
            d[jk] = r[k]
    d['facts'] = [[label, r[k]] for k, label in FACTS if r.get(k)]
    d['tags'] = r['tags']
    d['ingredients'] = parse_ingredients(r['ingredients'])
    d['method'] = steps
    d['timers'] = timers
    d['tips'] = parse_tips(r['tips'])
    d['video'] = {'youtube': r['video'][0], 'title': r['video'][1]} if r['video'] else None
    d['keywords'] = r['keywords']
    d['article'] = section_html(r['sections'], 'recipes.html')
    return d


def php_str(s):
    return "'" + str(s).replace('\\', '\\\\').replace("'", "\\'") + "'"


def php_val(v, ind='\t'):
    if isinstance(v, bool):
        return 'true' if v else 'false'
    if isinstance(v, (int, float)):
        return str(v)
    if isinstance(v, str):
        return php_str(v)
    if isinstance(v, list):
        return 'array( ' + ', '.join(php_val(x, ind) for x in v) + ' )'
    if isinstance(v, dict):
        inner = ind + '\t'
        return 'array(\n' + ''.join(f'{inner}{php_str(k)} => {php_val(x, inner)},\n' for k, x in v.items()) + ind + ')'
    raise TypeError(v)


def php_recipe(r):
    steps_text = r['method']
    meta = {
        'alc_summary': r['summary'], 'alc_intro': '\n'.join(r['intro']), 'alc_prep': r['prep'], 'alc_cook': r['cook'], 'alc_serves': r['serves'],
        'alc_serves_label': r.get('serves_label', ''), 'alc_serves_unit': r.get('serves_unit', ''),
        'alc_prep_label': r.get('prep_label', ''), 'alc_cook_label': r.get('cook_label', ''), 'alc_total_label': r.get('total_label', ''),
        'alc_main_ingredient': r.get('main_ingredient', ''), 'alc_meal_type': r.get('meal_type', ''), 'alc_cook_method': r.get('cook_method', ''),
        'alc_cuisine': r.get('cuisine', ''), 'alc_difficulty': r.get('difficulty', ''), 'alc_equipment': r.get('equipment', ''), 'alc_dietary': r.get('dietary', ''),
        'alc_ingredients': r['ingredients'], 'alc_method': steps_text, 'alc_tips': r['tips'],
        'alc_video': 'https://youtu.be/' + r['video'][0] if r['video'] else '', 'alc_video_title': r['video'][1] if r['video'] else '',
        'alc_keywords': r['keywords'], 'alc_new': '1' if r['is_new'] else '',
    }
    return {
        'slug': r['slug'], 'title': r['title'],
        'collections': [WP_SLUG[c] for c in r['collections']], 'tags': r['tags'],
        'image': os.path.basename(r['image']) if r['image'] else '', 'image_alt': r['title'],
        'meta': meta, 'content': section_html(r['sections'], '{RECIPES}', wp=True),
    }


def main():
    # 1. data.js
    path = os.path.join(ROOT, 'data.js')
    src = open(path, encoding='utf-8').read()
    start = src.index('  /* ---- Recipes')
    body = json.dumps([js_recipe(r) for r in RECIPES], ensure_ascii=False, indent=2)
    body = '\n'.join('  ' + line for line in body.split('\n')).lstrip()
    src = src[:start] + '''  /* ---- Recipes ----------------------------------------------------------
     Newest first. Written in plain text in wordpress/recipes_content.py and built
     into this list by wordpress/recipes-source.py (the same text goes into WordPress).
     Ingredient amounts are for the "serves" number and scale automatically;
     [600, 800] is a range, a 4th value like "Approx." is shown before the amount.
     "timers" gives a step (1 = first step) a ready-set Cook Mode timer, in minutes. */
  recipes: ''' + body + '\n};\n'
    open(path, 'w', encoding='utf-8').write(src)

    # 2. WordPress starter recipes
    out = os.path.join(ROOT, 'wordpress', 'amy-recipes', 'includes', 'starter-recipes.php')
    php = ['<?php', '/**', ' * Amy’s first recipes, added once when the plugin is installed (see setup.php).',
           ' * Generated by wordpress/recipes-source.py from wordpress/recipes_content.py – edit those, not this file.',
           ' * After installation, recipes are edited in the dashboard (Recipes → All Recipes).', ' */', '',
           "if ( ! defined( 'ABSPATH' ) ) {", '\texit;', '}', '',
           '/** Bump when recipes are added below, so existing sites receive the new ones. */',
           "define( 'ALC_STARTER_VERSION', 3 );", '',
           'function alc_starter_recipes() {', '\treturn array(']
    for r in RECIPES:
        php.append('\t\t' + php_val(php_recipe(r), '\t\t') + ',')
    php += ['\t);', '}', '']
    open(out, 'w', encoding='utf-8').write('\n'.join(php))
    print('data.js and starter-recipes.php updated with', len(RECIPES), 'recipes')


if __name__ == '__main__':
    main()
