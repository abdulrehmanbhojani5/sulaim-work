"use client";

import { useEffect, useState } from "react";
import { Loader2 } from "lucide-react";
import { services } from "@/data/services";

const timeSlots = [
  "11:00 AM",
  "12:00 PM",
  "1:00 PM",
  "2:00 PM",
  "3:00 PM",
  "4:00 PM",
  "5:00 PM",
  "6:00 PM",
  "7:00 PM",
  "8:00 PM",
  "9:00 PM",
];

type FormState = {
  patientName: string;
  phone: string;
  email: string;
  service: string;
  preferredDate: string;
  preferredTime: string;
  message: string;
};

const initialState: FormState = {
  patientName: "",
  phone: "",
  email: "",
  service: "",
  preferredDate: "",
  preferredTime: "",
  message: "",
};

export function AppointmentForm() {
  const [form, setForm] = useState<FormState>(initialState);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">(
    "idle"
  );
  const [serverMessage, setServerMessage] = useState("");
  const [minDate, setMinDate] = useState("");

  useEffect(() => {
    setMinDate(new Date().toISOString().split("T")[0]);
  }, []);

  function update<K extends keyof FormState>(key: K, value: FormState[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  function validateClient(): boolean {
    const next: Record<string, string> = {};
    if (form.patientName.trim().length < 2) {
      next.patientName = "Please enter your full name";
    }
    if (form.phone.trim().length < 10) {
      next.phone = "Please enter a valid phone number";
    }
    if (form.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      next.email = "Please enter a valid email";
    }
    if (!form.service) next.service = "Please select a service";
    if (!form.preferredDate) next.preferredDate = "Please choose a date";
    if (!form.preferredTime) next.preferredTime = "Please choose a time";
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!validateClient()) return;

    setStatus("loading");
    setServerMessage("");

    try {
      const res = await fetch("/api/appointments", {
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
        setServerMessage(data.error || "Something went wrong. Please try again.");
        return;
      }

      setStatus("success");
      setServerMessage(data.message);
      setForm(initialState);
      setErrors({});
    } catch {
      setStatus("error");
      setServerMessage(
        "Unable to submit right now. Please call or WhatsApp the clinic."
      );
    }
  }

  return (
    <form
      onSubmit={onSubmit}
      className="rounded-[1.75rem] border border-border bg-white p-6 shadow-sm sm:p-8"
      noValidate
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <label htmlFor="patientName" className="label-field">
            Patient Name *
          </label>
          <input
            id="patientName"
            className="input-field"
            value={form.patientName}
            onChange={(e) => update("patientName", e.target.value)}
            autoComplete="name"
            required
          />
          {errors.patientName ? (
            <p className="mt-1 text-sm text-red-600">{errors.patientName}</p>
          ) : null}
        </div>

        <div>
          <label htmlFor="phone" className="label-field">
            Phone Number *
          </label>
          <input
            id="phone"
            className="input-field"
            value={form.phone}
            onChange={(e) => update("phone", e.target.value)}
            autoComplete="tel"
            placeholder="03XX XXXXXXX"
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
            autoComplete="email"
          />
          {errors.email ? (
            <p className="mt-1 text-sm text-red-600">{errors.email}</p>
          ) : null}
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="service" className="label-field">
            Select Dental Service *
          </label>
          <select
            id="service"
            className="input-field"
            value={form.service}
            onChange={(e) => update("service", e.target.value)}
            required
          >
            <option value="">Choose a service</option>
            {services.map((service) => (
              <option key={service.slug} value={service.slug}>
                {service.name}
              </option>
            ))}
          </select>
          {errors.service ? (
            <p className="mt-1 text-sm text-red-600">{errors.service}</p>
          ) : null}
        </div>

        <div>
          <label htmlFor="preferredDate" className="label-field">
            Preferred Date *
          </label>
          <input
            id="preferredDate"
            type="date"
            className="input-field"
            min={minDate}
            value={form.preferredDate}
            onChange={(e) => update("preferredDate", e.target.value)}
            required
          />
          {errors.preferredDate ? (
            <p className="mt-1 text-sm text-red-600">{errors.preferredDate}</p>
          ) : null}
        </div>

        <div>
          <label htmlFor="preferredTime" className="label-field">
            Preferred Time *
          </label>
          <select
            id="preferredTime"
            className="input-field"
            value={form.preferredTime}
            onChange={(e) => update("preferredTime", e.target.value)}
            required
          >
            <option value="">Choose a time</option>
            {timeSlots.map((slot) => (
              <option key={slot} value={slot}>
                {slot}
              </option>
            ))}
          </select>
          {errors.preferredTime ? (
            <p className="mt-1 text-sm text-red-600">{errors.preferredTime}</p>
          ) : null}
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="message" className="label-field">
            Additional Message
          </label>
          <textarea
            id="message"
            className="input-field min-h-[120px] resize-y"
            value={form.message}
            onChange={(e) => update("message", e.target.value)}
            maxLength={1000}
          />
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
        className="btn-primary mt-6 w-full disabled:cursor-not-allowed disabled:opacity-70"
        disabled={status === "loading"}
      >
        {status === "loading" ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" />
            Submitting...
          </>
        ) : (
          "Request Appointment"
        )}
      </button>
    </form>
  );
}
