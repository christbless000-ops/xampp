# WordPress static export for Cloudflare Pages

The `files` subfolder is the publish directory for a static export of the
WordPress site. Copy the exported site files there, including its `index.html`
at the root of `files`. Do not copy the WordPress PHP installation or database.

In Cloudflare Pages, connect this GitHub repository and use these build settings:

- Build command: leave blank
- Build output directory: `htdocs/wordpress-pages/files`

The live WordPress installation remains separate. Pages serves only static
files; WordPress features that require PHP or a database will not run here.
Replace the placeholder `files/index.html` with the exported site's files.
