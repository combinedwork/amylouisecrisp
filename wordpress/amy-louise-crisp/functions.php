<?php
/**
 * Amy Louise Crisp theme.
 * Words and photos are edited in Appearance → Customise; recipes come from the "Amy's Recipes" plugin.
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

define( 'ALC_THEME_VERSION', '1.3.10' );

require get_template_directory() . '/inc/customizer.php';
require get_template_directory() . '/inc/setup.php';
require get_template_directory() . '/inc/ads.php';
require get_template_directory() . '/inc/consent.php';

add_action( 'after_setup_theme', function () {
	add_theme_support( 'title-tag' );
	add_theme_support( 'post-thumbnails' );
	add_theme_support( 'custom-logo', array( 'height' => 120, 'width' => 480, 'flex-height' => true, 'flex-width' => true ) );
	add_theme_support( 'html5', array( 'search-form', 'gallery', 'caption', 'style', 'script' ) );
	add_theme_support( 'responsive-embeds' );
	add_theme_support( 'align-wide' );
	add_theme_support( 'editor-styles' );
	add_editor_style( array( 'assets/editor.css' ) );
	register_nav_menus( array(
		'primary' => 'Main menu (top of every page)',
		'footer'  => 'Footer “More” links',
	) );
} );

/** A theme setting with its default. */
function alc_mod( $key ) {
	$d = alc_defaults();
	return get_theme_mod( $key, isset( $d[ $key ] ) ? $d[ $key ] : '' );
}

/** "Family recipes you’ll *actually* make" → highlights the starred word. */
function alc_highlight( $text ) {
	return preg_replace( '/\*([^*]+)\*/', '<em>$1</em>', esc_html( $text ) );
}

/** Small icons for the social links. */
function alc_icon( $name ) {
	$i = array(
		'instagram' => '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor"/></svg>',
		'tiktok'    => '<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M16.5 3c.4 2.2 1.8 3.7 4 4v3.2c-1.5 0-2.9-.4-4-1.2v6.6a5.6 5.6 0 1 1-5.6-5.6c.3 0 .6 0 .9.1v3.3a2.4 2.4 0 1 0 1.5 2.2V3z"/></svg>',
		'facebook'  => '<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M14 8h3V4h-3c-2.8 0-4 1.8-4 4.5V11H7v4h3v7h4v-7h3l1-4h-4V8.6c0-.4.3-.6.6-.6z"/></svg>',
		'youtube'   => '<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M21.6 7.2a2.5 2.5 0 0 0-1.8-1.8C18.2 5 12 5 12 5s-6.2 0-7.8.4A2.5 2.5 0 0 0 2.4 7.2 26 26 0 0 0 2 12a26 26 0 0 0 .4 4.8 2.5 2.5 0 0 0 1.8 1.8c1.6.4 7.8.4 7.8.4s6.2 0 7.8-.4a2.5 2.5 0 0 0 1.8-1.8A26 26 0 0 0 22 12a26 26 0 0 0-.4-4.8zM10 15V9l5.2 3z"/></svg>',
		'pinterest' => '<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 0 0-3.6 19.3c-.1-.8-.2-2 0-2.9l1.2-5s-.3-.6-.3-1.5c0-1.4.8-2.4 1.8-2.4.9 0 1.3.6 1.3 1.4 0 .9-.5 2.1-.8 3.3-.2 1 .5 1.8 1.5 1.8 1.8 0 3.1-1.9 3.1-4.6 0-2.4-1.7-4.1-4.2-4.1-2.9 0-4.5 2.1-4.5 4.4 0 .9.3 1.8.8 2.3l.1.4-.3 1.1c0 .2-.2.3-.4.2-1.3-.6-2.1-2.5-2.1-4C5.6 8.2 8 5 12.6 5c3.7 0 6.5 2.6 6.5 6.2 0 3.7-2.3 6.6-5.5 6.6-1.1 0-2.1-.6-2.4-1.2l-.7 2.5c-.2.9-.9 2.1-1.3 2.8A10 10 0 1 0 12 2z"/></svg>',
		'amazon'    => '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 8h12l-1 12H7z"/><path d="M9 8V6.5a3 3 0 0 1 6 0V8"/><path d="M9 13.5c1.8 1.4 4.2 1.4 6 0"/></svg>',
	);
	return isset( $i[ $name ] ) ? $i[ $name ] : '';
}

