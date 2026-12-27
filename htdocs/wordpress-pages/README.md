# WordPress static export for Cloudflare Pages

This folder is the publish directory for a static export of the WordPress site.
Copy the exported site files here, including its `index.html` at this folder's
root. Do not copy the WordPress PHP installation or database into this folder.

In Cloudflare Pages, connect this GitHub repository and use these build settings:

- Build command: leave blank
- Build output directory: `htdocs/wordpress-pages`

The live WordPress installation remains separate. Pages serves only static files;
WordPress features that require PHP or a database will not run here.
