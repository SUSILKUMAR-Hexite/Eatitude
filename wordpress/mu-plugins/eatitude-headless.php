<?php
/**
 * Plugin Name: Eatitude Headless SEO Guard
 * Description: Keeps wp-headless-cms.eatitude.com out of search results. Redirects public
 *              front-end URLs to eatitude.com, sends noindex on everything else, disables
 *              backend sitemaps and hides the public user list.
 * Version:     1.0.0
 *
 * Install: copy this file to wp-content/mu-plugins/ on the WordPress server.
 * Must-use plugins load automatically; there is nothing to activate.
 *
 * Not affected: /wp-admin, /wp-login.php, /graphql, the REST API (except the users list
 * for logged-out visitors), and files under /wp-content/uploads, which the Next.js site uses.
 */

if (!defined('ABSPATH')) {
    exit;
}

const EATITUDE_FRONTEND = 'https://eatitude.com';

/**
 * 1. Redirect every public front-end URL to the matching page on eatitude.com.
 *    template_redirect only fires for theme-rendered requests, so admin, GraphQL,
 *    REST, cron and AJAX requests are never redirected.
 */
add_action('template_redirect', function () {
    // Let logged-in editors preview drafts on the backend.
    if (is_user_logged_in() && (is_preview() || isset($_GET['preview']))) {
        return;
    }

    $target = EATITUDE_FRONTEND . '/';

    if (is_singular('post')) {
        $post   = get_queried_object();
        $target = EATITUDE_FRONTEND . '/blog/' . $post->ID . '/' . $post->post_name;
    } elseif (is_page() && !is_front_page()) {
        $path   = wp_make_link_relative(get_permalink());
        $target = EATITUDE_FRONTEND . untrailingslashit($path);
    } elseif (is_home() && !is_front_page()) {
        $target = EATITUDE_FRONTEND . '/blog';
    }

    wp_redirect($target, 301, 'Eatitude Headless');
    exit;
}, 0);

/**
 * 2. Ask search engines not to index anything the backend still serves
 *    (GraphQL and REST responses, login page, feeds).
 */
add_action('send_headers', function () {
    header('X-Robots-Tag: noindex, nofollow', true);
});
add_filter('wp_robots', function ($robots) {
    return ['noindex' => true, 'nofollow' => true];
}, 999);

/**
 * 3. Turn off backend sitemaps (WordPress core and Yoast). The only sitemap
 *    should be https://eatitude.com/sitemap.xml.
 */
add_filter('wp_sitemaps_enabled', '__return_false');
add_filter('wpseo_enable_xml_sitemap', '__return_false');

/**
 * 4. Hide the user list (/wp-json/wp/v2/users) from logged-out visitors,
 *    so author login names are not exposed.
 */
add_filter('rest_endpoints', function ($endpoints) {
    if (is_user_logged_in()) {
        return $endpoints;
    }
    foreach (array_keys($endpoints) as $route) {
        if (strpos($route, '/wp/v2/users') === 0) {
            unset($endpoints[$route]);
        }
    }
    return $endpoints;
});

/**
 * 5. Stop ?author=1 enumeration, which redirects to /author/<login>/.
 */
add_action('init', function () {
    if (!is_admin() && isset($_GET['author'])) {
        wp_redirect(EATITUDE_FRONTEND . '/', 301);
        exit;
    }
});

/**
 * 6. Remove WPGraphQL debug output from public responses.
 *    Also switch off "Enable GraphQL Debug Mode" and "Query Analyzer" under GraphQL > Settings.
 */
add_filter('graphql_debug_enabled', '__return_false');
