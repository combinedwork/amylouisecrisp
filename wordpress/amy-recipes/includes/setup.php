<?php
/**
 * First-time setup: creates the collections (with photos) and the first recipe,
 * so the site looks complete straight away. Runs once; never overwrites Amy's changes.
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

function alc_activate() {
	alc_register_content_types();
	alc_seed_content();
	flush_rewrite_rules();
	set_transient( 'alc_just_activated', 1, 60 );
}

/** Add an image from the plugin's demo folder to the Media Library (once). */
function alc_import_demo_image( $file, $title ) {
	$existing = get_posts( array( 'post_type' => 'attachment', 'meta_key' => '_alc_demo', 'meta_value' => $file, 'numberposts' => 1, 'fields' => 'ids' ) );
	if ( $existing ) {
		return (int) $existing[0];
	}
	$path = ALC_RECIPES_DIR . 'demo/' . $file;
	if ( ! file_exists( $path ) ) {
		return 0;
	}
	$upload = wp_upload_bits( $file, null, file_get_contents( $path ) ); // phpcs:ignore WordPress.WP.AlternativeFunctions
	if ( ! empty( $upload['error'] ) ) {
		return 0;
	}
	$id = wp_insert_attachment( array( 'post_mime_type' => 'image/jpeg', 'post_title' => $title, 'post_status' => 'inherit' ), $upload['file'] );
	if ( ! $id || is_wp_error( $id ) ) {
		return 0;
	}
	require_once ABSPATH . 'wp-admin/includes/image.php';
	wp_update_attachment_metadata( $id, wp_generate_attachment_metadata( $id, $upload['file'] ) );
	update_post_meta( $id, '_alc_demo', $file );
	update_post_meta( $id, '_wp_attachment_image_alt', $title );
	return (int) $id;
}

function alc_seed_content() {
	if ( get_option( 'alc_seeded' ) ) {
		return;
	}
	$collections = array(
		array( 'Easy Family Dinners', 'easy-family-dinners', 'main', 1, 'pasta.jpg', 'Weeknight wins the whole family will love.' ),
		array( 'Slow Cooker Stash', 'slow-cooker-stash', 'main', 2, 'amy-burger.jpg', 'Pop it on in the morning and come home to dinner that’s ready and waiting.' ),
		array( 'Lunchbox Line-Up', 'lunchbox-line-up', 'main', 3, 'hero.jpg', 'Packed lunch ideas the kids will actually eat.' ),
		array( 'Baking', 'baking', 'main', 4, 'sq-21.jpg', 'Bakes, treats and something for the tin.' ),
		array( 'Festive Favourites', 'festive-favourites', 'seasonal', 5, '', 'Seasonal recipes for every celebration of the year.' ),
		array( 'Fakeaways', 'fakeaways', 'more', 6, 'sq-7-1.jpg', 'Homemade versions of your favourite takeaways and high-street treats.' ),
		array( 'One Pan Wonders', 'one-pan-wonders', 'more', 7, 'cheesy-forkful.jpg', 'Easy family dinners with minimal washing up.' ),
		array( '30 Minute Meals', '30-minute-meals', 'tag', 8, 'pasta.jpg', 'On the table in half an hour or less.' ),
	);
	$ids = array();
	foreach ( $collections as $c ) {
		$term = term_exists( $c[1], 'recipe_collection' );
		if ( ! $term ) {
			$term = wp_insert_term( $c[0], 'recipe_collection', array( 'slug' => $c[1], 'description' => $c[5] ) );
		}
		if ( is_wp_error( $term ) ) {
			continue;
		}
		$tid           = (int) $term['term_id'];
		$ids[ $c[1] ] = $tid;
		if ( '' === get_term_meta( $tid, 'alc_group', true ) ) {
			update_term_meta( $tid, 'alc_group', $c[2] );
			update_term_meta( $tid, 'alc_order', $c[3] );
			if ( $c[4] ) {
				update_term_meta( $tid, 'alc_image', alc_import_demo_image( $c[4], $c[0] ) );
			}
		}
	}

	alc_add_starter_recipes();
	if ( false === get_option( 'alc_moods', false ) ) {
		update_option( 'alc_moods', alc_moods_default() );
	}
	update_option( 'alc_seeded', ALC_RECIPES_VERSION );
}

