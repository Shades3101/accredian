"use client";

import { useState } from "react";

type FormState = {
  name: string;
  email: string;
  company: string;
  teamSize: string;
};

const initialState: FormState = {
  name: "",
  email: "",
  company: "",
  teamSize: "",
};

export function LeadForm() {
  const [form, setForm] = useState<FormState>(initialState);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setMessage(null);

    try {
      const response = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      if (!response.ok) {
        throw new Error("Failed to submit");
      }

      setMessage("Thanks! Our team will reach out shortly.");
      setForm(initialState);
    } catch {
      setMessage("Submission failed. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4 rounded-2xl bg-white p-6 shadow-lg ring-1 ring-slate-200">
      <h3 className="text-xl font-semibold text-slate-900">Talk to our enterprise team</h3>
      <p className="text-sm text-slate-600">Share your details and we will schedule a custom demo.</p>

      <input
        required
        value={form.name}
        onChange={(event) => setForm({ ...form, name: event.target.value })}
        placeholder="Full name"
        className="w-full rounded-xl border border-slate-300 px-4 py-3 text-sm outline-none ring-blue-400 transition focus:ring"
      />
      <input
        required
        type="email"
        value={form.email}
        onChange={(event) => setForm({ ...form, email: event.target.value })}
        placeholder="Work email"
        className="w-full rounded-xl border border-slate-300 px-4 py-3 text-sm outline-none ring-blue-400 transition focus:ring"
      />
      <input
        required
        value={form.company}
        onChange={(event) => setForm({ ...form, company: event.target.value })}
        placeholder="Company name"
        className="w-full rounded-xl border border-slate-300 px-4 py-3 text-sm outline-none ring-blue-400 transition focus:ring"
      />
      <input
        required
        value={form.teamSize}
        onChange={(event) => setForm({ ...form, teamSize: event.target.value })}
        placeholder="Team size"
        className="w-full rounded-xl border border-slate-300 px-4 py-3 text-sm outline-none ring-blue-400 transition focus:ring"
      />

      <button
        disabled={loading}
        className="w-full rounded-xl bg-blue-700 px-4 py-3 text-sm font-semibold text-white transition hover:bg-blue-800 disabled:cursor-not-allowed disabled:bg-blue-400"
      >
        {loading ? "Submitting..." : "Request Demo"}
      </button>

      {message ? <p className="text-sm text-slate-700">{message}</p> : null}
    </form>
  );
}
