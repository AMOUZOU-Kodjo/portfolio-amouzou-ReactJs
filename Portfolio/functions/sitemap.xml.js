export async function onRequestGet({ request }) {
  const origin = new URL(request.url).origin;
  const pages = [
    { path: "/", priority: "1.0" },
    { path: "/about", priority: "0.8" },
    { path: "/projects", priority: "0.8" },
    { path: "/cv", priority: "0.7" },
    { path: "/blog", priority: "0.6" },
    { path: "/contact", priority: "0.6" },
  ];

  const urls = pages
    .map(({ path, priority }) => `  <url><loc>${origin}${path}</loc><priority>${priority}</priority></url>`)
    .join("\n");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`;

  return new Response(xml, {
    headers: { "Content-Type": "application/xml; charset=UTF-8" },
  });
}
