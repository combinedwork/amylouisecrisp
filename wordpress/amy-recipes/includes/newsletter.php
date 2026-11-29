<?php
/**
 * Newsletter sign-ups → MailerLite.
 *
 * Settings → Newsletter (MailerLite): paste the API token from MailerLite and pick the group.
 * Every sign-up form on the website (homepage, footer, recipe pages) sends the email address to
 * /wp-json/alc/v1/subscribe, which adds the person to that MailerLite group.
 * The API token stays on the server: it is never printed on the website.
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

const ALC_ML_API = 'https://connect.mailerlite.com/api/';

function alc_ml_token() {
	return defined( 'ALC_MAILERLITE_TOKEN' ) ? ALC_MAILERLITE_TOKEN : (string) get_option( 'alc_ml_token', '' );
}
function alc_ml_ready() {
	return '' !== alc_ml_token();
}

/** Ask MailerLite something. Returns [ status code, decoded body ] or [ 0, error message ]. */
function alc_ml_request( $method, $path, $body = null, $token = null ) {
	$args = array(
		'method'  => $method,
		'timeout' => 12,
		'headers' => array(
			'Authorization' => 'Bearer ' . ( null === $token ? alc_ml_token() : $token ),
			'Accept'        => 'application/json',
			'Content-Type'  => 'application/json',
		),
	);
	if ( null !== $body ) {
		$args['body'] = wp_json_encode( $body );
	}
	$res = wp_remote_request( ALC_ML_API . $path, $args );
	if ( is_wp_error( $res ) ) {
		return array( 0, $res->get_error_message() );
	}
	return array( (int) wp_remote_retrieve_response_code( $res ), json_decode( wp_remote_retrieve_body( $res ), true ) );
}

/** The groups in Amy's MailerLite account (cached for 10 minutes). */
function alc_ml_groups( $fresh = false ) {
	if ( ! alc_ml_ready() ) {
		return array();
	}
	$cached = get_transient( 'alc_ml_groups' );
	if ( ! $fresh && is_array( $cached ) ) {
		return $cached;
	}
	list( $code, $out ) = alc_ml_request( 'GET', 'groups?limit=100&sort=name' );
	if ( 200 !== $code || empty( $out['data'] ) || ! is_array( $out['data'] ) ) {
		return 200 === $code ? array() : null; // null = couldn't connect
	}
	$groups = array();
	foreach ( $out['data'] as $g ) {
		$groups[ (string) $g['id'] ] = sanitize_text_field( $g['name'] ) . ( isset( $g['active_count'] ) ? ' (' . (int) $g['active_count'] . ' subscribers)' : '' );
	}
	set_transient( 'alc_ml_groups', $groups, 10 * MINUTE_IN_SECONDS );
	return $groups;
}

/* ---------------------------------------------------------------- the sign-up endpoint */
add_action( 'rest_api_init', function () {
	register_rest_route( 'alc/v1', '/subscribe', array(
		'methods'             => 'POST',
		'permission_callback' => '__return_true', // public form; protected by the checks below
		'callback'            => 'alc_ml_subscribe',
		'args'                => array(
			'email'   => array( 'type' => 'string', 'required' => true ),
			'website' => array( 'type' => 'string' ),
			'source'  => array( 'type' => 'string' ),
			't'       => array( 'type' => 'number' ),
		),
	) );
} );

function alc_ml_reply( $ok, $message, $status = 200 ) {
	return new WP_REST_Response( array( 'ok' => $ok, 'message' => $message ), $status );
}

function alc_ml_subscribe( WP_REST_Request $req ) {
	$email = sanitize_email( (string) $req->get_param( 'email' ) );
	if ( ! $email || ! is_email( $email ) ) {
		return alc_ml_reply( false, 'Please enter a valid email address.', 400 );
	}
	// Bots fill in the hidden "website" box, or submit the instant the page loads: pretend it worked.
	$elapsed = (float) $req->get_param( 't' ); // milliseconds between the form appearing and being sent
	if ( '' !== trim( (string) $req->get_param( 'website' ) ) || ( $elapsed > 0 && $elapsed < 1000 ) ) {
		return alc_ml_reply( true, alc_ml_thanks() );
	}
	// No more than 10 sign-ups every 10 minutes from one connection
	$ip  = isset( $_SERVER['REMOTE_ADDR'] ) ? sanitize_text_field( wp_unslash( $_SERVER['REMOTE_ADDR'] ) ) : '';
	$key = 'alc_ml_rl_' . md5( $ip . wp_salt() );
	$n   = (int) get_transient( $key );
	if ( $n >= 10 ) {
		return alc_ml_reply( false, 'Too many sign-ups from this connection. Please try again later.', 429 );
	}
	set_transient( $key, $n + 1, 10 * MINUTE_IN_SECONDS );

	if ( ! alc_ml_ready() ) {
		return alc_ml_reply( false, 'Sorry, sign-ups aren’t switched on just yet. Please check back soon!', 503 );
	}
	$body  = array( 'email' => $email );
	$group = (string) get_option( 'alc_ml_group', '' );
	if ( '' !== $group ) {
		$body['groups'] = array( $group );
	}
	$source = sanitize_text_field( (string) $req->get_param( 'source' ) );
	/** Lets a developer add MailerLite fields, e.g. the sign-up source, once that field exists in MailerLite. */
	$body = apply_filters( 'alc_mailerlite_subscriber', $body, $source );

	list( $code, $out ) = alc_ml_request( 'POST', 'subscribers', $body );
	if ( 200 === $code || 201 === $code ) {
		update_option( 'alc_ml_last_ok', time(), false );
		return alc_ml_reply( true, alc_ml_thanks() );
	}
	if ( 422 === $code ) {
		return alc_ml_reply( false, 'MailerLite couldn’t accept that email address. Please check it and try again.', 400 );
	}
	update_option( 'alc_ml_last_error', array( 'time' => time(), 'code' => $code, 'message' => is_array( $out ) ? sanitize_text_field( $out['message'] ?? '' ) : sanitize_text_field( (string) $out ) ), false );
	return alc_ml_reply( false, 'Sorry, something went wrong signing you up. Please try again in a moment.', 502 );
}

