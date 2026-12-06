import { defineConfig } from 'astro/config';

// Each page builds to a file of its own name (contact.astro -> contact.html),
// which Cloudflare Pages serves at /contact, the address the sitemap lists.
export default defineConfig({
    site: 'https://oriclabs.com',
    build: { format: 'file' },
    trailingSlash: 'never',
    devToolbar: { enabled: false },
});
