import { describe, expect, it } from "vitest";
import { clients, officialPartners, partnerBrands, siteConfig } from "./site";
import { services } from "./services";

describe("contenido del sitio", () => {
  it("define las cuatro áreas de servicio con slugs únicos", () => {
    const slugs = services.map((service) => service.slug);
    expect(slugs).toHaveLength(4);
    expect(new Set(slugs).size).toBe(4);
    expect(slugs).toEqual([
      "electrica",
      "mecanica-piping",
      "metalmecanica",
      "tecnologia-innovacion",
    ]);
  });

  it("cada servicio tiene capacidades, alcance y metadatos", () => {
    for (const service of services) {
      expect(service.capabilities.length).toBeGreaterThanOrEqual(3);
      expect(service.scope.length).toBeGreaterThanOrEqual(5);
      expect(service.seoTitle.length).toBeGreaterThan(3);
      expect(service.seoDescription.length).toBeGreaterThan(30);
      expect(service.image.startsWith("/images/")).toBe(true);
    }
  });

  it("los logos de clientes y partners están definidos", () => {
    expect(clients.length).toBeGreaterThanOrEqual(10);
    expect(officialPartners.map((partner) => partner.name)).toEqual([
      "Rockwell Automation",
      "AVEVA",
      "Schmersal",
    ]);
    expect(partnerBrands.length).toBeGreaterThanOrEqual(8);
    for (const item of [...clients, ...officialPartners, ...partnerBrands]) {
      expect(item.logo.startsWith("/images/")).toBe(true);
    }
  });

  it("mantiene los datos de contacto confirmados", () => {
    expect(siteConfig.email).toBe("genesis@genesismi.cl");
    expect(siteConfig.phonePrimary).toBe("(+56) 2 23594487");
    expect(siteConfig.phoneSecondary).toBe("(+56) 2 23594490");
    expect(siteConfig.address.street).toBe("Av. Departamental 637");
    expect(siteConfig.address.city).toBe("San Miguel");
  });
});
