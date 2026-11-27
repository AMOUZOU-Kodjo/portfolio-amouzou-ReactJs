const patterns = {
  ogImage: /<meta property="og:image" content="[^"]*"\s*\/?>/,
  twitterImage: /<meta name="twitter:image" content="[^"]*"\s*\/?>/,
  ogUrl: /<meta property="og:url" content="[^"]*"\s*\/?>/,
};

export async function onRequest(context) {
  const response = await context.next();
  const contentType = response.headers.get("content-type") || "";

  if (!contentType.includes("text/html")) return response;

  const url = new URL(context.request.url);
  const pageUrl = `${url.origin}${url.pathname}`;
  let html = await response.text();

  html = html.replace(patterns.ogImage, `<meta property="og:image" content="${url.origin}/og-image.png" />`);
  html = html.replace(patterns.twitterImage, `<meta name="twitter:image" content="${url.origin}/og-image.png" />`);
  html = html.replace(patterns.ogUrl, `<meta property="og:url" content="${pageUrl}" />`);

  if (!html.includes('rel="canonical"')) {
    html = html.replace("</head>", `    <link rel="canonical" href="${pageUrl}" />\n  </head>`);
  }

  const headers = new Headers(response.headers);
  headers.delete("content-length");

  return new Response(html, {
    status: response.status,
    statusText: response.statusText,
    headers,
  });
}
