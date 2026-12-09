<?php
/**
 * Packages recipes, collections and settings for the website's JavaScript (window.ALC_DATA),
 * and prints the recipe details Google uses on each recipe page.
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/** WordPress stores titles and names HTML-encoded (&amp;, &#8217;); turn them back into plain text. */
function alc_plain( $s ) {
	return trim( wp_strip_all_tags( html_entity_decode( (string) $s, ENT_QUOTES | ENT_HTML5, 'UTF-8' ) ) );
}

/** The collections and tags of a starter recipe, in the order they were written. */
function alc_starter_order( $slug ) {
	static $map = null;
	if ( null === $map ) {
		$map = array();
		if ( function_exists( 'alc_starter_recipes' ) ) {
			foreach ( alc_starter_recipes() as $r ) {
				$map[ $r['slug'] ] = array( 'collections' => (array) $r['collections'], 'tags' => (array) ( $r['tags'] ?? array() ) );
			}
		}
	}
	return $map[ $slug ] ?? array( 'collections' => array(), 'tags' => array() );
}

function alc_recipe_data( $post, $full = true ) {
	$post    = get_post( $post );
	$meta    = function ( $k ) use ( $post ) {
		return get_post_meta( $post->ID, $k, true );
	};
	$method  = alc_parse_method( $meta( 'alc_method' ) );
	$terms   = get_the_terms( $post, 'recipe_collection' );
	$cats    = $terms && ! is_wp_error( $terms ) ? wp_list_pluck( $terms, 'slug' ) : array();
	// Keep the collection order from Recipes → Collections, so main collections come first
	static $order = null;
	if ( null === $order ) {
		$order = wp_list_pluck( alc_collections_data(), 'slug' );
	}
	// Starter recipes keep the order they were written in (their first collection is the label on the card)
	$starter = alc_starter_order( $post->post_name );
	$rank    = function ( $x, $list, $fallback ) {
		$i = array_search( $x, $list, true );
		return false === $i ? 1000 + (int) array_search( $x, $fallback, true ) : $i;
	};
	usort( $cats, function ( $x, $y ) use ( $order, $starter, $rank ) {
		return $rank( $x, $starter['collections'], $order ) - $rank( $y, $starter['collections'], $order );
	} );
	// No recipe photo yet? The site shows a "Photo coming soon" tile instead.
	$img     = get_the_post_thumbnail_url( $post, 'large' );
	$tags    = get_the_terms( $post, 'recipe_tag' );
	$tags    = $tags && ! is_wp_error( $tags ) ? array_values( array_map( 'alc_plain', wp_list_pluck( $tags, 'name' ) ) ) : array();
	if ( $starter['tags'] ) {
		usort( $tags, function ( $x, $y ) use ( $starter ) {
			$px = array_search( $x, $starter['tags'], true );
			$py = array_search( $y, $starter['tags'], true );
			return ( false === $px ? 999 : $px ) - ( false === $py ? 999 : $py );
		} );
	}
	$facts   = array();
	foreach ( array( 'alc_main_ingredient' => 'Main ingredient', 'alc_meal_type' => 'Meal type', 'alc_cook_method' => 'Cooking method', 'alc_cuisine' => 'Cuisine', 'alc_difficulty' => 'Difficulty', 'alc_equipment' => 'Equipment', 'alc_dietary' => 'Dietary' ) as $k => $label ) {
		if ( '' !== trim( (string) $meta( $k ) ) ) {
			$facts[] = array( $label, alc_plain( $meta( $k ) ) );
		}
	}
	$intro   = array_values( array_filter( array_map( 'trim', preg_split( '/\r\n|\r|\n/', (string) $meta( 'alc_intro' ) ) ) ) );
	$yt      = alc_youtube_id( $meta( 'alc_video' ) );
	$ing     = alc_parse_ingredients( $meta( 'alc_ingredients' ) );
	$summary = $meta( 'alc_summary' );
	$data = array(
		'slug'        => $post->post_name,
		'url'         => get_permalink( $post ),
		'title'       => alc_plain( get_the_title( $post ) ),
		'categories'  => array_values( $cats ),
		'isNew'       => '1' === $meta( 'alc_new' ),
		'image'       => $img ? $img : '',
		'imagePos'    => '50% 50%',
		'summary'     => $summary ? alc_plain( $summary ) : '',
		'intro'       => array_map( 'alc_plain', $intro ),
		'prep'        => (int) $meta( 'alc_prep' ),
		'cook'        => (int) $meta( 'alc_cook' ),
		'serves'      => max( 1, (int) ( $meta( 'alc_serves' ) ? $meta( 'alc_serves' ) : 4 ) ),
		'servesUnit'  => alc_plain( $meta( 'alc_serves_unit' ) ),
		'servesLabel' => alc_plain( $meta( 'alc_serves_label' ) ),
		'prepLabel'   => alc_plain( $meta( 'alc_prep_label' ) ),
		'cookLabel'   => alc_plain( $meta( 'alc_cook_label' ) ),
		'totalLabel'  => alc_plain( $meta( 'alc_total_label' ) ),
		'facts'       => $facts,
		'tags'        => $tags,
		'ingredients' => $ing,
		'method'      => $method['steps'],
		'timers'      => $method['timers'],
		'tips'        => alc_parse_tips( $meta( 'alc_tips' ) ),
		'video'       => $yt ? array( 'youtube' => $yt, 'title' => $meta( 'alc_video_title' ) ? alc_plain( $meta( 'alc_video_title' ) ) : alc_plain( get_the_title( $post ) ) ) : null,
		'keywords'    => (string) $meta( 'alc_keywords' ),
	);
	if ( ! $full ) {
		// Cards, search and the mood picker only need the basics; ingredient names go into the
		// search words so recipes can still be found by ingredient.
		$names            = array();
		foreach ( $ing as $g ) {
			foreach ( $g['items'] as $it ) {
				$names[] = $it[2];
			}
		}
		$data['keywords'] = trim( $data['keywords'] . ' ' . implode( ' ', $names ) );
		$data['ingredients'] = array();
		$data['intro']       = array();
		$data['facts']       = array();
		$data['method']      = array();
		$data['tips']        = array();
		$data['timers']      = (object) array();
	}
	return $data;
}