/**
 * Adds Amy's starter recipes (includes/starter-recipes.php). Each one is added once: if Amy later
 * deletes or renames it, it is not brought back. Newer plugin versions can add more starter recipes.
 */
function alc_add_starter_recipes( $limit = 0 ) {
	$done  = (array) get_option( 'alc_starter_done', array() );
	$list  = array_reverse( alc_starter_recipes() ); // oldest first, so the newest ends up at the top
	$now   = time();
	$added = 0;
	foreach ( $list as $i => $r ) {
		if ( in_array( $r['slug'], $done, true ) ) {
			continue;
		}
		if ( $limit && $added >= $limit ) {
			update_option( 'alc_starter_done', array_values( array_unique( $done ) ), false );
			return false; // more to add on the next visit
		}
		$added++;
		$done[] = $r['slug'];
		if ( get_page_by_path( $r['slug'], OBJECT, 'recipe' ) ) {
			continue; // already there (e.g. added by an earlier version)
		}
		$id = wp_insert_post( array(
			'post_type'    => 'recipe',
			'post_status'  => 'publish',
			'post_title'   => $r['title'],
			'post_name'    => $r['slug'],
			'post_content' => str_replace( '{RECIPES}', esc_url( get_post_type_archive_link( 'recipe' ) ), $r['content'] ),
			'post_date'    => wp_date( 'Y-m-d H:i:s', $now - ( count( $list ) - $i ) * MINUTE_IN_SECONDS ),
		) );
		if ( ! $id || is_wp_error( $id ) ) {
			continue;
		}
		foreach ( $r['meta'] as $k => $v ) {
			update_post_meta( $id, $k, $v );
		}
		$terms = array();
		foreach ( $r['collections'] as $slug ) {
			$t = get_term_by( 'slug', $slug, 'recipe_collection' );
			if ( $t ) {
				$terms[] = (int) $t->term_id;
			}
		}
		wp_set_object_terms( $id, $terms, 'recipe_collection' );
		wp_set_object_terms( $id, $r['tags'], 'recipe_tag' );
		if ( $r['image'] ) {
			$img = alc_import_demo_image( $r['image'], $r['image_alt'] );
			if ( $img ) {
				set_post_thumbnail( $id, $img );
			}
		}
	}
	update_option( 'alc_starter_done', array_values( array_unique( $done ) ), false );
	update_option( 'alc_starter_version', ALC_STARTER_VERSION, false );
}

/**
 * Sites set up by an earlier version receive any new starter recipes once. They are added a few at a time
 * (on any page visit) so a big batch of new recipes never slows a single page down too much.
 */
add_action( 'init', function () {
	if ( ! get_option( 'alc_seeded' ) || (int) get_option( 'alc_starter_version', 1 ) >= ALC_STARTER_VERSION || get_transient( 'alc_starter_lock' ) ) {
		return;
	}
	set_transient( 'alc_starter_lock', 1, 120 );
	if ( false !== alc_add_starter_recipes( 5 ) ) {
		set_transient( 'alc_new_starters', 1, DAY_IN_SECONDS );
	}
	delete_transient( 'alc_starter_lock' );
}, 30 );

