"use client";

import { z } from "zod";

const optionalText = z.string().optional().or(z.literal(""));

const eventSchema = z.object({
  title: z.string().min(3),
  description: z.string().min(3),
  type: z.enum(["WORKSHOP", "HACKATHON", "TALK", "COMPETITION", "OTHER"]),
  date: z.string().min(1),
  status: z.enum(["UPCOMING", "ONGOING", "PAST"]),
  registerUrl: optionalText,
  imageUrl: optionalText,
});

const normalizeUrlInput = (value: string) => {
  const trimmed = value.trim();
  if (!trimmed || trimmed.startsWith("http://") || trimmed.startsWith("https://") || trimmed.startsWith("/")) {
    return trimmed;
  }
  return `https://${trimmed}`;
};

type EventFormProps = {
  onSubmit?: (values: z.infer<typeof eventSchema>) => void;
};

export function EventForm({ onSubmit }: EventFormProps) {
  return (
    <form
      className="space-y-3 rounded-2xl border border-white/10 bg-white/5 p-5"
      onSubmit={(event) => {
        event.preventDefault();
        const formData = new FormData(event.currentTarget);
        const payload = {
          title: String(formData.get("title") ?? ""),
          description: String(formData.get("description") ?? ""),
          type: String(formData.get("type") ?? ""),
          date: String(formData.get("date") ?? ""),
          status: String(formData.get("status") ?? ""),
          registerUrl: normalizeUrlInput(String(formData.get("registerUrl") ?? "")),
          imageUrl: normalizeUrlInput(String(formData.get("imageUrl") ?? "")),
        };

        const result = eventSchema.safeParse(payload);
        if (!result.success) {
          alert(result.error.issues[0]?.message ?? "Invalid form data");
          return;
        }

        onSubmit?.(result.data);
      }}
    >
      <input name="title" placeholder="Title" className="w-full rounded-lg border border-white/15 bg-black/40 px-3 py-2 text-sm" />
      <textarea
        name="description"
        placeholder="Description"
        minLength={3}
        required
        className="min-h-24 w-full rounded-lg border border-white/15 bg-black/40 px-3 py-2 text-sm"
      />
      <div className="grid gap-3 sm:grid-cols-2">
        <select name="type" className="rounded-lg border border-white/15 bg-black/40 px-3 py-2 text-sm">
          <option value="WORKSHOP">Workshop</option>
          <option value="HACKATHON">Hackathon</option>
          <option value="TALK">Talk</option>
          <option value="COMPETITION">Competition</option>
          <option value="OTHER">Other</option>
        </select>
        <select name="status" className="rounded-lg border border-white/15 bg-black/40 px-3 py-2 text-sm">
          <option value="UPCOMING">Upcoming</option>
          <option value="ONGOING">Ongoing</option>
          <option value="PAST">Past</option>
        </select>
      </div>
      <input name="date" type="datetime-local" className="w-full rounded-lg border border-white/15 bg-black/40 px-3 py-2 text-sm" />
      <input
        name="registerUrl"
        placeholder="Registration URL (example.com or https://example.com)"
        className="w-full rounded-lg border border-white/15 bg-black/40 px-3 py-2 text-sm"
      />
      <input
        name="imageUrl"
        placeholder="Image URL or /path/to/image"
        className="w-full rounded-lg border border-white/15 bg-black/40 px-3 py-2 text-sm"
      />
      <button className="rounded-full bg-orange-500 px-5 py-2 text-sm font-semibold hover:bg-orange-600">Save Event</button>
    </form>
  );
}