function alc_collections_data() {
	$terms = get_terms( array( 'taxonomy' => 'recipe_collection', 'hide_empty' => false ) );
	if ( is_wp_error( $terms ) ) {
		return array();
	}
	usort( $terms, function ( $a, $b ) {
		$oa = get_term_meta( $a->term_id, 'alc_order', true );
		$ob = get_term_meta( $b->term_id, 'alc_order', true );
		$oa = '' === $oa ? 999 : (int) $oa;
		$ob = '' === $ob ? 999 : (int) $ob;
		return $oa === $ob ? strcmp( $a->name, $b->name ) : $oa - $ob;
	} );
	$out = array();
	foreach ( $terms as $t ) {
		$group = get_term_meta( $t->term_id, 'alc_group', true );
		$group = $group ? $group : 'main';
		$img   = (int) get_term_meta( $t->term_id, 'alc_image', true );
		$out[] = array(
			'slug'     => $t->slug,
			'name'     => alc_plain( $t->name ),
			'group'    => 'seasonal' === $group ? 'more' : $group,
			'seasonal' => 'seasonal' === $group,
			'image'    => $img ? wp_get_attachment_image_url( $img, 'large' ) : null,
			'blurb'    => alc_plain( $t->description ),
		);
	}
	return $out;
}

/** Everything the front end needs, in the same shape as the mock-up's data.js. */
function alc_site_data( $current = null ) {
	$posts   = get_posts( array( 'post_type' => 'recipe', 'post_status' => 'publish', 'numberposts' => 300, 'orderby' => 'date', 'order' => 'DESC' ) );
	$about   = get_page_by_path( 'about' );
	$season  = alc_get_season();
	// Homepage featured card: the recipe chosen in Appearance → Customise, else the newest one with a photo
	$feat = (int) get_theme_mod( 'home_recipe', 0 );
	if ( ! $feat || 'publish' !== get_post_status( $feat ) ) {
		$feat = 0;
		foreach ( $posts as $p ) {
			if ( has_post_thumbnail( $p ) ) {
				$feat = $p->ID;
				break;
			}
		}
	}
	$featured = $feat ? get_post_field( 'post_name', $feat ) : '';
	$data    = array(
		'season'         => $season,
		'featured'       => $featured,
		'featuredChosen' => (bool) get_theme_mod( 'home_recipe', 0 ),
		'youtubeChannel' => (string) ( function_exists( 'alc_mod' ) ? alc_mod( 'alc_youtube' ) : get_theme_mod( 'alc_youtube', '' ) ),
		'categories'     => alc_collections_data(),
		'moods'          => alc_get_moods(),
		'recipes'        => array_map( function ( $p ) use ( $current, $featured ) {
			// The page's own recipe and the homepage's featured one get every detail
			return alc_recipe_data( $p, $p->post_name === $current || $p->post_name === $featured );
		}, $posts ),
		'links'          => array(
			'home'    => home_url( '/' ),
			'recipes' => get_post_type_archive_link( 'recipe' ),
			'about'   => $about ? get_permalink( $about ) : home_url( '/' ),
		),
		'current'        => $current,
		'newsletter'     => array( 'endpoint' => rest_url( 'alc/v1/subscribe' ) ),
		'contact'        => array( 'endpoint' => rest_url( 'alc/v1/contact' ), 'reasons' => alc_contact_reasons() ),
		'aboutImage'     => $about && has_post_thumbnail( $about ) ? get_the_post_thumbnail_url( $about, 'medium' ) : '',
	);
	return apply_filters( 'alc_site_data', $data );
}