add_action( 'admin_notices', function () {
	if ( get_transient( 'alc_new_starters' ) ) {
		delete_transient( 'alc_new_starters' );
		echo '<div class="notice notice-success is-dismissible"><p><strong>New recipes added!</strong> Your latest recipes are now on the website. Add a photo to any recipe that says “No photo yet” in <a href="' . esc_url( admin_url( 'edit.php?post_type=recipe' ) ) . '">Recipes</a>.</p></div>';
	}
	if ( get_transient( 'alc_just_activated' ) ) {
		delete_transient( 'alc_just_activated' );
		echo '<div class="notice notice-success is-dismissible"><p><strong>Amy’s Recipes is ready!</strong> Your collections and recipes have been added. <a href="' . esc_url( admin_url( 'admin.php?page=alc-guide' ) ) . '">Open the Website Guide →</a></p></div>';
	}
	if ( ! wp_get_theme()->get_stylesheet() || 'amy-louise-crisp' !== get_stylesheet() ) {
		$screen = get_current_screen();
		if ( $screen && in_array( $screen->id, array( 'dashboard', 'edit-recipe' ), true ) ) {
			echo '<div class="notice notice-info"><p>For the full design, activate the <strong>Amy Louise Crisp</strong> theme in Appearance → Themes.</p></div>';
		}
	}
} );

/** After an update that adds new web addresses (e.g. recipe tags), refresh WordPress's address list once. */
add_action( 'init', function () {
	if ( get_option( 'alc_rewrite_version' ) !== ALC_RECIPES_VERSION ) {
		flush_rewrite_rules( false );
		update_option( 'alc_rewrite_version', ALC_RECIPES_VERSION, true );
	}
}, 99 );

/** Dec 2026: Amy dropped "Fakeaway night" from the homepage mood buttons. Removed once from the saved list; she can add it back in Recipes → Festive Season & Moods. */
add_action( 'init', function () {
	if ( get_option( 'alc_moods_r3' ) ) {
		return;
	}
	$moods = get_option( 'alc_moods', false );
	if ( false !== $moods ) {
		$lines = preg_split( '/\r\n|\r|\n/', (string) $moods );
		$lines = array_filter( $lines, function ( $l ) {
			return 0 !== stripos( trim( $l ), 'Fakeaway night' );
		} );
		update_option( 'alc_moods', implode( "\n", $lines ) );
	}
	update_option( 'alc_moods_r3', 1, true );
}, 20 );

/** Dec 2026: Amy's new photos for the Lunchbox Line-Up and Slow Cooker Stash collection tiles. Set once; change them in Recipes → Collections. */
add_action( 'init', function () {
	if ( get_option( 'alc_cat_photos_r4' ) || ! get_option( 'alc_seeded' ) ) {
		return;
	}
	update_option( 'alc_cat_photos_r4', 1, true );
	foreach ( array( 'lunchbox-line-up' => array( 'blueberry-muffins.jpg', 'Lemon & blueberry muffins' ), 'slow-cooker-stash' => array( 'amy-chilli.jpg', 'Amy with a bowl of chilli' ) ) as $slug => $img ) {
		$term = get_term_by( 'slug', $slug, 'recipe_collection' );
		$id   = $term ? alc_import_demo_image( $img[0], $img[1] ) : 0;
		if ( $id ) {
			update_term_meta( $term->term_id, 'alc_image', $id );
		}
	}
}, 25 );

/**
 * Dec 2026: realistic prep times for the handover recipes (they were added with prep "–").
 * Updated once, and only on recipes whose prep time hasn't been changed in the dashboard since.
 */
add_action( 'init', function () {
	if ( get_option( 'alc_times_r5' ) || ! get_option( 'alc_seeded' ) || ! function_exists( 'alc_starter_recipes' ) ) {
		return;
	}
	update_option( 'alc_times_r5', 1, true );
	foreach ( alc_starter_recipes() as $r ) {
		$post = get_page_by_path( $r['slug'], OBJECT, 'recipe' );
		if ( ! $post || '–' !== get_post_meta( $post->ID, 'alc_prep_label', true ) ) {
			continue;
		}
		foreach ( array( 'alc_prep', 'alc_cook', 'alc_prep_label', 'alc_cook_label', 'alc_total_label' ) as $k ) {
			if ( isset( $r['meta'][ $k ] ) ) {
				update_post_meta( $post->ID, $k, $r['meta'][ $k ] );
			}
		}
	}
}, 26 );

