import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  images: {
    formats: ["image/avif", "image/webp"],
    deviceSizes: [360, 480, 640, 768, 1024, 1280, 1536, 1920],
    imageSizes: [64, 96, 128, 192, 256, 384],
  },
  async redirects() {
    return [
      { source: "/index.html", destination: "/", permanent: true },
      { source: "/index.php", destination: "/", permanent: true },
      { source: "/index.php/portfolio/:slug*", destination: "/proyectos", permanent: true },
      { source: "/index.php/portfolio_cat/:slug*", destination: "/proyectos", permanent: true },
      { source: "/index.php/proyectos-realizados/:slug*", destination: "/proyectos", permanent: true },
      { source: "/index.php/portfolio/:slug*/", destination: "/proyectos", permanent: true },
      { source: "/index.php/electricidad", destination: "/servicios/electrica", permanent: true },
      { source: "/index.php/mecanica", destination: "/servicios/mecanica-piping", permanent: true },
      {
        source: "/index.php/fabricacion-de-equipos",
        destination: "/servicios/metalmecanica",
        permanent: true,
      },
      { source: "/index.php/partner-integrator", destination: "/clientes#partners", permanent: true },
      { source: "/index.php/clientes", destination: "/clientes", permanent: true },
      { source: "/index.php/nosotros", destination: "/nosotros", permanent: true },
      { source: "/index.php/cotizar", destination: "/contacto#cotizar", permanent: true },
      { source: "/index.php/contacto", destination: "/contacto", permanent: true },
      { source: "/index.php/areas", destination: "/servicios", permanent: true },
      { source: "/index.php/:slug", destination: "/", permanent: false },
    ];
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=(self), payment=()",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
