import fs from "fs"
import path from "path"

const BASE_URL = "https://carportal.example.com"

const routes = ["/", "/search", "/compare", "/admin"]

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${routes
  .map(
    (route) => `  <url>
    <loc>${BASE_URL}${route}</loc>
    <lastmod>${new Date().toISOString()}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.8</priority>
  </url>`,
  )
  .join("\n")}
</urlset>`

fs.writeFileSync(path.join("public", "sitemap.xml"), sitemap)
console.log("✅ Sitemap generated at public/sitemap.xml")
