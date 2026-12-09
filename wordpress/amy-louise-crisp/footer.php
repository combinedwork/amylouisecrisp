<?php
if ( ! defined( 'ABSPATH' ) ) { exit; }
echo '<div class="wrap">'; alc_ad( 'above_footer' ); echo '</div>';
$amazon  = alc_mod( 'alc_amazon' );
$biz     = trim( (string) alc_mod( 'biz_email' ) );
$privacy = function_exists( 'alc_privacy_url' ) ? alc_privacy_url() : get_privacy_policy_url();
?>
</main>
<?php if ( alc_mod( 'tagline_band' ) ) : ?>
<div class="tagline-band" role="presentation"><p><?php echo esc_html( alc_mod( 'tagline_band' ) ); ?></p></div>
<?php endif; ?>
<footer>
  <div class="wrap">
    <?php get_template_part( 'template-parts/newsletter', null, array( 'variant' => 'footer' ) ); ?>
    <div class="foot">
      <div>
        <?php if ( alc_mod( 'footer_logo' ) ) : ?>
          <a href="<?php echo esc_url( home_url( '/' ) ); ?>" class="brand brand-logo brand-logo--full"><img src="<?php echo esc_url( alc_mod( 'footer_logo' ) ); ?>" alt="<?php echo esc_attr( get_bloginfo( 'name' ) ); ?>" loading="lazy"></a>
        <?php else : ?>
          <a href="<?php echo esc_url( home_url( '/' ) ); ?>" class="brand"><span class="name"><?php bloginfo( 'name' ); ?></span><span class="tag"><?php bloginfo( 'description' ); ?></span></a>
        <?php endif; ?>
        <div class="socials"><?php echo alc_social_links(); // phpcs:ignore WordPress.Security.EscapeOutput -- escaped in alc_social_links() ?></div>
        <?php if ( $amazon ) : ?>
          <a class="shop-link" href="<?php echo esc_url( $amazon ); ?>" target="_blank" rel="noopener sponsored"><?php echo alc_icon( 'amazon' ); // phpcs:ignore ?><span><?php echo esc_html( alc_mod( 'amazon_label' ) ); ?><small>My Amazon Storefront ↗</small></span></a>
        <?php endif; ?>
      </div>
      <div><h2 class="foot-h">Recipes</h2><ul data-cat-links></ul></div>
      <div><h2 class="foot-h">More</h2><?php wp_nav_menu( array( 'theme_location' => 'footer', 'container' => false, 'items_wrap' => '<ul>%3$s</ul>', 'fallback_cb' => 'alc_footer_fallback', 'depth' => 1 ) ); ?>
        <?php if ( $biz ) : ?><p class="foot-biz"><b>Brand partnerships &amp; business enquiries</b><?php echo esc_html( alc_mod( 'biz_text_short' ) ); ?> <a href="mailto:<?php echo esc_attr( antispambot( $biz ) ); ?>"><?php echo esc_html( antispambot( $biz ) ); ?></a></p><?php endif; ?>
      </div>
    </div>
    <div class="legal">© <?php echo esc_html( gmdate( 'Y' ) ); ?> <?php bloginfo( 'name' ); ?> · <a href="<?php echo esc_url( $privacy ); ?>">Privacy &amp; cookies</a> · <a href="#cookie-settings" data-cookie-settings>Cookie settings</a> · Photography by <a href="https://www.sianrichardson.co.uk" target="_blank" rel="noopener">Sian Richardson</a> · Website designed &amp; built by <a href="https://www.danvilledesignstudio.com" target="_blank" rel="noopener">Danville Design Studio</a><?php if ( $amazon && alc_mod( 'amazon_disclosure' ) ) : ?><span class="disclosure"><?php echo esc_html( alc_mod( 'amazon_disclosure' ) ); ?></span><?php endif; ?></div>
  </div>
</footer>
<?php wp_footer(); ?>
</body>
</html>
