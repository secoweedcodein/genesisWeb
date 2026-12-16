import { z } from "zod";

export const contactSchema = z.object({
  nombre: z
    .string()
    .trim()
    .min(2, "Ingresa tu nombre y apellido.")
    .max(100, "El nombre es demasiado largo."),
  empresa: z
    .string()
    .trim()
    .min(2, "Ingresa el nombre de tu empresa.")
    .max(120, "El nombre de la empresa es demasiado largo."),
  email: z
    .string()
    .trim()
    .min(1, "Ingresa tu correo electrónico.")
    .email("Ingresa un correo electrónico válido.")
    .max(160, "El correo es demasiado largo."),
  telefono: z
    .string()
    .trim()
    .max(40, "El teléfono es demasiado largo.")
    .optional()
    .or(z.literal("")),
  servicio: z.string().trim().min(1, "Selecciona un área de interés.").max(120),
  mensaje: z
    .string()
    .trim()
    .min(10, "Cuéntanos un poco más sobre tu requerimiento.")
    .max(3000, "El mensaje no puede superar los 3000 caracteres."),
  acepto: z.boolean().refine((value) => value === true, {
    message: "Debes autorizar el tratamiento de tus datos para continuar.",
  }),
  website: z.string().max(0, "Solicitud inválida.").optional(),
});

export type ContactFormValues = z.infer<typeof contactSchema>;

export type ContactPayload = Omit<ContactFormValues, "acepto" | "website">;

export const defaultContactValues: ContactFormValues = {
  nombre: "",
  empresa: "",
  email: "",
  telefono: "",
  servicio: "",
  mensaje: "",
  acepto: false,
  website: "",
};

export function buildContactMailto(data: ContactPayload, recipient = "genesis@genesismi.cl") {
  const subject = `Consulta web — ${data.servicio || "Proyecto"}`;
  const lines = [
    `Nombre: ${data.nombre}`,
    `Empresa: ${data.empresa}`,
    `Correo: ${data.email}`,
    `Teléfono: ${data.telefono || "No informado"}`,
    `Área de interés: ${data.servicio}`,
    "",
    "Mensaje:",
    data.mensaje,
  ];
  return `mailto:${recipient}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(
    lines.join("\n"),
  )}`;
}
