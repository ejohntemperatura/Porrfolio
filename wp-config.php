<?php
/**
 * The base configuration for WordPress
 *
 * The wp-config.php creation script uses this file during the installation.
 * You don't have to use the website, you can copy this file to "wp-config.php"
 * and fill in the values.
 *
 * This file contains the following configurations:
 *
 * * Database settings
 * * Secret keys
 * * Database table prefix
 * * ABSPATH
 *
 * @link https://developer.wordpress.org/advanced-administration/wordpress/wp-config/
 *
 * @package WordPress
 */

// ** Database settings - You can get this info from your web host ** //
/** The name of the database for WordPress */
define( 'DB_NAME', 'MyPortfolio' );

/** Database username */
define( 'DB_USER', 'root' );

/** Database password */
define( 'DB_PASSWORD', '' );

/** Database hostname */
define( 'DB_HOST', 'localhost' );

/** Database charset to use in creating database tables. */
define( 'DB_CHARSET', 'utf8mb4' );

/** The database collate type. Don't change this if in doubt. */
define( 'DB_COLLATE', '' );

/**#@+
 * Authentication unique keys and salts.
 *
 * Change these to different unique phrases! You can generate these using
 * the {@link https://api.wordpress.org/secret-key/1.1/salt/ WordPress.org secret-key service}.
 *
 * You can change these at any point in time to invalidate all existing cookies.
 * This will force all users to have to log in again.
 *
 * @since 2.6.0
 */
define( 'AUTH_KEY',         '[H:R!k&fkJsKFrf>h_z?7?)z#Xf3-jFy5x&nQ0Y_&|=1TQv]am-3:7>g5XPao $/' );
define( 'SECURE_AUTH_KEY',  'rTe3It+&.Y,ue+7&hVhv+2j<t*Y ca`l{kNr|np7W`y^TI{6#};(`q;&Of&l8{^s' );
define( 'LOGGED_IN_KEY',    'SM<=.IlYiu|?I!6ic{6!X/YC_Y(2[MRo-j^Acumg$xUR|8#6mCg#-0&<g2CYU9M#' );
define( 'NONCE_KEY',        'T^%dqbyBbojflgJ9E[?d9[]%TXnj3#@efFU%>P*96(aDV)?N+)K5qF8JP8EnV`Td' );
define( 'AUTH_SALT',        '>2!I>w5^Y<Z[SUtl|:^]7e$x1HedM{xRE=BvnY5D7MMz4k_Acbow<fv[^^avlhW_' );
define( 'SECURE_AUTH_SALT', '44x)I9nsS]P.OS9924_x!K@3W90T3/+5g_^hrqOh#1NJ0<*9F?CNB3D`loP6c7}4' );
define( 'LOGGED_IN_SALT',   'U-}v<zI[iUR3W}dussx/4ycyI*,pHSb%W{@RYEQ)]xQ*D:k>e*<r08;H]MXlfkeK' );
define( 'NONCE_SALT',       '7sTT[8yw&f m9v[?OJGx?l0C21pK%gf<6rlh~#yxJKf/HW#qd&Y>>PCP&*[o}ix:' );

/**#@-*/

/**
 * WordPress database table prefix.
 *
 * You can have multiple installations in one database if you give each
 * a unique prefix. Only numbers, letters, and underscores please!
 *
 * At the installation time, database tables are created with the specified prefix.
 * Changing this value after WordPress is installed will make your site think
 * it has not been installed.
 *
 * @link https://developer.wordpress.org/advanced-administration/wordpress/wp-config/#table-prefix
 */
$table_prefix = 'wp_';

/**
 * For developers: WordPress debugging mode.
 *
 * Change this to true to enable the display of notices during development.
 * It is strongly recommended that plugin and theme developers use WP_DEBUG
 * in their development environments.
 *
 * For information on other constants that can be used for debugging,
 * visit the documentation.
 *
 * @link https://developer.wordpress.org/advanced-administration/debug/debug-wordpress/
 */
define( 'WP_DEBUG', false );

/* Add any custom values between this line and the "stop editing" line. */



/* That's all, stop editing! Happy publishing. */

/** Absolute path to the WordPress directory. */
if ( ! defined( 'ABSPATH' ) ) {
	define( 'ABSPATH', __DIR__ . '/' );
}

/** Sets up WordPress vars and included files. */
require_once ABSPATH . 'wp-settings.php';
