import Link from "next/link";
import { groupClues } from "@/lib/hidden-group-data";

const metrics = [
  { label: "Participants scanned", value: "128", detail: "+18 in the last hour" },
  { label: "Hidden groups formed", value: "16", detail: "All balanced at 8 members" },
  { label: "Verified teams", value: "11", detail: "Four still in discovery mode" },
  { label: "Median discovery time", value: "14m", detail: "Fastest path from clue to crew" },
];

const workflow = [
  {
    title: "Create the event",
    copy: "Set the venue, rules, and hidden group themes before participants arrive.",
  },
  {
    title: "Assign participants",
    copy: "Import attendees, distribute them manually or automatically, and lock the grouping logic.",
  },
  {
    title: "Issue private clues",
    copy: "Each participant receives a unique QR entry point with one clue and no visible team label.",
  },
  {
    title: "Let discovery happen",
    copy: "People compare clues, infer patterns, and find teammates through conversation instead of announcements.",
  },
  {
    title: "Verify the group",
    copy: "Teams submit IDs, secret codes, or organizer validation after they think they have matched correctly.",
  },
];

const adminCards = [
  "Create events like Freshers Orientation 2026",
  "Build hidden groups with themes such as Ocean, Forest, or Mountain",
  "Generate QR codes and monitor scan progress in real time",
  "Duplicate or export clue sets for recurring events",
];

const participantClues = [
  "Largest land animal",
  "Has a trunk",
  "Gray in color",
  "Found in Africa and Asia",
];

