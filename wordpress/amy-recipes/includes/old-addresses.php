<?php
/**
 * Old web addresses from before the new design send people (and Google) to the right new page,
 * instead of a "page not found". Only used when nothing else exists at that address.
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

// Runs before WordPress's own guessing, which could otherwise send /fakeaways/ to a photo of that name
add_action( 'template_redirect', function () {
	// Also when the old address happens to match a photo's name (WordPress would send people to the image file)
	if ( ! is_404() && ! is_attachment() ) {
		return;
	}
	$path = trim( (string) wp_parse_url( isset( $_SERVER['REQUEST_URI'] ) ? wp_unslash( $_SERVER['REQUEST_URI'] ) : '', PHP_URL_PATH ), '/' ); // phpcs:ignore WordPress.Security.ValidatedSanitizedInput
	$path = strtolower( sanitize_text_field( $path ) );
	if ( '' === $path ) {
		return;
	}
	$about   = get_page_by_path( 'about' );
	$recipes = get_post_type_archive_link( 'recipe' );
	$map     = array(
		'about-me'          => $about ? get_permalink( $about ) : home_url( '/' ),
		'30-minute-meals'   => $recipes . '#30-minute-meals',
		'lunchbox-line-up'  => $recipes . '#lunchbox-line-up',
		'slow-cooker-stash' => $recipes . '#slow-cooker-stash',
		'sample-page'       => home_url( '/' ),
	);
	$slugs = get_terms( array( 'taxonomy' => 'recipe_collection', 'hide_empty' => false, 'fields' => 'slugs' ) );
	foreach ( is_array( $slugs ) ? $slugs : array() as $slug ) {
		if ( ! isset( $map[ $slug ] ) ) {
			$map[ $slug ] = $recipes . '#' . $slug;
		}
	}
	$map = apply_filters( 'alc_old_addresses', $map );
	$to  = $map[ $path ] ?? '';

	// Old blog posts (/2026/11/01/recipe-name/ or /recipe-name/) whose recipe now lives at /recipe/recipe-name/
	if ( ! $to && preg_match( '#^(?:\d{4}/\d{2}/\d{2}/)?([a-z0-9-]+)$#', $path, $m ) ) {
		$recipe = get_page_by_path( $m[1], OBJECT, 'recipe' );
		if ( $recipe && 'publish' === $recipe->post_status ) {
			$to = get_permalink( $recipe );
		} elseif ( 'hello-world' === $m[1] ) {
			$to = home_url( '/' );
		}
	}
	if ( $to ) {
		wp_safe_redirect( $to, 301, 'Amy Louise Crisp' );
		exit;
	}
}, 1 );

/** Add the main Recipes page (/recipes/) to the sitemap for Google; WordPress leaves it out by default. */
add_action( 'init', function () {
	if ( ! function_exists( 'wp_register_sitemap_provider' ) || ! class_exists( 'WP_Sitemaps_Provider' ) ) {
		return;
	}
	wp_register_sitemap_provider( 'recipeindex', new class() extends WP_Sitemaps_Provider {
		public function __construct() {
			$this->name        = 'recipeindex';
			$this->object_type = 'recipeindex';
		}
		public function get_url_list( $page_num, $object_subtype = '' ) {
			$link = post_type_exists( 'recipe' ) ? get_post_type_archive_link( 'recipe' ) : '';
			if ( 1 !== (int) $page_num || ! $link ) {
				return array();
			}
			$latest = get_posts( array( 'post_type' => 'recipe', 'post_status' => 'publish', 'numberposts' => 1, 'orderby' => 'modified' ) );
			$entry  = array( 'loc' => $link );
			if ( $latest ) {
				$entry['lastmod'] = get_post_modified_time( DATE_W3C, true, $latest[0] );
			}
			return array( $entry );
		}
		public function get_max_num_pages( $object_subtype = '' ) {
			return 1;
		}
	} );
}, 20 );