/** Dec 2026: feature the Healthy 2-Ingredient Mini Pizzas on the homepage. Set once; change it in Appearance → Customise → Homepage. */
add_action( 'init', function () {
	if ( get_option( 'alc_home_recipe_r6' ) || ! get_option( 'alc_seeded' ) ) {
		return;
	}
	update_option( 'alc_home_recipe_r6', 1, true );
	$p = get_page_by_path( 'healthy-2-ingredient-mini-pizzas', OBJECT, 'recipe' );
	if ( $p && ! get_theme_mod( 'home_recipe' ) && 'amy-louise-crisp' === get_stylesheet() ) {
		set_theme_mod( 'home_recipe', $p->ID );
	}
}, 27 );

/**
 * Round 7: Amy asked again for the "click to enter" homepage intro to be off.
 * Runs once; it can still be ticked back on in the Customiser afterwards.
 */
add_action( 'init', function () {
	if ( get_option( 'alc_entrance_off_r7' ) || 'amy-louise-crisp' !== get_stylesheet() ) {
		return;
	}
	update_option( 'alc_entrance_off_r7', 1, true );
	set_theme_mod( 'entrance_show', false );
}, 28 );

/**
 * Round 8 (sign-off):
 * - Remove the empty robots.txt the host left in the site folder, so WordPress serves its own
 *   (which tells Google where the sitemap is). Only an empty file is ever removed.
 * - Give UpdraftPlus a backup schedule: files weekly (keep 4), database daily (keep 14).
 *   Amy then only needs to connect Google Drive or Dropbox in Settings → UpdraftPlus Backups.
 */
add_action( 'init', function () {
	if ( ! get_option( 'alc_robots_r8' ) ) {
		update_option( 'alc_robots_r8', 1, false );
		$file = ABSPATH . 'robots.txt';
		if ( is_file( $file ) && 0 === (int) filesize( $file ) && is_writable( $file ) ) {
			@unlink( $file ); // phpcs:ignore
		}
	}
	if ( ! get_option( 'alc_backups_r8' ) && class_exists( 'UpdraftPlus' ) ) {
		update_option( 'alc_backups_r8', 1, false );
		if ( in_array( get_option( 'updraft_interval', 'manual' ), array( '', 'manual' ), true ) ) {
			update_option( 'updraft_interval', 'weekly' );
			update_option( 'updraft_retain', 4 );
		}
		if ( in_array( get_option( 'updraft_interval_database', 'manual' ), array( '', 'manual' ), true ) ) {
			update_option( 'updraft_interval_database', 'daily' );
			update_option( 'updraft_retain_db', 14 );
		}
		// UpdraftPlus normally schedules these when its settings page is saved; make sure they exist.
		if ( ! wp_next_scheduled( 'updraft_backup' ) ) {
			wp_schedule_event( strtotime( 'tomorrow 02:00' ), 'weekly', 'updraft_backup' );
		}
		if ( ! wp_next_scheduled( 'updraft_backup_database' ) ) {
			wp_schedule_event( strtotime( 'tomorrow 03:00' ), 'daily', 'updraft_backup_database' );
		}
	}
}, 29 );

/** Temporary sign-off check (removed in the next version): reports only whether things are in place. */
add_action( 'rest_api_init', function () {
	register_rest_route( 'alc/v1', '/signoff-check', array(
		'methods'             => 'GET',
		'permission_callback' => '__return_true',
		'callback'            => function () {
			return array(
				'robots_file_present' => is_file( ABSPATH . 'robots.txt' ),
				'files_schedule'      => get_option( 'updraft_interval' ),
				'db_schedule'         => get_option( 'updraft_interval_database' ),
				'files_next'          => (bool) wp_next_scheduled( 'updraft_backup' ),
				'db_next'             => (bool) wp_next_scheduled( 'updraft_backup_database' ),
			);
		},
	) );
} );