/** Recipe details for Google on each recipe page. */
add_action( 'wp_head', function () {
	if ( ! is_singular( 'recipe' ) ) {
		return;
	}
	$r  = alc_recipe_data( get_queried_object() );
	$ld = array(
		'@context'           => 'https://schema.org',
		'@type'              => 'Recipe',
		'name'               => $r['title'],
		'description'        => $r['summary'],
		'author'             => array( '@type' => 'Person', 'name' => alc_plain( get_bloginfo( 'name' ) ) ),
		'datePublished'      => get_the_date( 'c' ),
		'prepTime'           => 'PT' . $r['prep'] . 'M',
		'cookTime'           => 'PT' . $r['cook'] . 'M',
		'totalTime'          => 'PT' . ( $r['prep'] + $r['cook'] ) . 'M',
		'recipeYield'        => trim( ( $r['servesLabel'] ? $r['servesLabel'] : (string) $r['serves'] ) . ( $r['servesUnit'] ? ' ' . $r['servesUnit'] : '' ) ),
		'recipeCategory'     => array_values( array_filter( array_merge( wp_list_pluck( array_filter( $r['facts'], function ( $f ) {
			return 'Meal type' === $f[0];
		} ), 1 ), array_map( function ( $s ) {
			$t = get_term_by( 'slug', $s, 'recipe_collection' );
			return $t ? alc_plain( $t->name ) : '';
		}, $r['categories'] ) ) ) ),
		'recipeIngredient'   => array(),
		'recipeInstructions' => array(),
	);
	if ( $r['image'] ) {
		$ld['image'] = array( $r['image'] );
	}
	foreach ( $r['facts'] as $f ) {
		if ( 'Cuisine' === $f[0] ) {
			$ld['recipeCuisine'] = $f[1];
		}
	}
	if ( $r['tags'] ) {
		$ld['keywords'] = implode( ', ', $r['tags'] );
	}
	foreach ( $r['ingredients'] as $g ) {
		foreach ( $g['items'] as $it ) {
			$ld['recipeIngredient'][] = alc_ingredient_text( $it );
		}
	}
	foreach ( $r['method'] as $s ) {
		$ld['recipeInstructions'][] = array( '@type' => 'HowToStep', 'text' => $s );
	}
	if ( $r['video'] ) {
		$ld['video'] = array(
			'@type'        => 'VideoObject',
			'name'         => $r['video']['title'],
			'description'  => $r['summary'] ? $r['summary'] : $r['title'],
			'embedUrl'     => 'https://www.youtube.com/embed/' . $r['video']['youtube'],
			'thumbnailUrl' => $r['image'] ? $r['image'] : 'https://i.ytimg.com/vi/' . $r['video']['youtube'] . '/hqdefault.jpg',
			'uploadDate'   => get_the_date( 'c' ),
		);
	}
	echo '<script type="application/ld+json">' . wp_json_encode( $ld, JSON_HEX_TAG | JSON_HEX_AMP | JSON_UNESCAPED_UNICODE ) . "</script>\n";
} );
