import Link from "next/link";
import { headers } from "next/headers";
import { QRCodeSVG } from "qrcode.react";
import { eventOverview, groupClues, groups, participants } from "@/lib/hidden-group-data";
import { AdminControls } from "./admin-controls";

async function getAppOriginFromRequest() {
  const headerList = await headers();
  const host = headerList.get("x-forwarded-host") ?? headerList.get("host") ?? "localhost:3000";
  const protocol = headerList.get("x-forwarded-proto") ?? "http";

  return `${protocol}://${host}`;
}

export default async function AdminPage() {
  const featuredGroup = groups[0];
  const featuredOrigin = process.env.NEXT_PUBLIC_APP_URL ?? (await getAppOriginFromRequest());
  const featuredScanUrl = `${featuredOrigin}/scan/${featuredGroup.slug}`;

  return (
    <main className="px-6 py-8 sm:px-10 lg:px-12">
      <div className="mx-auto flex min-h-screen w-full max-w-7xl flex-col gap-6">
        <section className="rounded-[2rem] border border-white/10 bg-[var(--surface)] p-6 shadow-2xl shadow-black/20 backdrop-blur-xl sm:p-8">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <p className="text-sm uppercase tracking-[0.24em] text-[var(--muted)]">Administrator workspace</p>
              <h1 className="mt-3 text-4xl font-semibold text-white sm:text-5xl">{eventOverview.title}</h1>
              <p className="mt-4 max-w-2xl text-base leading-8 text-[var(--muted)]">
                Manage hidden groups, monitor discovery progress, and issue scanable QR codes without revealing team names.
              </p>
            </div>
            <Link
              href="/"
              className="rounded-full border border-white/15 bg-white/5 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-white/10"
            >
              Back to overview
            </Link>
          </div>

          <div className="mt-6 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
            <StatCard label="Active participants" value={eventOverview.activeParticipants.toString()} detail="Imported and assigned" />
            <StatCard label="Verified groups" value={eventOverview.verifiedGroups.toString()} detail="Checked by organizers" />
            <StatCard label="Scan rate" value={`${eventOverview.scanRate}%`} detail={eventOverview.status} />
            <StatCard label="Median discovery time" value={eventOverview.medianDiscoveryTime} detail="Clue to team" />
          </div>
        </section>

        <section className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
          <article className="rounded-[2rem] border border-white/10 bg-[var(--surface-strong)] p-6 backdrop-blur-xl sm:p-8">
            <p className="text-sm uppercase tracking-[0.24em] text-[var(--muted)]">Shared group QR</p>
            <h2 className="mt-3 text-3xl font-semibold text-white">{featuredGroup.theme}</h2>
            <p className="mt-2 text-sm text-[var(--muted)]">
              Capacity set by admin: {featuredGroup.size} people · currently filled: {featuredGroup.members}
            </p>

            <div className="mt-6 rounded-[1.6rem] border border-white/10 bg-white p-4 shadow-xl shadow-black/20">
              <QRCodeSVG value={featuredScanUrl} size={220} level="M" includeMargin />
            </div>

            <div className="mt-5 rounded-[1.4rem] border border-white/10 bg-white/5 p-4 text-sm text-[var(--muted)]">
              Scanning this code opens the shared group entry page at <span className="text-white">/scan/{featuredGroup.slug}</span>. For phone testing, set <span className="text-white">NEXT_PUBLIC_APP_URL</span> to your LAN address so the QR does not point to localhost.
            </div>
          </article>

          <article className="rounded-[2rem] border border-white/10 bg-[var(--surface)] p-6 backdrop-blur-xl sm:p-8">
            <p className="text-sm uppercase tracking-[0.24em] text-[var(--muted)]">Group board</p>
            <h2 className="mt-3 text-3xl font-semibold text-white">Hidden team management</h2>
            <div className="mt-6 grid gap-4 md:grid-cols-2">
              {groups.map((group) => (
                <div key={group.theme} className="rounded-[1.5rem] border border-white/10 bg-slate-950/35 p-5">
                  <div className="flex items-center justify-between gap-3">
                    <h3 className="text-xl font-semibold text-white">{group.theme}</h3>
                    <span className="rounded-full border border-white/10 px-3 py-1 font-mono text-[11px] tracking-[0.2em] text-[var(--accent)]">
                      {group.members}/{group.size}
                    </span>
                  </div>
                  <p className="mt-3 text-sm leading-7 text-[var(--muted)]">Clue set: {group.clueSet}</p>
                  <p className="mt-2 text-sm leading-7 text-[var(--muted)]">Shared QR path: /scan/{group.slug}</p>
                </div>
              ))}
            </div>

            <div className="mt-6 grid gap-4">
              {groupClues.map((clue) => (
                <article key={clue.title} className="rounded-[1.5rem] border border-white/10 bg-slate-950/35 p-5">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <h3 className="text-xl font-semibold text-white">{clue.title}</h3>
                      <p className="mt-1 text-sm text-[var(--muted)]">{clue.patient}</p>
                    </div>
                    <span className="rounded-full border border-white/10 px-3 py-1 font-mono text-[11px] tracking-[0.2em] text-[var(--accent)]">
                      {clue.bibleReference}
                    </span>
                  </div>
                  <div className="mt-4 grid gap-2 text-sm text-[var(--muted)] sm:grid-cols-2">
                    <p>Condition: {clue.condition}</p>
                    <p>Symptom: {clue.symptom}</p>
                    <p>Emoji clue: {clue.emojiClue}</p>
                    <p>Specialty: {clue.specialty}</p>
                    <p>History: {clue.history}</p>
                    <p>Setting: {clue.setting}</p>
                  </div>
                  <p className="mt-4 text-sm leading-7 text-[var(--muted)]">{clue.quote}</p>
                  <p className="mt-2 text-sm leading-7 text-[var(--muted)]">Outcome: {clue.outcome}</p>
                </article>
              ))}
            </div>

            <div className="mt-6 rounded-[1.5rem] border border-white/10 bg-slate-950/35 p-5">
              <p className="text-sm font-medium text-white">Recent assignments</p>
              <div className="mt-4 grid gap-3">
                {participants.map((participant) => (
                  <div key={participant.id} className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-[var(--muted)]">
                    <span className="text-white">{participant.name}</span>
                    <span>{participant.id}</span>
                    <span>{participant.groupTheme}</span>
                  </div>
                ))}
              </div>
            </div>
          </article>
        </section>

        <AdminControls
          initialParticipantTotal={eventOverview.activeParticipants}
          initialGroups={groups}
        />
      </div>
    </main>
  );
}

function StatCard({
  label,
  value,
  detail,
}: {
  label: string;
  value: string;
  detail: string;
}) {
  return (
    <article className="rounded-[1.6rem] border border-white/10 bg-white/5 p-5">
      <p className="text-sm text-[var(--muted)]">{label}</p>
      <p className="mt-3 text-4xl font-semibold text-white">{value}</p>
      <p className="mt-2 text-sm text-[var(--muted)]">{detail}</p>
    </article>
  );
}
