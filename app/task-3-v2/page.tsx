import type { Metadata } from "next";
import Phase3Deployment from "./Phase3Deployment";
import LearningFoundations from "./LearningFoundations";
import Task3References from "./Task3References";
import SecurityEvaluation from "./SecurityEvaluation";

export const metadata: Metadata = {
  title: "Task 3 V2 | Azure Firewall & Network Security",
  description:
    "Verified deployment evidence and network security implementation.",
};

export default function Task3V2Page() {
  return (
    <main className="mx-auto w-full min-w-0 max-w-5xl px-4 py-8 text-slate-800 sm:px-8 sm:py-12">
      <header className="mb-8 border-b border-slate-300 pb-6 sm:mb-12">
        <p className="text-xs font-bold uppercase tracking-widest text-blue-600">
          Microsoft Azure Cloud Assessment
        </p>
        <h1 className="mt-3 text-2xl font-bold tracking-tight text-slate-950 sm:text-4xl">
          Task 3 — Azure Firewall &amp; Network Security
        </h1>
        <p className="mt-4 text-sm leading-7 text-slate-600">
          Implementation V2 — architecture, controlled deployment and verified
          security evidence.
        </p>
        <div className="mt-5 flex flex-wrap gap-2 text-xs font-semibold">
          <span className="rounded-full bg-blue-50 px-3 py-2 text-blue-700">
            Assessment Weight: 35%
          </span>
          <span className="rounded-full bg-amber-50 px-3 py-2 text-amber-800">
            Implementation V2
          </span>
          <span className="rounded-full bg-slate-100 px-3 py-2">
            Learning Outcome: LO2
          </span>
        </div>
      </header>
      <section className="mb-10 rounded-xl border border-slate-200 p-4 sm:p-6 print:break-inside-avoid">
        <h2 className="text-xl font-bold">Project roadmap</h2>
        <ol className="mt-4 space-y-3 text-sm">
          {[
            [
              "Phase 1 — Tutor lecture review",
              "Summary documented",
            ],
            [
              "Phase 2 — Architecture and design",
              "Summary documented",
            ],
            [
              "Phase 3 — Practical deployment",
              "Documented; exceptions under review",
            ],
            [
              "Phase 4 — Testing and validation",
              "Selected tests verified in 3.09",
            ],
            ["Phase 5 — Evaluation and final report", "In progress"],
          ].map(([name, status]) => (
            <li
              key={name}
              className="flex flex-wrap justify-between gap-2 border-b border-slate-100 pb-2"
            >
              <span className="font-semibold">{name}</span>
              <span className="text-slate-600">{status}</span>
            </li>
          ))}
        </ol>
      </section>
      <LearningFoundations />
      <Phase3Deployment />
      <SecurityEvaluation />
      <Task3References />
    </main>
  );
}
