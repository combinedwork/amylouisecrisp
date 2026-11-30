<?php
/**
 * The About Me page (address /about/). Amy edits the words and photos in Pages → About Me.
 * The "Get to know me" cards, recipe picker, social cards and photo viewer are added by about.js.
 */
if ( ! defined( 'ABSPATH' ) ) { exit; }
get_header();
while ( have_posts() ) : the_post(); ?>
  <section class="page-body about-page">
    <div class="wrap entry-content">
      <div class="crumbs"><a href="<?php echo esc_url( home_url( '/' ) ); ?>">Home</a> / <span><?php the_title(); ?></span></div>
      <?php
      // The page needs one main heading: Amy's own "Hi, I'm Amy!" if she kept it, otherwise the page title
      if ( ! preg_match( '/<h1[\s>]/', get_the_content() ) ) {
      	printf( '<h1 class="about-title">%s</h1>', esc_html( get_the_title() ) );
      }
      the_content();
      ?>
    </div>
  </section>
<?php endwhile;
get_footer();
