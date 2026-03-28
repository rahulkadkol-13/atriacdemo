"use client";

import { useEffect, useState } from "react";

import { trpcClient } from "@/lib/trpc-client";
import type { TeamMember } from "@prisma/client";

export default function AdminTeamPage() {
  const [members, setMembers] = useState<TeamMember[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const fetchTeam = async () => {
    try {
      setLoading(true);
      const data = await trpcClient.team.list.query();
      setMembers(data);
    } catch (err) {
      console.error("Failed to fetch team:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTeam();
  }, []);

  return (
    <section>
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-4xl font-bold">Team Manager</h1>
        <button
          onClick={() => setShowForm((value) => !value)}
          className="rounded-full bg-orange-500 px-5 py-2 text-sm font-semibold hover:bg-orange-600"
        >
          {showForm ? "Close Form" : "Add Team Member"}
        </button>
      </div>

      {error ? <p className="mb-4 rounded-lg border border-red-500/30 bg-red-500/20 p-3 text-sm text-red-300">{error}</p> : null}
      {success ? <p className="mb-4 rounded-lg border border-emerald-500/30 bg-emerald-500/20 p-3 text-sm text-emerald-300">{success}</p> : null}

      {showForm ? (
        <form
          className="mb-6 grid gap-3 rounded-2xl border border-white/10 bg-white/5 p-5 md:grid-cols-2"
          onSubmit={async (event) => {
            event.preventDefault();
            setError("");
            setSuccess("");
            const form = event.currentTarget;
            const formData = new FormData(form);

            const name = String(formData.get("name") ?? "").trim();
            const role = String(formData.get("role") ?? "").trim();
            const imageUrl = String(formData.get("imageUrl") ?? "").trim();
            const orderValue = Number(formData.get("order") ?? 0);
            const isActive = formData.get("isActive") === "on";

            if (name.length < 2 || role.length < 2) {
              setError("Name and role must be at least 2 characters.");
              return;
            }

            try {
              await trpcClient.team.create.mutate({
                name,
                role,
                imageUrl,
                order: Number.isNaN(orderValue) ? 0 : orderValue,
                isActive,
              });
              setSuccess("Team member added successfully.");
              form.reset();
              await fetchTeam();
            } catch (err) {
              const message = err instanceof Error ? err.message : "Failed to add team member.";
              setError(message);
            }
          }}
        >
          <input
            name="name"
            required
            minLength={2}
            placeholder="Name"
            className="rounded-lg border border-white/15 bg-black/40 px-3 py-2 text-sm"
          />
          <input
            name="role"
            required
            minLength={2}
            placeholder="Role"
            className="rounded-lg border border-white/15 bg-black/40 px-3 py-2 text-sm"
          />
          <input
            name="imageUrl"
            placeholder="Image URL (optional)"
            className="rounded-lg border border-white/15 bg-black/40 px-3 py-2 text-sm"
          />
          <input
            name="order"
            type="number"
            min={0}
            defaultValue={0}
            placeholder="Display order"
            className="rounded-lg border border-white/15 bg-black/40 px-3 py-2 text-sm"
          />
          <label className="md:col-span-2 inline-flex items-center gap-2 text-sm text-white/80">
            <input name="isActive" type="checkbox" defaultChecked />
            Active member
          </label>
          <button className="md:col-span-2 rounded-full bg-orange-500 px-4 py-2 text-sm font-semibold hover:bg-orange-600 md:w-fit">
            Save Member
          </button>
        </form>
      ) : null}

      {loading ? (
        <p className="text-white/60">Loading team members...</p>
      ) : (
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {members.length === 0 ? (
          <p className="text-white/60">No team members yet.</p>
        ) : (
          members.map((member) => (
            <article key={member.id} className="rounded-2xl border border-white/10 bg-white/5 p-4">
              <h2 className="text-lg font-bold">{member.name}</h2>
              <p className="text-sm text-orange-400">{member.role}</p>
              <div className="mt-4 flex gap-2 text-sm">
                <button className="rounded bg-white/10 px-3 py-1 hover:bg-white/20">Edit</button>
                <button
                  onClick={async () => {
                    try {
                      await trpcClient.team.delete.mutate({ id: member.id });
                      setMembers((current) => current.filter((m) => m.id !== member.id));
                    } catch (err) {
                      console.error("Failed to delete member:", err);
                    }
                  }}
                  className="rounded bg-red-500/20 px-3 py-1 text-red-300 hover:bg-red-500/30"
                >
                  Delete
                </button>
                <button
                  onClick={async () => {
                    try {
                      await trpcClient.team.toggleActive.mutate({ id: member.id, isActive: !member.isActive });
                      setMembers((current) =>
                        current.map((m) => (m.id === member.id ? { ...m, isActive: !m.isActive } : m))
                      );
                    } catch (err) {
                      console.error("Failed to toggle member:", err);
                    }
                  }}
                  className="rounded bg-emerald-500/20 px-3 py-1 text-emerald-300 hover:bg-emerald-500/30"
                >
                  {member.isActive ? "Active" : "Inactive"}
                </button>
              </div>
            </article>
          ))
        )}
      </div>
      )}
    </section>
  );
}
