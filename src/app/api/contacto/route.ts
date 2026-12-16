import { NextResponse } from "next/server";
import { Resend } from "resend";
import { buildContactMailto, contactSchema } from "@/lib/contact-schema";
import { siteConfig } from "@/content/site";

const WINDOW_MS = 10 * 60 * 1000;
const MAX_REQUESTS = 5;
const requestLog = new Map<string, number[]>();

function isRateLimited(ip: string) {
  const now = Date.now();
  const recent = (requestLog.get(ip) ?? []).filter((timestamp) => now - timestamp < WINDOW_MS);

  if (recent.length >= MAX_REQUESTS) {
    requestLog.set(ip, recent);
    return true;
  }

  recent.push(now);
  requestLog.set(ip, recent);
  return false;
}

function escapeHtml(value: string) {
  return value.replace(/[&<>"']/g, (character) => {
    const entities: Record<string, string> = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#039;",
    };
    return entities[character] ?? character;
  });
}

export async function POST(request: Request) {
  try {
    const origin = request.headers.get("origin");
    const host = request.headers.get("host");

    if (origin) {
      let originHost = "";
      try {
        originHost = new URL(origin).host;
      } catch {
        return NextResponse.json(
          { ok: false, error: "Origen no válido." },
          { status: 400 },
        );
      }

      const allowedHosts = new Set<string>();
      if (host) allowedHosts.add(host);
      const configuredHost = new URL(siteConfig.url).host;
      if (configuredHost) allowedHosts.add(configuredHost);

      if (!allowedHosts.has(originHost)) {
        return NextResponse.json(
          { ok: false, error: "Origen no permitido." },
          { status: 403 },
        );
      }
    }

    const forwardedFor = request.headers.get("x-forwarded-for");
    const ip = forwardedFor?.split(",")[0]?.trim() || request.headers.get("x-real-ip") || "unknown";

    if (isRateLimited(ip)) {
      return NextResponse.json(
        { ok: false, error: "Recibimos varias solicitudes desde esta conexión. Intenta nuevamente en unos minutos." },
        { status: 429 },
      );
    }

    const raw = (await request.json().catch(() => null)) as Record<string, unknown> | null;

    if (!raw || typeof raw !== "object") {
      return NextResponse.json(
        { ok: false, error: "Solicitud inválida." },
        { status: 400 },
      );
    }

    if (typeof raw.website === "string" && raw.website.trim().length > 0) {
      return NextResponse.json({ ok: true, delivered: true });
    }

    const startedAt = typeof raw.startedAt === "number" ? raw.startedAt : 0;
    const elapsed = Date.now() - startedAt;

    if (!startedAt || elapsed < 3000) {
      return NextResponse.json(
        { ok: false, error: "Revisa el formulario e intenta enviarlo nuevamente." },
        { status: 400 },
      );
    }

    const parsed = contactSchema.safeParse(raw);

    if (!parsed.success) {
      const firstIssue = parsed.error.issues[0]?.message;
      return NextResponse.json(
        {
          ok: false,
          error: firstIssue ?? "Revisa los datos ingresados en el formulario.",
          fieldErrors: parsed.error.flatten().fieldErrors,
        },
        { status: 400 },
      );
    }

    const data = parsed.data;
    const mailto = buildContactMailto(data, siteConfig.email);
    const apiKey = process.env.RESEND_API_KEY;

    if (!apiKey) {
      return NextResponse.json({ ok: true, delivered: false, mailto });
    }

    const recipient = process.env.CONTACT_TO_EMAIL || siteConfig.email;
    const sender =
      process.env.CONTACT_FROM_EMAIL || "Génesis Montaje Industrial <web@genesismi.cl>";
    const subject = `Consulta web — ${data.servicio} — ${data.empresa}`;
    const text = [
      "Nueva consulta recibida desde el sitio web",
      "",
      `Nombre: ${data.nombre}`,
      `Empresa: ${data.empresa}`,
      `Correo: ${data.email}`,
      `Teléfono: ${data.telefono || "No informado"}`,
      `Área de interés: ${data.servicio}`,
      "",
      "Mensaje:",
      data.mensaje,
    ].join("\n");

    const html = `
      <div style="font-family: Arial, Helvetica, sans-serif; color: #151a20; line-height: 1.6;">
        <h2 style="margin: 0 0 16px; color: #081625;">Nueva consulta web</h2>
        <table style="border-collapse: collapse; width: 100%; max-width: 640px;">
          <tbody>
            <tr><td style="padding: 8px 0; color: #6b7a8c; width: 160px;">Nombre</td><td style="padding: 8px 0;">${escapeHtml(data.nombre)}</td></tr>
            <tr><td style="padding: 8px 0; color: #6b7a8c;">Empresa</td><td style="padding: 8px 0;">${escapeHtml(data.empresa)}</td></tr>
            <tr><td style="padding: 8px 0; color: #6b7a8c;">Correo</td><td style="padding: 8px 0;">${escapeHtml(data.email)}</td></tr>
            <tr><td style="padding: 8px 0; color: #6b7a8c;">Teléfono</td><td style="padding: 8px 0;">${escapeHtml(data.telefono || "No informado")}</td></tr>
            <tr><td style="padding: 8px 0; color: #6b7a8c;">Área de interés</td><td style="padding: 8px 0;">${escapeHtml(data.servicio)}</td></tr>
          </tbody>
        </table>
        <div style="margin-top: 16px; padding-top: 16px; border-top: 1px solid #d5d9de;">
          <p style="margin: 0 0 8px; color: #6b7a8c;">Mensaje</p>
          <p style="margin: 0; white-space: pre-wrap;">${escapeHtml(data.mensaje)}</p>
        </div>
      </div>
    `;

    try {
      const resend = new Resend(apiKey);
      const { error } = await resend.emails.send({
        from: sender,
        to: [recipient],
        replyTo: data.email,
        subject,
        text,
        html,
      });

      if (error) {
        console.error("Error al enviar consulta con Resend:", error);
        return NextResponse.json(
          {
            ok: false,
            error: "No pudimos enviar la consulta automáticamente. Puedes enviarla por correo.",
            mailto,
          },
          { status: 502 },
        );
      }
    } catch (error) {
      console.error("Error inesperado al enviar consulta:", error);
      return NextResponse.json(
        {
          ok: false,
          error: "No pudimos enviar la consulta automáticamente. Puedes enviarla por correo.",
          mailto,
        },
        { status: 502 },
      );
    }

    return NextResponse.json({ ok: true, delivered: true });
  } catch (error) {
    console.error("Error procesando consulta web:", error);
    return NextResponse.json(
      { ok: false, error: "No pudimos procesar la solicitud. Intenta nuevamente." },
      { status: 500 },
    );
  }
}
