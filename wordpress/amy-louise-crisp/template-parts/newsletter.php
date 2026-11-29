<?php
/**
 * Newsletter sign-up box. Three sizes:
 *   section – the big box on the homepage (can be replaced with pasted MailerLite form code)
 *   recipe  – the box under each recipe
 *   footer  – the slim one at the bottom of every page
 * Sign-ups go to MailerLite (Settings → Newsletter (MailerLite)).
 */
if ( ! defined( 'ABSPATH' ) ) { exit; }
$variant = isset( $args['variant'] ) ? $args['variant'] : 'section';
$embed   = 'section' === $variant ? trim( (string) alc_mod( 'news_embed' ) ) : '';
$privacy = function_exists( 'alc_privacy_url' ) ? alc_privacy_url() : get_privacy_policy_url();
$form    = function ( $id, $source, $button ) {
	?>
	<form class="news-form" data-source="<?php echo esc_attr( $source ); ?>" novalidate>
		<label class="sr-only" for="<?php echo esc_attr( $id ); ?>">Email address</label>
		<input type="email" id="<?php echo esc_attr( $id ); ?>" name="email" placeholder="Your email address" autocomplete="email" required>
		<input type="text" name="website" class="hp" tabindex="-1" autocomplete="off" aria-hidden="true">
		<button class="btn" type="submit"><?php echo esc_html( $button ); ?></button>
		<div class="err" role="alert"></div>
	</form>
	<?php
};
$small = function ( $text ) use ( $privacy ) {
	echo '<small>' . esc_html( $text ) . ( $privacy ? ' <a href="' . esc_url( $privacy ) . '">Privacy policy</a>' : '' ) . '</small>';
};

if ( 'footer' === $variant ) : ?>
    <div class="foot-news" id="<?php echo is_front_page() ? 'footer-newsletter' : 'newsletter'; ?>">
      <div>
        <h2 class="foot-h"><?php echo esc_html( alc_mod( 'news_foot_heading' ) ); ?></h2>
        <p><?php echo esc_html( alc_mod( 'news_foot_text' ) ); ?></p>
      </div>
      <div class="news-slot"><?php $form( 'footEmail', 'Footer', 'Sign up' ); $small( 'Unsubscribe anytime.' ); ?></div>
    </div>
<?php elseif ( 'recipe' === $variant ) : ?>
      <div class="news news--inline reveal" id="recipe-newsletter">
        <div>
          <span class="eyebrow"><?php echo esc_html( alc_mod( 'news_recipe_eyebrow' ) ); ?></span>
          <h2><?php echo esc_html( alc_mod( 'news_recipe_heading' ) ); ?></h2>
          <p><?php echo esc_html( alc_mod( 'news_recipe_text' ) ); ?></p>
        </div>
        <div class="news-slot"><?php $form( 'recEmail', 'Recipe page', 'Sign me up' ); $small( (string) alc_mod( 'news_small' ) ); ?></div>
      </div>
<?php else : ?>
<section id="newsletter">
  <div class="wrap">
    <div class="news reveal">
      <div>
        <?php if ( alc_mod( 'news_eyebrow' ) ) : ?><span class="eyebrow"><?php echo esc_html( alc_mod( 'news_eyebrow' ) ); ?></span><?php endif; ?>
        <h2><?php echo esc_html( alc_mod( 'news_heading' ) ); ?></h2>
        <p><?php echo esc_html( alc_mod( 'news_text' ) ); ?></p>
      </div>
      <div class="news-slot<?php echo $embed ? ' news-embed' : ''; ?>">
        <?php if ( $embed ) : ?>
          <?php echo do_shortcode( $embed ); // phpcs:ignore WordPress.Security.EscapeOutput -- form code pasted by the site owner ?>
          <?php if ( alc_mod( 'news_small' ) ) : ?><small><?php echo esc_html( alc_mod( 'news_small' ) ); ?></small><?php endif; ?>
        <?php else : ?>
          <?php $form( 'nlEmail', 'Homepage', 'Sign me up' ); $small( (string) alc_mod( 'news_small' ) ); ?>
        <?php endif; ?>
      </div>
    </div>
  </div>
</section>
<?php endif; ?>
