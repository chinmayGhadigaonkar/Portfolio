"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";
import { siteConfig } from "@/lib/site";

export default function ContactForm() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
    website: "",
  });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState({ type: "idle", message: "" });
  const [copiedField, setCopiedField] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: "" }));
  };

  const validate = () => {
    const next = {};
    if (!form.name.trim()) next.name = "Enter your name.";
    if (!form.email.trim()) {
      next.email = "Enter your email address.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = "Enter a valid email address.";
    }
    if (!form.message.trim() || form.message.trim().length < 10) {
      next.message = "Write at least 10 characters so I have context.";
    }
    return next;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validation = validate();
    if (Object.keys(validation).length > 0) {
      setErrors(validation);
      return;
    }

    setStatus({ type: "loading", message: "" });

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json().catch(() => ({}));

      if (res.ok) {
        setStatus({
          type: "success",
          message: "Message sent. I will reply soon.",
        });
        setForm({
          name: "",
          email: "",
          phone: "",
          subject: "",
          message: "",
          website: "",
        });
      } else {
        setStatus({
          type: "error",
          message:
            data.error ||
            `Delivery failed. Send an email to ${siteConfig.email}.`,
        });
      }
    } catch {
      setStatus({
        type: "error",
        message: `Network error. Send an email to ${siteConfig.email}.`,
      });
    }
  };

  const copyValue = async (key, value) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(key);
      setTimeout(() => setCopiedField(null), 2000);
    } catch {
      // ignore clipboard errors
    }
  };

  const inputClass =
    "w-full px-3.5 py-2.5 rounded-lg bg-surface border border-borderc-strong text-fg placeholder:text-fg-muted text-sm focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20 transition-colors";

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
      <form
        onSubmit={handleSubmit}
        noValidate
        className="lg:col-span-7 space-y-5"
      >
        <div className="hidden" aria-hidden="true">
          <label htmlFor="website">Website</label>
          <input
            id="website"
            name="website"
            tabIndex={-1}
            autoComplete="off"
            value={form.website}
            onChange={handleChange}
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div>
            <label htmlFor="name" className="block text-sm font-medium text-fg mb-1.5">
              Name
            </label>
            <input
              id="name"
              name="name"
              type="text"
              autoComplete="name"
              placeholder="Your name"
              value={form.name}
              onChange={handleChange}
              aria-invalid={Boolean(errors.name)}
              className={inputClass}
            />
            {errors.name && (
              <p className="text-xs text-red-600 dark:text-red-400 mt-1.5" role="alert">
                {errors.name}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="email" className="block text-sm font-medium text-fg mb-1.5">
              Email
            </label>
            <input
              id="email"
              name="email"
              type="email"
              autoComplete="email"
              placeholder="you@example.com"
              value={form.email}
              onChange={handleChange}
              aria-invalid={Boolean(errors.email)}
              className={inputClass}
            />
            {errors.email && (
              <p className="text-xs text-red-600 dark:text-red-400 mt-1.5" role="alert">
                {errors.email}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="phone" className="block text-sm font-medium text-fg mb-1.5">
              Phone (optional)
            </label>
            <input
              id="phone"
              name="phone"
              type="tel"
              autoComplete="tel"
              placeholder="+91"
              value={form.phone}
              onChange={handleChange}
              className={inputClass}
            />
          </div>

          <div>
            <label htmlFor="subject" className="block text-sm font-medium text-fg mb-1.5">
              Subject (optional)
            </label>
            <input
              id="subject"
              name="subject"
              type="text"
              placeholder="Role or project"
              value={form.subject}
              onChange={handleChange}
              className={inputClass}
            />
          </div>
        </div>

        <div>
          <label htmlFor="message" className="block text-sm font-medium text-fg mb-1.5">
            Message
          </label>
          <textarea
            id="message"
            name="message"
            rows={5}
            placeholder="Share a bit about what you are building or hiring for."
            value={form.message}
            onChange={handleChange}
            aria-invalid={Boolean(errors.message)}
            className={`${inputClass} resize-y min-h-[140px]`}
          />
          {errors.message && (
            <p className="text-xs text-red-600 dark:text-red-400 mt-1.5" role="alert">
              {errors.message}
            </p>
          )}
        </div>

        {status.type === "success" && (
          <p
            role="status"
            className="p-3.5 rounded-lg bg-accent-soft border border-accent/40 text-accent text-sm font-medium"
          >
            {status.message}
          </p>
        )}

        {status.type === "error" && (
          <div
            role="alert"
            className="p-4 rounded-lg bg-surface-elevated border border-borderc-strong text-fg text-sm space-y-2"
          >
            <p>{status.message}</p>
            <a
              href={`mailto:${siteConfig.email}?subject=${encodeURIComponent(
                form.subject || "Hello Chinmay"
              )}&body=${encodeURIComponent(form.message)}`}
              className="inline-block font-medium text-accent underline underline-offset-4"
            >
              Open in your email app
            </a>
          </div>
        )}

        <button
          type="submit"
          disabled={status.type === "loading"}
          className="btn-press inline-flex items-center justify-center px-6 py-2.5 rounded-xl bg-accent-btn hover:bg-accent-hover disabled:opacity-60 text-accent-btnfg text-sm font-semibold"
        >
          {status.type === "loading" ? "Sending..." : "Send message"}
        </button>
      </form>

      <aside className="lg:col-span-5 space-y-6 lg:border-l lg:border-borderc lg:pl-10">
        <div className="space-y-1.5">
          <div className="flex items-center justify-between gap-2">
            <h2 className="text-sm font-semibold text-fg">Email</h2>
            <button
              type="button"
              onClick={() => copyValue("email", siteConfig.email)}
              className="inline-flex items-center gap-1 text-xs text-fg-muted hover:text-fg transition-colors"
            >
              {copiedField === "email" ? (
                <>
                  <Check className="w-3.5 h-3.5 text-accent" /> Copied
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" /> Copy
                </>
              )}
            </button>
          </div>
          <a
            href={`mailto:${siteConfig.email}`}
            className="text-[15px] text-fg-secondary hover:text-accent transition-colors break-all"
          >
            {siteConfig.email}
          </a>
        </div>

        <div className="space-y-1.5 pt-5 border-t border-borderc">
          <div className="flex items-center justify-between gap-2">
            <h2 className="text-sm font-semibold text-fg">Phone</h2>
            <button
              type="button"
              onClick={() => copyValue("phone", siteConfig.phone)}
              className="inline-flex items-center gap-1 text-xs text-fg-muted hover:text-fg transition-colors"
            >
              {copiedField === "phone" ? (
                <>
                  <Check className="w-3.5 h-3.5 text-accent" /> Copied
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" /> Copy
                </>
              )}
            </button>
          </div>
          <a
            href={siteConfig.phoneHref}
            className="text-[15px] text-fg-secondary hover:text-accent transition-colors"
          >
            {siteConfig.phone}
          </a>
        </div>

        <div className="space-y-1.5 pt-5 border-t border-borderc">
          <h2 className="text-sm font-semibold text-fg">Location</h2>
          <p className="text-[15px] text-fg-secondary">{siteConfig.location}</p>
          <p className="text-sm text-fg-muted">
            Available for on-site, hybrid, and remote full-stack teams.
          </p>
        </div>
      </aside>
    </div>
  );
}