/** Social icons (Customise → Social media links), used in the footer, menu, recipes and About page. */
function alc_social_links() {
	$links = array(
		'alc_instagram' => array( 'Instagram', 'instagram' ),
		'alc_tiktok'    => array( 'TikTok', 'tiktok' ),
		'alc_facebook'  => array( 'Facebook', 'facebook' ),
		'alc_youtube'   => array( 'YouTube', 'youtube' ),
		'alc_pinterest' => array( 'Pinterest', 'pinterest' ),
		'alc_amazon'    => array( 'My Amazon Storefront', 'amazon' ),
	);
	$out = '';
	foreach ( $links as $key => $l ) {
		$url = alc_mod( $key );
		if ( $url ) {
			$out .= sprintf( '<a href="%s" aria-label="%s" target="_blank" rel="noopener%s">%s</a>', esc_url( $url ), esc_attr( $l[0] ), 'amazon' === $l[1] ? ' sponsored' : '', alc_icon( $l[1] ) );
		}
	}
	return $out;
}

/** Where to centre the theme's own photos when they're cropped (so Amy stays in the picture). */
function alc_img_pos( $url ) {
	$pos = array( 'amy-mug-smile' => '86% 40%', 'amy-pesto-pan' => '22% 45%', 'amy-kitchen-mug' => '52% 40%', 'amy-cookies' => '52% 40%', 'cheesy-forkful' => '58% 50%', 'pasta' => '35% 50%', 'hero' => '68% 50%' );
	foreach ( $pos as $name => $p ) {
		if ( false !== strpos( (string) $url, '/' . $name ) ) {
			return $p;
		}
	}
	return '50% 50%';
}

function alc_theme_img( $file ) {
	return get_template_directory_uri() . '/assets/img/' . $file;
}

/** Link helpers that work whether or not the recipes plugin is active. */
function alc_recipes_url( $hash = '' ) {
	$url = post_type_exists( 'recipe' ) ? get_post_type_archive_link( 'recipe' ) : home_url( '/' );
	return $url . ( $hash ? '#' . $hash : '' );
}
function alc_about_url() {
	$p = get_page_by_path( 'about' );
	return $p ? get_permalink( $p ) : home_url( '/' );
}

/** Fonts, styles and scripts. */
add_action( 'wp_enqueue_scripts', function () {
	$v   = ALC_THEME_VERSION;
	$uri = get_template_directory_uri() . '/assets/';
	wp_enqueue_style( 'alc-fonts', 'https://fonts.googleapis.com/css2?family=Josefin+Sans:wght@400;600&family=Lato:wght@400;700&family=Playfair+Display:ital,wght@0,500;0,600;1,500&display=swap', array(), null );
	wp_enqueue_style( 'alc-styles', $uri . 'styles.css', array( 'alc-fonts' ), $v );
	wp_enqueue_style( 'alc-theme', $uri . 'theme.css', array( 'alc-styles' ), $v );

	if ( ! function_exists( 'alc_site_data' ) ) {
		return; // The recipes plugin isn't active yet.
	}
	$current = is_singular( 'recipe' ) ? get_queried_object()->post_name : null;
	wp_register_script( 'alc-site', $uri . 'site.js', array(), $v, true );
	wp_add_inline_script( 'alc-site', 'window.ALC_DATA = ' . wp_json_encode( alc_site_data( $current ), JSON_HEX_TAG | JSON_HEX_AMP | JSON_UNESCAPED_UNICODE ) . ';', 'before' );
	wp_enqueue_script( 'alc-site' );
	if ( is_front_page() || is_singular( 'recipe' ) ) {
		wp_enqueue_script( 'alc-recipe-card', $uri . 'recipe-card.js', array( 'alc-site' ), $v, true );
	}
	if ( is_front_page() ) {
		wp_enqueue_script( 'alc-home', $uri . 'home.js', array( 'alc-recipe-card' ), $v, true );
	}
	if ( is_post_type_archive( 'recipe' ) ) {
		wp_enqueue_script( 'alc-recipes', $uri . 'recipes-page.js', array( 'alc-site' ), $v, true );
	}
	if ( is_singular( 'recipe' ) ) {
		wp_enqueue_script( 'alc-recipe-page', $uri . 'recipe-page.js', array( 'alc-recipe-card' ), $v, true );
	}
	if ( is_page( 'about' ) ) {
		wp_enqueue_script( 'alc-about', $uri . 'about.js', array( 'alc-site' ), $v, true );
	}
} );

