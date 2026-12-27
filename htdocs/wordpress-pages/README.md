# Static WordPress export for Cloudflare Pages

The `files` subfolder contains a static snapshot of the public WordPress
homepage and its local assets. It can be hosted independently of this PC,
XAMPP, Apache, or Nginx.

In Cloudflare Pages, connect this GitHub repository and use these settings:

- Production branch: `mgdcbvaservices_xammp`
- Build command: leave blank
- Build output directory: `htdocs/wordpress-pages/files`

This is static HTML, CSS, JavaScript, and media, not a running WordPress
installation. WordPress admin, PHP, database-backed features, and future content
changes are not included; regenerate and push the export after updating the
WordPress site. Do not copy `wp-config.php`, database files, or other secrets.

Deploy to the Pages `*.pages.dev` address first. To use the existing custom
domain, add it to the Pages project and replace its current Tunnel DNS route
with the Pages domain after verifying the Pages deployment.
