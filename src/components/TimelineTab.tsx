import React, { useState, useRef, useEffect } from "react";
import { Award, Briefcase, Check, Code2, Copy, FileDown, FileText, GraduationCap, HeartHandshake, Server, Sliders } from "lucide-react";
import { EXPERIENCE_DATA, RECOGNITION_AND_VOLUNTEERING, TIMELINE_MILESTONES } from "../data";
import { CONTACT_EMAIL, SOCIAL_LINKS } from "../constants";

interface TimelineTabProps {
  onAskAi: (prompt: string) => void;
}

export default function TimelineTab({ onAskAi }: TimelineTabProps) {
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [openSnippetId, setOpenSnippetId] = useState<string | null>(null);
  const [roleFilter, setRoleFilter] = useState<"all" | "engineering" | "leadership">("all");
  const copyTimerRef = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  const visibleRoles = EXPERIENCE_DATA.filter((exp) => {
    if (roleFilter === "all") return true;
    const isLeadership = exp.employmentType === "Leadership";
    return roleFilter === "leadership" ? isLeadership : !isLeadership;
  });

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
    };
  }, []);

  const handleCopyCode = async (id: string, code: string) => {
    if (!navigator.clipboard) return;
    try {
      await navigator.clipboard.writeText(code);
      setCopiedId(id);
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
      copyTimerRef.current = setTimeout(() => setCopiedId(null), 1800);
    } catch {
      setCopiedId(null);
    }
  };

  return (
    <div id="timeline-tab">
      {/* Screen layout */}
      <div className="space-y-8 print:hidden">
        <div className="space-y-2 border-b border-white/10 pb-6">
          <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-sky-200">
            Journey &amp; Resume
          </span>
          <h2 className="font-display text-3xl font-bold tracking-[-0.03em] text-white sm:text-4xl md:text-5xl">
            Experience &amp; Timeline
          </h2>
          <p className="max-w-2xl text-[15px] leading-[1.6] text-slate-300/85">
            Verified LinkedIn career track spanning software, telecom, and data science roles,
            NCC leadership (Under Officer &amp; Sergeant), SBU event operations, and community service.
          </p>
        </div>

        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
          {/* Timeline + Volunteering & Honors column */}
          <div className="space-y-6 lg:col-span-5">
            <div className="rounded-3xl border border-white/10 bg-[#070d19]/85 p-6 sm:p-8">
              <h3 className="mb-8 flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-wider text-white">
                <Sliders className="h-4 w-4 text-sky-200" /> Academic &amp; Engineering Track
              </h3>

              <div className="relative ml-3 space-y-6 border-l border-white/15 pl-8">
                {TIMELINE_MILESTONES.map((milestone) => (
                  <div key={`${milestone.year}-${milestone.title}`} className="relative">
                    <span className="absolute top-0 -left-[45px] flex h-6 w-6 items-center justify-center rounded-lg border border-white/20 bg-[#081020] text-sky-200">
                      {milestone.type === "academic" && <GraduationCap className="h-3.5 w-3.5" />}
                      {milestone.type === "project" && <Code2 className="h-3.5 w-3.5" />}
                      {milestone.type === "deployment" && <Server className="h-3.5 w-3.5" />}
                      {milestone.type === "research" && <Briefcase className="h-3.5 w-3.5" />}
                    </span>
                    <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-4">
                      <span className="font-mono text-[11px] font-semibold text-sky-200">{milestone.year}</span>
                      <h4 className="mt-1 font-display text-sm font-bold text-white">{milestone.title}</h4>
                      <p className="mt-1.5 text-xs leading-relaxed text-slate-400">{milestone.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-3xl border border-white/10 bg-[#070d19]/85 p-6">
              <h3 className="mb-4 flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-wider text-white">
                <Award className="h-4 w-4 text-sky-200" /> Volunteering &amp; Honors
              </h3>
              <div className="space-y-3">
                {RECOGNITION_AND_VOLUNTEERING.map((item) => (
                  <div key={item.id} className="rounded-2xl border border-white/10 bg-white/[0.02] p-4">
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <div className="flex items-start gap-2">
                        {item.kind === "volunteering" ? (
                          <HeartHandshake className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-300" />
                        ) : (
                          <Award className="mt-0.5 h-3.5 w-3.5 shrink-0 text-sky-200" />
                        )}
                        <div>
                          <h4 className="font-display text-xs font-bold text-white">{item.title}</h4>
                          <p className="font-mono text-[10px] text-slate-400">{item.organization}</p>
                        </div>
                      </div>
                      <span className="font-mono text-[10px] text-sky-200">{item.period}</span>
                    </div>
                    <p className="mt-2 text-xs leading-relaxed text-slate-400">{item.summary}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="card-specular rounded-3xl border border-white/[0.09] bg-[#070d19]/85 p-6">
              <h3 className="mb-4 font-mono text-xs font-bold uppercase tracking-wider text-white">
                Quick Career Snapshot
              </h3>
              <dl className="grid grid-cols-2 gap-3 text-xs">
                <div className="rounded-2xl border border-white/[0.08] bg-white/[0.025] p-3.5">
                  <dt className="font-mono text-[9.5px] uppercase tracking-wider text-slate-400">Active Rank</dt>
                  <dd className="mt-1 font-display text-sm font-bold text-white">Under Officer (NCC)</dd>
                </div>
                <div className="rounded-2xl border border-white/[0.08] bg-white/[0.025] p-3.5">
                  <dt className="font-mono text-[9.5px] uppercase tracking-wider text-slate-400">Community</dt>
                  <dd className="mt-1 font-display text-sm font-bold text-white">626 SBU Volunteers</dd>
                </div>
                <div className="rounded-2xl border border-white/[0.08] bg-white/[0.025] p-3.5">
                  <dt className="font-mono text-[9.5px] uppercase tracking-wider text-slate-400">Graduation</dt>
                  <dd className="mt-1 font-display text-sm font-bold text-white">B.Tech Aug 2027</dd>
                </div>
                <div className="rounded-2xl border border-white/[0.08] bg-white/[0.025] p-3.5">
                  <dt className="font-mono text-[9.5px] uppercase tracking-wider text-slate-400">Verified Certs</dt>
                  <dd className="mt-1 font-display text-sm font-bold text-white">9 AWS &amp; Cisco</dd>
                </div>
              </dl>
            </div>
          </div>

          {/* Resume Card & Experience Stack */}
          <div className="space-y-6 lg:col-span-7">
            <div className="rounded-3xl border border-white/15 bg-gradient-to-br from-[#0e1a32] to-[#060b16] p-6">
              <span className="rounded-md border border-white/15 bg-white/5 px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-sky-200">
                Print-Ready ATS Layout
              </span>
              <h3 className="mt-3 font-display text-xl font-bold text-white">Ravi_Ranjan_Singh_Resume.pdf</h3>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-300">
                Clean single-page black-and-white resume formatted for ATS parsing and browser PDF
                export via Print → Save as PDF.
              </p>
              <div className="mt-5 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-white px-4 py-2.5 text-xs font-semibold text-[#04070d] transition hover:bg-slate-200"
                >
                  <FileDown className="h-4 w-4" /> Print / Save PDF
                </button>
                <button
                  type="button"
                  onClick={() => onAskAi("Summarize Ravi's background and key experience for a recruiter.")}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-4 py-2.5 font-mono text-xs text-white transition hover:bg-white/10"
                >
                  <FileText className="h-4 w-4 text-sky-200" /> AI Recruiter Summary
                </button>
              </div>
            </div>

            <div className="space-y-4">
              {/* Role filter chips for faster recruiter scanning */}
              <div className="flex flex-wrap items-center gap-2">
                {(
                  [
                    { id: "all", label: `All Roles (${EXPERIENCE_DATA.length})` },
                    {
                      id: "engineering",
                      label: `Engineering (${EXPERIENCE_DATA.filter((e) => e.employmentType !== "Leadership").length})`,
                    },
                    {
                      id: "leadership",
                      label: `Leadership (${EXPERIENCE_DATA.filter((e) => e.employmentType === "Leadership").length})`,
                    },
                  ] as const
                ).map((chip) => (
                  <button
                    key={chip.id}
                    type="button"
                    onClick={() => setRoleFilter(chip.id)}
                    className={`min-h-[34px] cursor-pointer rounded-full border px-3.5 py-1.5 font-mono text-[11px] transition ${
                      roleFilter === chip.id
                        ? "border-white bg-white font-semibold text-[#04070d]"
                        : "border-white/12 bg-white/[0.03] text-slate-300 hover:border-white/30 hover:text-white"
                    }`}
                  >
                    {chip.label}
                  </button>
                ))}
              </div>

              {visibleRoles.map((exp) => (
                <article key={exp.id} className="card-specular space-y-3 rounded-2xl border border-white/[0.09] bg-[#070d19]/90 p-5 transition hover:border-sky-200/30">
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div>
                      <h4 className="font-display text-base font-bold text-white">{exp.role}</h4>
                      <p className="mt-0.5 font-mono text-[11px] text-sky-200">
                        {exp.company} · {exp.location}
                      </p>
                    </div>
                    <div className="flex flex-wrap items-center gap-1.5">
                      {exp.employmentType && (
                        <span className="rounded-md border border-sky-300/20 bg-sky-950/50 px-2 py-0.5 font-mono text-[10px] font-medium text-sky-200">
                          {exp.employmentType}
                        </span>
                      )}
                      <span
                        className={`rounded-md border px-2 py-0.5 font-mono text-[10px] font-semibold uppercase ${
                          exp.status === "active"
                            ? "border-emerald-400/30 bg-emerald-500/10 text-emerald-300"
                            : "border-white/10 bg-white/5 text-slate-300"
                        }`}
                      >
                        {exp.status === "active" ? "Active" : exp.period}
                      </span>
                    </div>
                  </div>

                  {exp.status === "active" && (
                    <p className="font-mono text-[10px] text-slate-400">{exp.period}</p>
                  )}

                  <ul className="space-y-1.5 text-xs leading-relaxed text-slate-300">
                    {exp.responsibilities.map((r) => (
                      <li key={r} className="flex items-start gap-2">
                        <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-sky-200" />
                        <span>{r}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {exp.techStack.slice(0, 7).map((tag) => (
                      <span
                        key={tag}
                        className="rounded-md border border-white/10 bg-white/[0.03] px-2 py-0.5 font-mono text-[9.5px] text-slate-300"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {exp.lessons && (
                    <p className="border-l border-sky-200/30 pl-3 text-[11.5px] italic leading-relaxed text-slate-300/80">
                      Takeaway: {exp.lessons}
                    </p>
                  )}

                  {exp.codeSnippet && (
                    <div className="overflow-hidden rounded-xl border border-white/10 bg-[#04070d]/80">
                      <div className="flex items-center justify-between gap-2 px-3 py-1.5">
                        <button
                          type="button"
                          aria-expanded={openSnippetId === exp.id}
                          onClick={() => setOpenSnippetId((curr) => (curr === exp.id ? null : exp.id))}
                          className="flex min-h-[30px] flex-1 cursor-pointer items-center gap-2 text-left font-mono text-[10.5px] text-slate-300 transition hover:text-white"
                        >
                          <Code2 className="h-3.5 w-3.5 shrink-0 text-sky-200" />
                          <span>
                            {openSnippetId === exp.id ? "Hide" : "View"} reference snippet
                          </span>
                        </button>
                        <button
                          type="button"
                          onClick={() => void handleCopyCode(exp.id, exp.codeSnippet ?? "")}
                          className="inline-flex min-h-[30px] shrink-0 cursor-pointer items-center gap-1.5 rounded-lg border border-white/12 bg-white/[0.05] px-2.5 py-1 font-mono text-[10px] text-sky-200 transition hover:bg-white/10"
                        >
                          {copiedId === exp.id ? <Check className="h-3 w-3 text-emerald-300" /> : <Copy className="h-3 w-3" />}
                          {copiedId === exp.id ? "Copied" : "Copy"}
                        </button>
                      </div>
                      {openSnippetId === exp.id && (
                        <pre className="overflow-x-auto border-t border-white/10 p-3 font-mono text-[10px] leading-relaxed text-slate-200">
                          {exp.codeSnippet}
                        </pre>
                      )}
                    </div>
                  )}
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Print-only 1-page ATS Resume */}
      <div className="print-only hidden w-full bg-white p-2 font-sans text-xs leading-normal text-black">
        <div className="mb-3 border-b border-black pb-2.5 text-center">
          <p className="text-xl font-bold uppercase tracking-wider text-black">Ravi Ranjan Singh</p>
          <p className="mt-1 font-mono text-[9.5px] text-black">
            Ranchi, Jharkhand, India · {CONTACT_EMAIL}
          </p>
          <p className="mt-1 font-mono text-[9.5px] text-black">
            <a href={SOCIAL_LINKS.github}>github.com/Hellthefox808</a> ·{" "}
            <a href={SOCIAL_LINKS.linkedin}>linkedin.com/in/ravi-ranjan-singh-0808ii</a>
          </p>
        </div>

        <section className="mb-2.5">
          <h2 className="mb-1 border-b border-black pb-0.5 text-[10.5px] font-bold uppercase tracking-wider text-black">
            Education
          </h2>
          <div className="space-y-1 text-[9.5px]">
            <div className="flex justify-between">
              <div>
                <strong>Sarala Birla University, Ranchi</strong> — B.Tech CSE (Data Science &amp; Cloud Computing)
              </div>
              <span className="font-mono font-bold">Aug 2023 – Aug 2027</span>
            </div>
            <div className="flex justify-between">
              <div>
                <strong>L. A. Garden High School</strong> — Higher Secondary Education (Science)
              </div>
              <span className="font-mono font-bold">Apr 2021 – Apr 2023</span>
            </div>
            <div className="flex justify-between">
              <div>
                <strong>Army Public School, Ranchi</strong> — Secondary School (General Studies)
              </div>
              <span className="font-mono font-bold">Apr 2011 – Apr 2021</span>
            </div>
          </div>
        </section>

        <section className="mb-2.5">
          <h2 className="mb-1 border-b border-black pb-0.5 text-[10.5px] font-bold uppercase tracking-wider text-black">
            Experience &amp; Leadership
          </h2>
          <div className="space-y-1.5">
            {EXPERIENCE_DATA.map((exp) => (
              <div key={exp.id}>
                <div className="flex justify-between text-[10px]">
                  <strong>{exp.role}</strong>
                  <span className="font-mono font-bold">{exp.period}</span>
                </div>
                <div className="mb-0.5 flex justify-between text-[9px] italic">
                  <span>{exp.company}</span>
                  <span className="font-mono">{exp.location}</span>
                </div>
                <ul className="list-disc space-y-0.5 pl-4 text-[9.5px]">
                  {exp.responsibilities.slice(0, 2).map((r) => (
                    <li key={r}>{r}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section className="mb-2">
          <h2 className="mb-1 border-b border-black pb-0.5 text-[10.5px] font-bold uppercase tracking-wider text-black">
            Technical Skills &amp; Verified Credentials
          </h2>
          <div className="grid grid-cols-2 gap-x-5 gap-y-0.5 text-[9.5px]">
            <div><strong>Languages:</strong> TypeScript, JavaScript, Python, SQL, Dart, Kotlin</div>
            <div><strong>Frameworks:</strong> React 19, Node.js, Express, Three.js, Pandas, Folium</div>
            <div><strong>Cloud &amp; Networking:</strong> AWS, Docker, GPON/FTTH, Cisco IOS, Redis, Supabase</div>
            <div><strong>Credentials:</strong> AWS AI Security &amp; Governance, Cisco SDSI, CCNA (ENSA, SRWE, ITN), Python 1 &amp; 2</div>
          </div>
        </section>

        <section>
          <h2 className="mb-1 border-b border-black pb-0.5 text-[10.5px] font-bold uppercase tracking-wider text-black">
            Honors &amp; Volunteering
          </h2>
          <p className="text-[9.5px]">
            <strong>Best Cadet Award &amp; NCC Scholarship (2019)</strong> (newspaper coverage) ·{" "}
            <strong>TSC Shooting &amp; 2nd Position (Bn Level)</strong> ·{" "}
            <strong>Swachh Bharat Abhiyan Volunteer Lead</strong> (Oct 2018 – Present)
          </p>
        </section>
      </div>
    </div>
  );
}
