export const dynamic = "force-static";

const BASE_URL = "https://louisphilipshahim.com";

const PUBLIC_ROUTES = [
  { path: "", priority: 1.0, changeFrequency: "monthly" },
  { path: "/about", priority: 0.8, changeFrequency: "monthly" },
  { path: "/portfolio", priority: 0.8, changeFrequency: "weekly" },
  { path: "/writing", priority: 0.8, changeFrequency: "weekly" },
  { path: "/reading", priority: 0.7, changeFrequency: "monthly" },
  { path: "/quotes", priority: 0.7, changeFrequency: "monthly" },
  { path: "/gcp-study-guides", priority: 0.8, changeFrequency: "monthly" },
  { path: "/slate", priority: 0.8, changeFrequency: "monthly" },
  { path: "/slate/support", priority: 0.6, changeFrequency: "monthly" },
  { path: "/slate/privacy", priority: 0.5, changeFrequency: "yearly" },
  { path: "/slate/terms", priority: 0.5, changeFrequency: "yearly" },
  { path: "/contact", priority: 0.6, changeFrequency: "yearly" },
];

export default function sitemap() {
  const lastModified = new Date();
  return PUBLIC_ROUTES.map(({ path, priority, changeFrequency }) => ({
    url: `${BASE_URL}${path}`,
    lastModified,
    changeFrequency,
    priority,
  }));
}