function alc_ml_thanks() {
	$t = trim( (string) get_option( 'alc_ml_thanks', '' ) );
	return '' !== $t ? $t : 'You’re on the list! If an email arrives asking you to confirm, just tap the button inside.';
}

/* ---------------------------------------------------------------- Settings → Newsletter (MailerLite) */
add_action( 'admin_menu', function () {
	add_options_page( 'Newsletter (MailerLite)', 'Newsletter (MailerLite)', 'manage_options', 'alc-newsletter', 'alc_ml_settings_page' );
} );

function alc_ml_settings_page() {
	if ( ! current_user_can( 'manage_options' ) ) {
		return;
	}
	$msg = '';
	if ( isset( $_POST['alc_ml_nonce'] ) && wp_verify_nonce( sanitize_text_field( wp_unslash( $_POST['alc_ml_nonce'] ) ), 'alc_ml' ) ) {
		$token = trim( sanitize_text_field( wp_unslash( $_POST['alc_ml_token'] ?? '' ) ) );
		if ( ! empty( $_POST['alc_ml_forget'] ) ) {
			delete_option( 'alc_ml_token' );
			delete_option( 'alc_ml_group' );
			$msg = 'The MailerLite connection has been removed.';
		} elseif ( '' !== $token ) {
			list( $code ) = alc_ml_request( 'GET', 'groups?limit=1', null, $token );
			if ( 200 === $code ) {
				update_option( 'alc_ml_token', $token, false );
				$msg = 'Connected to MailerLite! Now choose the group new subscribers should join, then save.';
			} else {
				$msg = 'MailerLite didn’t accept that token (' . ( $code ? 'error ' . $code : 'couldn’t connect' ) . '). Please copy it again and paste it in.';
			}
		}
		if ( isset( $_POST['alc_ml_group'] ) && empty( $_POST['alc_ml_forget'] ) ) {
			update_option( 'alc_ml_group', preg_replace( '/[^0-9]/', '', sanitize_text_field( wp_unslash( $_POST['alc_ml_group'] ) ) ), false );
		}
		if ( isset( $_POST['alc_ml_thanks'] ) ) {
			update_option( 'alc_ml_thanks', sanitize_textarea_field( wp_unslash( $_POST['alc_ml_thanks'] ) ), false );
		}
		delete_transient( 'alc_ml_groups' );
		$msg = $msg ? $msg : 'Saved!';
	}
	$ready  = alc_ml_ready();
	$groups = $ready ? alc_ml_groups( true ) : array();
	$group  = (string) get_option( 'alc_ml_group', '' );
	$err    = get_option( 'alc_ml_last_error' );
	?>
	<div class="wrap alc-settings">
		<h1>Newsletter (MailerLite)</h1>
		<?php if ( $msg ) : ?><div class="notice notice-info"><p><?php echo esc_html( $msg ); ?></p></div><?php endif; ?>
		<p class="alc-help" style="max-width:720px">Every sign-up box on your website (homepage, footer and recipe pages) adds people straight to your MailerLite list.</p>

		<form method="post" style="max-width:720px">
			<?php wp_nonce_field( 'alc_ml', 'alc_ml_nonce' ); ?>
			<h2>1. Connect your MailerLite account</h2>
			<?php if ( $ready ) : ?>
				<p class="alc-ok">✔ Connected to MailerLite.<?php echo defined( 'ALC_MAILERLITE_TOKEN' ) ? ' (The token is set in wp-config.php.)' : ''; ?></p>
				<?php if ( null === $groups ) : ?><p class="alc-tip">MailerLite isn’t answering right now, so your groups can’t be listed. Sign-ups will still be tried; check back later.</p><?php endif; ?>
			<?php else : ?>
				<ol class="alc-steps">
					<li>Log in to <strong>MailerLite</strong> and go to <strong>Integrations → API</strong>.</li>
					<li>Click <strong>Generate new token</strong>, call it “Website” and copy it.</li>
					<li>Paste it below and click <strong>Save</strong>.</li>
				</ol>
			<?php endif; ?>
			<?php if ( ! defined( 'ALC_MAILERLITE_TOKEN' ) ) : ?>
				<label class="alc-label" for="alc_ml_token"><?php echo $ready ? 'Replace the API token (optional)' : 'MailerLite API token'; ?></label>
				<input type="password" id="alc_ml_token" name="alc_ml_token" class="regular-text" autocomplete="off" placeholder="<?php echo $ready ? '•••••••• (saved – leave blank to keep it)' : 'Paste your token here'; ?>" style="width:100%">
				<p class="alc-help">Keep this token private: it’s like a password for your mailing list. It’s stored safely in WordPress and never shown on your website.</p>
			<?php endif; ?>

			<?php if ( $ready ) : ?>
				<h2>2. Which group should new subscribers join?</h2>
				<?php if ( $groups ) : ?>
					<select name="alc_ml_group" id="alc_ml_group">
						<option value="">— No group (just add them to my subscribers) —</option>
						<?php foreach ( $groups as $id => $name ) : ?>
							<option value="<?php echo esc_attr( $id ); ?>" <?php selected( $group, (string) $id ); ?>><?php echo esc_html( $name ); ?></option>
						<?php endforeach; ?>
					</select>
				<?php else : ?>
					<input type="text" name="alc_ml_group" value="<?php echo esc_attr( $group ); ?>" placeholder="Group ID, e.g. 123456789" class="regular-text">
					<p class="alc-help">No groups found yet. In MailerLite go to <strong>Subscribers → Groups</strong>, create one (e.g. “Website sign-ups”), then reload this page.</p>
				<?php endif; ?>

				<h2>3. Thank-you message</h2>
				<textarea name="alc_ml_thanks" rows="2" style="width:100%" placeholder="<?php echo esc_attr( alc_ml_thanks() ); ?>"><?php echo esc_textarea( (string) get_option( 'alc_ml_thanks', '' ) ); ?></textarea>
				<p class="alc-help">Shown after someone signs up. If you turn on <strong>double opt-in</strong> in MailerLite (recommended), mention that they need to confirm by email.</p>
			<?php endif; ?>

			<p><button class="button button-primary button-hero" type="submit">Save</button>
			<?php if ( $ready && ! defined( 'ALC_MAILERLITE_TOKEN' ) ) : ?>
				<button class="button" type="submit" name="alc_ml_forget" value="1" onclick="return confirm('Disconnect MailerLite? Sign-up boxes will stop working until you connect again.')">Disconnect</button>
			<?php endif; ?></p>
		</form>

		<?php if ( $ready && $err && ! empty( $err['time'] ) && $err['time'] >= (int) get_option( 'alc_ml_last_ok', 0 ) ) : ?>
			<div class="notice notice-warning inline"><p><strong>Last sign-up problem</strong> (<?php echo esc_html( wp_date( 'j M Y, H:i', $err['time'] ) ); ?>): MailerLite replied <?php echo esc_html( $err['code'] ? 'with error ' . $err['code'] : 'with no answer' ); ?><?php echo $err['message'] ? ': ' . esc_html( $err['message'] ) : ''; ?>. If this keeps happening, try pasting a new API token.</p></div>
		<?php endif; ?>

		<h2>Good to know</h2>
		<ul class="ul-disc">
			<li><strong>Double opt-in:</strong> in MailerLite, go to <strong>Account settings → Subscribe settings</strong> and turn on double opt-in for API and integrations. New subscribers then get an email asking them to confirm, which keeps your list clean.</li>
			<li><strong>Already using a MailerLite form?</strong> You can still paste MailerLite’s own form code in Appearance → Customise → Newsletter sign-up; it replaces the homepage box.</li>
			<li>Your privacy policy already explains that sign-ups are stored with MailerLite.</li>
		</ul>
	</div>
	<?php
}

/** A gentle reminder on the dashboard until MailerLite is connected. */
add_action( 'admin_notices', function () {
	$screen = get_current_screen();
	if ( alc_ml_ready() || ! current_user_can( 'manage_options' ) || ! $screen || 'dashboard' !== $screen->id ) {
		return;
	}
	echo '<div class="notice notice-info"><p>💌 <strong>Connect your newsletter:</strong> sign-up boxes on your website need your MailerLite account. <a href="' . esc_url( admin_url( 'options-general.php?page=alc-newsletter' ) ) . '">Connect MailerLite →</a></p></div>';
} );
