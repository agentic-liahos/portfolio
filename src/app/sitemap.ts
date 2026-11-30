import type { MetadataRoute } from "next";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://agentic-liahos.netlify.app";
  const lastModified = new Date("2026-11-30");

  return [
    { url: base, lastModified, changeFrequency: "weekly", priority: 1.0 },
    { url: `${base}/work/sahara`, lastModified, changeFrequency: "monthly", priority: 0.9 },
    { url: `${base}/work/biteops`, lastModified, changeFrequency: "monthly", priority: 0.9 },
    { url: `${base}/work/finsight-ai`, lastModified, changeFrequency: "monthly", priority: 0.9 },
    { url: `${base}/work/metrocast`, lastModified, changeFrequency: "monthly", priority: 0.9 },
    { url: `${base}/work/ops-automation`, lastModified, changeFrequency: "monthly", priority: 0.9 },
  ];
}
