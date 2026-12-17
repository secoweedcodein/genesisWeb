"use client";

import { useState } from "react";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { AlertCircle, CheckCircle2, Loader2, Send } from "lucide-react";
import { serviceOptions } from "@/content/site";
import {
  buildContactMailto,
  contactSchema,
  defaultContactValues,
  type ContactFormValues,
} from "@/lib/contact-schema";

type FormStatus =
  | { state: "idle" }
  | { state: "success"; message: string }
  | { state: "fallback" | "error"; message: string; mailto?: string };

type ApiResponse = {
  ok?: boolean;
  delivered?: boolean;
  mailto?: string;
  error?: string;
};

export function ContactForm() {
  const [status, setStatus] = useState<FormStatus>({ state: "idle" });
  const [startedAt] = useState(() => Date.now());
  const reduced = useReducedMotion();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: defaultContactValues,
    mode: "onTouched",
  });

  const onSubmit = async (values: ContactFormValues) => {
    setStatus({ state: "idle" });

    try {
      const response = await fetch("/api/contacto", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...values, startedAt }),
      });

      const result = (await response.json().catch(() => null)) as ApiResponse | null;

      if (!response.ok || !result?.ok) {
        setStatus({
          state: "error",
          message:
            result?.error ??
            "No pudimos enviar tu consulta. Intenta nuevamente o escríbenos a genesis@genesismi.cl.",
          mailto: result?.mailto ?? buildContactMailto(values),
        });
        return;
      }

      if (result.delivered) {
        setStatus({
          state: "success",
          message: "Recibimos tu mensaje. Te contactaremos a la brevedad.",
        });
        reset(defaultContactValues);
        return;
      }

      setStatus({
        state: "fallback",
        message:
          "El envío automático aún no está configurado. Puedes abrir tu correo con el mensaje listo para enviarlo.",
        mailto: result.mailto ?? buildContactMailto(values),
      });
    } catch {
      setStatus({
        state: "error",
        message:
          "No pudimos conectar con el servidor. Revisa tu conexión o escríbenos directamente por correo.",
        mailto: buildContactMailto(values),
      });
    }
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="relative mt-8 grid gap-5 sm:grid-cols-2"
    >
      <div className="absolute -left-[9999px] top-auto h-px w-px overflow-hidden" aria-hidden="true">
        <label htmlFor="website">Sitio web</label>
        <input
          id="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          {...register("website")}
        />
      </div>

      <div>
        <label htmlFor="nombre" className="field-label">
          Nombre y apellido *
        </label>
        <input
          id="nombre"
          type="text"
          autoComplete="name"
          placeholder="Tu nombre"
          className="field-input"
          aria-invalid={errors.nombre ? "true" : "false"}
          aria-describedby={errors.nombre ? "nombre-error" : undefined}
          {...register("nombre")}
        />
        {errors.nombre ? (
          <p id="nombre-error" className="field-error">
            {errors.nombre.message}
          </p>
        ) : null}
      </div>

      <div>
        <label htmlFor="empresa" className="field-label">
          Empresa *
        </label>
        <input
          id="empresa"
          type="text"
          autoComplete="organization"
          placeholder="Nombre de tu empresa"
          className="field-input"
          aria-invalid={errors.empresa ? "true" : "false"}
          aria-describedby={errors.empresa ? "empresa-error" : undefined}
          {...register("empresa")}
        />
        {errors.empresa ? (
          <p id="empresa-error" className="field-error">
            {errors.empresa.message}
          </p>
        ) : null}
      </div>

      <div>
        <label htmlFor="email" className="field-label">
          Correo electrónico *
        </label>
        <input
          id="email"
          type="email"
          autoComplete="email"
          placeholder="nombre@empresa.cl"
          className="field-input"
          aria-invalid={errors.email ? "true" : "false"}
          aria-describedby={errors.email ? "email-error" : undefined}
          {...register("email")}
        />
        {errors.email ? (
          <p id="email-error" className="field-error">
            {errors.email.message}
          </p>
        ) : null}
      </div>

      <div>
        <label htmlFor="telefono" className="field-label">
          Teléfono
        </label>
        <input
          id="telefono"
          type="tel"
          autoComplete="tel"
          placeholder="+56 9 0000 0000"
          className="field-input"
          aria-invalid={errors.telefono ? "true" : "false"}
          aria-describedby={errors.telefono ? "telefono-error" : undefined}
          {...register("telefono")}
        />
        {errors.telefono ? (
          <p id="telefono-error" className="field-error">
            {errors.telefono.message}
          </p>
        ) : null}
      </div>

      <div className="sm:col-span-2">
        <label htmlFor="servicio" className="field-label">
          Área de interés *
        </label>
        <select
          id="servicio"
          className="field-input"
          defaultValue=""
          aria-invalid={errors.servicio ? "true" : "false"}
          aria-describedby={errors.servicio ? "servicio-error" : undefined}
          {...register("servicio")}
        >
          <option value="">Selecciona un área</option>
          {serviceOptions.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
        {errors.servicio ? (
          <p id="servicio-error" className="field-error">
            {errors.servicio.message}
          </p>
        ) : null}
      </div>

      <div className="sm:col-span-2">
        <label htmlFor="mensaje" className="field-label">
          Cuéntanos sobre tu proyecto *
        </label>
        <textarea
          id="mensaje"
          rows={5}
          placeholder="Describe brevemente el requerimiento, la planta o el proceso involucrado, y los plazos que tienes en mente."
          className="field-input resize-y"
          aria-invalid={errors.mensaje ? "true" : "false"}
          aria-describedby={errors.mensaje ? "mensaje-error" : undefined}
          {...register("mensaje")}
        />
        {errors.mensaje ? (
          <p id="mensaje-error" className="field-error">
            {errors.mensaje.message}
          </p>
        ) : null}
      </div>

      <div className="sm:col-span-2">
        <div className="flex items-start gap-3">
          <input
            id="acepto"
            type="checkbox"
            className="mt-1 h-4 w-4 shrink-0 accent-amber-500"
            aria-invalid={errors.acepto ? "true" : "false"}
            aria-describedby={errors.acepto ? "acepto-error" : undefined}
            {...register("acepto")}
          />
          <label htmlFor="acepto" className="text-sm leading-relaxed text-graphite-700">
            Autorizo a Génesis Montaje Industrial a tratar mis datos para responder esta consulta,
            conforme a la{" "}
            <Link href="/privacidad" className="underline decoration-navy-950/30 underline-offset-4 hover:text-navy-950">
              política de privacidad
            </Link>
            . *
          </label>
        </div>
        {errors.acepto ? (
          <p id="acepto-error" className="field-error">
            {errors.acepto.message}
          </p>
        ) : null}
      </div>

      <div className="sm:col-span-2" aria-live="polite">
        <AnimatePresence mode="wait" initial={false}>
          {status.state !== "idle" ? (
            <motion.div
              key={status.state}
              initial={reduced ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduced ? undefined : { opacity: 0, y: -8 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            >
              {status.state === "success" ? (
                <div className="flex items-start gap-3 border border-emerald-700/25 bg-emerald-50 p-4 text-sm text-emerald-900">
                  <CheckCircle2 size={18} className="mt-0.5 shrink-0" aria-hidden="true" />
                  <p>{status.message}</p>
                </div>
              ) : null}
              {status.state === "fallback" ? (
                <div className="flex items-start gap-3 border border-amber-600/40 bg-amber-50 p-4 text-sm text-graphite-900">
                  <AlertCircle size={18} className="mt-0.5 shrink-0 text-amber-600" aria-hidden="true" />
                  <div>
                    <p>{status.message}</p>
                    {status.mailto ? (
                      <a href={status.mailto} className="text-link mt-3 text-navy-950">
                        Abrir correo para enviar
                      </a>
                    ) : null}
                  </div>
                </div>
              ) : null}
              {status.state === "error" ? (
                <div className="flex items-start gap-3 border border-red-600/30 bg-red-50 p-4 text-sm text-graphite-900">
                  <AlertCircle size={18} className="mt-0.5 shrink-0 text-red-600" aria-hidden="true" />
                  <div>
                    <p>{status.message}</p>
                    {status.mailto ? (
                      <a href={status.mailto} className="text-link mt-3 text-navy-950">
                        Enviar por correo
                      </a>
                    ) : null}
                  </div>
                </div>
              ) : null}
            </motion.div>
          ) : null}
        </AnimatePresence>
      </div>

      <div className="flex flex-col gap-4 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
        <button type="submit" disabled={isSubmitting} className="btn btn-primary disabled:cursor-not-allowed disabled:opacity-70">
          {isSubmitting ? (
            <>
              <Loader2 size={16} className="animate-spin" aria-hidden="true" />
              Enviando...
            </>
          ) : (
            <>
              Enviar consulta
              <Send size={15} aria-hidden="true" />
            </>
          )}
        </button>
        <p className="text-xs leading-relaxed text-steel-500">
          Los campos marcados con * son obligatorios.
        </p>
      </div>
    </form>
  );
}
