import { readFileSync } from "node:fs";
import { defineConfig } from "vite";
import type { Plugin } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

interface SiteContent {
  theme: string;
  title: string;
  description: string;
  socialDescription: string;
  url: string;
  ogImage: string;
  organization: {
    name: string;
    telephone: string;
    email: string;
    streetAddress: string;
    addressLocality: string;
    addressRegion: string;
    postalCode: string;
    addressCountry: string;
    opens: string;
    closes: string;
  };
}

const escapeHtml = (value: string) =>
  value
    .replaceAll("&", "&amp;")
    .replaceAll('"', "&quot;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");

function contentMetadataPlugin(): Plugin {
  return {
    name: "content-metadata",
    transformIndexHtml(html) {
      const site = JSON.parse(
        readFileSync(new URL("./src/content/site.json", import.meta.url), "utf8"),
      ) as SiteContent;
      const structuredData = {
        "@context": "https://schema.org",
        "@type": "LocalBusiness",
        name: site.organization.name,
        url: site.url,
        telephone: site.organization.telephone,
        email: site.organization.email,
        address: {
          "@type": "PostalAddress",
          streetAddress: site.organization.streetAddress,
          addressLocality: site.organization.addressLocality,
          addressRegion: site.organization.addressRegion,
          postalCode: site.organization.postalCode,
          addressCountry: site.organization.addressCountry,
        },
        openingHoursSpecification: {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: [
            "Monday",
            "Tuesday",
            "Wednesday",
            "Thursday",
            "Friday",
            "Saturday",
            "Sunday",
          ],
          opens: site.organization.opens,
          closes: site.organization.closes,
        },
      };

      const ogImageUrl = `${site.url.replace(/\/$/, "")}/${site.ogImage.replace(/^\//, "")}`;
      const metadata = [
        `<title>${escapeHtml(site.title)}</title>`,
        `<meta name="description" content="${escapeHtml(site.description)}" />`,
        `<link rel="canonical" href="${escapeHtml(site.url)}" />`,
        `<meta property="og:title" content="${escapeHtml(site.title)}" />`,
        `<meta property="og:description" content="${escapeHtml(site.socialDescription)}" />`,
        '<meta property="og:type" content="website" />',
        `<meta property="og:url" content="${escapeHtml(site.url)}" />`,
        `<meta property="og:image" content="${escapeHtml(ogImageUrl)}" />`,
        '<meta name="twitter:card" content="summary_large_image" />',
        `<meta name="twitter:title" content="${escapeHtml(site.title)}" />`,
        `<meta name="twitter:description" content="${escapeHtml(site.socialDescription)}" />`,
        `<meta name="twitter:image" content="${escapeHtml(ogImageUrl)}" />`,
        `<script type="application/ld+json">${JSON.stringify(structuredData).replaceAll("<", "\\u003c")}</script>`,
      ].join("\n  ");

      const htmlTag =
        site.theme === "dark" ? '<html lang="en" class="dark">' : '<html lang="en">';
      return html
        .replace(/<html[^>]*>/, htmlTag)
        .replace("</head>", `  ${metadata}\n</head>`);
    },
  };
}

export default defineConfig({
  plugins: [contentMetadataPlugin(), react(), tailwindcss()],
});
