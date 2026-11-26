"use client";

import { useState } from "react";
import { Loader2 } from "lucide-react";

type FormState = {
  name: string;
  phone: string;
  email: string;
  subject: string;
  message: string;
};

const initialState: FormState = {
  name: "",
  phone: "",
  email: "",
  subject: "",
  message: "",
};

export function ContactForm() {
  const [form, setForm] = useState<FormState>(initialState);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">(
    "idle"
  );
  const [serverMessage, setServerMessage] = useState("");

  function update<K extends keyof FormState>(key: K, value: FormState[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  function validateClient(): boolean {
    const next: Record<string, string> = {};
    if (form.name.trim().length < 2) next.name = "Please enter your name";
    if (form.phone.trim().length < 10) next.phone = "Enter a valid phone number";
    if (form.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      next.email = "Enter a valid email";
    }
    if (form.message.trim().length < 10) {
      next.message = "Message must be at least 10 characters";
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!validateClient()) return;

    setStatus("loading");
    setServerMessage("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();

      if (!res.ok) {
        if (data.details) {
          const mapped: Record<string, string> = {};
          for (const [key, value] of Object.entries(data.details)) {
            if (Array.isArray(value) && value[0]) mapped[key] = value[0];
          }
          setErrors(mapped);
        }
        setStatus("error");
        setServerMessage(data.error || "Unable to send message.");
        return;
      }

      setStatus("success");
      setServerMessage(data.message);
      setForm(initialState);
      setErrors({});
    } catch {
      setStatus("error");
      setServerMessage("Unable to send message. Please call the clinic.");
    }
  }

  return (
    <form
      onSubmit={onSubmit}
      className="rounded-[1.75rem] border border-border bg-white p-6 shadow-sm sm:p-8"
      noValidate
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="label-field">
            Name *
          </label>
          <input
            id="name"
            className="input-field"
            value={form.name}
            onChange={(e) => update("name", e.target.value)}
            required
          />
          {errors.name ? (
            <p className="mt-1 text-sm text-red-600">{errors.name}</p>
          ) : null}
        </div>
        <div>
          <label htmlFor="phone" className="label-field">
            Phone *
          </label>
          <input
            id="phone"
            className="input-field"
            value={form.phone}
            onChange={(e) => update("phone", e.target.value)}
            required
          />
          {errors.phone ? (
            <p className="mt-1 text-sm text-red-600">{errors.phone}</p>
          ) : null}
        </div>
        <div>
          <label htmlFor="email" className="label-field">
            Email (optional)
          </label>
          <input
            id="email"
            type="email"
            className="input-field"
            value={form.email}
            onChange={(e) => update("email", e.target.value)}
          />
          {errors.email ? (
            <p className="mt-1 text-sm text-red-600">{errors.email}</p>
          ) : null}
        </div>
        <div>
          <label htmlFor="subject" className="label-field">
            Subject
          </label>
          <input
            id="subject"
            className="input-field"
            value={form.subject}
            onChange={(e) => update("subject", e.target.value)}
          />
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="message" className="label-field">
            Message *
          </label>
          <textarea
            id="message"
            className="input-field min-h-[140px] resize-y"
            value={form.message}
            onChange={(e) => update("message", e.target.value)}
            required
          />
          {errors.message ? (
            <p className="mt-1 text-sm text-red-600">{errors.message}</p>
          ) : null}
        </div>
      </div>

      {serverMessage ? (
        <div
          className={`mt-5 rounded-xl px-4 py-3 text-sm ${
            status === "success"
              ? "bg-mint text-navy"
              : "bg-red-50 text-red-700"
          }`}
          role="status"
        >
          {serverMessage}
        </div>
      ) : null}

      <button
        type="submit"
        className="btn-primary mt-6 w-full disabled:opacity-70"
        disabled={status === "loading"}
      >
        {status === "loading" ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" />
            Sending...
          </>
        ) : (
          "Send Message"
        )}
      </button>
    </form>
  );
}
