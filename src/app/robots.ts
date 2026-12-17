import type { MetadataRoute } from "next";

const siteUrl = "https://mauliinterior-stores-web.vercel.app";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: "*", allow: "/" },
      {
        userAgent: [
          "OAI-SearchBot", "ChatGPT-User", "GPTBot",
          "PerplexityBot", "Perplexity-User",
          "Claude-SearchBot", "Claude-User", "ClaudeBot",
          "Google-Extended", "CCBot", "Applebot-Extended",
          "meta-externalagent",
        ],
        allow: "/",
      },
    ],
    sitemap: `${siteUrl}/sitemap.xml`,
  };
}
