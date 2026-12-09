<?php
/**
 * One recipe: Amy's introduction, the recipe card (Cook Mode, video, tips), her notes from the
 * editor (substitutions, freezing, FAQs…), "Made this? Tag me" and a newsletter sign-up.
 * The text below is also what Google and visitors without JavaScript see.
 */
if ( ! defined( 'ABSPATH' ) ) { exit; }
get_header();
the_post();
$terms = get_the_terms( get_the_ID(), 'recipe_collection' );
$first = $terms && ! is_wp_error( $terms ) ? $terms[0] : null;
$r     = function_exists( 'alc_recipe_data' ) ? alc_recipe_data( get_the_ID() ) : null;
$intro = $r && $r['intro'] ? $r['intro'] : ( $r && $r['summary'] ? array( $r['summary'] ) : array() );
?>
  <div class="recipe-top">
    <div class="wrap crumbs" id="crumbs"><a href="<?php echo esc_url( home_url( '/' ) ); ?>">Home</a> / <a href="<?php echo esc_url( alc_recipes_url() ); ?>">Recipes</a><?php if ( $first ) : ?> / <a href="<?php echo esc_url( alc_recipes_url( $first->slug ) ); ?>"><?php echo esc_html( $first->name ); ?></a><?php endif; ?> / <span><?php the_title(); ?></span></div>
  </div>

  <section class="rec-head" id="recHead">
    <div class="wrap rec-head-inner">
      <h1><?php the_title(); ?></h1>
      <div class="rec-intro"><?php foreach ( $intro as $p ) : ?><p><?php echo esc_html( $p ); ?></p><?php endforeach; ?></div>
      <div class="rec-head-actions"><a href="#recipe" class="btn jump-btn">Jump to recipe</a></div>
      <?php if ( $r && $r['tags'] ) : ?><ul class="tag-chips"><?php foreach ( $r['tags'] as $t ) : ?><li><a href="<?php echo esc_url( alc_recipes_url( 'tag=' . sanitize_title( $t ) ) ); ?>"><?php echo esc_html( $t ); ?></a></li><?php endforeach; ?></ul><?php endif; ?>
    </div>
  </section>

  <section class="featured recipe-page" id="recipe">
    <div class="wrap recipe-static">
      <?php if ( $r ) : ?>
        <h2>Recipe: <?php the_title(); ?></h2>
        <?php if ( $r['image'] ) : ?><img src="<?php echo esc_url( $r['image'] ); ?>" alt="<?php the_title_attribute(); ?>" style="max-width:520px;border-radius:10px"><?php endif; ?>
        <p><?php echo esc_html( $r['summary'] ); ?></p>
        <p>Prep <?php echo esc_html( $r['prepLabel'] ? $r['prepLabel'] : $r['prep'] . ' mins' ); ?> · Cook <?php echo esc_html( $r['cookLabel'] ? $r['cookLabel'] : $r['cook'] . ' mins' ); ?> · <?php echo esc_html( $r['servesUnit'] ? 'Makes ' . ( $r['servesLabel'] ? $r['servesLabel'] : $r['serves'] ) . ' ' . $r['servesUnit'] : 'Serves ' . ( $r['servesLabel'] ? $r['servesLabel'] : $r['serves'] ) ); ?></p>
        <h3>Ingredients</h3>
        <?php foreach ( $r['ingredients'] as $g ) : ?>
          <?php if ( $g['group'] ) : ?><h4><?php echo esc_html( $g['group'] ); ?></h4><?php endif; ?>
          <ul><?php foreach ( $g['items'] as $it ) : ?><li><?php echo esc_html( alc_ingredient_text( $it ) ); ?></li><?php endforeach; ?></ul>
        <?php endforeach; ?>
        <h3>Method</h3>
        <ol><?php foreach ( $r['method'] as $s ) : ?><li><?php echo esc_html( $s ); ?></li><?php endforeach; ?></ol>
        <?php if ( $r['tips'] ) : ?><h3>Recipe tips</h3><?php foreach ( $r['tips'] as $t ) : ?><p><strong><?php echo esc_html( $t[0] ); ?>:</strong> <?php echo esc_html( $t[1] ); ?></p><?php endforeach; ?><?php endif; ?>
      <?php endif; ?>
    </div>
  </section>

  <section class="rec-notes">
    <div class="wrap rec-notes-inner">
      <div class="glance reveal" id="glance"></div>
      <div class="recipe-article" id="article"><?php the_content(); ?></div>

      <?php $social = alc_social_links(); if ( $social ) : ?>
      <div class="tag-me reveal">
        <div>
          <span class="eyebrow"><?php echo esc_html( alc_mod( 'tagme_eyebrow' ) ); ?></span>
          <h2><?php echo esc_html( alc_mod( 'tagme_heading' ) ); ?></h2>
          <p><?php echo esc_html( alc_mod( 'tagme_text' ) ); ?></p>
        </div>
        <div class="socials"><?php echo $social; // phpcs:ignore WordPress.Security.EscapeOutput -- built and escaped in alc_social_links() ?></div>
      </div>
      <?php endif; ?>

      <?php get_template_part( 'template-parts/newsletter', null, array( 'variant' => 'recipe' ) ); ?>
    </div>
  </section>

  <div class="wrap"><?php alc_ad( 'recipe_after' ); ?></div>

  <section id="more">
    <div class="wrap">
      <div class="sec-head reveal"><div><span class="eyebrow">You might also like</span><h2 id="moreTitle">More recipes</h2></div><a href="<?php echo esc_url( alc_recipes_url() ); ?>" class="more" id="moreLink">See all →</a></div>
      <div class="grid" id="moreGrid"></div>
    </div>
  </section>
  <div class="wrap"><?php alc_ad( 'recipe_more' ); ?></div>
<?php
get_footer();