export default function Home() {
  return (
    <main className="relative overflow-hidden px-6 py-8 text-foreground sm:px-10 lg:px-12">
      <div className="mx-auto flex min-h-screen w-full max-w-7xl flex-col gap-8 overflow-x-hidden">
        <section className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
          <div className="rounded-[2rem] border border-white/10 bg-[var(--surface)] p-6 shadow-2xl shadow-black/20 backdrop-blur-xl sm:p-8 lg:p-10">
            <div className="mb-6 inline-flex items-center gap-3 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs uppercase tracking-[0.28em] text-[var(--muted)]">
              Shared QR hidden group discovery
            </div>
            <h1 className="max-w-3xl text-4xl font-semibold leading-tight tracking-tight text-white sm:text-5xl lg:text-7xl">
              Turn one shared QR into a clue hunt the whole group can solve together.
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-8 text-[var(--muted)] sm:text-lg">
              Participants scan a shared group QR, enter their name and phone number, and then receive their clue. Administrators keep full control of event capacity, group assignments, and clue sets without exposing the answers.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/admin"
                className="rounded-full bg-[var(--accent)] px-5 py-3 text-sm font-semibold text-slate-950 transition-transform hover:-translate-y-0.5"
              >
                Open admin dashboard
              </Link>
              <Link
                href="/scan/p-101"
                className="rounded-full border border-white/15 bg-white/5 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/10"
              >
                Preview participant scan
              </Link>
            </div>
          </div>

          <div className="grid gap-4 rounded-[2rem] border border-white/10 bg-[var(--surface-strong)] p-5 shadow-2xl shadow-black/25 backdrop-blur-xl sm:grid-cols-2 lg:grid-cols-1">
            <div className="rounded-[1.6rem] border border-white/10 bg-gradient-to-br from-cyan-300/15 via-white/5 to-amber-200/10 p-5">
              <div className="mb-4 flex items-center justify-between text-sm text-[var(--muted)]">
                <span>Participant QR</span>
                <span className="font-mono text-[11px] tracking-[0.3em] text-[var(--accent)]">LOCKED</span>
              </div>
              <div className="grid grid-cols-3 gap-2 rounded-3xl bg-slate-950/70 p-4">
                {Array.from({ length: 9 }).map((_, index) => (
                  <div
                    key={index}
                    className={`aspect-square rounded-lg ${
                      index % 2 === 0 ? "bg-white/90" : "bg-transparent"
                    } ${index === 4 ? "bg-[var(--accent)]" : ""}`}
                  />
                ))}
              </div>
              <p className="mt-4 text-sm leading-6 text-[var(--muted)]">
                Scanning opens a private clue page, not a team list. The answer stays hidden.
              </p>
            </div>

            <div className="rounded-[1.6rem] border border-white/10 bg-white/5 p-5">
              <p className="text-sm font-medium uppercase tracking-[0.24em] text-[var(--muted)]">Hidden theme</p>
              <div className="mt-3 flex items-end gap-3">
                <span className="text-4xl font-semibold text-white">Ocean</span>
                <span className="pb-1 text-sm text-[var(--accent-strong)]">admin only</span>
              </div>
              <p className="mt-4 text-sm leading-6 text-[var(--muted)]">
                Participants never see the group name. They only receive related clues that point toward the same concept.
              </p>
            </div>

            <div className="rounded-[1.6rem] border border-white/10 bg-white/5 p-5 sm:col-span-2 lg:col-span-1">
              <div className="flex items-center justify-between gap-3">
                <span className="text-sm font-medium uppercase tracking-[0.24em] text-[var(--muted)]">Event snapshot</span>
                <span className="rounded-full border border-white/10 bg-emerald-300/10 px-3 py-1 text-xs text-emerald-200">
                  Live monitoring enabled
                </span>
              </div>
              <div className="mt-4 grid grid-cols-2 gap-3 text-sm text-[var(--muted)]">
                <div className="rounded-2xl border border-white/10 bg-slate-950/40 p-4">
                  <p className="font-mono text-[11px] uppercase tracking-[0.2em]">Scan rate</p>
                  <p className="mt-2 text-2xl font-semibold text-white">87%</p>
                </div>
                <div className="rounded-2xl border border-white/10 bg-slate-950/40 p-4">
                  <p className="font-mono text-[11px] uppercase tracking-[0.2em]">Validation</p>
                  <p className="mt-2 text-2xl font-semibold text-white">4/6</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {metrics.map((metric) => (
            <article
              key={metric.label}
              className="rounded-[1.6rem] border border-white/10 bg-white/5 p-5 backdrop-blur-sm"
            >
              <p className="text-sm text-[var(--muted)]">{metric.label}</p>
              <p className="mt-3 text-4xl font-semibold text-white">{metric.value}</p>
              <p className="mt-2 text-sm leading-6 text-[var(--muted)]">{metric.detail}</p>
            </article>
          ))}
        </section>

        <section
          id="workflow"
          className="grid gap-6 rounded-[2rem] border border-white/10 bg-[var(--surface)] p-6 backdrop-blur-xl lg:grid-cols-[0.9fr_1.1fr] lg:p-8"
        >
          <div>
            <p className="text-sm font-medium uppercase tracking-[0.24em] text-[var(--muted)]">System workflow</p>
            <h2 className="mt-3 text-3xl font-semibold text-white sm:text-4xl">
              Organizers stay in control while participants solve the puzzle.
            </h2>
            <p className="mt-4 max-w-xl text-base leading-8 text-[var(--muted)]">
              This model is built for schools, conferences, camps, workshops, and any event where you want people to talk to one another before they know who belongs together.
            </p>

            <div className="mt-6 grid gap-3">
              {adminCards.map((item) => (
                <div key={item} className="rounded-2xl border border-white/10 bg-slate-950/35 px-4 py-3 text-sm text-[var(--muted)]">
                  {item}
                </div>
              ))}
            </div>
          </div>

          <div className="grid gap-3 md:grid-cols-2">
            {workflow.map((step, index) => (
              <article
                key={step.title}
                className={`rounded-[1.5rem] border border-white/10 p-5 ${
                  index === 0 ? "bg-cyan-300/10" : index === 4 ? "bg-amber-200/10" : "bg-white/5"
                }`}
              >
                <div className="flex items-center justify-between gap-3 text-sm text-[var(--muted)]">
                  <span>Step {index + 1}</span>
                  <span className="font-mono text-[11px] tracking-[0.24em]">0{index + 1}</span>
                </div>
                <h3 className="mt-4 text-xl font-semibold text-white">{step.title}</h3>
                <p className="mt-3 text-sm leading-7 text-[var(--muted)]">{step.copy}</p>
              </article>
            ))}
          </div>
        </section>

        <section
          id="participant"
          className="grid gap-6 lg:grid-cols-[0.95fr_1.05fr]"
        >
          <article className="rounded-[2rem] border border-white/10 bg-[var(--surface-strong)] p-6 shadow-2xl shadow-black/20 backdrop-blur-xl sm:p-8">
            <p className="text-sm font-medium uppercase tracking-[0.24em] text-[var(--muted)]">Participant scan view</p>
            <h2 className="mt-3 text-3xl font-semibold text-white">Welcome participant</h2>
            <p className="mt-4 text-base leading-8 text-[var(--muted)]">
              After scanning the QR code, the participant sees one clue and a simple instruction to find others whose clues relate to theirs.
            </p>

            <div className="mt-6 rounded-[1.6rem] border border-white/10 bg-slate-950/60 p-5">
              <div className="flex items-center justify-between gap-3">
                <span className="text-sm font-medium text-white">Your clue</span>
                <span className="rounded-full border border-white/10 px-3 py-1 font-mono text-[11px] tracking-[0.2em] text-[var(--accent)]">
                  PRIVATE
                </span>
              </div>
              <p className="mt-4 text-2xl font-semibold leading-snug text-white sm:text-3xl">
                Largest land animal
              </p>
              <p className="mt-4 text-sm leading-7 text-[var(--muted)]">
                Find others whose clues may relate to yours. Group numbers are never shown on the participant screen.
              </p>

              <div className="mt-5 grid gap-2 sm:grid-cols-2">
                {participantClues.map((clue) => (
                  <div key={clue} className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-[var(--muted)]">
                    {clue}
                  </div>
                ))}
              </div>
            </div>
          </article>

          <article className="rounded-[2rem] border border-white/10 bg-[var(--surface)] p-6 backdrop-blur-xl sm:p-8">
            <p className="text-sm font-medium uppercase tracking-[0.24em] text-[var(--muted)]">Clue library</p>
            <h2 className="mt-3 text-3xl font-semibold text-white">Clues are the product</h2>
            <p className="mt-4 max-w-2xl text-base leading-8 text-[var(--muted)]">
              Organizers can add, edit, duplicate, import, export, and version clue sets for recurring events. The example set below is structured for a Bible-based matching activity, but the same engine works for any theme.
            </p>

            <div className="mt-6 grid gap-4">
              {groupClues.map((item) => (
                <article key={item.title} className="rounded-[1.5rem] border border-white/10 bg-slate-950/35 p-5">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <h3 className="text-xl font-semibold text-white">{item.title}</h3>
                      <p className="mt-1 text-sm text-[var(--muted)]">{item.patient}</p>
                    </div>
                    <span className="rounded-full border border-white/10 px-3 py-1 font-mono text-xs tracking-[0.22em] text-[var(--accent)]">
                      {item.bibleReference}
                    </span>
                  </div>
                  <div className="mt-4 grid gap-2 text-sm text-[var(--muted)] sm:grid-cols-2">
                    <p>Condition: {item.condition}</p>
                    <p>Symptom: {item.symptom}</p>
                    <p>Emoji clue: {item.emojiClue}</p>
                    <p>Specialty: {item.specialty}</p>
                    <p>History: {item.history}</p>
                    <p>Setting: {item.setting}</p>
                  </div>
                  <p className="mt-4 text-sm leading-7 text-[var(--muted)]">{item.quote}</p>
                  <p className="mt-2 text-sm leading-7 text-[var(--muted)]">Outcome: {item.outcome}</p>
                </article>
              ))}
            </div>
          </article>
        </section>
      </div>
    </main>
  );
}
