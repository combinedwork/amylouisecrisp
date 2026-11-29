<?php
/**
 * The "Recipes" section and "Collections" (recipe categories) in the dashboard.
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

add_action( 'init', 'alc_register_content_types' );
function alc_register_content_types() {
	register_post_type(
		'recipe',
		array(
			'labels'        => array(
				'name'                  => 'Recipes',
				'singular_name'         => 'Recipe',
				'menu_name'             => 'Recipes',
				'add_new'               => 'Add New Recipe',
				'add_new_item'          => 'Add New Recipe',
				'edit_item'             => 'Edit Recipe',
				'new_item'              => 'New Recipe',
				'view_item'             => 'View Recipe',
				'view_items'            => 'View Recipes',
				'search_items'          => 'Search Recipes',
				'not_found'             => 'No recipes yet – click “Add New Recipe” to add your first one.',
				'all_items'             => 'All Recipes',
				'featured_image'        => 'Recipe photo',
				'set_featured_image'    => 'Choose recipe photo',
				'remove_featured_image' => 'Remove recipe photo',
				'use_featured_image'    => 'Use as recipe photo',
			),
			'public'        => true,
			'has_archive'   => 'recipes',
			'rewrite'       => array( 'slug' => 'recipe', 'with_front' => false ),
			'menu_icon'     => 'dashicons-carrot',
			'menu_position' => 4,
			'supports'      => array( 'title', 'editor', 'thumbnail', 'revisions' ),
			'show_in_rest'  => true,
			// Amy's notes below the recipe card: a starting layout for every new recipe
			'template'      => array(
				array( 'core/heading', array( 'content' => 'Ingredient substitutions &amp; variations' ) ),
				array( 'core/list', array(), array( array( 'core/list-item', array( 'placeholder' => 'Ingredient: what you could use instead' ) ) ) ),
				array( 'core/heading', array( 'content' => 'Serving suggestions' ) ),
				array( 'core/paragraph', array( 'placeholder' => 'What do you serve it with?' ) ),
				array( 'core/heading', array( 'content' => 'Make ahead' ) ),
				array( 'core/paragraph', array( 'placeholder' => 'Can it be made ahead? How?' ) ),
				array( 'core/heading', array( 'content' => 'Leftovers' ) ),
				array( 'core/paragraph', array( 'placeholder' => 'How to store and reheat leftovers.' ) ),
				array( 'core/heading', array( 'content' => 'Freezing' ) ),
				array( 'core/paragraph', array( 'placeholder' => 'Can it be frozen? For how long? How to defrost?' ) ),
				array( 'core/heading', array( 'content' => 'Frequently asked questions' ) ),
				array( 'core/details', array( 'summary' => 'Type a question here' ), array( array( 'core/paragraph', array( 'placeholder' => 'And the answer here. Add more questions with the + button.' ) ) ) ),
			),
		)
	);

	register_taxonomy(
		'recipe_tag',
		'recipe',
		array(
			'labels'            => array(
				'name'                       => 'Recipe Tags',
				'singular_name'              => 'Recipe Tag',
				'menu_name'                  => 'Tags',
				'all_items'                  => 'All Tags',
				'edit_item'                  => 'Edit Tag',
				'add_new_item'               => 'Add New Tag',
				'search_items'               => 'Search Tags',
				'separate_items_with_commas' => 'e.g. Freezer-friendly, Vegetarian, Make-ahead',
				'choose_from_most_used'      => 'Choose from the tags you use most',
				'not_found'                  => 'No tags yet.',
			),
			'description'       => 'Handy filters on the Recipes page, e.g. Freezer-friendly or Vegetarian.',
			'hierarchical'      => false,
			'public'            => true,
			'show_admin_column' => true,
			'show_in_rest'      => true,
			'rewrite'           => array( 'slug' => 'recipe-tag', 'with_front' => false ),
		)
	);

	register_taxonomy(
		'recipe_collection',
		'recipe',
		array(
			'labels'            => array(
				'name'          => 'Collections',
				'singular_name' => 'Collection',
				'menu_name'     => 'Collections',
				'all_items'     => 'All Collections',
				'edit_item'     => 'Edit Collection',
				'add_new_item'  => 'Add New Collection',
				'search_items'  => 'Search Collections',
				'not_found'     => 'No collections yet.',
			),
			'hierarchical'      => true,
			'public'            => true,
			'show_admin_column' => true,
			'show_in_rest'      => true,
			'meta_box_cb'       => 'post_categories_meta_box',
			'rewrite'           => array( 'slug' => 'collection', 'with_front' => false ),
		)
	);
}

/** Collection pages open the Recipes page already filtered to that collection. */
add_action( 'template_redirect', 'alc_collection_redirect' );
function alc_collection_redirect() {
	if ( is_tax( 'recipe_collection' ) ) {
		$term = get_queried_object();
		wp_safe_redirect( get_post_type_archive_link( 'recipe' ) . '#' . $term->slug, 301 );
		exit;
	}
	if ( is_tax( 'recipe_tag' ) ) {
		$term = get_queried_object();
		wp_safe_redirect( get_post_type_archive_link( 'recipe' ) . '#tag=' . sanitize_title( $term->name ), 301 );
		exit;
	}
}

