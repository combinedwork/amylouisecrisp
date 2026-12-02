<?php
/**
 * First-time setup when the theme is activated: tagline, tidy web addresses, the About page and menus.
 * Only creates things that don't exist yet, so it never overwrites Amy's work.
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/** Add a photo from the theme folder to the Media Library (once). */
function alc_theme_import_image( $file, $title ) {
	$existing = get_posts( array( 'post_type' => 'attachment', 'meta_key' => '_alc_demo', 'meta_value' => $file, 'numberposts' => 1, 'fields' => 'ids' ) );
	if ( $existing ) {
		return (int) $existing[0];
	}
	$path = get_template_directory() . '/assets/img/' . $file;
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

/** Block markup helpers for the About page. */
function alc_b_img( $id, $class = '', $alt = '' ) {
	$url = wp_get_attachment_image_url( $id, 'large' );
	$alt = esc_attr( $alt ? $alt : get_post_meta( $id, '_wp_attachment_image_alt', true ) );
	$att = array( 'id' => $id, 'sizeSlug' => 'large', 'linkDestination' => 'none' );
	if ( $class ) {
		$att['className'] = $class;
	}
	return '<!-- wp:image ' . wp_json_encode( $att ) . ' --><figure class="wp-block-image size-large' . ( $class ? ' ' . $class : '' ) . '"><img src="' . esc_url( $url ) . '" alt="' . $alt . '" class="wp-image-' . $id . '"/></figure><!-- /wp:image -->';
}
function alc_b_p( $text, $class = '' ) {
	return $class
		? '<!-- wp:paragraph {"className":"' . $class . '"} --><p class="' . $class . '">' . $text . '</p><!-- /wp:paragraph -->'
		: '<!-- wp:paragraph --><p>' . $text . '</p><!-- /wp:paragraph -->';
}
function alc_b_h( $text, $level = 2, $anchor = '' ) {
	$att = array();
	if ( 2 !== $level ) {
		$att['level'] = $level;
	}
	if ( $anchor ) {
		$att['anchor'] = $anchor;
	}
	return '<!-- wp:heading' . ( $att ? ' ' . wp_json_encode( $att ) : '' ) . ' --><h' . $level . ' class="wp-block-heading"' . ( $anchor ? ' id="' . $anchor . '"' : '' ) . '>' . $text . '</h' . $level . '><!-- /wp:heading -->';
}
function alc_b_cols( $cols, $class = '' ) {
	$att = array( 'verticalAlignment' => 'center' );
	if ( $class ) {
		$att['className'] = $class;
	}
	$out = '<!-- wp:columns ' . wp_json_encode( $att ) . ' --><div class="wp-block-columns are-vertically-aligned-center' . ( $class ? ' ' . $class : '' ) . '">';
	foreach ( $cols as $c ) {
		$out .= '<!-- wp:column {"verticalAlignment":"center"} --><div class="wp-block-column is-vertically-aligned-center">' . $c . '</div><!-- /wp:column -->';
	}
	return $out . '</div><!-- /wp:columns -->';
}
function alc_b_button( $text, $url, $outline = false ) {
	$att = $outline ? ' {"className":"is-style-outline"}' : '';
	return '<!-- wp:button' . $att . ' --><div class="wp-block-button' . ( $outline ? ' is-style-outline' : '' ) . '"><a class="wp-block-button__link wp-element-button" href="' . esc_url( $url ) . '">' . $text . '</a></div><!-- /wp:button -->';
}
function alc_b_details( $q, $a ) {
	return '<!-- wp:details --><details class="wp-block-details"><summary>' . $q . '</summary>' . alc_b_p( $a ) . '</details><!-- /wp:details -->';
}

function alc_about_content() {
	$mug     = alc_theme_import_image( 'amy-kitchen-mug.jpg', 'Amy sitting on her kitchen worktop with a cup of tea' );
	$pan     = alc_theme_import_image( 'amy-pesto-pan.jpg', 'Amy holding a pan of creamy pesto pasta' );
	$smile   = alc_theme_import_image( 'amy-mug-smile.jpg', 'Amy smiling with a mug in her kitchen' );
	$cookies = alc_theme_import_image( 'amy-cookies.jpg', 'Amy with her freshly baked cookies' );
	$fork    = alc_theme_import_image( 'cheesy-forkful.jpg', 'A cheesy forkful straight from the pan' );
	$cookie  = alc_theme_import_image( 'sq-21.jpg', 'Amy holding a freshly baked cookie' );
	$sweet   = alc_theme_import_image( 'sweet-sour-chicken.jpg', 'Sweet and sour chicken with egg fried rice' );
	$wrap    = alc_theme_import_image( 'amy-wrap.jpg', 'Filling a homemade wrap with chicken, peppers and lettuce' );
	$pizza   = alc_theme_import_image( 'sq-7-1.jpg', 'Pepperoni pizza fresh from the oven' );
	$pasta   = alc_theme_import_image( 'pasta.jpg', 'Creamy chicken pesto pasta' );
	$recipes = alc_recipes_url();
	$biz     = 'ellie@ballmgmt.co.uk';

	$gallery = '<!-- wp:gallery {"columns":4,"linkTo":"none"} --><figure class="wp-block-gallery has-nested-images columns-4 is-cropped">';
	// Each photo's description is written here, because some are shared with collections (whose descriptions are just their names)
	$photos = array(
		array( $pan, 'Amy holding a pan of creamy pesto pasta' ),
		array( $fork, 'A cheesy forkful straight from the pan' ),
		array( $wrap, 'Filling a homemade wrap with chicken, peppers and lettuce' ),
		array( $sweet, 'Sweet and sour chicken with egg fried rice' ),
		array( $pizza, 'Pepperoni pizza fresh from the oven' ),
		array( $pasta, 'Creamy chicken pesto pasta' ),
		array( $cookie, 'Amy holding a freshly baked cookie' ),
		array( $smile, 'Amy smiling with a mug in her kitchen' ),
	);
	foreach ( $photos as $ph ) {
		list( $g, $alt ) = $ph;
		if ( ! $g ) {
			continue;
		}
		$gallery .= '<!-- wp:image {"id":' . $g . ',"sizeSlug":"large","linkDestination":"none"} --><figure class="wp-block-image size-large"><img src="' . esc_url( wp_get_attachment_image_url( $g, 'large' ) ) . '" alt="' . esc_attr( $alt ) . '" class="wp-image-' . $g . '"/></figure><!-- /wp:image -->';
	}
	$gallery .= '</figure><!-- /wp:gallery -->';

	$group = function ( $class, $inner, $anchor = '' ) {
		$att = array( 'className' => $class );
		if ( $anchor ) {
			$att['anchor'] = $anchor;
		}
		return '<!-- wp:group ' . wp_json_encode( $att ) . ' --><div' . ( $anchor ? ' id="' . $anchor . '"' : '' ) . ' class="wp-block-group ' . $class . '">' . $inner . '</div><!-- /wp:group -->';
	};
	$html = function ( $markup ) {
		return '<!-- wp:html -->' . $markup . '<!-- /wp:html -->';
	};
	$facts = array(
		'👪 Who’s in my kitchen?'    => 'Not my husband! He’s an air fryer food-only kind of man (which I’m not sad about!). My two kids, however, often join me. I love it when they get involved in the kitchen, even if it means a lot more mess!',
		'🍪 My signature bake?'      => 'My cookies – I’m a big believer that life is far too short not to eat the cookie!',
		'🏃‍♀️ Outside the kitchen?' => 'Spending time with my family, going on holiday, running, and enjoying a glass of wine (or three!).',
		'⏱️ My kind of cooking'      => 'I love quick and easy dinners that the whole family will enjoy. Clean plates = happy mum! But I also love hosting and cooking something a bit special for friends and family.',
		'💛 Why I love to cook?'     => 'Food is one of my favourite ways to show the people I love how much I care.',
		'📱 How it all started?'     => 'Sharing my love of cooking and baking on social media – it’s grown into a job I absolutely love and a wonderful community.',
	);
	$list = '<!-- wp:list {"className":"about-facts"} --><ul class="wp-block-list about-facts">';
	foreach ( $facts as $q => $a ) {
		$list .= '<!-- wp:list-item --><li><strong>' . $q . '</strong> ' . $a . '</li><!-- /wp:list-item -->';
	}
	$list .= '</ul><!-- /wp:list -->';
	$gallery = str_replace( array( '{"columns":4,"linkTo":"none"}', 'wp-block-gallery has-nested-images columns-4 is-cropped' ), array( '{"columns":4,"linkTo":"none","className":"about-gallery"}', 'wp-block-gallery has-nested-images columns-4 is-cropped about-gallery' ), $gallery );

	// Amy's own words (client copy, Nov 2026)
	return implode( "\n\n", array(
		alc_b_cols( array(
			alc_b_p( 'About Me', 'eyebrow' ) . alc_b_h( 'Hi, I’m <em>Amy!</em>', 1 ) .
			alc_b_p( 'I’m a mum of two who loves sharing easy family dinners, delicious baking and lunchbox inspiration.', 'lead' ) .
			alc_b_p( 'The kitchen has always been my happy place, whether I’m experimenting with new recipes, baking something delicious or cooking dinner for my family. For me, food is one of my favourite ways to show the people I love how much I care.' ) .
			'<!-- wp:buttons --><div class="wp-block-buttons">' . alc_b_button( 'Work with me', '#work' ) . '</div><!-- /wp:buttons -->',
			$group( 'about-stack', alc_b_img( $mug, '', 'Amy sitting on her kitchen worktop with a cup of tea' ) . alc_b_img( $cookies, '', 'Amy with her freshly baked cookies' ) . alc_b_p( '🍪 Life’s far too short not to eat the cookie!', 'about-sticker' ) ),
		), 'about-intro' ),
		'<!-- wp:quote --><blockquote class="wp-block-quote">' . alc_b_p( 'My aim is simple: to share family recipes you’ll actually make!' ) . '</blockquote><!-- /wp:quote -->',
		$group( 'ab-band ab-facts', alc_b_p( 'Get to know me', 'eyebrow' ) . alc_b_h( 'A few things about me' ) . alc_b_p( 'Tap a card to find out more.', 'sec-sub' ) . $list ),
		alc_b_cols( array(
			alc_b_img( $pan, '', 'Amy holding a pan of creamy pesto pasta' ),
			alc_b_p( 'My story', 'eyebrow' ) . alc_b_h( 'The kitchen has always been my happy place' ) .
			alc_b_p( 'The kitchen has always been my happy place, whether I’m experimenting with new recipes, baking something delicious or cooking dinner for my family. I also love getting the kids involved in the kitchen, making memories together and encouraging them to develop their own love of cooking and baking (even if it does mean a LOT more mess!). For me, food is one of my favourite ways to show the people I love how much I care.' ) .
			alc_b_p( 'As a busy mum, I know all too well how exhausting it can be constantly thinking about what to cook for dinner, what to put in the kids’ lunchboxes and how to fit it all around the chaos of everyday family life!' ) .
			alc_b_p( 'I believe cooking from scratch doesn’t need to be complicated, expensive or take hours in the kitchen. I’m passionate about creating simple, family-friendly recipes that are packed with flavour and that you’ll want to make again and again.' ) .
			alc_b_p( 'From quick 30-minute dinners and freezer-friendly slow cooker meals to indulgent homemade bakes, I want to make life that little bit easier and inspire you to get creative in the kitchen.' ),
		), 'story-cols' ),
		alc_b_cols( array(
			alc_b_p( 'A little more about me', 'eyebrow' ) . alc_b_h( 'Life is far too short not to eat the cookie!' ) .
			alc_b_p( 'What started as sharing my love of cooking and baking on social media has grown into a job I absolutely love and a wonderful community that I’m so grateful for.' ) .
			alc_b_p( 'A little more about me outside of the kitchen… I love spending time with my family, going on holiday, running, and enjoying a glass of wine (or three!). I don’t take myself too seriously, I’m always up for a laugh and I’m a big believer that life is far too short not to eat the cookie!' ) .
			alc_b_p( 'I wanted to create my own little corner of the internet where all my recipes could have a permanent home, making it easier for you to find your favourites without endlessly scrolling through social media.' ) .
			alc_b_p( 'So, whether you’re looking for inspiration for tonight’s dinner, trying to get ahead for a busy week or simply fancy baking a batch of my signature cookies, you’re in the right place!' ) .
			alc_b_p( 'Thank you so much for being here and supporting what I do.' ) .
			alc_b_p( 'Happy cooking!' ) .
			alc_b_p( 'Amy x', 'sig' ),
			alc_b_img( $smile, '', 'Amy smiling with a mug in her kitchen' ),
		), 'story-cols story-flip' ),
		$group( 'ab-band ab-picker', alc_b_p( 'Where should I start?', 'eyebrow' ) . alc_b_h( 'What are you in the mood for?' ) . alc_b_p( 'Pick a collection, or let me choose for you.', 'sec-sub' ) . $html( '<div data-about-picker="Easy Family Dinners|Fakeaways|One Pan Wonders|Baking|30 Minute Meals"></div>' ) ),
		alc_b_p( 'Behind the scenes', 'eyebrow' ) . alc_b_h( 'In my kitchen' ),
		$gallery,
		$group( 'ab-social', alc_b_p( 'Come and say hi', 'eyebrow' ) . alc_b_h( 'Follow along for new recipes' ) . alc_b_p( 'New recipes, behind-the-scenes and everyday family life.', 'sec-sub' ) . $html( '<div data-about-socials></div>' ) ),
		'<!-- wp:group {"anchor":"work","className":"work-card"} --><div id="work" class="wp-block-group work-card">' .
			alc_b_p( 'Work with me', 'eyebrow' ) . alc_b_h( 'Brand partnerships &amp; collaborations' ) .
			alc_b_p( 'For brand partnerships, collaborations and business enquiries, please contact my manager, Ellie:' ) .
			'<!-- wp:buttons --><div class="wp-block-buttons">' . alc_b_button( '✉ ' . $biz, 'mailto:' . $biz ) . '</div><!-- /wp:buttons -->' .
		'</div><!-- /wp:group -->',
		alc_b_cols( array(
			alc_b_p( 'Get in touch', 'eyebrow' ) . alc_b_h( 'Say hello!', 2, 'contact' ) .
			alc_b_p( 'Made one of my recipes? Got a question, or an idea for something you’d love to see? I’d love to hear from you.' ) .
			alc_b_p( 'For brand partnerships and business enquiries, please email my manager, Ellie, at <a href="mailto:' . $biz . '">' . $biz . '</a>.', 'muted' ),
			$html( '<div data-contact-form></div>' ),
		), 'contact-cols' ),
	) );
}

// Setup waits until the recipes plugin is active, so menu links point to the right places.
add_action( 'after_switch_theme', function () {
	update_option( 'alc_theme_needs_setup', 1 );
} );
add_action( 'init', function () {
	if ( get_option( 'alc_theme_needs_setup' ) && post_type_exists( 'recipe' ) && is_admin() ) {
		delete_option( 'alc_theme_needs_setup' );
		alc_theme_setup_content();
	}
}, 99 );
function alc_theme_setup_content() {
	$tagline = get_option( 'blogdescription' );
	if ( ! $tagline || 'Just another WordPress site' === $tagline ) {
		update_option( 'blogdescription', 'Family recipes you’ll actually make' );
	}
	if ( ! get_option( 'permalink_structure' ) ) {
		// Switch to tidy addresses now, so the menu links created below use them too (not ?page_id=14)
		global $wp_rewrite;
		$wp_rewrite->set_permalink_structure( '/%postname%/' );
		if ( function_exists( 'alc_register_content_types' ) ) {
			alc_register_content_types();
		}
	}

	// About page
	$about = get_page_by_path( 'about' );
	if ( ! $about ) {
		$id = wp_insert_post( array( 'post_type' => 'page', 'post_status' => 'publish', 'post_title' => 'About Me', 'post_name' => 'about', 'post_content' => alc_about_content() ) );
		if ( $id && ! is_wp_error( $id ) ) {
			set_post_thumbnail( $id, alc_theme_import_image( 'amy-kitchen-mug.jpg', 'Amy sitting on her kitchen worktop with a cup of tea' ) );
			$about = get_post( $id );
		}
	}

	// Privacy & Cookie Policy (published, so the footer menu below can link to it)
	if ( function_exists( 'alc_setup_privacy_page' ) ) {
		alc_setup_privacy_page();
		update_option( 'alc_privacy_setup', 1 );
	}

	// Menus
	$locations = get_theme_mod( 'nav_menu_locations', array() );
	if ( empty( $locations['primary'] ) ) {
		$menu = wp_get_nav_menu_object( 'Main menu' );
		$mid  = $menu ? $menu->term_id : wp_create_nav_menu( 'Main menu' );
		if ( ! $menu && ! is_wp_error( $mid ) ) {
			$items = array(
				array( 'Home', home_url( '/' ) ),
				array( 'Recipes', alc_recipes_url() ),
				array( 'Festive Favourites', alc_recipes_url( 'festive-favourites' ) ),
				array( '30 Minutes or Less', alc_recipes_url( '30-minute-meals' ) ),
				array( 'One Pan Wonders', alc_recipes_url( 'one-pan-wonders' ) ),
			);
			foreach ( $items as $it ) {
				wp_update_nav_menu_item( $mid, 0, array( 'menu-item-title' => $it[0], 'menu-item-url' => $it[1], 'menu-item-status' => 'publish', 'menu-item-type' => 'custom' ) );
			}
			if ( $about ) {
				wp_update_nav_menu_item( $mid, 0, array( 'menu-item-title' => 'About Me', 'menu-item-object' => 'page', 'menu-item-object-id' => $about->ID, 'menu-item-type' => 'post_type', 'menu-item-status' => 'publish' ) );
			}
		}
		if ( ! is_wp_error( $mid ) ) {
			$locations['primary'] = $mid;
		}
	}
	if ( empty( $locations['footer'] ) ) {
		$menu = wp_get_nav_menu_object( 'Footer menu' );
		$fid  = $menu ? $menu->term_id : wp_create_nav_menu( 'Footer menu' );
		if ( ! $menu && ! is_wp_error( $fid ) ) {
			if ( $about ) {
				wp_update_nav_menu_item( $fid, 0, array( 'menu-item-title' => 'About Me', 'menu-item-object' => 'page', 'menu-item-object-id' => $about->ID, 'menu-item-type' => 'post_type', 'menu-item-status' => 'publish' ) );
				wp_update_nav_menu_item( $fid, 0, array( 'menu-item-title' => 'Work with me', 'menu-item-url' => get_permalink( $about ) . '#work', 'menu-item-type' => 'custom', 'menu-item-status' => 'publish' ) );
				wp_update_nav_menu_item( $fid, 0, array( 'menu-item-title' => 'Contact', 'menu-item-url' => get_permalink( $about ) . '#contact', 'menu-item-type' => 'custom', 'menu-item-status' => 'publish' ) );
			}
			wp_update_nav_menu_item( $fid, 0, array( 'menu-item-title' => 'Newsletter', 'menu-item-url' => '#newsletter', 'menu-item-type' => 'custom', 'menu-item-status' => 'publish' ) );
			$privacy = (int) get_option( 'wp_page_for_privacy_policy' );
			if ( $privacy && 'publish' === get_post_status( $privacy ) ) {
				wp_update_nav_menu_item( $fid, 0, array( 'menu-item-title' => 'Privacy Policy', 'menu-item-object' => 'page', 'menu-item-object-id' => $privacy, 'menu-item-type' => 'post_type', 'menu-item-status' => 'publish' ) );
			}
		}
		if ( ! is_wp_error( $fid ) ) {
			$locations['footer'] = $fid;
		}
	}
	set_theme_mod( 'nav_menu_locations', $locations );
	flush_rewrite_rules();
}
