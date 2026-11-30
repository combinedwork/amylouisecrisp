<?php
/**
 * The "Say hello!" contact form on the About Me page.
 * Each message is saved in the dashboard (Messages) and emailed to Amy, with "Reply" going straight to the sender.
 * Where emails go: Settings → General → Administration Email Address (or the alc_contact_email filter).
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/** Messages: a private list in the dashboard, so nothing is lost if an email doesn't arrive. */
add_action( 'init', function () {
	register_post_type( 'alc_message', array(
		'labels'          => array(
			'name'          => 'Messages',
			'singular_name' => 'Message',
			'menu_name'     => 'Messages',
			'all_items'     => 'All messages',
			'edit_item'     => 'Message',
			'search_items'  => 'Search messages',
			'not_found'     => 'No messages yet. Messages sent from the “Say hello!” form on your About Me page appear here.',
		),
		'public'          => false,
		'show_ui'         => true,
		'show_in_menu'    => true,
		'menu_position'   => 26,
		'menu_icon'       => 'dashicons-email-alt',
		'supports'        => array( 'title', 'editor' ),
		'capability_type' => 'post',
		'capabilities'    => array( 'create_posts' => 'do_not_allow' ), // messages only come from the website form
		'map_meta_cap'    => true,
		'show_in_rest'    => false,
	) );
} );

/** Who the message is from, what it's about and when, in the Messages list. */
add_filter( 'manage_alc_message_posts_columns', function ( $cols ) {
	return array(
		'cb'         => $cols['cb'],
		'title'      => 'Subject',
		'alc_from'   => 'From',
		'alc_reason' => 'About',
		'date'       => 'Received',
	);
} );
add_action( 'manage_alc_message_posts_custom_column', function ( $col, $id ) {
	if ( 'alc_from' === $col ) {
		$email = get_post_meta( $id, 'alc_email', true );
		printf( '%s<br><a href="mailto:%s">%s</a>', esc_html( get_post_meta( $id, 'alc_name', true ) ), esc_attr( $email ), esc_html( $email ) );
	}
	if ( 'alc_reason' === $col ) {
		echo esc_html( get_post_meta( $id, 'alc_reason', true ) );
	}
}, 10, 2 );

/** A "Reply by email" box on each message. */
add_action( 'add_meta_boxes_alc_message', function ( $post ) {
	add_meta_box( 'alc_message_from', 'From', function ( $post ) {
		$email = get_post_meta( $post->ID, 'alc_email', true );
		printf(
			'<p><strong>%s</strong><br>%s</p><p><a class="button button-primary" href="mailto:%s?subject=%s">Reply by email</a></p>',
			esc_html( get_post_meta( $post->ID, 'alc_name', true ) ),
			esc_html( $email ),
			esc_attr( $email ),
			rawurlencode( 'Re: ' . get_post_meta( $post->ID, 'alc_reason', true ) )
		);
	}, 'alc_message', 'side', 'high' );
} );

/** The reasons people can choose (the same list as on the form). */
function alc_contact_reasons() {
	return apply_filters( 'alc_contact_reasons', array( 'A question about a recipe', 'I made one of your recipes!', 'Recipe request', 'Just saying hi' ) );
}

add_action( 'rest_api_init', function () {
	register_rest_route( 'alc/v1', '/contact', array(
		'methods'             => 'POST',
		'permission_callback' => '__return_true', // public form; protected by the checks below
		'callback'            => 'alc_contact_send',
		'args'                => array(
			'name'    => array( 'type' => 'string' ),
			'email'   => array( 'type' => 'string' ),
			'reason'  => array( 'type' => 'string' ),
			'message' => array( 'type' => 'string' ),
			'website' => array( 'type' => 'string' ),
			't'       => array( 'type' => 'number' ),
		),
	) );
} );

function alc_contact_reply( $ok, $message, $status = 200 ) {
	return new WP_REST_Response( array( 'ok' => $ok, 'message' => $message ), $status );
}

