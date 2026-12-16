import type { MetadataRoute } from "next";
import { services } from "@/content/services";
import { siteConfig } from "@/content/site";

const baseUrl = siteConfig.url.replace(/\/$/, "");

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  const staticRoutes: Array<{
    path: string;
    priority: number;
    changeFrequency: "monthly" | "yearly";
  }> = [
    { path: "", priority: 1, changeFrequency: "monthly" },
    { path: "/nosotros", priority: 0.8, changeFrequency: "monthly" },
    { path: "/servicios", priority: 0.9, changeFrequency: "monthly" },
    { path: "/proyectos", priority: 0.8, changeFrequency: "monthly" },
    { path: "/equipamiento", priority: 0.7, changeFrequency: "monthly" },
    { path: "/clientes", priority: 0.7, changeFrequency: "monthly" },
    { path: "/contacto", priority: 0.9, changeFrequency: "yearly" },
    { path: "/privacidad", priority: 0.2, changeFrequency: "yearly" },
  ];

  return [
    ...staticRoutes.map((route) => ({
      url: `${baseUrl}${route.path}`,
      lastModified,
      changeFrequency: route.changeFrequency,
      priority: route.priority,
    })),
    ...services.map((service) => ({
      url: `${baseUrl}/servicios/${service.slug}`,
      lastModified,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
  ];
}