/** The Seasons font, once Amy uploads the licensed file (Customise → Site Identity). */
add_action( 'wp_head', function () {
	$font = get_theme_mod( 'alc_font_file' );
	echo '<meta name="theme-color" content="#f8f5ef">' . "\n";
	if ( ! has_site_icon() ) {
		printf( '<link rel="icon" href="%s" sizes="32x32">' . "\n" . '<link rel="icon" href="%s" sizes="512x512">' . "\n" . '<link rel="apple-touch-icon" href="%s">' . "\n", esc_url( alc_theme_img( 'logo/favicon-32.png' ) ), esc_url( alc_theme_img( 'logo/favicon.png' ) ), esc_url( alc_theme_img( 'logo/apple-touch-icon.png' ) ) );
	}
	if ( $font ) {
		$ext    = strtolower( pathinfo( wp_parse_url( $font, PHP_URL_PATH ), PATHINFO_EXTENSION ) );
		$format = array( 'woff2' => 'woff2', 'woff' => 'woff', 'otf' => 'opentype', 'ttf' => 'truetype' );
		printf( "<style>@font-face{font-family:'The Seasons';src:url('%s') format('%s');font-display:swap}</style>\n", esc_url( $font ), esc_attr( $format[ $ext ] ?? 'woff2' ) );
	}
}, 5 );

/** Allow font files in the Media Library (for The Seasons). */
add_filter( 'upload_mimes', function ( $m ) {
	if ( current_user_can( 'edit_theme_options' ) ) {
		$m['woff2'] = 'font/woff2';
		$m['woff']  = 'font/woff';
		$m['otf']   = 'font/otf';
		$m['ttf']   = 'font/ttf';
	}
	return $m;
} );
add_filter( 'wp_check_filetype_and_ext', function ( $data, $file, $filename ) {
	$ext = strtolower( pathinfo( $filename, PATHINFO_EXTENSION ) );
	$map = array( 'woff2' => 'font/woff2', 'woff' => 'font/woff', 'otf' => 'font/otf', 'ttf' => 'font/ttf' );
	if ( isset( $map[ $ext ] ) && current_user_can( 'edit_theme_options' ) ) {
		return array( 'ext' => $ext, 'type' => $map[ $ext ], 'proper_filename' => $filename );
	}
	return $data;
}, 10, 3 );

/** Which page we're on (used by the menus and the mobile tab bar). */
function alc_page_key() {
	if ( is_front_page() ) {
		return 'home';
	}
	if ( is_post_type_archive( 'recipe' ) || is_singular( 'recipe' ) ) {
		return 'recipes';
	}
	if ( is_page( 'about' ) ) {
		return 'about';
	}
	return 'page';
}

/** Fallback menu until one is set up in Appearance → Menus. */
function alc_menu_fallback() {
	echo '<ul>';
	printf( '<li><a href="%s">Home</a></li>', esc_url( home_url( '/' ) ) );
	printf( '<li><a href="%s">Recipes</a></li>', esc_url( alc_recipes_url() ) );
	printf( '<li><a href="%s">About Me</a></li>', esc_url( alc_about_url() ) );
	echo '</ul>';
}
function alc_footer_fallback() {
	echo '<ul>';
	printf( '<li><a href="%s">About Me</a></li>', esc_url( alc_about_url() ) );
	printf( '<li><a href="%s">Work with me</a></li>', esc_url( alc_about_url() . '#work' ) );
	printf( '<li><a href="%s">Newsletter</a></li>', '#newsletter' );
	echo '</ul>';
}

/** Gentle reminder if the recipes plugin isn't switched on. */
add_action( 'admin_notices', function () {
	if ( ! function_exists( 'alc_site_data' ) && current_user_can( 'activate_plugins' ) ) {
		echo '<div class="notice notice-warning"><p><strong>One more step:</strong> activate the <strong>Amy’s Recipes</strong> plugin in <a href="' . esc_url( admin_url( 'plugins.php' ) ) . '">Plugins</a> so your recipes, Cook Mode and collections appear.</p></div>';
	}
} );


/**
 * Search engines and social sharing: a description, canonical link and share card for every page.
 * Steps aside if an SEO plugin (Yoast, Rank Math, All in One SEO, SEOPress) is installed.
 */