function alc_contact_send( WP_REST_Request $req ) {
	// Bots fill in the hidden "website" box, or send the form the instant it appears: pretend it worked.
	$elapsed = (float) $req->get_param( 't' );
	if ( '' !== trim( (string) $req->get_param( 'website' ) ) || ( $elapsed > 0 && $elapsed < 2000 ) ) {
		return alc_contact_reply( true, 'Thank you!' );
	}

	$name    = trim( preg_replace( '/[\r\n\t]+/', ' ', sanitize_text_field( (string) $req->get_param( 'name' ) ) ) );
	$email   = sanitize_email( (string) $req->get_param( 'email' ) );
	$reason  = sanitize_text_field( (string) $req->get_param( 'reason' ) );
	$message = trim( sanitize_textarea_field( (string) $req->get_param( 'message' ) ) );
	if ( ! in_array( $reason, alc_contact_reasons(), true ) ) {
		$reason = 'A message from your website';
	}
	if ( '' === $name || ! is_email( $email ) || mb_strlen( $message ) < 5 ) {
		return alc_contact_reply( false, 'Please add your name, a valid email address and a message.', 400 );
	}
	$name    = mb_substr( $name, 0, 80 );
	$message = mb_substr( $message, 0, 2000 );

	// No more than 5 messages in 10 minutes from the same place
	$ip  = isset( $_SERVER['REMOTE_ADDR'] ) ? sanitize_text_field( wp_unslash( $_SERVER['REMOTE_ADDR'] ) ) : '';
	$key = 'alc_ct_' . md5( $ip . wp_salt() );
	$n   = (int) get_transient( $key );
	if ( $n >= 5 ) {
		return alc_contact_reply( false, 'You’ve sent a few messages already. Please try again a little later.', 429 );
	}
	set_transient( $key, $n + 1, 10 * MINUTE_IN_SECONDS );

	// 1. Save it in the dashboard (Messages)
	$id = wp_insert_post( array(
		'post_type'    => 'alc_message',
		'post_status'  => 'private',
		'post_title'   => wp_strip_all_tags( $reason . ' – ' . $name ),
		'post_content' => $message,
		'meta_input'   => array( 'alc_name' => $name, 'alc_email' => $email, 'alc_reason' => $reason ),
	), true );

	// 2. Email it to Amy, with "Reply" going to the sender
	$to      = apply_filters( 'alc_contact_email', get_option( 'admin_email' ) );
	$site    = wp_specialchars_decode( get_bloginfo( 'name' ), ENT_QUOTES );
	$subject = sprintf( '[%s] %s – from %s', $site, $reason, $name );
	$body    = $message . "\n\n—\nFrom: " . $name . ' <' . $email . ">\nAbout: " . $reason . "\nSent from the “Say hello!” form on your About Me page.\nJust press Reply to answer.";
	if ( ! is_wp_error( $id ) ) {
		$body .= "\nAll messages: " . admin_url( 'edit.php?post_type=alc_message' );
	}
	$hname = trim( preg_replace( '/[^\p{L}\p{N} \'.\-]+/u', ' ', $name ) ); // letters only in the email header
	$sent  = wp_mail( $to, $subject, $body, array( 'Reply-To: ' . ( '' !== $hname ? '"' . $hname . '" ' : '' ) . '<' . $email . '>' ) );

	if ( is_wp_error( $id ) && ! $sent ) {
		return alc_contact_reply( false, 'Sorry, your message couldn’t be sent just now. Please try again, or email me directly.', 503 );
	}
	if ( ! $sent && ! is_wp_error( $id ) ) {
		update_post_meta( $id, 'alc_email_failed', 1 );
	}
	return alc_contact_reply( true, 'Thank you!' );
}

/** If emails aren't arriving, say so on the Messages screen. */
add_action( 'admin_notices', function () {
	$screen = get_current_screen();
	if ( ! $screen || 'edit-alc_message' !== $screen->id ) {
		return;
	}
	$failed = get_posts( array( 'post_type' => 'alc_message', 'post_status' => 'private', 'numberposts' => 1, 'fields' => 'ids', 'meta_key' => 'alc_email_failed', 'meta_value' => 1 ) );
	printf( '<div class="notice notice-info"><p>Messages from your “Say hello!” form are emailed to <strong>%s</strong> (change this in Settings → General → Administration Email Address) and are always kept here too.</p></div>', esc_html( apply_filters( 'alc_contact_email', get_option( 'admin_email' ) ) ) );
	if ( $failed ) {
		echo '<div class="notice notice-warning"><p>Some messages couldn’t be emailed to you, but they’re all saved here. If this keeps happening, ask your web host about sending email from WordPress, or install an email plugin such as WP Mail SMTP.</p></div>';
	}
} );
