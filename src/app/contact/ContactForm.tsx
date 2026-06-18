"use client";

import { useState, FormEvent } from "react";
import { siteConfig } from "@/data/site";
import { productCategories } from "@/data/products";

type Status = "idle" | "submitting" | "success" | "error";

export default function ContactForm() {
  const [inquiryType, setInquiryType] = useState<"General" | "Sourcing">(
    "General"
  );
  const [status, setStatus] = useState<Status>("idle");
  const [errorMsg, setErrorMsg] = useState("");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("submitting");
    setErrorMsg("");

    const form = e.currentTarget;
    const payload = {
      name: (form.elements.namedItem("name") as HTMLInputElement).value,
      email: (form.elements.namedItem("email") as HTMLInputElement).value,
      phone: (form.elements.namedItem("phone") as HTMLInputElement).value,
      inquiryType,
      category:
        inquiryType === "Sourcing"
          ? (form.elements.namedItem("category") as HTMLSelectElement)?.value
          : null,
      message: (form.elements.namedItem("message") as HTMLTextAreaElement)
        .value,
    };

    try {
      // NOTE: placeholder endpoint — wire this to the PHP backend's
      // /api/inquiries.php once the backend is deployed.
      const res = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!res.ok) throw new Error("Submission failed");

      setStatus("success");
      form.reset();
    } catch {
      setStatus("error");
      setErrorMsg(
        "Something went wrong sending your message. Please try again or email us directly."
      );
    }
  }

  if (status === "success") {
    return (
      <div className="rounded-2xl border border-grey-border bg-grey-light p-8 text-center">
        <h3 className="text-xl font-bold text-navy">Message sent!</h3>
        <p className="mt-2 text-grey-text">
          Thanks for reaching out — we&apos;ll get back to you shortly.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="grid gap-2 sm:grid-cols-2 sm:gap-3">
        {(["General", "Sourcing"] as const).map((type) => (
          <button
            key={type}
            type="button"
            onClick={() => setInquiryType(type)}
            className={`rounded-xl border px-4 py-3 text-sm font-semibold transition-colors ${
              inquiryType === type
                ? "border-orange bg-orange/10 text-orange"
                : "border-grey-border text-grey-text hover:border-navy/30"
            }`}
          >
            {type === "General" ? "General Inquiry" : "Sourcing Inquiry"}
          </button>
        ))}
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="text-sm font-medium text-navy">
            Name
          </label>
          <input
            id="name"
            name="name"
            type="text"
            required
            className="mt-1.5 w-full rounded-lg border border-grey-border px-4 py-2.5 text-sm outline-none focus:border-orange focus:ring-1 focus:ring-orange"
          />
        </div>
        <div>
          <label htmlFor="email" className="text-sm font-medium text-navy">
            Email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            className="mt-1.5 w-full rounded-lg border border-grey-border px-4 py-2.5 text-sm outline-none focus:border-orange focus:ring-1 focus:ring-orange"
          />
        </div>
      </div>

      <div>
        <label htmlFor="phone" className="text-sm font-medium text-navy">
          Phone <span className="text-grey-text">(optional)</span>
        </label>
        <input
          id="phone"
          name="phone"
          type="tel"
          className="mt-1.5 w-full rounded-lg border border-grey-border px-4 py-2.5 text-sm outline-none focus:border-orange focus:ring-1 focus:ring-orange"
        />
      </div>

      {inquiryType === "Sourcing" && (
        <div>
          <label htmlFor="category" className="text-sm font-medium text-navy">
            Product Category
          </label>
          <select
            id="category"
            name="category"
            className="mt-1.5 w-full rounded-lg border border-grey-border bg-white px-4 py-2.5 text-sm outline-none focus:border-orange focus:ring-1 focus:ring-orange"
          >
            {productCategories.map((cat) => (
              <option key={cat.id} value={cat.title}>
                {cat.title}
              </option>
            ))}
          </select>
        </div>
      )}

      <div>
        <label htmlFor="message" className="text-sm font-medium text-navy">
          Message
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={5}
          className="mt-1.5 w-full rounded-lg border border-grey-border px-4 py-2.5 text-sm outline-none focus:border-orange focus:ring-1 focus:ring-orange"
          placeholder={
            inquiryType === "Sourcing"
              ? "Tell us about the product you're looking to source..."
              : "How can we help?"
          }
        />
      </div>

      {status === "error" && (
        <p className="text-sm text-red-600">{errorMsg}</p>
      )}

      <button
        type="submit"
        disabled={status === "submitting"}
        className="w-full rounded-full bg-orange px-7 py-3.5 text-sm font-semibold text-white shadow-md transition-transform hover:-translate-y-0.5 hover:bg-orange-light disabled:opacity-60 disabled:hover:translate-y-0"
      >
        {status === "submitting" ? "Sending..." : "Send Message"}
      </button>

      <p className="text-center text-xs text-grey-text">
        Or email us directly at{" "}
        <a href={`mailto:${siteConfig.email}`} className="text-orange hover:underline">
          {siteConfig.email}
        </a>
      </p>
    </form>
  );
}