function alc_seo_plugin_active() {
	return defined( 'WPSEO_VERSION' ) || defined( 'RANK_MATH_VERSION' ) || defined( 'AIOSEO_VERSION' ) || defined( 'SEOPRESS_VERSION' );
}
add_action( 'wp_head', function () {
	if ( alc_seo_plugin_active() || is_404() || is_search() ) {
		return;
	}
	$title = wp_get_document_title();
	$desc  = (string) alc_mod( 'seo_description' );
	$img   = alc_mod( 'about_image' );
	$url   = '';
	$type  = 'website';
	if ( is_front_page() ) {
		$url = home_url( '/' );
	} elseif ( is_post_type_archive( 'recipe' ) ) {
		$url  = get_post_type_archive_link( 'recipe' );
		$desc = 'All of ' . get_bloginfo( 'name' ) . '’s family recipes: easy dinners, slow cooker meals, lunchbox ideas, baking and fakeaways. Search, filter and save your favourites.';
	} elseif ( is_singular() ) {
		$post = get_queried_object();
		$url  = get_permalink( $post );
		$type = 'article';
		if ( 'recipe' === $post->post_type && function_exists( 'alc_recipe_data' ) ) {
			$r    = alc_recipe_data( $post, false );
			$desc = $r['summary'] ? $r['summary'] : $desc;
		} else {
			$text = has_excerpt( $post ) ? get_the_excerpt( $post ) : wp_strip_all_tags( strip_shortcodes( excerpt_remove_blocks( $post->post_content ) ) );
			$text = trim( preg_replace( '/\s+/', ' ', html_entity_decode( $text, ENT_QUOTES, 'UTF-8' ) ) );
			$desc = $text ? wp_trim_words( $text, 30, '…' ) : $desc;
		}
		if ( has_post_thumbnail( $post ) ) {
			$img = get_the_post_thumbnail_url( $post, 'large' );
		}
	}
	$desc = wp_strip_all_tags( $desc );
	if ( $desc ) {
		printf( '<meta name="description" content="%s">' . "\n", esc_attr( $desc ) );
	}
	if ( $url && ! is_singular() ) { // WordPress already adds this on single pages
		printf( '<link rel="canonical" href="%s">' . "\n", esc_url( $url ) );
	}
	$og = array(
		'og:site_name'   => get_bloginfo( 'name' ),
		'og:locale'      => get_locale(),
		'og:type'        => $type,
		'og:title'       => $title,
		'og:description' => $desc,
		'og:url'         => $url,
		'og:image'       => $img,
	);
	foreach ( $og as $k => $v ) {
		if ( $v ) {
			printf( '<meta property="%s" content="%s">' . "\n", esc_attr( $k ), 'og:url' === $k || 'og:image' === $k ? esc_url( $v ) : esc_attr( $v ) );
		}
	}
	echo '<meta name="twitter:card" content="summary_large_image">' . "\n";
}, 3 );

/** Menu links to a collection (Recipes page + #collection) shouldn't all light up as "this page". */
add_filter( 'nav_menu_css_class', function ( $classes, $item ) {
	if ( false !== strpos( (string) $item->url, '#' ) ) {
		$classes = array_diff( $classes, array( 'current-menu-item', 'current_page_item', 'current-menu-ancestor', 'current-menu-parent', 'current_page_parent' ) );
	}
	return $classes;
}, 10, 2 );
add_filter( 'nav_menu_link_attributes', function ( $atts, $item ) {
	if ( false !== strpos( (string) $item->url, '#' ) ) {
		unset( $atts['aria-current'] );
	}
	return $atts;
}, 10, 2 );

/** Show emoji (like the 🎄 on the Festive card) with the phone or computer's own emoji, as in the design. */
remove_action( 'wp_head', 'print_emoji_detection_script', 7 );
remove_action( 'wp_print_styles', 'print_emoji_styles' );
remove_action( 'admin_print_scripts', 'print_emoji_detection_script' );
remove_action( 'admin_print_styles', 'print_emoji_styles' );
remove_filter( 'the_content_feed', 'wp_staticize_emoji' );
remove_filter( 'comment_text_rss', 'wp_staticize_emoji' );
remove_filter( 'wp_mail', 'wp_staticize_emoji_for_email' );
add_filter( 'emoji_svg_url', '__return_false' );

/** “Welcome to Amy’s Kitchen”: the entrance shown once per visit over the homepage (Customize → Homepage). */
function alc_entrance_on() {
	return is_front_page() && ! is_paged() && ! is_customize_preview() && alc_mod( 'entrance_show' );
}
add_action( 'wp_body_open', function () {
	if ( alc_entrance_on() ) {
		get_template_part( 'template-parts/entrance' );
	}
}, 1 );
add_action( 'wp_enqueue_scripts', function () {
	if ( ! alc_entrance_on() ) {
		return;
	}
	$uri = get_template_directory_uri() . '/assets/';
	wp_enqueue_style( 'alc-entrance-font', 'https://fonts.googleapis.com/css2?family=Caveat:wght@600&display=swap&text=abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789%20%26%21%3F%2C.%E2%80%99%E2%86%92-', array(), null );
	wp_enqueue_style( 'alc-entrance', $uri . 'entrance.css', array( 'alc-styles' ), ALC_THEME_VERSION );
	wp_enqueue_script( 'gsap', $uri . 'vendor/gsap.min.js', array(), '3.12.5', true );
	wp_enqueue_script( 'alc-entrance', $uri . 'entrance.js', array( 'gsap' ), ALC_THEME_VERSION, true );
} );
add_action( 'wp_head', function () {
	if ( alc_entrance_on() ) {
		printf( '<link rel="preload" as="image" href="%s" fetchpriority="high">' . "\n", esc_url( alc_theme_img( 'entrance/amy-hero.webp' ) ) );
	}
}, 2 );
