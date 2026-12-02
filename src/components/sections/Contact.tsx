"use client";

import * as React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Send, Mail, Phone, MapPin, CheckCircle2, AlertCircle, Loader2 } from "lucide-react";
import { SITE_CONFIG } from "@/lib/constants";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { Reveal } from "@/components/shared/MotionPrimitives";

const contactSchema = z.object({
  name: z.string().min(2, "Please enter your name (at least 2 characters)."),
  email: z.string().email("Please enter a valid email address."),
  subject: z.string().min(3, "Subject must be at least 3 characters."),
  message: z.string().min(10, "Message must be at least 10 characters."),
});

type ContactFormValues = z.infer<typeof contactSchema>;

export function Contact() {
  const [status, setStatus] = React.useState<{
    type: "idle" | "success" | "error";
    text?: string;
  }>({ type: "idle" });

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
  });

  async function onSubmit(values: ContactFormValues) {
    setStatus({ type: "idle" });
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Unable to send message.");
      }
      setStatus({
        type: "success",
        text: data.deliveredViaEmail
          ? "Message received and emailed directly to Maquee!"
          : "Message saved to portfolio inbox! Connect Resend in .env to enable email forwarding.",
      });
      reset();
    } catch (err) {
      setStatus({
        type: "error",
        text: err instanceof Error ? err.message : "Something went wrong.",
      });
    }
  }

  return (
    <section id="contact" className="bg-surface/40 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="06 // Contact"
          title="Let's Build Reliable Systems Together"
          description="Open to full-time Computer Engineering, Telemetry/Observability, Cloud, Full-Stack, and QA Automation opportunities."
        />

        <div className="mt-12 grid gap-8 lg:grid-cols-12">
          {/* Contact Details */}
          <Reveal className="space-y-4 lg:col-span-5">
            <div className="rounded-2xl border border-border bg-surface-elevated p-6 shadow-sm">
              <h3 className="text-lg font-bold text-foreground">Direct Channels</h3>
              <p className="mt-1 text-sm text-muted">
                Messages submitted here are persisted in the portfolio database and appear in the
                Admin Inbox.
              </p>

              <div className="mt-6 space-y-4 text-sm">
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="flex items-center gap-3 rounded-xl border border-border bg-surface p-3.5 transition hover:border-primary/40"
                >
                  <Mail className="h-4 w-4 text-primary" />
                  <div>
                    <p className="text-xs text-muted">Email</p>
                    <p className="font-medium text-foreground">{SITE_CONFIG.email}</p>
                  </div>
                </a>

                <a
                  href="tel:+639215752063"
                  className="flex items-center gap-3 rounded-xl border border-border bg-surface p-3.5 transition hover:border-primary/40"
                >
                  <Phone className="h-4 w-4 text-cyan-500" />
                  <div>
                    <p className="text-xs text-muted">Phone</p>
                    <p className="font-medium text-foreground">{SITE_CONFIG.phone}</p>
                  </div>
                </a>

                <div className="flex items-center gap-3 rounded-xl border border-border bg-surface p-3.5">
                  <MapPin className="h-4 w-4 text-emerald-500" />
                  <div>
                    <p className="text-xs text-muted">Location</p>
                    <p className="font-medium text-foreground">{SITE_CONFIG.location}</p>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Contact Form */}
          <Reveal delay={0.08} className="lg:col-span-7">
            <form
              onSubmit={handleSubmit(onSubmit)}
              noValidate
              className="rounded-2xl border border-border bg-surface-elevated p-6 shadow-sm sm:p-8"
            >
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="name" className="block text-xs font-semibold uppercase tracking-wider text-muted">
                    Full Name
                  </label>
                  <input
                    id="name"
                    type="text"
                    placeholder="Jane Recruiter"
                    {...register("name")}
                    className="mt-1.5 w-full rounded-xl border border-border bg-surface px-3.5 py-2.5 text-sm text-foreground placeholder:text-muted/60 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                  />
                  {errors.name && (
                    <p className="mt-1 text-xs text-rose-500">{errors.name.message}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="email" className="block text-xs font-semibold uppercase tracking-wider text-muted">
                    Email Address
                  </label>
                  <input
                    id="email"
                    type="email"
                    placeholder="jane@company.com"
                    {...register("email")}
                    className="mt-1.5 w-full rounded-xl border border-border bg-surface px-3.5 py-2.5 text-sm text-foreground placeholder:text-muted/60 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                  />
                  {errors.email && (
                    <p className="mt-1 text-xs text-rose-500">{errors.email.message}</p>
                  )}
                </div>
              </div>

              <div className="mt-4">
                <label htmlFor="subject" className="block text-xs font-semibold uppercase tracking-wider text-muted">
                  Subject
                </label>
                <input
                  id="subject"
                  type="text"
                  placeholder="Engineering Opportunity / Project Inquiry"
                  {...register("subject")}
                  className="mt-1.5 w-full rounded-xl border border-border bg-surface px-3.5 py-2.5 text-sm text-foreground placeholder:text-muted/60 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                />
                {errors.subject && (
                  <p className="mt-1 text-xs text-rose-500">{errors.subject.message}</p>
                )}
              </div>

              <div className="mt-4">
                <label htmlFor="message" className="block text-xs font-semibold uppercase tracking-wider text-muted">
                  Message
                </label>
                <textarea
                  id="message"
                  rows={5}
                  placeholder="Tell me about your team, architecture, or role..."
                  {...register("message")}
                  className="mt-1.5 w-full rounded-xl border border-border bg-surface px-3.5 py-2.5 text-sm text-foreground placeholder:text-muted/60 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                />
                {errors.message && (
                  <p className="mt-1 text-xs text-rose-500">{errors.message.message}</p>
                )}
              </div>

              {status.type !== "idle" && (
                <div
                  role="status"
                  className={`mt-4 flex items-center gap-2 rounded-xl border px-4 py-3 text-xs font-medium ${
                    status.type === "success"
                      ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-500"
                      : "border-rose-500/30 bg-rose-500/10 text-rose-500"
                  }`}
                >
                  {status.type === "success" ? (
                    <CheckCircle2 className="h-4 w-4 shrink-0" />
                  ) : (
                    <AlertCircle className="h-4 w-4 shrink-0" />
                  )}
                  <span>{status.text}</span>
                </div>
              )}

              <button
                type="submit"
                disabled={isSubmitting}
                className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-primary px-5 py-3 text-sm font-semibold text-white shadow-glow transition hover:bg-blue-600 disabled:opacity-60 sm:w-auto"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Sending...
                  </>
                ) : (
                  <>
                    <Send className="h-4 w-4" />
                    Send Message
                  </>
                )}
              </button>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
