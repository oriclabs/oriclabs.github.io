// Every page except the 404, at the address Cloudflare Pages serves it.
const pages = Object.keys(import.meta.glob('./*.astro'))
    .map((file) => file.slice(2, -'.astro'.length))
    .filter((name) => name !== '404')
    .sort((a, b) => (a === 'index' ? -1 : b === 'index' ? 1 : a.localeCompare(b)));

export function GET({ site }: { site: URL }) {
    const urls = pages
        .map((name) => `  <url><loc>${new URL(name === 'index' ? '/' : `/${name}`, site)}</loc></url>`)
        .join('\n');
    const body = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
    return new Response(body, { headers: { 'Content-Type': 'application/xml' } });
}