/** Show every recipe on the Recipes page (the page filters them itself). */
add_action( 'pre_get_posts', 'alc_recipes_archive_query' );
function alc_recipes_archive_query( $q ) {
	if ( ! is_admin() && $q->is_main_query() && $q->is_post_type_archive( 'recipe' ) ) {
		$q->set( 'posts_per_page', -1 );
	}
}

/** Friendlier "Enter title here". */
add_filter( 'enter_title_here', function ( $text, $post ) {
	return 'recipe' === $post->post_type ? 'Recipe name, e.g. Creamy Chicken Pesto Pasta' : $text;
}, 10, 2 );

/** Recipe list columns: photo, collections, time. */
add_filter( 'manage_recipe_posts_columns', function ( $cols ) {
	$new = array();
	foreach ( $cols as $k => $v ) {
		if ( 'title' === $k ) {
			$new['alc_photo'] = 'Photo';
		}
		$new[ $k ] = $v;
		if ( 'title' === $k ) {
			$new['alc_time'] = 'Time';
		}
	}
	return $new;
} );
add_action( 'manage_recipe_posts_custom_column', function ( $col, $id ) {
	if ( 'alc_photo' === $col ) {
		echo has_post_thumbnail( $id ) ? get_the_post_thumbnail( $id, array( 60, 60 ), array( 'style' => 'border-radius:6px;object-fit:cover;width:60px;height:60px' ) ) : '<span style="color:#b32d2e">No photo yet</span>';
	}
	if ( 'alc_time' === $col ) {
		$t = (int) get_post_meta( $id, 'alc_prep', true ) + (int) get_post_meta( $id, 'alc_cook', true );
		echo $t ? esc_html( $t . ' mins' ) : '–';
	}
}, 10, 2 );

/** Google sitemap: recipes and pages only. Collection and tag addresses just open the Recipes page,
    and author pages would show login names, so they're left out. */
add_filter( 'wp_sitemaps_taxonomies', function ( $taxonomies ) {
	unset( $taxonomies['recipe_collection'], $taxonomies['recipe_tag'] );
	return $taxonomies;
} );
add_filter( 'wp_sitemaps_add_provider', function ( $provider, $name ) {
	return 'users' === $name ? false : $provider;
}, 10, 2 );

/** Reminder on the dashboard while search engines are told to stay away (Settings → Reading). */
add_action( 'admin_notices', function () {
	$screen = get_current_screen();
	if ( '0' !== (string) get_option( 'blog_public' ) || ! current_user_can( 'manage_options' ) || ! $screen || 'dashboard' !== $screen->id ) {
		return;
	}
	echo '<div class="notice notice-warning"><p>🔍 <strong>Google can’t see your website yet.</strong> When you’re ready to launch, go to <a href="' . esc_url( admin_url( 'options-reading.php' ) ) . '">Settings → Reading</a> and untick <em>“Discourage search engines from indexing this site”</em>.</p></div>';
} );
