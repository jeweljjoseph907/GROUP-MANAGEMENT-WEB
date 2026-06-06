"use client";

import { useMemo, useState } from "react";
import type { GroupSummary } from "@/lib/hidden-group-data";

type AdminControlsProps = {
  initialParticipantTotal: number;
  initialGroups: GroupSummary[];
};

export function AdminControls({ initialParticipantTotal, initialGroups }: AdminControlsProps) {
  const [participantTotal, setParticipantTotal] = useState(initialParticipantTotal);
  const [editableGroups, setEditableGroups] = useState(initialGroups);
  const [saved, setSaved] = useState(false);

  const allocatedParticipants = useMemo(
    () => editableGroups.reduce((sum, group) => sum + group.members, 0),
    [editableGroups],
  );

  function updateGroup(index: number, key: keyof GroupSummary, value: string | number) {
    setSaved(false);
    setEditableGroups((previous) =>
      previous.map((group, groupIndex) =>
        groupIndex === index
          ? {
              ...group,
              [key]: value,
            }
          : group,
      ),
    );
  }

  return (
    <section className="rounded-[2rem] border border-white/10 bg-[var(--surface)] p-6 backdrop-blur-xl sm:p-8">
      <p className="text-sm uppercase tracking-[0.24em] text-[var(--muted)]">Participant and group setup</p>
      <h2 className="mt-3 text-3xl font-semibold text-white">Edit numbers and groups</h2>
      <p className="mt-3 text-sm leading-7 text-[var(--muted)]">
        Update participant totals, group names, and size limits. Changes in this panel are local preview changes for now.
      </p>

      <div className="mt-5 grid gap-3 sm:grid-cols-3">
        <label className="rounded-2xl border border-white/10 bg-white/5 p-4">
          <span className="text-xs uppercase tracking-[0.2em] text-[var(--muted)]">Participant total</span>
          <input
            type="number"
            min={0}
            value={participantTotal}
            onChange={(event) => {
              setSaved(false);
              setParticipantTotal(Number(event.target.value));
            }}
            className="mt-3 w-full rounded-xl border border-white/10 bg-slate-950/55 px-3 py-2 text-white outline-none"
          />
        </label>
        <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
          <p className="text-xs uppercase tracking-[0.2em] text-[var(--muted)]">Allocated to groups</p>
          <p className="mt-3 text-2xl font-semibold text-white">{allocatedParticipants}</p>
        </div>
        <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
          <p className="text-xs uppercase tracking-[0.2em] text-[var(--muted)]">Unassigned</p>
          <p className="mt-3 text-2xl font-semibold text-white">{Math.max(participantTotal - allocatedParticipants, 0)}</p>
        </div>
      </div>

      <div className="mt-6 grid gap-4">
        {editableGroups.map((group, index) => (
          <article key={group.slug} className="rounded-[1.5rem] border border-white/10 bg-slate-950/35 p-5">
            <div className="grid gap-3 sm:grid-cols-3">
              <label className="grid gap-2">
                <span className="text-xs uppercase tracking-[0.2em] text-[var(--muted)]">Group name</span>
                <input
                  value={group.theme}
                  onChange={(event) => updateGroup(index, "theme", event.target.value)}
                  className="rounded-xl border border-white/10 bg-slate-950/55 px-3 py-2 text-white outline-none"
                />
              </label>
              <label className="grid gap-2">
                <span className="text-xs uppercase tracking-[0.2em] text-[var(--muted)]">Current members</span>
                <input
                  type="number"
                  min={0}
                  value={group.members}
                  onChange={(event) => updateGroup(index, "members", Number(event.target.value))}
                  className="rounded-xl border border-white/10 bg-slate-950/55 px-3 py-2 text-white outline-none"
                />
              </label>
              <label className="grid gap-2">
                <span className="text-xs uppercase tracking-[0.2em] text-[var(--muted)]">Group size limit</span>
                <input
                  type="number"
                  min={1}
                  value={group.size}
                  onChange={(event) => updateGroup(index, "size", Number(event.target.value))}
                  className="rounded-xl border border-white/10 bg-slate-950/55 px-3 py-2 text-white outline-none"
                />
              </label>
            </div>
            {group.members > group.size ? (
              <p className="mt-3 text-sm text-amber-300">Current members exceed the size limit for this group.</p>
            ) : null}
          </article>
        ))}
      </div>

      <div className="mt-5 flex items-center gap-3">
        <button
          type="button"
          onClick={() => setSaved(true)}
          className="rounded-full bg-[var(--accent)] px-5 py-3 text-sm font-semibold text-slate-950"
        >
          Save setup
        </button>
        {saved ? <p className="text-sm text-emerald-200">Saved locally. Connect a database/API to persist changes.</p> : null}
      </div>
    </section>
  );
}
