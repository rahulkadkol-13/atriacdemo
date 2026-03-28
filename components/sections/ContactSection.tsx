"use client";

import { useState } from "react";

export function ContactSection() {
  const [submitted, setSubmitted] = useState(false);

  return (
    <section id="contact" className="px-6 py-24">
      <div className="mx-auto max-w-3xl">
        <h2 className="mb-8 text-4xl font-bold md:text-5xl">Join ATRIAC</h2>
        <form
          onSubmit={(event) => {
            event.preventDefault();
            setSubmitted(true);
          }}
          className="space-y-4 rounded-2xl border border-white/10 bg-white/5 p-6"
        >
          <input className="w-full rounded-xl border border-white/15 bg-black/40 px-4 py-3 text-sm outline-none" placeholder="Full Name" required />
          <input className="w-full rounded-xl border border-white/15 bg-black/40 px-4 py-3 text-sm outline-none" placeholder="College Email" type="email" required />
          <select className="w-full rounded-xl border border-white/15 bg-black/40 px-4 py-3 text-sm outline-none" required>
            <option value="">Year of Study</option>
            <option>1st Year</option>
            <option>2nd Year</option>
            <option>3rd Year</option>
            <option>4th Year</option>
          </select>
          <select className="w-full rounded-xl border border-white/15 bg-black/40 px-4 py-3 text-sm outline-none" required>
            <option value="">Branch</option>
            <option>CSE</option>
            <option>ISE</option>
            <option>ECE</option>
            <option>ME</option>
          </select>
          <textarea
            className="min-h-28 w-full rounded-xl border border-white/15 bg-black/40 px-4 py-3 text-sm outline-none"
            placeholder="Why do you want to join?"
            required
          />
          <button className="w-full rounded-full bg-orange-500 px-6 py-3 text-sm font-bold text-white transition hover:bg-orange-600 sm:w-auto">
            Submit Application
          </button>
          {submitted ? <p className="text-sm text-orange-300">Thanks! Your interest has been captured.</p> : null}
        </form>
      </div>
    </section>
  );
}
