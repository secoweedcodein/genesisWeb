import { describe, expect, it } from "vitest";
import {
  buildContactMailto,
  contactSchema,
  type ContactPayload,
} from "./contact-schema";

const validPayload: ContactPayload & { acepto: boolean; website?: string } = {
  nombre: "María Pérez",
  empresa: "Planta Industrial SpA",
  email: "maria@planta.cl",
  telefono: "+56 9 1234 5678",
  servicio: "Área Eléctrica",
  mensaje: "Necesitamos evaluar una ampliación de tableros y control.",
  acepto: true,
  website: "",
};

describe("contactSchema", () => {
  it("acepta una consulta completa y válida", () => {
    const result = contactSchema.safeParse(validPayload);
    expect(result.success).toBe(true);
  });

  it("rechaza un correo inválido", () => {
    const result = contactSchema.safeParse({ ...validPayload, email: "correo-invalido" });
    expect(result.success).toBe(false);
    if (!result.success) {
      expect(result.error.flatten().fieldErrors.email).toBeTruthy();
    }
  });

  it("rechaza un mensaje demasiado corto", () => {
    const result = contactSchema.safeParse({ ...validPayload, mensaje: "Hola" });
    expect(result.success).toBe(false);
    if (!result.success) {
      expect(result.error.flatten().fieldErrors.mensaje).toBeTruthy();
    }
  });

  it("exige autorizar el tratamiento de datos", () => {
    const result = contactSchema.safeParse({ ...validPayload, acepto: false });
    expect(result.success).toBe(false);
    if (!result.success) {
      expect(result.error.flatten().fieldErrors.acepto).toBeTruthy();
    }
  });

  it("rechaza el honeypot cuando contiene texto", () => {
    const result = contactSchema.safeParse({ ...validPayload, website: "https://spam.example" });
    expect(result.success).toBe(false);
  });

  it("recorta espacios de los campos de texto", () => {
    const result = contactSchema.safeParse({
      ...validPayload,
      nombre: "  María Pérez  ",
      empresa: "  Planta Industrial SpA  ",
    });
    expect(result.success).toBe(true);
    if (result.success) {
      expect(result.data.nombre).toBe("María Pérez");
      expect(result.data.empresa).toBe("Planta Industrial SpA");
    }
  });
});

describe("buildContactMailto", () => {
  it("construye un enlace mailto con asunto y cuerpo codificados", () => {
    const url = buildContactMailto(validPayload);
    expect(url.startsWith("mailto:genesis@genesismi.cl?subject=")).toBe(true);
    expect(url).toContain(encodeURIComponent("Consulta web — Área Eléctrica"));
    expect(url).toContain(encodeURIComponent("María Pérez"));
    expect(url).toContain(encodeURIComponent("Planta Industrial SpA"));
  });

  it("indica cuando no se informa teléfono", () => {
    const url = buildContactMailto({ ...validPayload, telefono: "" });
    expect(url).toContain(encodeURIComponent("Teléfono: No informado"));
  });
});
