"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { AnimatePresence, motion } from "framer-motion";
import { Button } from "@/components/Button";
import { useToast } from "@/components/Toast";
import { contactFormSchema, type ContactFormValues } from "@/lib/contact-schema";
import { easeOutSoft } from "@/lib/motion";
import type { Dictionary } from "@/messages/types";

type ContactFormProps = {
  dict: Dictionary;
};

function fieldError(
  code: string | undefined,
  errors: Dictionary["contact"]["form"]["errors"],
): string | undefined {
  if (!code) return undefined;
  if (code === "name") return errors.nameRequired;
  if (code === "email") return errors.emailInvalid;
  if (code === "message") return errors.messageMin;
  return undefined;
}

/**
 * Lead form: react-hook-form + Zod, posts to `/api/contact`.
 * Feedback: inline field errors, toast notifications, and a confirm() dialog before clearing.
 */
export function ContactForm({ dict }: ContactFormProps) {
  const [sent, setSent] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);
  const toast = useToast();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting, isDirty },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: { name: "", email: "", company: "", message: "" },
  });

  async function onSubmit(data: ContactFormValues) {
    setServerError(null);
    const res = await fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    const json = (await res.json().catch(() => ({}))) as { ok?: boolean; error?: string };
    if (!res.ok || !json.ok) {
      setServerError(dict.contact.form.errors.submitFailed);
      toast(dict.toast.failed, "error");
      return;
    }
    reset();
    setSent(true);
    toast(dict.toast.sent, "success");
  }

  function onInvalid() {
    toast(dict.toast.invalid, "error");
  }

  function onClear() {
    // Native confirmation dialog: nothing is deleted unless the user presses OK.
    if (!window.confirm(dict.contact.form.confirmClear)) return;
    reset();
    setServerError(null);
    toast(dict.toast.cleared, "info");
  }

  const inputClass =
    "mt-1.5 w-full rounded-lg border border-slate-700 bg-slate-900/60 px-3 py-2.5 text-sm text-slate-100 placeholder:text-slate-500 focus:border-sky-500 focus:outline-none focus:ring-1 focus:ring-sky-500";
  const err = dict.contact.form.errors;

  return (
    <AnimatePresence mode="wait">
      {sent ? (
        <motion.div
          key="success"
          className="rounded-xl border border-sky-900/50 bg-sky-950/30 p-6 text-sm text-sky-100"
          role="status"
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.35, ease: easeOutSoft }}
        >
          {dict.contact.form.success}
          <button
            type="button"
            className="mt-4 block text-sky-400 underline hover:text-sky-300"
            onClick={() => setSent(false)}
          >
            {dict.contact.form.sendAnother}
          </button>
        </motion.div>
      ) : (
        <motion.form
          key="form"
          onSubmit={handleSubmit(onSubmit, onInvalid)}
          className="space-y-4"
          noValidate
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
        >
          <div>
            <label htmlFor="name" className="text-sm font-medium text-slate-300">
              {dict.contact.form.name}
            </label>
            <input id="name" type="text" autoComplete="name" className={inputClass} {...register("name")} />
            {errors.name?.message ? (
              <p className="mt-1 text-xs text-red-400" role="alert">
                {fieldError(errors.name.message, err)}
              </p>
            ) : null}
          </div>
          <div>
            <label htmlFor="email" className="text-sm font-medium text-slate-300">
              {dict.contact.form.email}
            </label>
            <input
              id="email"
              type="email"
              autoComplete="email"
              className={inputClass}
              {...register("email")}
            />
            {errors.email?.message ? (
              <p className="mt-1 text-xs text-red-400" role="alert">
                {fieldError(errors.email.message, err)}
              </p>
            ) : null}
          </div>
          <div>
            <label htmlFor="company" className="text-sm font-medium text-slate-300">
              {dict.contact.form.company}
            </label>
            <input
              id="company"
              type="text"
              autoComplete="organization"
              className={inputClass}
              {...register("company")}
            />
          </div>
          <div>
            <label htmlFor="message" className="text-sm font-medium text-slate-300">
              {dict.contact.form.message}
            </label>
            <textarea
              id="message"
              rows={4}
              className={`${inputClass} min-h-[120px] resize-y`}
              {...register("message")}
            />
            {errors.message?.message ? (
              <p className="mt-1 text-xs text-red-400" role="alert">
                {fieldError(errors.message.message, err)}
              </p>
            ) : null}
          </div>
          {serverError ? (
            <p className="text-xs text-red-400" role="alert">
              {serverError}
            </p>
          ) : null}
          <div className="flex flex-col gap-3 sm:flex-row">
            <Button type="submit" variant="primary" className="w-full sm:w-auto" disabled={isSubmitting}>
              {isSubmitting ? dict.contact.form.sending : dict.contact.form.submit}
            </Button>
            {isDirty ? (
              <Button type="button" variant="outline" className="w-full sm:w-auto" onClick={onClear}>
                {dict.contact.form.clear}
              </Button>
            ) : null}
          </div>
        </motion.form>
      )}
    </AnimatePresence>
  );
}
