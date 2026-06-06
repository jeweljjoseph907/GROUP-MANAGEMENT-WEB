"use client";

import { useState } from "react";
import type { GroupClue, GroupSummary } from "@/lib/hidden-group-data";

type ScanSessionProps = {
  group: GroupSummary;
  clue: GroupClue;
};

export function ScanSession({ group, clue }: ScanSessionProps) {
  const [submitted, setSubmitted] = useState(false);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  
  // Build a pool of safe clue fragments. We intentionally exclude `title` and `patient`
  // so the explicit answer (e.g. "Boy with seizures") is never shown to participants.
  const safeClues = [
    `Emoji clue: ${clue.emojiClue}`,
    `Primary symptom: ${clue.symptom}`,
    `Clinical condition: ${clue.condition}`,
    `Specialty hint: ${clue.specialty}`,
    `History note: ${clue.history}`,
    `Location hint: ${clue.setting}`,
    `Outcome hint: ${clue.outcome}`,
    `Reference anchor: ${clue.bibleReference}`,
  ];

  const clueSeed = `${group.slug}|${name.trim().toLowerCase()}|${phone.trim()}`;
  const clueHash = hashText(clueSeed);
  const selectedClue = safeClues[clueHash % safeClues.length];
  const clueTag = `${group.slug.toUpperCase()}-${(clueHash % 9000) + 1000}`;

  return (
    <main className="px-6 py-8 sm:px-10 lg:px-12">
      <div className="mx-auto flex min-h-screen w-full max-w-4xl items-center">
        <section className="w-full rounded-[2rem] border border-white/10 bg-[var(--surface)] p-6 shadow-2xl shadow-black/20 backdrop-blur-xl sm:p-8">
          <p className="text-sm uppercase tracking-[0.24em] text-[var(--muted)]">Shared group scan</p>
          <h1 className="mt-3 text-4xl font-semibold text-white sm:text-5xl">Shared group scan</h1>
          <p className="mt-2 text-sm text-[var(--muted)]">
            This QR is shared by up to {group.size} people. Enter your name and phone number to reveal the clue.
          </p>

          <form
            className="mt-6 rounded-[1.6rem] border border-white/10 bg-slate-950/60 p-5 sm:p-6"
            onSubmit={(event) => {
              event.preventDefault();
              if (name.trim() && phone.trim()) {
                setSubmitted(true);
              }
            }}
          >
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="grid gap-2">
                <span className="text-sm font-medium text-white">Your name</span>
                <input
                  name="name"
                  required
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                  placeholder="Enter your full name"
                  className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white outline-none transition-colors placeholder:text-[var(--muted)] focus:border-[var(--accent)]"
                />
              </label>
              <label className="grid gap-2">
                <span className="text-sm font-medium text-white">Phone number</span>
                <input
                  name="phone"
                  required
                  value={phone}
                  onChange={(event) => setPhone(event.target.value)}
                  placeholder="Enter your phone number"
                  className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white outline-none transition-colors placeholder:text-[var(--muted)] focus:border-[var(--accent)]"
                />
              </label>
            </div>

            <p className="mt-4 text-sm leading-7 text-[var(--muted)]">
              Once you submit, your clue is revealed for this shared group. The organizer can verify attendance from the collected entries.
            </p>

            <button
              type="submit"
              className="mt-5 rounded-full bg-[var(--accent)] px-5 py-3 text-sm font-semibold text-slate-950 transition-transform hover:-translate-y-0.5"
            >
              Reveal my clue
            </button>
          </form>

          {submitted ? (
            <div className="mt-6 rounded-[1.6rem] border border-white/10 bg-slate-950/60 p-5 sm:p-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <p className="text-sm font-medium text-white">Your clue</p>
                <span className="rounded-full border border-white/10 px-3 py-1 font-mono text-[11px] tracking-[0.2em] text-[var(--accent)]">
                  SHARED QR
                </span>
              </div>
              <p className="mt-4 text-sm text-[var(--muted)]">
                Submitted by {name} · {phone}
              </p>
              <p className="mt-4 text-2xl font-semibold leading-snug text-white sm:text-3xl">{selectedClue}</p>
              <p className="mt-3 text-sm leading-7 text-[var(--muted)]">
                Unique clue tag: <span className="text-white">{clueTag}</span>
              </p>
              <p className="mt-3 text-sm leading-7 text-[var(--muted)]">
                Keep this clue private, find matching participants, and present the clue tag for organizer verification.
              </p>
            </div>
          ) : (
            <div className="mt-6 rounded-[1.6rem] border border-dashed border-white/15 bg-white/5 p-5 text-sm leading-7 text-[var(--muted)]">
              The clue is hidden until the form is submitted.
            </div>
          )}
        </section>
      </div>
    </main>
  );
}

function hashText(value: string) {
  let hash = 0;
  for (let index = 0; index < value.length; index += 1) {
    hash = (hash * 31 + value.charCodeAt(index)) >>> 0;
  }
  return hash;
}